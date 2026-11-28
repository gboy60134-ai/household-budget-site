// The Household Ledger — app.js
// Bootstrap: renders the home charts, wires the router, planner, compare
// tool, lines table and calculators, and offers the figures as a CSV.

import { COUNTRIES, RULE_503020, allLines, money } from "./data.js";
import { donut, hbars, stacked } from "./charts.js";
import { initRouter } from "./router.js";
import { initPlanner } from "./planner.js";
import { initCompare, initLinesTable } from "./compare.js";
import { initCalculators } from "./calculators.js";

function renderHome() {
  // 50/30/20 donut on a $5,000 monthly income.
  const donutEl = document.getElementById("home-donut");
  if (donutEl) {
    donutEl.innerHTML = donut(RULE_503020.map(r => ({ label: r.label, value: r.pct, color: undefined })));
  }
  // Where the money goes: the biggest line of each country, as shares.
  const barsEl = document.getElementById("home-bars");
  if (barsEl) {
    const rows = [
      { label: "US — housing", value: 32.9, display: "32.9%", color: "#1d4d3b" },
      { label: "UK — housing, fuel & power", value: 17.5, display: "17.5%", color: "#1d4d3b" },
      { label: "India — food, urban", value: 39.2, display: "39.2%", color: "#d98e2b" },
      { label: "Indonesia — food", value: 50.1, display: "50.1%", color: "#d98e2b" },
      { label: "US — transport", value: 17.0, display: "17.0%", color: "#7a9e7e" },
      { label: "UK — transport", value: 14.2, display: "14.2%", color: "#7a9e7e" },
      { label: "India — food, rural", value: 46.4, display: "46.4%", color: "#c96f4a" },
      { label: "Indonesia — housing", value: 26.1, display: "26.1%", color: "#c96f4a" },
    ];
    barsEl.innerHTML = hbars(rows);
  }
  // Indonesia stacked bar: food / housing / transport / rest.
  const stackEl = document.getElementById("home-stack");
  if (stackEl) {
    stackEl.innerHTML = stacked([
      { label: "Food", value: 50.1, color: "#1d4d3b" },
      { label: "Housing", value: 26.1, color: "#d98e2b" },
      { label: "Transport", value: 5.0, color: "#7a9e7e" },
      { label: "Everything else", value: 18.8, color: "#c96f4a" },
    ]);
  }
  // Country cards with their headline numbers.
  const cardsEl = document.getElementById("country-cards");
  if (cardsEl) {
    cardsEl.innerHTML = Object.entries(COUNTRIES).map(([code, c]) => {
      const top = c.lines.filter(l => l.share != null).sort((a, b) => b.share - a.share)[0];
      return `<article class="card"><h3>${c.name}</h3>` +
        `<p class="card-big">${money(c.total, c.symbol)}</p>` +
        `<p class="muted">${c.period}</p>` +
        `<p>Biggest line: <strong>${top.label}</strong> — ${money(top.amount, c.symbol)} (${top.share.toFixed(1)}%).</p>` +
        `<p class="muted small">${c.sourceShort}</p>` +
        `<p><a href="#/lines" data-country="${code}">See ${c.name}’s lines →</a></p></article>`;
    }).join("");
  }
  // Rule cards.
  const ruleEl = document.getElementById("rule-cards");
  if (ruleEl) {
    ruleEl.innerHTML = RULE_503020.map(r =>
      `<article class="card"><h3>${r.label} — ${r.pct}%</h3><p class="card-big">${money(r.amount, "$")}</p><p class="muted">of a $5,000 month</p><p>${r.examples}.</p></article>`).join("");
  }
}

function downloadCsv() {
  const rows = [["Country", "Budget line", "Amount", "Share %", "Period", "Source", "Note"]];
  for (const r of allLines()) {
    rows.push([r.countryName, r.label, r.amount, r.share == null ? "" : r.share, r.period, r.source, (r.note || "").replace(/,/g, ";")]);
  }
  const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "household-budget-lines.csv";
  a.click();
  URL.revokeObjectURL(a.href);
}

function initCsv() {
  const btn = document.getElementById("download-csv");
  if (btn) btn.addEventListener("click", downloadCsv);
}

function initCountryLinks() {
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-country]");
    if (!a) return;
    const sel = document.getElementById("lines-country");
    if (sel) sel.value = a.getAttribute("data-country");
  });
}

renderHome();
initRouter();
initPlanner();
initCompare();
initLinesTable();
initCalculators();
initCsv();
initCountryLinks();
