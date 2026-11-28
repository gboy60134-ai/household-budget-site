// The Household Ledger — router.js
// Hash routes: #/ home, #/lines, #/planner, #/compare, #/calculators,
// #/wages, #/sources. Every page is reached by a link in the nav.

export const ROUTES = [
  { hash: "#/", id: "page-home", label: "Home", title: "The Household Ledger" },
  { hash: "#/lines", id: "page-lines", label: "Budget lines", title: "Budget lines — The Household Ledger" },
  { hash: "#/planner", id: "page-planner", label: "Planner", title: "Budget planner — The Household Ledger" },
  { hash: "#/compare", id: "page-compare", label: "Compare", title: "Compare your spending — The Household Ledger" },
  { hash: "#/calculators", id: "page-calculators", label: "Calculators", title: "Calculators — The Household Ledger" },
  { hash: "#/wages", id: "page-wages", label: "Wages", title: "Wages & living costs — The Household Ledger" },
  { hash: "#/sources", id: "page-sources", label: "Sources", title: "Sources — The Household Ledger" },
];

export function currentRoute() {
  const hash = location.hash || "#/";
  const route = ROUTES.find(r => r.hash === hash) || ROUTES[0];
  return route;
}

export function showRoute() {
  const route = currentRoute();
  for (const r of ROUTES) {
    const page = document.getElementById(r.id);
    if (page) page.hidden = r.id !== route.id;
  }
  document.title = route.title;
  for (const link of document.querySelectorAll("nav a")) {
    const on = link.getAttribute("href") === route.hash;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}

export function initRouter(onShow) {
  window.addEventListener("hashchange", () => { showRoute(); if (onShow) onShow(currentRoute()); });
  showRoute();
}
