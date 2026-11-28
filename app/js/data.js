// The Household Ledger — data.js
// Every figure is an official statistic, cited with source and year.
// Currencies are never converted: each country is shown in its own money.
// India "derived" rupee amounts are share x MPCE from the same release.

export const COUNTRIES = {
  us: {
    name: "United States",
    currency: "USD",
    symbol: "$",
    period: "per year, per consumer unit",
    source: "U.S. Bureau of Labor Statistics, Consumer Expenditure Survey 2023",
    sourceShort: "BLS CE 2023",
    total: 77280,
    lines: [
      { label: "Housing", amount: 25436, share: 32.9, note: "Shelter, utilities, furnishings and upkeep" },
      { label: "Transportation", amount: 13174, share: 17.0, note: "Vehicles, fuel, insurance, public transport" },
      { label: "Food", amount: 9985, share: 12.9, note: "At home $6,053; away from home $3,933" },
      { label: "Personal insurance & pensions", amount: 9556, share: 12.4, note: "Life insurance, Social Security, retirement" },
      { label: "Healthcare", amount: 6159, share: 8.0, note: "Insurance, services, drugs and supplies" },
      { label: "Entertainment", amount: 3635, share: 4.7, note: "Fees, admissions, audio-visual, pets and toys" },
      { label: "Apparel & services", amount: 2041, share: 2.6, note: "Clothing, footwear, laundry and repairs" },
      { label: "Household furnishings & equipment", amount: 2508, share: 3.2, note: "Furniture, appliances, tools" },
      { label: "Alcoholic beverages", amount: 637, share: 0.8, note: "At home and away from home" },
      { label: "Shelter", amount: 15499, share: 20.1, note: "Owned dwellings $8,699; rented dwellings $5,370" },
      { label: "Vehicle purchases (net)", amount: 5539, share: 7.2, note: "New and used cars and trucks, net outlay" },
      { label: "Other vehicle expenses", amount: 3845, share: 5.0, note: "Finance charges, maintenance, insurance" },
      { label: "Gasoline & motor fuel", amount: 2694, share: 3.5, note: "Gasoline and other motor fuel" },
      { label: "Public & other transportation", amount: 1096, share: 1.4, note: "Airline fares, trains, buses, taxis" },
    ],
  },
  uk: {
    name: "United Kingdom",
    currency: "GBP",
    symbol: "£",
    period: "per week, per household",
    source: "Office for National Statistics, Family Spending in the UK, FYE 2025 (Living Costs and Food Survey)",
    sourceShort: "ONS FYE 2025",
    total: 676.60,
    lines: [
      { label: "Housing (net), fuel & power", amount: 118.40, share: 17.5, note: "Rent, fuel and power, net of housing benefit" },
      { label: "Transport", amount: 96.40, share: 14.2, note: "Buying and running vehicles, fares" },
      { label: "Other expenditure items", amount: 94.10, share: 13.9, note: "Includes mortgage interest and Council Tax" },
      { label: "Recreation & culture", amount: 82.10, share: 12.1, note: "Hobbies, holidays, books, sport" },
      { label: "Food & non-alcoholic drinks", amount: 73.70, share: 10.9, note: "Groceries and soft drinks at home" },
      { label: "Miscellaneous goods & services", amount: 49.80, share: 7.4, note: "Personal care, insurance, other services" },
      { label: "Restaurants & hotels", amount: 49.20, share: 7.3, note: "Eating out, takeaways, stays" },
      { label: "Household goods & services", amount: 40.60, share: 6.0, note: "Furniture, appliances, cleaning" },
      { label: "Communication", amount: 22.40, share: 3.3, note: "Phones, internet, postal services" },
      { label: "Clothing & footwear", amount: 18.00, share: 2.7, note: "Clothes, shoes, repairs" },
      { label: "Health", amount: 11.90, share: 1.8, note: "Medicines, dental and optical" },
      { label: "Alcoholic drink, tobacco & narcotics", amount: 11.30, share: 1.7, note: "As classified by ONS (COICOP 02)" },
      { label: "Education", amount: 8.70, share: 1.3, note: "Fees, books and materials" },
    ],
  },
  in: {
    name: "India",
    currency: "INR",
    symbol: "₹",
    period: "per month, per person (MPCE)",
    source: "National Sample Survey Office (NSSO), Household Consumption Expenditure Survey 2022-23, Ministry of Statistics and Programme Implementation",
    sourceShort: "NSSO HCES 2022-23",
    total: 6459,
    totalRural: 3773,
    lines: [
      { label: "All spending, urban", amount: 6459, share: 100, note: "Average monthly per capita expenditure, urban India" },
      { label: "All spending, rural", amount: 3773, share: 100, note: "Average monthly per capita expenditure, rural India" },
      { label: "Food, urban (39.2%)", amount: 2532, share: 39.2, note: "Derived: 39.2% of urban MPCE" },
      { label: "Food, rural (46.4%)", amount: 1751, share: 46.4, note: "Derived: 46.4% of rural MPCE; first time below half" },
      { label: "Beverages & processed food, urban", amount: 687, share: 10.64, note: "Derived: 10.64% of urban MPCE; largest food group" },
      { label: "Conveyance, urban", amount: 555, share: 8.59, note: "Derived: 8.59% of urban MPCE" },
      { label: "Milk & milk products, urban", amount: 466, share: 7.22, note: "Derived: 7.22% of urban MPCE" },
      { label: "Durable goods, urban", amount: 463, share: 7.17, note: "Derived: 7.17% of urban MPCE" },
      { label: "Beverages & processed food, rural", amount: 363, share: 9.62, note: "Derived: 9.62% of rural MPCE; largest food group" },
      { label: "Toilet articles & consumables, urban", amount: 322, share: 4.98, note: "Derived: 4.98% of urban MPCE" },
      { label: "Milk & milk products, rural", amount: 314, share: 8.33, note: "Derived: 8.33% of rural MPCE" },
      { label: "Cereals, pulses, salt & sugar, rural", amount: 296, share: 7.85, note: "Derived: 7.85% of rural MPCE; cereals under 5% now" },
      { label: "Conveyance, rural", amount: 285, share: 7.55, note: "Derived: 7.55% of rural MPCE" },
      { label: "Durable goods, rural", amount: 260, share: 6.89, note: "Derived: 6.89% of rural MPCE" },
      { label: "Fruits, urban", amount: 246, share: 3.81, note: "Derived: 3.81% of urban MPCE" },
      { label: "Vegetables, urban", amount: 245, share: 3.8, note: "Derived: 3.8% of urban MPCE" },
      { label: "Vegetables, rural", amount: 203, share: 5.38, note: "Derived: 5.38% of rural MPCE" },
      { label: "Toilet articles & consumables, rural", amount: 193, share: 5.12, note: "Derived: 5.12% of rural MPCE" },
    ],
    fractiles: { bottom5rural: 1373, bottom5urban: 2001 },
  },
  id: {
    name: "Indonesia",
    currency: "IDR",
    symbol: "Rp",
    period: "per month, per person",
    source: "Statistics Indonesia (BPS), National Socio-Economic Survey (Susenas), March 2024",
    sourceShort: "BPS Susenas Mar 2024",
    total: 1500556,
    lines: [
      { label: "All spending", amount: 1500556, share: 100, note: "Average monthly per capita expenditure" },
      { label: "Food", amount: 751789, share: 50.1, note: "Half of all spending goes to food" },
      { label: "Housing", amount: 391751, share: 26.1, note: "Rent, utilities and upkeep" },
      { label: "Non-basic needs", amount: 281988, share: 18.8, note: "Everything beyond food, housing and transport" },
      { label: "Transport", amount: 75028, share: 5.0, note: "Fuel, fares and vehicle costs" },
      { label: "Jakarta average, 2025", amount: 2960000, share: null, note: "BPS Jakarta: about Rp 2.96m per person a month" },
      { label: "Jakarta food, 2025", amount: 1150000, share: null, note: "BPS Jakarta: food about Rp 1.15m of the total" },
      { label: "Jakarta non-food, 2025", amount: 1810000, share: null, note: "BPS Jakarta: non-food about Rp 1.81m of the total" },
      { label: "Poverty line, Mar 2025", amount: 609160, share: null, note: "BPS: food Rp 454,299 + non-food Rp 154,861" },
      { label: "Poverty line, Sep 2025", amount: 641443, share: null, note: "BPS: food Rp 478,955 (74.7%) + non-food Rp 162,488" },
      { label: "UMP Jakarta 2025", amount: 5396761, share: null, note: "Provincial minimum wage, +6.5% on 2024 (Permenaker 16/2024)" },
      { label: "UMP Aceh 2025", amount: 3685616, share: null, note: "Provincial minimum wage 2025" },
      { label: "UMP Papua 2025", amount: 4285850, share: null, note: "Provincial minimum wage 2025" },
      { label: "UMP Bali 2025", amount: 2996560, share: null, note: "Provincial minimum wage 2025" },
      { label: "UMP Jawa Barat 2025", amount: 2191238, share: null, note: "Provincial minimum wage 2025" },
      { label: "UMP Jawa Tengah 2025", amount: 2169349, share: null, note: "Provincial minimum wage 2025; lowest in Indonesia" },
    ],
  },
};

// The 50/30/20 rule, as a worked example on a $5,000 monthly income.
export const RULE_503020 = [
  { label: "Needs", pct: 50, amount: 2500, examples: "Rent, groceries, utilities, transport, insurance, minimum debt payments" },
  { label: "Wants", pct: 30, amount: 1500, examples: "Eating out, streaming, holidays, new clothes, hobbies" },
  { label: "Savings & extra debt", pct: 20, amount: 1000, examples: "Emergency fund, retirement, extra loan payments" },
];

export function money(n, symbol) {
  if (n == null) return "—";
  const rounded = Math.round(n * 100) / 100;
  return symbol + rounded.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function allLines() {
  const rows = [];
  for (const [code, c] of Object.entries(COUNTRIES)) {
    for (const line of c.lines) {
      rows.push({ country: code, countryName: c.name, symbol: c.symbol, period: c.period, source: c.sourceShort, ...line });
    }
  }
  return rows;
}
