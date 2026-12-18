#!/usr/bin/env python3
"""Render preliminary Growth Labs prospect strategy pages. Desk research only."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent

CSS = """
.dial svg { display:block; margin:0 auto; }
"""

def dial(score: int, label: str) -> str:
    r = 36
    c = 2 * 3.1416 * r
    off = c * (1 - max(0, min(100, score)) / 100)
    return f'''<div class="dial"><svg viewBox="0 0 100 100" aria-label="{label} {score}">
      <circle cx="50" cy="50" r="{r}" fill="none" stroke="#e4e4e0" stroke-width="8"/>
      <circle cx="50" cy="50" r="{r}" fill="none" stroke="#2430c4" stroke-width="8"
        stroke-dasharray="{c:.1f}" stroke-dashoffset="{off:.1f}" stroke-linecap="round"
        transform="rotate(-90 50 50)"/>
      <text x="50" y="55" text-anchor="middle" font-size="18" font-family="ui-sans-serif,system-ui">{score}</text>
    </svg><b>{label}</b></div>'''

def page(p: dict) -> str:
    dials = "".join(dial(s, n) for n, s in p["dials"])
    kpis = "".join(f'<div class="kpi"><b>{v}</b><span>{k}</span></div>' for k, v in p["kpis"])
    comps = "".join(
        f"<tr><td>{c['name']}</td><td>{c['does']}</td><td>{c['take']}</td></tr>" for c in p["competitors"]
    )
    engines = "".join(
        f'''<article class="engine"><h3>{e["title"]}</h3>
        <p><b>Now.</b> {e["now"]}</p>
        <p><b>Desired (planning).</b> {e["desired"]}</p>
        <p class="meta">Demand: {e["demand"]} · Ops: {e["ops"]}</p></article>'''
        for e in p["engines"]
    )
    steps = "".join(f"<li>{s}</li>" for s in p["start"])
    return f'''<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>{p["name"]} — preliminary growth plan</title>
<link rel="stylesheet" href="../assets/report.css"/>
</head>
<body>
<header class="bar">
  <a href="../index.html">Prospect plans</a>
  <span>Desk review {p["date"]} · Australia/Sydney · Draft</span>
</header>
<main>
  <p class="draft">{p["banner"]}</p>
  <p class="meta">{p["vertical"]} · {p["place"]} · Fit {p["fit"]} · <a href="{p["site"]}">{p["site"]}</a></p>
  <h1>{p["headline"]}</h1>
  <p class="lead">{p["lead"]}</p>
  <div class="kpis">{kpis}</div>

  <h2>Where you show up</h2>
  <p>Scores are a dated desk read of the public site and reviews. They are not a traffic audit.</p>
  <div class="dials">{dials}</div>
  <details class="fold"><summary>How we scored this</summary>
  <p>{p["score_method"]}</p></details>

  <h2>Search demand</h2>
  <p>{p["search_lead"]}</p>
  <table>
    <tr><th>Cluster</th><th>Why it matters</th><th>Status</th></tr>
    {"".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>" for a,b,c in p["keywords"])}
  </table>
  <details class="fold"><summary>Keyword Planner</summary>
  <p>Google Ads Keyword Planner was not run for this draft. No click or cost figures are invented. Full list is a week-1 job once a planning media band is agreed.</p></details>

  <h2>Who buyers compare you with</h2>
  <table>
    <tr><th>Peer</th><th>What they do well</th><th>Takeaway</th></tr>
    {comps}
  </table>
  <details class="fold"><summary>What was not captured</summary>
  <p>{p["capture_gap"]}</p></details>

  <h2>The offer people already believe</h2>
  <p>{p["creative"]}</p>

  <h2>Money choice</h2>
  <p>{p["money"]}</p>
  <details class="fold"><summary>Assumptions</summary>
  <p>{p["money_assumptions"]}</p></details>

  <h2>How the business delivers</h2>
  <p>Value engines are the path from first look to repeat work. Rates below are planning labels, not your books.</p>
  <div class="engines">{engines}</div>

  <h2>First simple start</h2>
  <p>{p["constraint"]}</p>
  <ol class="steps">{steps}</ol>
  <div class="take"><b>If you only do one thing.</b> {p["one"]}</div>

  <h2>Open before anyone spends</h2>
  <ul>{"".join(f"<li>{d}</li>" for d in p["decisions"])}</ul>
</main>
<footer>Growth Labs preliminary plan for {p["name"]}. Planning figures are labelled. Not a guarantee. Not sent to the business until Ben approves.</footer>
</body></html>
'''

def main():
    prospects = json.loads((ROOT / "prospects.json").read_text())
    out = ROOT / "clients"
    out.mkdir(exist_ok=True)
    cards = []
    for p in prospects:
        html = page(p)
        (out / f"{p['slug']}.html").write_text(html)
        cards.append(p)
    items = "\n".join(
        f'<article class="card"><p class="meta">{p["vertical"]} · fit {p["fit"]}</p>'
        f'<h2><a href="clients/{p["slug"]}.html">{p["name"]}</a></h2>'
        f'<p>{p["one"]}</p></article>'
        for p in cards
    )
    (ROOT / "index.html").write_text(f'''<!doctype html>
<html lang="en-AU"><head>
<meta charset="utf-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
<title>Growth Labs — preliminary prospect plans</title>
<link rel="stylesheet" href="assets/report.css"/>
</head><body>
<header class="bar"><span>Growth Labs</span><span>18 Dec 2026 · Australia/Sydney</span></header>
<main>
<p class="draft">Internal starting point. Five high-fit prospects, one per vertical. Desk research from public sites and reviews. Nothing here has been sent.</p>
<h1>Preliminary plans for people worth a conversation.</h1>
<p class="lead">Each page names the constraint, the public evidence, and the smallest system to unplug it. Keyword Planner, screenshots and a full money board come after Ben keeps the fit.</p>
{items}
</main>
<footer>Tag in GHL: r1-strategy-draft. Stage stays Prospect identified until Ben sends.</footer>
</body></html>
''')
    print("wrote", len(cards), "reports")

if __name__ == "__main__":
    main()
