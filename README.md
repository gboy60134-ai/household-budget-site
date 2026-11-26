# household-budget-site

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/gboy60134-ai/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/gboy60134-ai/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Steady Ledger** — a household budget site built on real numbers. Eight sections (Home, Income, Housing, Food, Transport, Savings, Budget Planner, Sources) with figures from official statistics — the U.S. Bureau of Labor Statistics Consumer Expenditure Survey 2023, the U.S. Census Bureau, the UK Office for National Statistics and India's NSSO — hand-drawn SVG charts, a working budget planner with a 50/30/20 verdict, an emergency-fund and a savings-goal calculator, and a CSV download of every figure. Static files only: it runs offline in a browser on desktop and on a phone, and nothing you type ever leaves your browser.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or serve `app/` with any static file server and open `app/index.html`.

To hand the entry in (writes the dossier the judge reads):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ba64hgf4&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
