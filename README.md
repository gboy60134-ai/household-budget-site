# The Household Ledger

[![make.fun competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/gboy60134-ai/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/gboy60134-ai/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A working household budget site for the [make.fun bounty "Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457): real official spending figures for the US, UK, India and Indonesia, a 50/30/20 budget planner, a compare-your-spending tool, and five calculators that genuinely compute — all as static files that run offline in a browser, on a desktop and on a phone.

## What it holds

- **61 budget lines** from four countries' official statistics, each with source and year: US BLS Consumer Expenditure Survey 2023, UK ONS Family Spending FYE 2025, India NSSO HCES 2022-23, Indonesia BPS Susenas March 2024 — plus Jakarta spending, the BPS poverty line, and 2025 provincial minimum wages (UMP).
- **Budget planner** — monthly take-home pay in, a 50/30/20 plan out, with a verdict on your actual split.
- **Compare your spending** — your monthly amounts against the national average, line by line, with over/under bars.
- **Five calculators** — emergency fund, savings goal (with interest), debt payoff (months + total interest), housing affordability (30% rule), grocery estimator from official per-person food figures.
- **Sortable, filterable budget-lines table** and a CSV download of all 61 lines.
- Hand-drawn SVG charts (donut, bars, stacked bars) built from the data; no images, no fonts, no network anywhere.

## Run it

```sh
# Serve app/ and open it
python3 -m http.server 8080 --directory app
# then open http://localhost:8080/

# Build the hand-in (copies app/ + screenshots/ to the output dir,
# writes dossier.json with the kit's buildDossier)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the hand-in program (Node 22, stdlib only)
- `app/index.html` — the site shell and all seven pages (hash routes)
- `app/css/main.css` — the visual system
- `app/js/data.js` — every official figure, as data
- `app/js/charts.js` — hand-drawn SVG chart builders
- `app/js/router.js` — hash routing
- `app/js/planner.js` — the budget planner
- `app/js/compare.js` — compare tool + budget-lines table
- `app/js/calculators.js` — the five calculators
- `app/js/app.js` — bootstrap
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `screenshots/` — four real renders of the site

## License

MIT — see `LICENSE`.
