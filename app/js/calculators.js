// The Household Ledger — calculators.js
// Five tools that genuinely compute: emergency fund, savings goal, debt
// payoff, housing affordability, and a grocery estimator built on the
// official per-capita food figures in data.js.

import { COUNTRIES, money } from "./data.js";

function num(id, fallback = 0) {
  const el = document.getElementById(id);
  if (!el) return fallback;
  const v = parseFloat(String(el.value).replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) && v >= 0 ? v : fallback;
}

function out(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}

function bind(formId, fn) {
  const f = document.getElementById(formId);
  if (!f) return;
  f.addEventListener("submit", (e) => { e.preventDefault(); fn(); });
  f.addEventListener("input", fn);
  fn();
}

export function initCalculators() {
  bind("emergency-form", emergency);
  bind("savings-form", savings);
  bind("debt-form", debt);
  bind("housing-form", housing);
  bind("grocery-form", grocery);
  const sel = document.getElementById("grocery-country");
  if (sel) sel.addEventListener("change", grocery);
}

function emergency() {
  const essentials = num("emergency-monthly", 2500);
  const months = num("emergency-months", 3);
  const saving = num("emergency-saving", 200);
  const sym = document.getElementById("emergency-currency").value;
  const target = essentials * months;
  const time = saving > 0 ? Math.ceil(target / saving) : Infinity;
  out("emergency-result",
    `<p class="big-number">${money(target, sym)}</p>` +
    `<p class="verdict-line">That is ${months} months of essential spending (${money(essentials, sym)} a month). ` +
    (saving > 0
      ? `Saving ${money(saving, sym)} a month, you get there in <strong>${time} month${time === 1 ? "" : "s"}</strong>${time > 24 ? " — start with one month, then build up; a small fund beats no fund." : "."}`
      : "Type a monthly saving amount to see how long it takes.") +
    `</p><p class="hint">Rule of thumb: 3 months if your income is steady, 6 if it is not. Keep it in an account you can reach in a day.</p>`);
}

function savings() {
  const goal = num("savings-goal", 5000);
  const have = num("savings-have", 500);
  const monthly = num("savings-monthly", 150);
  const rate = num("savings-rate", 4);
  const sym = document.getElementById("savings-currency").value;
  const need = Math.max(0, goal - have);
  let months = 0, balance = have;
  if (need === 0) {
    out("savings-result", `<p class="big-number">Already there</p><p class="verdict-line">You have ${money(have, sym)} saved against a ${money(goal, sym)} goal.</p>`);
    return;
  }
  if (monthly <= 0) {
    out("savings-result", `<p class="big-number">${money(need, sym)} to go</p><p class="verdict-line">Type a monthly contribution to see the date you reach it.</p>`);
    return;
  }
  const r = rate / 100 / 12;
  while (balance < goal && months < 1200) { balance = balance * (1 + r) + monthly; months++; }
  const years = Math.floor(months / 12), rem = months % 12;
  const interest = Math.max(0, balance - have - monthly * months);
  out("savings-result",
    `<p class="big-number">${months >= 1200 ? "Over 100 years" : `${years ? years + " yr " : ""}${rem} mo`}</p>` +
    `<p class="verdict-line">Saving ${money(monthly, sym)} a month at ${rate}% a year, you reach ${money(goal, sym)} in <strong>${months} months</strong>. Interest adds about <strong>${money(interest, sym)}</strong> on the way.</p>` +
    `<p class="hint">Raising the monthly amount by ${money(monthly * 0.1, sym)} cuts roughly a tenth off the wait.</p>`);
}

function debt() {
  const balance = num("debt-balance", 3000);
  const apr = num("debt-apr", 22);
  const pay = num("debt-pay", 150);
  const sym = document.getElementById("debt-currency").value;
  const r = apr / 100 / 12;
  if (pay <= balance * r) {
    out("debt-result", `<p class="big-number">It never clears</p><p class="verdict-line">At ${money(pay, sym)} a month, the payment does not cover the interest (${money(balance * r, sym)} a month at ${apr}% APR). Pay at least ${money(Math.ceil(balance * r) + 1, sym)} a month, or the balance grows.</p>`);
    return;
  }
  let b = balance, months = 0, interest = 0;
  while (b > 0 && months < 1200) { const i = b * r; interest += i; b = b + i - pay; months++; }
  out("debt-result",
    `<p class="big-number">${months} months · ${money(interest, sym)} interest</p>` +
    `<p class="verdict-line">Paying ${money(pay, sym)} a month on ${money(balance, sym)} at ${apr}% APR clears the debt in <strong>${months} months</strong> and costs <strong>${money(interest, sym)}</strong> in interest — ${Math.round(interest / balance * 100)}% on top of what you borrowed.</p>` +
    `<p class="hint">Paying ${money(pay * 1.5, sym)} a month instead would clear it in about ${Math.max(1, Math.round(months / 1.6))} months. Pay the highest-APR debt first.</p>`);
}

function housing() {
  const income = num("housing-income", 5000);
  const rent = num("housing-rent", 1500);
  const sym = document.getElementById("housing-currency").value;
  const pct = income > 0 ? rent / income * 100 : 0;
  const max30 = income * 0.30;
  const verdict = pct <= 30
    ? { tone: "good", text: `At ${pct.toFixed(1)}% of take-home pay, this home is affordable by the 30% rule.` }
    : pct <= 40
      ? { tone: "over", text: `At ${pct.toFixed(1)}% of take-home pay, this home is stretched — the 30% rule allows ${money(max30, sym)}. You have ${money(Math.max(0, income - rent), sym)} left for everything else.` }
      : { tone: "over", text: `At ${pct.toFixed(1)}% of take-home pay, this home is unaffordable by the 30% rule, which allows ${money(max30, sym)}. That leaves ${money(Math.max(0, income - rent), sym)} for food, transport and everything else.` };
  out("housing-result",
    `<p class="big-number">${pct.toFixed(1)}% of income</p>` +
    `<p class="verdict ${verdict.tone}">${verdict.text}</p>` +
    `<p class="hint">The 30% rule: housing (rent or mortgage, plus utilities) should stay under 30% of take-home pay. Lenders often use 28% of gross pay for the same test.</p>`);
}

function grocery() {
  const people = Math.max(1, Math.round(num("grocery-people", 4)));
  const code = document.getElementById("grocery-country").value;
  const c = COUNTRIES[code];
  const foodLine = c.lines.find(l => l.label === "Food") || c.lines.find(l => l.label.startsWith("Food,"));
  let perPerson, note;
  if (code === "us") { perPerson = (foodLine.amount / 12 / 2.5); note = "BLS CE 2023: food $9,985 a year per consumer unit ÷ 12, ÷ 2.5 people"; }
  else if (code === "uk") { perPerson = foodLine.amount * 52 / 12 / 2.4; note = "ONS FYE 2025: food £73.70 a week per household ÷ 2.4 people, × 52 ÷ 12"; }
  else if (code === "in") { perPerson = foodLine.amount; note = "NSSO HCES 2022-23: urban food share 39.2% of MPCE ₹6,459"; }
  else { perPerson = foodLine.amount; note = "BPS Susenas Mar 2024: food Rp 751,789 a month per person"; }
  const monthly = perPerson * people;
  out("grocery-result",
    `<p class="big-number">${money(monthly, c.symbol)} / month</p>` +
    `<p class="verdict-line">For ${people} ${people === 1 ? "person" : "people"} in ${c.name}, the official food figure works out to about <strong>${money(perPerson, c.symbol)} a person a month</strong> — ${money(monthly, c.symbol)} for the household, or ${money(monthly / 4.33, c.symbol)} a week.</p>` +
    `<p class="hint">${note}. Eating out is not in this number; the average US household spends another $3,933 a year on food away from home.</p>`);
}
