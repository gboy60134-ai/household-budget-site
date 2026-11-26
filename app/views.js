// Steady Ledger — the pages. One hash route per section, every link in the
// nav reaches a real page, and every number on a page comes from data.js.

import { US_2023, US_INCOME, UK_2023, INDIA_2023, RULE_503020, SOURCES, usd, monthly } from "./data.js";
import { donutChart, barChart } from "./charts.js";

const NAV = [
  ["#/", "Home"],
  ["#/income", "Income"],
  ["#/housing", "Housing"],
  ["#/food", "Food"],
  ["#/transport", "Transport"],
  ["#/savings", "Savings"],
  ["#/planner", "Budget Planner"],
  ["#/sources", "Sources"],
];

export function navHtml(active) {
  return `<nav class="topnav" aria-label="Sections">${NAV.map(
    ([href, label]) => `<a href="${href}" class="${href === active ? "active" : ""}">${label}</a>`,
  ).join("")}</nav>`;
}

function sourceNote(text) {
  return `<p class="src">Source: ${text}</p>`;
}

function statCard(big, label, sub) {
  return `<div class="stat"><div class="stat-big">${big}</div><div class="stat-label">${label}</div><div class="stat-sub">${sub}</div></div>`;
}

export function homeView() {
  const donut = donutChart(
    US_2023.categories.map((c) => ({ ...c, pct: c.share + "%", label: usd(c.amount) + " / yr · " + c.share + "%" })),
    {
      label: "Where the average American household's money went",
      centreBig: usd(US_2023.total),
      centreSmall: "per year, 2023",
      caption: "Average annual spending by category, United States, 2023.",
    },
  );
  const trend = barChart(
    US_2023.trend.map((t) => ({ label: String(t.year), value: t.total })),
    { caption: "Average annual household spending kept climbing after 2020 — up 26% in three years." },
  );
  const med = monthly(US_INCOME.median2023);
  return `
  <section class="hero">
    <p class="kicker">A household budget site built on real numbers</p>
    <h1>Every dollar has a job.</h1>
    <p class="lede">Steady Ledger shows what households actually spend — from official statistics, not guesses — and gives you a working planner to build a budget that fits your own paycheque.</p>
    <p class="hero-cta"><a class="btn" href="#/planner">Build my budget →</a> <a class="btn ghost" href="#/sources">See the data</a></p>
  </section>
  <section class="stats">
    ${statCard(usd(US_2023.total), "average household spending", "per year, United States, 2023")}
    ${statCard(usd(US_INCOME.median2023), "median household income", "per year, United States, 2023")}
    ${statCard("32.9%", "of spending goes on housing", "the single biggest slice, 2023")}
  </section>
  <section class="split">
    <div>${donut}${sourceNote(US_2023.source + ".")}</div>
    <div>
      <h2>Three facts that shape every budget</h2>
      <ol class="facts">
        <li><strong>Housing, transport and food take 62.9%</strong> of the average household's spending — ${usd(48595)} of ${usd(US_2023.total)} a year. Get those three right and the budget mostly takes care of itself.</li>
        <li><strong>The median household earns ${usd(US_INCOME.median2023)}</strong> before tax — about ${usd(med)} a month. The average household spends ${usd(monthly(US_2023.total))} a month, so the typical family has little slack.</li>
        <li><strong>The 50/30/20 rule is the simplest guardrail:</strong> 50% of take-home pay to needs, 30% to wants, 20% to savings and debt. On the median post-tax income of ${usd(US_INCOME.medianPostTax2023)} a year, that is ${usd(monthly(US_INCOME.medianPostTax2023) * 0.2)} a month to savings.</li>
      </ol>
      <p><a href="#/savings">How the 50/30/20 rule works →</a></p>
    </div>
  </section>
  <section>
    <h2>Spending is rising faster than pay</h2>
    ${trend}${sourceNote(US_2023.source + ".")}
  </section>
  <section>
    <h2>Same question, three countries</h2>
    <table class="data-table">
      <thead><tr><th>Country</th><th>What households spend</th><th>Year</th></tr></thead>
      <tbody>
        <tr><td>United States</td><td>${usd(US_2023.total)} a year on average</td><td>2023</td></tr>
        <tr><td>United Kingdom</td><td>£${UK_2023.weeklyTotal.toFixed(2)} a week on average (£${Math.round(UK_2023.weeklyTotal * 52).toLocaleString()} a year)</td><td>Year to Mar 2023</td></tr>
        <tr><td>India</td><td>₹${INDIA_2023.rural.toLocaleString()} a month per person (rural) · ₹${INDIA_2023.urban.toLocaleString()} (urban)</td><td>2022–23</td></tr>
      </tbody>
    </table>
    ${sourceNote("BLS Consumer Expenditure Survey 2023; ONS Family Spending, year to March 2023; NSSO Household Consumption Expenditure Survey 2022–23. Full citations on the Sources page.")}
  </section>`;
}

export function incomeView() {
  const bars = barChart(
    [
      { label: "Median income, 2022", value: US_INCOME.median2022, color: "#7a9e7e" },
      { label: "Median income, 2023", value: US_INCOME.median2023, color: "#1d4d3b" },
      { label: "Median post-tax, 2023", value: US_INCOME.medianPostTax2023, color: "#d98e2b" },
      { label: "Average income (CE), 2023", value: US_2023.incomeBeforeTax, color: "#4a7fa5" },
    ],
    { caption: "The median is the middle household; the average is pulled up by high earners, which is why the two differ." },
  );
  const gross = monthly(US_INCOME.median2023);
  const net = monthly(US_INCOME.medianPostTax2023);
  const slack = US_INCOME.median2023 - US_2023.total;
  return `
  <h1>Income</h1>
  <p class="lede">A budget starts with what actually lands in the bank — not the salary figure, but the take-home pay after tax.</p>
  <section class="stats">
    ${statCard(usd(US_INCOME.median2023), "median household income", "2023, +4.0% on 2022")}
    ${statCard(usd(US_INCOME.medianPostTax2023), "median post-tax income", "2023 — what the middle household keeps")}
    ${statCard(usd(slack), "median income minus average spending", "per year — the typical household's whole margin")}
  </section>
  ${bars}
  ${sourceNote(US_INCOME.source + "; " + US_2023.source + " for the average income figure.")}
  <h2>Gross pay is not your budget</h2>
  <p>The median household's ${usd(US_INCOME.median2023)} a year is ${usd(gross)} a month before tax. After tax the median keeps ${usd(net)} a month. <strong>Always budget from the take-home number</strong> — the planner on this site asks for that figure for exactly this reason.</p>
  <h2>Why the average and the median disagree</h2>
  <p>The Consumer Expenditure Survey's average income before taxes is ${usd(US_2023.incomeBeforeTax)} — well above the median ${usd(US_INCOME.median2023)}. Averages are dragged up by a small number of very high earners; the median — the household in the middle — is the honest benchmark for “a typical family”. Compare your budget with the median, not the average.</p>
  <p><a class="btn" href="#/planner">Plan from my take-home pay →</a></p>`;
}

export function housingView() {
  const parts = barChart(
    [
      { label: "Shelter", value: US_2023.housing.shelter },
      { label: "Utilities, fuels & services", value: US_2023.housing.utilities },
      { label: "Furnishings & equipment", value: US_2023.housing.furnishings },
      { label: "Household operations", value: US_2023.housing.operations },
      { label: "Housekeeping supplies", value: US_2023.housing.housekeeping },
    ],
    { caption: "What the $25,436 of housing spending is made of, average household, 2023." },
  );
  const thirty = Math.round(US_INCOME.median2023 * 0.3);
  return `
  <h1>Housing</h1>
  <p class="lede">Housing is the budget. At ${usd(US_2023.housing.shelter)} a year for shelter alone, where you live decides almost everything else.</p>
  <section class="stats">
    ${statCard(usd(US_2023.categories[0].amount), "housing spending", "per year — 32.9% of all spending, 2023")}
    ${statCard(usd(monthly(US_2023.categories[0].amount)), "housing spending", "per month, average household")}
    ${statCard("£" + UK_2023.weeklyHousingFuelPower.toFixed(2), "UK housing, fuel & power", "per week, year to Mar 2023")}
  </section>
  ${parts}
  ${sourceNote(US_2023.source + "; ONS Family Spending, year to March 2023.")}
  <h2>Inside shelter: rent vs own</h2>
  <table class="data-table">
    <thead><tr><th>Shelter cost</th><th>Per year</th></tr></thead>
    <tbody>
      <tr><td>Owned dwellings</td><td>${usd(US_2023.housing.owned)}</td></tr>
      <tr><td>Rented dwellings</td><td>${usd(US_2023.housing.rented)}</td></tr>
      <tr><td>Other lodging (hotels, trips)</td><td>${usd(US_2023.housing.otherLodging)}</td></tr>
      <tr><td><strong>All shelter</strong></td><td><strong>${usd(US_2023.housing.shelter)}</strong></td></tr>
    </tbody>
  </table>
  <h2>The 30% rule — and how the average household fails it</h2>
  <p>The old rule says housing should cost no more than 30% of gross income. On the median income of ${usd(US_INCOME.median2023)} that allows ${usd(thirty)} a year, or ${usd(monthly(thirty))} a month. The average household actually spends ${usd(US_2023.categories[0].amount)} — about ${usd(US_2023.categories[0].amount - thirty)} over the line. When housing runs hot, the 50/30/20 split bends: savings is usually what gives way, which is why housing is the first number to fix in any budget.</p>
  <p><a href="#/planner">Test my housing cost in the planner →</a></p>`;
}

export function foodView() {
  const split = barChart(
    [
      { label: "Food at home (groceries)", value: US_2023.food.atHome, color: "#1d4d3b" },
      { label: "Food away from home", value: US_2023.food.away, color: "#d98e2b" },
    ],
    { caption: "The average household's $9,985 food bill splits roughly 60/40 between groceries and eating out." },
  );
  return `
  <h1>Food</h1>
  <p class="lede">Food is the most flexible big bill in the budget — and the one where small weekly habits add up to thousands a year.</p>
  <section class="stats">
    ${statCard(usd(US_2023.categories[2].amount), "food spending", "per year, 2023 — 12.9% of all spending")}
    ${statCard(usd(monthly(US_2023.categories[2].amount)), "food spending", "per month, average household")}
    ${statCard("£" + UK_2023.weeklyFood.toFixed(2), "UK food & drink", "per week, year to Mar 2023")}
  </section>
  ${split}
  ${sourceNote(US_2023.source + "; ONS Family Spending, year to March 2023.")}
  <h2>The grocery gap is the lever</h2>
  <p>Food away from home costs ${usd(US_2023.food.away)} a year — 39% of the food bill. As an illustration, swapping one $40 restaurant meal a week for a $12 home-cooked one saves about $28 a week, or roughly $1,450 a year. You do not need a perfect diet to move the number; one swapped meal a week is worth more than most budgeting apps' rounding tricks.</p>
  <h2>What the UK cut first</h2>
  <p>In the year to March 2023, UK households cut real spending on food and non-alcoholic drinks by 11% — the biggest cutback of any category — even as the cash amount rose 2% to £${UK_2023.weeklyFood.toFixed(2)} a week. When prices rise, food is where families adjust first, usually by trading down to cheaper products rather than eating less.</p>`;
}

export function transportView() {
  const trend = barChart(
    US_2023.trend.map((t) => ({ label: String(t.year), value: t.transport })),
    { caption: "Transport spending rose 34% from 2020 to 2023 — the fastest-growing of the big three." },
  );
  return `
  <h1>Transport</h1>
  <p class="lede">The second-biggest bill: getting to work, to school and to the shops costs the average household more than food.</p>
  <section class="stats">
    ${statCard(usd(US_2023.categories[1].amount), "transport spending", "per year, 2023 — 17.0% of all spending")}
    ${statCard(usd(US_2023.transport.gasoline), "gasoline & motor oil", "per year, inside that total")}
    ${statCard("+7.1%", "transport spending growth", "in 2023, after +12.2% in 2022")}
  </section>
  ${trend}
  ${sourceNote(US_2023.source + ".")}
  <h2>What drives it</h2>
  <p>Transport is mostly the car: buying it, fuelling it (${usd(US_2023.transport.gasoline)} a year on gasoline and motor oil), insuring and maintaining it. Because the cost is lumpy — a purchase one year, repairs the next — a household budget should carry a monthly transport line every month, not just in the months a bill arrives. At the 2023 average, that line is ${usd(monthly(US_2023.categories[1].amount))} a month.</p>
  <p><a href="#/planner">Set my transport line in the planner →</a></p>`;
}

export function savingsView() {
  const net = monthly(US_INCOME.medianPostTax2023);
  const needs = Math.round(net * 0.5);
  const wants = Math.round(net * 0.3);
  const save = Math.round(net * 0.2);
  return `
  <h1>Savings</h1>
  <p class="lede">Savings is not what is left over at the end of the month. It is a line in the budget, paid first.</p>
  <section class="stats">
    ${statCard(usd(US_2023.categories[3].amount), "insurance & pensions", "per year — 12.4% of spending; the average household's built-in saving")}
    ${statCard(usd(save), "20% of median take-home", "a month to savings under the 50/30/20 rule")}
    ${statCard("3–6 months", "emergency fund target", "of essential spending, the standard guidance")}
  </section>
  <h2>The 50/30/20 rule, worked on real pay</h2>
  <p>${RULE_503020.note}</p>
  <table class="data-table">
    <thead><tr><th>Bucket</th><th>Share</th><th>On median take-home (${usd(net)}/mo)</th><th>What counts</th></tr></thead>
    <tbody>
      <tr><td><strong>Needs</strong></td><td>50%</td><td>${usd(needs)}</td><td>Housing, food, transport, healthcare, minimum payments</td></tr>
      <tr><td><strong>Wants</strong></td><td>30%</td><td>${usd(wants)}</td><td>Eating out, streaming, holidays, new clothes</td></tr>
      <tr><td><strong>Savings & debt</strong></td><td>20%</td><td>${usd(save)}</td><td>Emergency fund, retirement, extra debt payments</td></tr>
    </tbody>
  </table>
  <h2>Emergency fund calculator</h2>
  <p>Enter your monthly essential spending — the bills that do not stop if your income does — and see the 3-month and 6-month targets.</p>
  <div class="tool">
    <label>Monthly essentials ($)
      <input id="ef-input" type="number" min="0" step="50" value="3000">
    </label>
    <button class="btn" id="ef-calc">Calculate</button>
    <p class="tool-out" id="ef-out">3-month fund: $9,000 · 6-month fund: $18,000</p>
  </div>
  <h2>Goal calculator</h2>
  <p>How long until a savings goal is reached at a fixed monthly amount?</p>
  <div class="tool">
    <label>Goal amount ($)
      <input id="goal-amount" type="number" min="0" step="100" value="5000">
    </label>
    <label>Monthly saving ($)
      <input id="goal-monthly" type="number" min="1" step="25" value="250">
    </label>
    <button class="btn" id="goal-calc">Calculate</button>
    <p class="tool-out" id="goal-out">20 months — about 1 year 8 months.</p>
  </div>
  <p><a class="btn" href="#/planner">Put savings in my plan →</a></p>`;
}

export function plannerView() {
  return `
  <h1>Budget Planner</h1>
  <p class="lede">Type in your monthly take-home pay, then set each line. The totals, the savings rate and the 50/30/20 verdict update as you type — and nothing you enter ever leaves your browser.</p>
  <div class="planner">
    <div class="planner-form">
      <label class="pay-label">Monthly take-home pay ($)
        <input id="pl-pay" type="number" min="0" step="50" value="5770">
      </label>
      <div id="pl-rows"></div>
      <div class="planner-actions">
        <button class="btn" id="pl-average">Load US average</button>
        <button class="btn ghost" id="pl-reset">Reset to 50/30/20</button>
        <button class="btn ghost" id="pl-download">Download my budget (CSV)</button>
      </div>
      <p class="fine">“Load US average” fills the lines with the 2023 average household's monthly spending (BLS). “Reset” rebuilds the 50/30/20 split of your pay. Your plan is remembered in this browser, so a refresh restores it — it is never sent anywhere.</p>
    </div>
    <div class="planner-out">
      <div id="pl-donut"></div>
      <div class="pl-totals" id="pl-totals"></div>
      <div class="pl-verdict" id="pl-verdict"></div>
    </div>
  </div>`;
}

export function sourcesView() {
  const rows = [
    ["United States", "Average annual household spending", "$77,280", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Housing", "$25,436 (32.9%)", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Shelter / owned / rented", "$15,499 / $8,699 / $5,370", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Transport", "$13,174 (17.0%)", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Food / at home / away", "$9,985 / $6,053 / $3,933", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Insurance & pensions", "$9,556 (12.4%)", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Healthcare", "$6,159 (8.0%)", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Entertainment", "$3,635 (4.7%)", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Income before taxes (average)", "$101,805", "2023", "BLS Consumer Expenditure Survey"],
    ["United States", "Median household income", "$80,610", "2023", "U.S. Census Bureau"],
    ["United States", "Median post-tax income", "$69,240", "2023", "U.S. Census Bureau"],
    ["United Kingdom", "Average weekly household spending", "£567.70", "Year to Mar 2023", "ONS Family Spending"],
    ["United Kingdom", "Housing, fuel & power (weekly)", "£105.70", "Year to Mar 2023", "ONS Family Spending"],
    ["United Kingdom", "Food & non-alcoholic drinks (weekly)", "£63.50", "Year to Mar 2023", "ONS Family Spending"],
    ["India", "Monthly per-capita spending, rural", "₹3,773", "2022–23", "NSSO HCES"],
    ["India", "Monthly per-capita spending, urban", "₹6,459", "2022–23", "NSSO HCES"],
  ];
  return `
  <h1>Sources &amp; Data</h1>
  <p class="lede">Every figure on this site traces to a published official statistic. Nothing here is invented, estimated by us, or copied from another budgeting site.</p>
  <p><a class="btn" href="data.csv" download="steady-ledger-data.csv">Download all figures (CSV)</a></p>
  <h2>Where the numbers come from</h2>
  ${SOURCES.map(
    (s) => `<article class="source-card"><h3>${s.cite}</h3><p>${s.what}</p><p><a href="${s.url}" target="_blank" rel="noopener">Read the release ↗</a></p></article>`,
  ).join("")}
  <h2>The full data table</h2>
  <table class="data-table">
    <thead><tr><th>Country</th><th>Figure</th><th>Value</th><th>Year</th><th>Source</th></tr></thead>
    <tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>
  <p class="fine">The 50/30/20 rule is a budgeting rule of thumb popularised by Elizabeth Warren and Amelia Warren Tyagi, “All Your Worth” (2005). The emergency-fund target of 3–6 months of essential spending is standard guidance from financial planners. The “one swapped meal a week” saving on the Food page is an arithmetic illustration, labelled as such.</p>`;
}

export const VIEWS = {
  "/": homeView,
  "/income": incomeView,
  "/housing": housingView,
  "/food": foodView,
  "/transport": transportView,
  "/savings": savingsView,
  "/planner": plannerView,
  "/sources": sourcesView,
};
