// The Household Ledger — planner.js
// The budget planner: monthly take-home pay in, a 50/30/20 plan out,
// plus a verdict against your actual spending.

import { money } from "./data.js";

const PRESETS = {
  us: { symbol: "$", label: "United States (USD)" },
  uk: { symbol: "£", label: "United Kingdom (GBP)" },
  in: { symbol: "₹", label: "India (INR)" },
  id: { symbol: "Rp", label: "Indonesia (IDR)" },
};

export function initPlanner() {
  const form = document.getElementById("planner-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runPlanner();
  });
  form.addEventListener("input", () => runPlanner());
  runPlanner();
}

function readNum(id, fallback = 0) {
  const el = document.getElementById(id);
  const v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) && v >= 0 ? v : fallback;
}

function verdict(share, low, high, label) {
  if (share <= high && share >= low) return { text: `${label} is on target.`, tone: "good" };
  if (share > high) return { text: `${label} is ${Math.round(share - high)} points over the top of its band — trim here first.`, tone: "over" };
  return { text: `${label} is ${Math.round(low - share)} points under its band — room to save more.`, tone: "under" };
}

export function runPlanner() {
  const country = document.getElementById("planner-country").value;
  const sym = PRESETS[country].symbol;
  const income = readNum("planner-income", 5000);
  const needsPct = readNum("planner-needs", 50);
  const wantsPct = readNum("planner-wants", 30);
  const savePct = Math.max(0, 100 - needsPct - wantsPct);
  const needs = income * needsPct / 100;
  const wants = income * wantsPct / 100;
  const save = income * savePct / 100;

  const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  set("plan-needs", money(needs, sym));
  set("plan-wants", money(wants, sym));
  set("plan-save", money(save, sym));
  set("plan-save-pct", savePct + "%");
  set("plan-income", money(income, sym));

  // Actual spending, if the household typed any in.
  const actualNeeds = readNum("planner-actual-needs", 0);
  const actualWants = readNum("planner-actual-wants", 0);
  const actualSave = readNum("planner-actual-save", 0);
  const out = document.getElementById("planner-verdict");
  const actualTotal = actualNeeds + actualWants + actualSave;
  if (income > 0 && actualTotal > 0) {
    const nShare = actualNeeds / income * 100;
    const wShare = actualWants / income * 100;
    const sShare = actualSave / income * 100;
    const rows = [
      verdict(nShare, 40, 60, "Needs"),
      verdict(wShare, 20, 40, "Wants"),
      sShare >= 15 ? { text: `Saving ${Math.round(sShare)}% of take-home pay is strong — the 50/30/20 rule asks for 20%.`, tone: "good" }
        : { text: `Saving ${Math.round(sShare)}% is below the 20% the rule asks for — even ${money(income * 0.02, sym)} a month more closes the gap.`, tone: "over" },
    ];
    out.innerHTML = `<p class="verdict-line">Your split: needs <strong>${Math.round(nShare)}%</strong> · wants <strong>${Math.round(wShare)}%</strong> · saving <strong>${Math.round(sShare)}%</strong> of ${money(income, sym)}.</p>` +
      rows.map(r => `<p class="verdict ${r.tone}">${r.text}</p>`).join("") +
      `<p class="verdict-line">Left over each month: <strong>${money(income - actualTotal, sym)}</strong>${income - actualTotal < 0 ? " — you are spending more than you take home." : " — put it to savings before it drifts away."}</p>`;
  } else {
    out.innerHTML = `<p class="verdict-line">Type your actual monthly spending above and the planner will judge your split against the 50/30/20 rule.</p>`;
  }

  // The three bars.
  const bar = (id, pct) => { const el = document.getElementById(id); if (el) el.style.width = Math.min(100, Math.max(0, pct)) + "%"; };
  bar("bar-needs", needsPct);
  bar("bar-wants", wantsPct);
  bar("bar-save", savePct);
}
