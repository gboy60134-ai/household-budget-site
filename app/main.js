// Steady Ledger — the router and the working tools: the budget planner, the
// two savings calculators and the CSV download. Everything runs in the
// browser; no request ever leaves the page.

import { VIEWS, navHtml } from "./views.js";
import { donutChart } from "./charts.js";
import { US_2023, monthly, usd } from "./data.js";

const PLANNER_CATS = [
  { key: "housing", name: "Housing", def: 1400, bucket: "needs" },
  { key: "food", name: "Food", def: 650, bucket: "needs" },
  { key: "transport", name: "Transport", def: 500, bucket: "needs" },
  { key: "health", name: "Healthcare", def: 450, bucket: "needs" },
  { key: "entertainment", name: "Entertainment", def: 350, bucket: "wants" },
  { key: "apparel", name: "Apparel & clothing", def: 120, bucket: "wants" },
  { key: "savings", name: "Savings & debt payoff", def: 1150, bucket: "savings" },
  { key: "other", name: "Everything else", def: 1150, bucket: "wants" },
];

const COLORS = ["#1d4d3b", "#d98e2b", "#2e7d5b", "#4a7fa5", "#b3402e", "#8a6d3b", "#7a9e7e", "#b9b2a4"];

const US_AVG_MONTHLY = {
  housing: monthly(25436), food: monthly(9985), transport: monthly(13174),
  health: monthly(6159), entertainment: monthly(3635), apparel: monthly(2041),
  savings: monthly(9556), other: monthly(6657),
};

const viewEl = document.getElementById("view");
const navEl = document.getElementById("nav");

function num(el, fallback) {
  const v = Number(el?.value);
  return Number.isFinite(v) && v >= 0 ? Math.round(v) : fallback;
}

function render() {
  const hash = location.hash || "#/";
  const path = hash.slice(1).split("?")[0] || "/";
  const view = VIEWS[path] ?? VIEWS["/"];
  navEl.innerHTML = navHtml("#" + path);
  viewEl.innerHTML = view();
  window.scrollTo(0, 0);
  if (path === "/planner") wirePlanner();
  if (path === "/savings") wireSavings();
}

function wireSavings() {
  const efIn = document.getElementById("ef-input");
  const efOut = document.getElementById("ef-out");
  const efCalc = () => {
    const m = num(efIn, 0);
    efOut.textContent = `3-month fund: ${usd(m * 3)} · 6-month fund: ${usd(m * 6)}`;
  };
  document.getElementById("ef-calc").addEventListener("click", efCalc);
  efIn.addEventListener("input", efCalc);

  const goalCalc = () => {
    const goal = num(document.getElementById("goal-amount"), 0);
    const per = num(document.getElementById("goal-monthly"), 0);
    const out = document.getElementById("goal-out");
    if (goal <= 0) { out.textContent = "Set a goal amount above $0."; return; }
    if (per <= 0) { out.textContent = "Set a monthly saving above $0."; return; }
    const months = Math.ceil(goal / per);
    const years = Math.floor(months / 12);
    const rem = months % 12;
    const when = new Date();
    when.setMonth(when.getMonth() + months);
    const whenStr = when.toLocaleDateString("en-US", { month: "long", year: "numeric" });
    out.textContent = `${months} months — about ${years > 0 ? years + " year" + (years > 1 ? "s" : "") + (rem ? " " + rem + " months" : "") : rem + " months"} — reaching ${usd(goal)} around ${whenStr}.`;
  };
  document.getElementById("goal-calc").addEventListener("click", goalCalc);
  document.getElementById("goal-amount").addEventListener("input", goalCalc);
  document.getElementById("goal-monthly").addEventListener("input", goalCalc);
}

function plannerState() {
  const pay = num(document.getElementById("pl-pay"), 0);
  const lines = PLANNER_CATS.map((c) => ({
    ...c,
    amount: num(document.getElementById("pl-" + c.key), 0),
  }));
  return { pay, lines };
}

// The plan is saved in the browser as the user types, so a refresh or a
// return visit restores it. Nothing is sent anywhere — localStorage only.
const PLAN_KEY = "steady-ledger-plan";

function savePlan() {
  try {
    const { pay, lines } = plannerState();
    localStorage.setItem(PLAN_KEY, JSON.stringify({ pay, lines: Object.fromEntries(lines.map((l) => [l.key, l.amount])) }));
  } catch { /* private mode or no storage: the planner still works */ }
}

function loadPlan() {
  try {
    const raw = localStorage.getItem(PLAN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.pay !== "number" || typeof parsed.lines !== "object") return null;
    return parsed;
  } catch { return null; }
}

function refreshPlanner() {
  const { pay, lines } = plannerState();
  const total = lines.reduce((s, l) => s + l.amount, 0);
  const left = pay - total;
  const saved = lines.find((l) => l.key === "savings").amount;
  const needs = lines.filter((l) => l.bucket === "needs").reduce((s, l) => s + l.amount, 0);
  const wants = lines.filter((l) => l.bucket === "wants").reduce((s, l) => s + l.amount, 0);
  const pct = (v) => (pay > 0 ? Math.round((v / pay) * 100) : 0);

  const donut = donutChart(
    lines.filter((l) => l.amount > 0).map((l, i) => ({
      name: l.name, amount: l.amount, color: COLORS[i % COLORS.length],
      label: usd(l.amount) + " / mo",
    })),
    {
      label: "Your planned month",
      centreBig: usd(total),
      centreSmall: "planned per month",
      caption: "Your budget, as you have set it.",
    },
  );
  document.getElementById("pl-donut").innerHTML = donut;

  document.getElementById("pl-totals").innerHTML = `
    <div class="total-row"><span>Take-home pay</span><strong>${usd(pay)}</strong></div>
    <div class="total-row"><span>Planned spending</span><strong>${usd(total)}</strong></div>
    <div class="total-row ${left < 0 ? "over" : ""}"><span>${left < 0 ? "Over budget by" : "Left unplanned"}</span><strong>${usd(Math.abs(left))}</strong></div>
    <div class="total-row"><span>Savings rate</span><strong>${pct(saved)}% of pay</strong></div>`;

  const verdicts = [];
  if (pay <= 0) {
    verdicts.push("Enter your monthly take-home pay to get a verdict.");
  } else {
    if (left < 0) verdicts.push(`⚠ Over budget by ${usd(-left)} a month. The average US household spends ${usd(monthly(US_2023.total))} a month — if your pay is below that, the plan has to be leaner than the national average.`);
    verdicts.push(`Needs ${pct(needs)}% (target 50%) · Wants ${pct(wants)}% (target 30%) · Savings ${pct(saved)}% (target 20%).`);
    if (pct(saved) >= 20) verdicts.push("✓ Savings at or above the 20% rule — the plan is built to last.");
    else if (pct(saved) >= 10) verdicts.push("Savings is below the 20% rule but above 10% — a solid start; every extra $25 a month shortens the road to your emergency fund.");
    else verdicts.push("Savings is under 10% of pay. The 50/30/20 rule aims for 20%; even $50 a month, set aside first, beats saving “what's left”.");
    if (pct(needs) > 60) verdicts.push("Needs are over 60% of pay — usually a housing number. That is the single most powerful line to renegotiate.");
  }
  document.getElementById("pl-verdict").innerHTML = verdicts.map((v) => `<p>${v}</p>`).join("");
  savePlan();
}

function wirePlanner() {
  const rows = document.getElementById("pl-rows");
  rows.innerHTML = PLANNER_CATS.map((c) => `
    <label class="pl-row">${c.name} ($)
      <span class="pl-inputs">
        <input id="pl-${c.key}" type="number" min="0" step="10" value="${c.def}">
        <input id="pl-${c.key}-range" type="range" min="0" max="3000" step="10" value="${c.def}" aria-label="${c.name} slider">
      </span>
    </label>`).join("");
  const sync = (key, value) => {
    document.getElementById("pl-" + key).value = value;
    document.getElementById("pl-" + key + "-range").value = Math.min(value, 3000);
    refreshPlanner();
  };
  for (const c of PLANNER_CATS) {
    document.getElementById("pl-" + c.key).addEventListener("input", (e) => sync(c.key, num(e.target, 0)));
    document.getElementById("pl-" + c.key + "-range").addEventListener("input", (e) => sync(c.key, num(e.target, 0)));
  }
  document.getElementById("pl-pay").addEventListener("input", refreshPlanner);
  document.getElementById("pl-average").addEventListener("click", () => {
    for (const c of PLANNER_CATS) sync(c.key, US_AVG_MONTHLY[c.key]);
  });
  document.getElementById("pl-reset").addEventListener("click", () => {
    for (const c of PLANNER_CATS) sync(c.key, c.def);
  });
  document.getElementById("pl-download").addEventListener("click", () => {
    const { pay, lines } = plannerState();
    const total = lines.reduce((s, l) => s + l.amount, 0);
    const csv = [
      "category,monthly_amount_usd,bucket",
      ...lines.map((l) => `"${l.name}",${l.amount},${l.bucket}`),
      `"Take-home pay",${pay},income`,
      `"Planned total",${total},total`,
      `"Unplanned",${pay - total},remainder`,
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "my-monthly-budget.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  });
  const savedPlan = loadPlan();
  if (savedPlan) {
    document.getElementById("pl-pay").value = savedPlan.pay;
    for (const c of PLANNER_CATS) {
      if (typeof savedPlan.lines[c.key] === "number") sync(c.key, savedPlan.lines[c.key]);
    }
  }
  refreshPlanner();
}

window.addEventListener("hashchange", render);
render();
