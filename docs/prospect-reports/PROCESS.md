# R1 + preliminary strategy — prospecting loop

Desk date: 18 Dec 2026 (Australia/Sydney). Draft-only. Nothing sends from this loop.

Fits the front-end map: **R1** is the intel card. The HTML in this folder is the preliminary strategy (spine of the $2k report, thinner on purpose). **O1** is the GHL note. Ben sends.

## When a prospect is worth a page

Keep only if all are true:

1. Owner is findable and the business is in a key vertical (physio, dental, trades, agency, accounting, education, hospitality, real estate).
2. Public site plus at least one second signal (reviews, fees, licence, interview, directory).
3. A constraint you can name in one line, with a Monday action that does not need their books.
4. Revenue band is plausible. If a public claim (lifetime students, multi-site group, second capital city) might put them outside A$200k–A$1.5M, publish the page and mark **check band**. Do not chase until Ben confirms.

## What “comprehensive” means at this stage

Do: homepage, fees or absence of fees, principal name, review rating and count, one secondary page (about, fees, interview, licence directory).

Do not: invent search volume, close rate, ad spend, or a revenue lift. Keyword Planner, Maps screenshots and competitor LP shots are the next pass after Ben keeps the fit. Label the gap on the page.

## Delivery equation (what the page must land)

Codify how they deliver, then point at the smallest unplug:

- Attraction is a system (one pathway), not a menu of tasks.
- The first number is a rate they can count this week (rebooks, recalls due, time-to-quote, finish rate, consults that did not scope).
- World-class pattern is named as a pattern, not as their result.
- Category Kings is the later room. First touch does not pitch it.

## GHL

Location: Growth Labs `Ihb2LyO8kyhXSSjb3kAP`.

Pipeline: **Awareness — Consideration: Outreach**. Stage stays **Prospect identified** until Ben sends.

Tags already on the pool: `high-fit-prospect`, `icp-200k-1.5m`, `vertical-*`, `source-agent-2026-12-16`.

Add when a page exists: `r1-strategy-draft`.

The outreach draft is a **contact note**, not a sent message. Note title: `R1 draft 2026-12-18 — do not send`.

## First-touch rule

About them. One public fact. The constraint. The one move. Offer to walk the page. No community pitch, no price, no “game-changer”.

## Host

Files live in `docs/prospect-reports/`. GitHub Pages source `/docs` serves:

`https://beniskillen.github.io/Growth-Labs/prospect-reports/`

Enable that in the repo settings if it is not on. Pages does not send anything to the prospect.

## Rebuild

```bash
python3 docs/prospect-reports/build.py
```

Edit `prospects.json`, rerun, commit.
