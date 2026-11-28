// The Household Ledger — compare.js
// Two things: the "compare your spending" tool (your monthly amounts against
// the official average for your country) and the sortable budget-lines table.

import { COUNTRIES, allLines, money } from "./data.js";

const COMPARE_GROUPS = {
  us: [
    { key: "Housing", label: "Housing" },
    { key: "Transportation", label: "Transport" },
    { key: "Food", label: "Food" },
    { key: "Healthcare", label: "Healthcare" },
    { key: "Entertainment", label: "Fun & entertainment" },
    { key: "Apparel", label: "Clothes" },
  ],
  uk: [
    { key: "Housing (net), fuel & power", label: "Housing, fuel & power" },
    { key: "Transport", label: "Transport" },
    { key: "Food & non-alcoholic drinks", label: "Food & drink" },
    { key: "Recreation & culture", label: "Recreation" },
    { key: "Restaurants & hotels", label: "Eating out" },
    { key: "Clothing & footwear", label: "Clothes" },
  ],
  in: [
    { key: "Food, urban (39.2%)", label: "Food" },
    { key: "Conveyance, urban", label: "Travel" },
    { key: "Milk & milk products, urban", label: "Milk & dairy" },
    { key: "Durable goods, urban", label: "Durables" },
    { key: "Toilet articles & consumables, urban", label: "Toiletries" },
    { key: "Beverages & processed food, urban", label: "Snacks & processed food" },
  ],
  id: [
    { key: "Food", label: "Food" },
    { key: "Housing", label: "Housing" },
    { key: "Transport", label: "Transport" },
    { key: "Non-basic needs", label: "Other spending" },
  ],
};

export function initCompare() {
  const select = document.getElementById("compare-country");
  if (!select) return;
  const build = () => buildCompareForm(select.value);
  select.addEventListener("change", build);
  build();
  document.getElementById("compare-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runCompare(select.value);
  });
  document.getElementById("compare-form").addEventListener("input", () => runCompare(select.value));
  runCompare(select.value);
}

// Example values, so the comparison is live on first paint; the household
// edits them to their own numbers. They sit near the national averages.
const COMPARE_DEFAULTS = {
  us: [2400, 1000, 900, 550, 250, 150],
  uk: [560, 400, 340, 380, 260, 90],
  in: [2600, 600, 500, 400, 300, 700],
  id: [800000, 400000, 80000, 300000],
};

function buildCompareForm(code) {
  const c = COUNTRIES[code];
  const wrap = document.getElementById("compare-inputs");
  wrap.innerHTML = COMPARE_GROUPS[code].map((g, i) => {
    const line = c.lines.find(l => l.label.startsWith(g.key));
    const avg = line ? (code === "us" ? line.amount / 12 : code === "uk" ? line.amount * 52 / 12 : line.amount) : 0;
    return `<label class="field"><span>${g.label} <small>· average ${money(avg, c.symbol)} a month</small></span>` +
      `<input type="number" min="0" step="any" inputmode="decimal" id="compare-${i}" value="${COMPARE_DEFAULTS[code][i] ?? 0}" aria-label="Your monthly spending on ${g.label}"></label>`;
  }).join("") + `<p class="hint">Averages are the official figures for ${c.name} (${c.sourceShort}), shown monthly. US figures are annual ÷ 12; UK figures are weekly × 52 ÷ 12.</p>`;
}

export function runCompare(code) {
  const c = COUNTRIES[code];
  const out = document.getElementById("compare-result");
  let total = 0, avgTotal = 0, rows = "";
  COMPARE_GROUPS[code].forEach((g, i) => {
    const el = document.getElementById("compare-" + i);
    const yours = el ? (parseFloat(el.value) || 0) : 0;
    const line = c.lines.find(l => l.label.startsWith(g.key));
    const avg = line ? (code === "us" ? line.amount / 12 : code === "uk" ? line.amount * 52 / 12 : line.amount) : 0;
    total += yours; avgTotal += avg;
    const diff = yours - avg;
    const pct = avg > 0 ? Math.round(diff / avg * 100) : 0;
    const cls = yours === 0 ? "" : (diff > 0 ? "over" : "under");
    const width = avg > 0 ? Math.min(100, Math.max(2, yours / avg * 50)) : 0;
    const avgWidth = 50;
    rows += `<div class="cmp-row"><span class="cmp-label">${g.label}</span>` +
      `<span class="cmp-track"><span class="cmp-avg" style="left:${avgWidth}%"></span><span class="cmp-fill ${cls}" style="width:${width}%"></span></span>` +
      `<span class="cmp-value">${money(yours, c.symbol)} <small>vs ${money(avg, c.symbol)}</small> ${yours > 0 ? `<b class="${cls}">${diff > 0 ? "+" : ""}${pct}%</b>` : ""}</span></div>`;
  });
  const diff = total - avgTotal;
  const verdict = total === 0
    ? "Type your monthly spending above — the bars compare each line with the national average."
    : total > avgTotal
      ? `You spend <strong>${money(diff, c.symbol)}</strong> a month more than the average ${c.name} household on these lines. The biggest overspends are the first place to look.`
      : `You spend <strong>${money(-diff, c.symbol)}</strong> a month less than the average ${c.name} household on these lines — that gap is your saving.`;
  out.innerHTML = `<div class="cmp-head"><span>Your total: <strong>${money(total, c.symbol)} / month</strong></span><span>Average: <strong>${money(avgTotal, c.symbol)} / month</strong></span></div>${rows}<p class="verdict-line">${verdict}</p><p class="hint">The black tick on each bar is the national average. Averages: ${c.source}.</p>`;
}

// ---- Budget-lines table ----

let sortKey = "amount", sortDir = -1;

export function initLinesTable() {
  const table = document.getElementById("lines-table-body");
  if (!table) return;
  const redraw = () => renderLinesTable();
  document.getElementById("lines-country").addEventListener("change", redraw);
  document.getElementById("lines-search").addEventListener("input", redraw);
  for (const th of document.querySelectorAll("#lines-table th[data-sort]")) {
    th.addEventListener("click", () => {
      const k = th.getAttribute("data-sort");
      if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = k === "label" ? 1 : -1; }
      renderLinesTable();
    });
  }
  renderLinesTable();
}

export function renderLinesTable() {
  const country = document.getElementById("lines-country").value;
  const q = document.getElementById("lines-search").value.trim().toLowerCase();
  let rows = allLines();
  if (country !== "all") rows = rows.filter(r => r.country === country);
  if (q) rows = rows.filter(r => (r.label + " " + r.countryName + " " + (r.note || "")).toLowerCase().includes(q));
  rows = rows.slice().sort((a, b) => {
    const av = a[sortKey] ?? -1, bv = b[sortKey] ?? -1;
    if (typeof av === "string") return av.localeCompare(bv) * sortDir;
    return (av - bv) * sortDir;
  });
  const body = document.getElementById("lines-table-body");
  body.innerHTML = rows.map(r =>
    `<tr><td>${r.label}</td><td>${r.countryName}</td><td class="num">${money(r.amount, r.symbol)}</td><td class="num">${r.share == null ? "—" : r.share.toFixed(1) + "%"}</td><td class="muted">${r.period}</td><td class="muted">${r.source}</td></tr>`).join("");
  document.getElementById("lines-count").textContent = `${rows.length} budget lines · every figure with its source`;
  for (const th of document.querySelectorAll("#lines-table th[data-sort]")) {
    th.setAttribute("aria-sort", th.getAttribute("data-sort") === sortKey ? (sortDir === 1 ? "ascending" : "descending") : "none");
  }
}
