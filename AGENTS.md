## Git workflow (every repo)

These rules apply to every agent and every tool (Cursor, Claude, Codex, Grok Bot). The master copy lives in ai-harness under `repo-standards/`.

**Branches**
- Never commit straight to `main`. Make a branch per job: `<worker>/<short-task>`, e.g. `cursor/gbp-audit-tutorletics`, `claude/scaling-map`.
- A branch lives one or two days. Open a pull request the same day the work is ready. If the work is abandoned, say so in the PR and close it; don't leave the branch behind.
- One job per pull request. Don't mix a skill update with a website change: they land in different lanes.
- Before starting, pull `main` so you build on the latest skills and SOPs. Before opening the PR, update the branch from `main`.

**Lanes (set automatically by the PR gate)**
- `low-risk`: skills, SOPs, docs, research, brain notes. Merges itself once checks pass. Nobody reviews it.
- `needs-ben`: anything in the high-risk list in `.github/lanes.json` (the live site, code, config, gates, `.github/`, secrets) or more files than the limit. Waits until Ben adds `ben-approved`.
- Never add `ben-approved` yourself, and never change `.github/lanes.json`, `CODEOWNERS` or the workflows to get a change through. That's a Ben-only gate.
- If you're unsure a change is safe, add the `hold` label and say why in the PR.

**Pull request description**
- First line: what changed and why, in one sentence.
- Then: how you checked it (tests run, page viewed, numbers checked), and what Ben should look at if it's `needs-ben`.
- Link the GLCP run ID or Notion task if there is one.

**Commits**
- Small and often. Message in the imperative: "Add GBP audit checklist to discoverability skill".
- No secrets, tokens, client exports or personal data in any commit. If one slips in, stop and tell Ben; don't try to rewrite history yourself.
