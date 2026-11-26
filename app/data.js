// Steady Ledger — the data behind the site.
// Every figure below is a real published statistic, with its source and year
// recorded in SOURCES. Amounts are in the currency and period the source
// reports them in; the views convert to monthly where that helps a household.

export const US_2023 = {
  label: "United States — average household, 2023",
  source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Survey (CE), 2023",
  total: 77280,
  incomeBeforeTax: 101805,
  categories: [
    { key: "housing", name: "Housing", amount: 25436, share: 32.9, color: "#1d4d3b" },
    { key: "transport", name: "Transport", amount: 13174, share: 17.0, color: "#2e7d5b" },
    { key: "food", name: "Food", amount: 9985, share: 12.9, color: "#d98e2b" },
    { key: "insurance", name: "Insurance & pensions", amount: 9556, share: 12.4, color: "#7a9e7e" },
    { key: "health", name: "Healthcare", amount: 6159, share: 8.0, color: "#4a7fa5" },
    { key: "entertainment", name: "Entertainment", amount: 3635, share: 4.7, color: "#b3402e" },
    { key: "apparel", name: "Apparel & services", amount: 2041, share: 2.6, color: "#8a6d3b" },
    { key: "alcohol", name: "Alcoholic beverages", amount: 637, share: 0.8, color: "#9b8bd4" },
    { key: "other", name: "Everything else", amount: 6657, share: 8.6, color: "#b9b2a4" },
  ],
  housing: {
    shelter: 15499, owned: 8699, rented: 5370, otherLodging: 1430,
    utilities: 4625, operations: 1985, housekeeping: 818, furnishings: 2508,
  },
  food: { atHome: 6053, away: 3933 },
  transport: { gasoline: 2694 },
  trend: [
    { year: 2020, total: 61332, housing: 21417, food: 7310, transport: 9826 },
    { year: 2021, total: 66928, housing: 22624, food: 8289, transport: 10961 },
    { year: 2022, total: 72967, housing: 24298, food: 9343, transport: 12295 },
    { year: 2023, total: 77280, housing: 25436, food: 9985, transport: 13174 },
  ],
};

export const US_INCOME = {
  label: "United States — median household income",
  source: "U.S. Census Bureau, Income, Poverty and Health Insurance Coverage in the United States: 2023",
  median2023: 80610,
  median2022: 77540,
  medianPostTax2023: 69240,
  changePct: 4.0,
};

export const UK_2023 = {
  label: "United Kingdom — average household, financial year ending March 2023",
  source: "Office for National Statistics, Family Spending in the UK: April 2022 to March 2023 (Living Costs and Food Survey)",
  weeklyTotal: 567.70,
  weeklyHousingFuelPower: 105.70,
  weeklyFood: 63.50,
  richestFifth: 857.30,
  poorestFifth: 356.90,
  nominalChangePct: 7,
  realChangePct: -4,
};

export const INDIA_2023 = {
  label: "India — average monthly per-capita consumption, 2022–23",
  source: "National Sample Survey Office (MoSPI), Household Consumption Expenditure Survey 2022–23",
  rural: 3773,
  urban: 6459,
  rural2011: 1430,
  urban2011: 2630,
};

export const RULE_503020 = {
  needs: 50, wants: 30, savings: 20,
  note: "The 50/30/20 rule — 50% of take-home pay to needs, 30% to wants, 20% to savings and debt repayment — popularised by Elizabeth Warren and Amelia Warren Tyagi in “All Your Worth” (2005).",
};

export const SOURCES = [
  {
    id: "bls-ce-2023",
    cite: "U.S. Bureau of Labor Statistics, Consumer Expenditure Survey, 2023 (news release USDL-24-1862, 25 September 2024; BLS Report 1112, December 2024)",
    what: "Average annual household spending $77,280 and every category split on this site; income before taxes $101,805; 2020–2023 trends.",
    url: "https://www.bls.gov/news.release/archives/cesan_09252024.htm",
  },
  {
    id: "census-income-2023",
    cite: "U.S. Census Bureau, Income, Poverty and Health Insurance Coverage in the United States: 2023 (September 2024)",
    what: "Real median household income $80,610 in 2023 (+4.0% on 2022's $77,540); median post-tax income $69,240.",
    url: "https://www.census.gov/newsroom/press-releases/2024/income-poverty-health-insurance-coverage.html",
  },
  {
    id: "ons-family-spending",
    cite: "Office for National Statistics, Family Spending in the UK: April 2022 to March 2023 (released 23 August 2024), Living Costs and Food Survey",
    what: "Average weekly household expenditure £567.70; housing, fuel and power £105.70 a week; food and non-alcoholic drinks £63.50 a week; richest fifth £857.30 vs poorest fifth £356.90 a week.",
    url: "https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/bulletins/familyspendingintheuk/april2022tomarch2023",
  },
  {
    id: "nsso-hces-2022-23",
    cite: "National Sample Survey Office, Ministry of Statistics and Programme Implementation (India), Household Consumption Expenditure Survey 2022–23 (factsheet, 24 February 2024)",
    what: "Average monthly per-capita consumption expenditure ₹3,773 (rural) and ₹6,459 (urban), against ₹1,430 and ₹2,630 in 2011–12.",
    url: "https://www.mospi.gov.in/sites/default/files/press_release/Version_2_press_note_hces2022-23_24022024.pdf",
  },
];

export const MONTHLY_AVERAGE = (() => {
  const m = {};
  for (const c of US_2023.categories) m[c.key] = Math.round(c.amount / 12);
  m.savings = Math.round(US_2023.categories.find((c) => c.key === "insurance").amount / 12);
  return m;
})();

export function usd(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function monthly(annual) {
  return Math.round(annual / 12);
}
