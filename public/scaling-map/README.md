# Growth Labs scaling map

Interactive two-ladder map: revenue levels L1–L10 and automation levels A0–A4, with a
constraint finder built on the Category King conversion model, a 12-month trajectory,
red-herring checks, an agent architecture guide and an infrastructure decision table.

Served at `/scaling-map/`. Add `?internal=1` to show the internal asset index.

## How it learns

- **Model:** the JSON block with `id="model"` near the top of `index.html` holds the
  benchmarks and example. Change benchmarks there, bump `version`, commit.
- **Client readings:** `data/readings.json` is an array of saved readings
  (`{client, date, level, auto, constraintShort, inputs, matrix, hygiene}`). The page
  loads it and shows each rate's median next to the model benchmark. The workspace copy
  of the map saves readings to its own database; export them here to commit.
- **GLCP:** the weekly learn step can compare saved medians with the model and propose a
  benchmark change as a diff once ten or more readings disagree. Ben approves the commit.

Keep client names out of `data/readings.json` if this site is public: use a code
(e.g. `physio-01`) instead.
