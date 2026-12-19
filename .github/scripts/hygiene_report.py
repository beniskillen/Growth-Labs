#!/usr/bin/env python3
"""Weekly repo hygiene report. Stdlib only; uses the `gh` CLI.

Lists what needs Ben, what is merging itself, which branches never came home, and
which branches are already merged and safe to delete. Writes it to one issue
labelled `hygiene-report` (created once, then edited). It never deletes anything.

Local test: python3 hygiene_report.py --fixture fixture.json --print
"""

from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import subprocess
import sys

STALE_DAYS = 14
TITLE = "Repo hygiene report"


def gh(*args: str) -> str:
    res = subprocess.run(["gh", *args], capture_output=True, text=True)
    if res.returncode != 0:
        raise RuntimeError(res.stderr.strip()[:400])
    return res.stdout


def gh_json(path: str) -> list | dict:
    out = gh("api", "--paginate", "--slurp", path)
    data = json.loads(out)
    if isinstance(data, list) and data and isinstance(data[0], list):
        return [x for page in data for x in page]
    return data[0] if isinstance(data, list) and len(data) == 1 and isinstance(data[0], dict) else data


def collect(repo: str) -> dict:
    meta = gh_json(f"repos/{repo}")
    default = meta["default_branch"]
    prs = gh_json(f"repos/{repo}/pulls?state=open&per_page=100")
    branches = []
    for b in gh_json(f"repos/{repo}/branches?per_page=100"):
        name = b["name"]
        if name == default or name in ("gh-pages",):
            continue
        cmp = gh_json(f"repos/{repo}/compare/{default}...{name}")
        commit = gh_json(f"repos/{repo}/commits/{b['commit']['sha']}")
        branches.append({"name": name, "ahead": cmp.get("ahead_by", 0), "behind": cmp.get("behind_by", 0),
                         "last": commit["commit"]["committer"]["date"]})
    return {"repo": repo, "default": default, "branches": branches,
            "prs": [{"number": p["number"], "title": p["title"], "branch": p["head"]["ref"], "draft": p.get("draft", False),
                     "created": p["created_at"], "labels": [l["name"] for l in p.get("labels", [])]} for p in prs]}


def days_since(iso: str, now: dt.datetime) -> int:
    return (now - dt.datetime.fromisoformat(iso.replace("Z", "+00:00"))).days


def build_report(data: dict, now: dt.datetime | None = None) -> str:
    now = now or dt.datetime.now(dt.timezone.utc)
    prs, branches = data["prs"], data["branches"]
    pr_branches = {p["branch"] for p in prs}
    needs = [p for p in prs if "needs-ben" in p["labels"] and "ben-approved" not in p["labels"] and not p["draft"]]
    stuck = [p for p in prs if "low-risk" in p["labels"] and days_since(p["created"], now) >= 1 and not p["draft"]]
    held = [p for p in prs if "hold" in p["labels"]]
    drafts = [p for p in prs if p["draft"]]
    unsorted = [p for p in prs if not ({"needs-ben", "low-risk"} & set(p["labels"])) and not p["draft"]]
    no_pr = [b for b in branches if b["name"] not in pr_branches]
    merged = [b for b in no_pr if b["ahead"] == 0]
    stale = [b for b in no_pr if b["ahead"] > 0 and days_since(b["last"], now) >= STALE_DAYS]
    fresh = [b for b in no_pr if b["ahead"] > 0 and days_since(b["last"], now) < STALE_DAYS]

    def pr_line(p):
        return f"- #{p['number']} {p['title']} ({days_since(p['created'], now)}d old)"

    def br_line(b):
        return f"- `{b['name']}`: {b['ahead']} commits not on {data['default']}, last commit {days_since(b['last'], now)}d ago"

    out = [f"_Updated {now:%Y-%m-%d}. Nothing here is deleted automatically._", ""]
    sections = [
        ("Needs you", needs, pr_line, "Review, then add `ben-approved` (or close it)."),
        ("Low risk but not merged after a day", stuck, pr_line, "Usually a failing check. Open it and look at the red one."),
        ("On hold", held, pr_line, None),
        ("Unsorted", unsorted, pr_line, "The gate hasn't run on these. Push a commit or re-open to trigger it."),
        ("Drafts", drafts, pr_line, None),
        ("Branches that never came home", stale, br_line, f"Older than {STALE_DAYS} days with no pull request. Open a PR or delete the branch."),
        ("Recent branches with no pull request", fresh, br_line, "Open a PR when the work is ready, within a day or two."),
        ("Already merged, safe to delete", merged, br_line, "Nothing on these is missing from main."),
    ]
    for title, items, fmt, hint in sections:
        if not items:
            continue
        out.append(f"### {title} ({len(items)})")
        if hint:
            out.append(hint)
        out += [fmt(i) for i in items]
        out.append("")
    if len(out) == 2:
        out.append("All clear: no open pull requests and no stray branches.")
    return "\n".join(out)


def upsert_issue(repo: str, body: str) -> None:
    gh("label", "create", "hygiene-report", "--color", "c5def5", "--force", "-R", repo)
    found = json.loads(gh("issue", "list", "-R", repo, "--label", "hygiene-report", "--state", "open", "--json", "number"))
    if found:
        gh("issue", "edit", str(found[0]["number"]), "-R", repo, "--body", body)
    else:
        gh("issue", "create", "-R", repo, "--title", TITLE, "--label", "hygiene-report", "--body", body)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", default=os.environ.get("GITHUB_REPOSITORY"))
    ap.add_argument("--fixture")
    ap.add_argument("--print", action="store_true")
    a = ap.parse_args()
    data = json.load(open(a.fixture)) if a.fixture else collect(a.repo)
    body = build_report(data)
    if a.print or a.fixture:
        print(body)
    else:
        upsert_issue(a.repo, body)
    return 0


if __name__ == "__main__":
    sys.exit(main())
