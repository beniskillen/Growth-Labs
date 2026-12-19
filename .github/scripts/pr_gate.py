#!/usr/bin/env python3
"""PR lane gate. Python stdlib only; uses the `gh` CLI that GitHub runners ship with.

Every pull request lands in one of two lanes:

  low   Only touches paths outside .github/lanes.json "high_risk". The `ben-gate`
        status goes green and auto-merge is switched on, so it merges itself once
        every required check passes.
  high  Touches a high-risk path, or changes too many files. `ben-gate` stays
        pending until the owner adds the `ben-approved` label. New commits after
        approval reset it.

Labels: `needs-ben` / `low-risk` are set by this script; `hold` stops any merge;
`ben-approved` counts only when the owner adds it.

It never merges directly and never runs code from the pull request: the workflow
uses pull_request_target and checks out the base branch, so a PR cannot rewrite
its own gate.

Local test: DRY_RUN=1 python3 pr_gate.py --event event.json --files files.tsv
"""

from __future__ import annotations

import argparse
import fnmatch
import json
import os
import subprocess
import sys
from pathlib import Path

GATE = "ben-gate"
MARKER = "<!-- pr-gate -->"
LABELS = {
    "needs-ben": ("d93f0b", "Touches high-risk paths; waits for Ben"),
    "low-risk": ("0e8a16", "Merges itself once checks pass"),
    "ben-approved": ("5319e7", "Ben approved this high-risk PR"),
    "hold": ("fbca04", "Do not merge yet"),
}


def classify(files: list[tuple[str, str]], cfg: dict) -> tuple[str, list[str]]:
    """files: (status, path) pairs from the PR. Returns (lane, reasons)."""
    reasons: list[str] = []
    for _status, path in files:
        for pat in cfg.get("high_risk", []):
            if fnmatch.fnmatch(path, pat):
                reasons.append(f"`{path}` (matches `{pat}`)")
                break
    limit = int(cfg.get("max_low_risk_files", 50))
    if len(files) > limit:
        reasons.append(f"{len(files)} files changed (low-risk limit is {limit})")
    if not files:
        reasons.append("no changed files could be listed")
    return ("high" if reasons else "low"), reasons


def decide(*, action: str, labels: list[str], label_added: str | None, sender: str,
           owner: str, lane: str, draft: bool) -> dict:
    """Pure decision: what the gate should do for this event."""
    labels_now = set(labels)
    add: set[str] = set()
    remove: set[str] = set()
    notes: list[str] = []

    if action == "labeled" and label_added == "ben-approved" and sender.lower() != owner.lower():
        remove.add("ben-approved")
        labels_now.discard("ben-approved")
        notes.append(f"Only @{owner} can approve; removed `ben-approved` added by @{sender}.")
    if action == "synchronize" and lane == "high" and "ben-approved" in labels_now:
        remove.add("ben-approved")
        labels_now.discard("ben-approved")
        notes.append("New commits arrived after approval, so the approval was reset.")

    approved = "ben-approved" in labels_now
    hold = "hold" in labels_now
    if lane == "low":
        add.add("low-risk")
        remove.add("needs-ben")
        state, desc = "success", "Low risk: merges itself when checks pass"
    else:
        add.add("needs-ben")
        remove.add("low-risk")
        if approved:
            state, desc = "success", f"Approved by {owner}"
        else:
            state, desc = "pending", f"Waiting for {owner}: add the ben-approved label"
    if hold:
        desc += " (on hold)"
    return {
        "lane": lane,
        "state": state,
        "description": desc[:140],
        "add": sorted(add - labels_now),
        "remove": sorted((remove & (labels_now | remove)) - add),
        "automerge": state == "success" and not draft and not hold,
        "notes": notes,
    }


def comment_body(lane: str, reasons: list[str], decision: dict, owner: str) -> str:
    lines = [MARKER]
    if lane == "high":
        lines.append(f"**Needs @{owner}.** This PR touches high-risk paths:")
        lines += [f"- {r}" for r in reasons[:15]]
        if len(reasons) > 15:
            lines.append(f"- and {len(reasons) - 15} more")
        lines.append("")
        lines.append("Review it, then add the `ben-approved` label and it merges itself once checks pass. "
                     "Add `hold` to stop it. New commits reset the approval.")
    else:
        lines.append("**Low risk.** Nothing here touches a high-risk path, so it merges itself once checks pass. "
                     "Add `hold` to stop it.")
    lines += [f"_{n}_" for n in decision["notes"]]
    return "\n".join(lines)


# ----------------------------------------------------------------- side effects

DRY = os.environ.get("DRY_RUN") == "1"


def gh(*args: str, check: bool = True) -> str:
    if DRY:
        print("DRY gh " + " ".join(args))
        return ""
    res = subprocess.run(["gh", *args], capture_output=True, text=True)
    if check and res.returncode != 0:
        raise RuntimeError(f"gh {' '.join(args[:3])}... failed: {res.stderr.strip()[:400]}")
    return res.stdout


def gh_ok(*args: str) -> bool:
    """Run gh, report success, never raise. Failures are printed for the job log."""
    if DRY:
        print("DRY gh " + " ".join(args))
        return True
    res = subprocess.run(["gh", *args], capture_output=True, text=True)
    if res.returncode != 0:
        print(f"note: gh {' '.join(args[:3])} -> {res.stderr.strip()[:300]}")
    return res.returncode == 0


def list_files(repo: str, number: int) -> list[tuple[str, str]]:
    out = gh("api", "--paginate", f"repos/{repo}/pulls/{number}/files",
             "--jq", '.[] | [.status, .filename] | @tsv')
    rows = []
    for line in out.splitlines():
        if "\t" in line:
            status, path = line.split("\t", 1)
            rows.append((status, path))
    return rows


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--event", default=os.environ.get("GITHUB_EVENT_PATH"))
    ap.add_argument("--config", default=".github/lanes.json")
    ap.add_argument("--files", help="TSV of status<TAB>path, for local testing")
    a = ap.parse_args()

    event = json.loads(Path(a.event).read_text())
    pr = event["pull_request"]
    repo = os.environ.get("GITHUB_REPOSITORY") or event["repository"]["full_name"]
    number, sha = pr["number"], pr["head"]["sha"]

    cfg_path = Path(a.config)
    cfg = json.loads(cfg_path.read_text()) if cfg_path.exists() else {"high_risk": ["*"]}
    owner = os.environ.get("GATE_OWNER") or cfg.get("owner") or event["repository"]["owner"]["login"]

    if a.files:
        files = [tuple(l.split("\t", 1)) for l in Path(a.files).read_text().splitlines() if "\t" in l]
    else:
        files = list_files(repo, number)
    lane, reasons = classify(files, cfg)
    d = decide(action=event.get("action", ""), labels=[l["name"] for l in pr.get("labels", [])],
               label_added=(event.get("label") or {}).get("name"), sender=event["sender"]["login"],
               owner=owner, lane=lane, draft=bool(pr.get("draft")))
    print(json.dumps({"pr": number, "lane": lane, "reasons": reasons, **d}, indent=2))

    for name, (color, desc) in LABELS.items():
        gh_ok("label", "create", name, "--color", color, "--description", desc, "--force", "-R", repo)
    if d["add"]:
        gh_ok("pr", "edit", str(number), "-R", repo, "--add-label", ",".join(d["add"]))
    if d["remove"]:
        gh_ok("pr", "edit", str(number), "-R", repo, "--remove-label", ",".join(d["remove"]))
    gh("api", "-X", "POST", f"repos/{repo}/statuses/{sha}", "-f", f"state={d['state']}",
       "-f", f"context={GATE}", "-f", f"description={d['description']}")
    if d["automerge"]:
        method = "--" + cfg.get("merge_method", "squash")
        # --auto waits for every required check; it needs "Allow auto-merge" on in repo settings.
        gh_ok("pr", "merge", str(number), "-R", repo, "--auto", method, "--delete-branch")
    else:
        gh_ok("pr", "merge", str(number), "-R", repo, "--disable-auto")

    first_look = event.get("action") in ("opened", "reopened", "ready_for_review")
    if (first_look and not pr.get("draft")) or d["notes"] or "needs-ben" in d["add"]:
        body = comment_body(lane, reasons, d, owner)
        if not gh_ok("pr", "comment", str(number), "-R", repo, "--edit-last", "--body", body):
            gh_ok("pr", "comment", str(number), "-R", repo, "--body", body)
    return 0


if __name__ == "__main__":
    sys.exit(main())
