// Steady Ledger — hand-drawn SVG charts. No libraries, no network: every
// chart on the site is built from the numbers in data.js by these two
// functions, so the pictures can never drift away from the figures.

function esc(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Donut: segments [{name, amount, color}]. Drawn as stroked circle arcs
// (stroke-dasharray), with a centre label and a legend underneath.
export function donutChart(segments, opts = {}) {
  const size = opts.size ?? 300;
  const thick = opts.thick ?? 42;
  const r = (size - thick) / 2;
  const c = 2 * Math.PI * r;
  const total = segments.reduce((s, x) => s + x.amount, 0);
  let offset = 0;
  const arcs = segments
    .map((seg) => {
      const frac = seg.amount / total;
      const len = Math.max(frac * c - 2, 0.5);
      const dash = `${len.toFixed(2)} ${(c - len).toFixed(2)}`;
      const rot = (offset / total) * 360 - 90;
      offset += seg.amount;
      return `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${seg.color}" stroke-width="${thick}" stroke-dasharray="${dash}" stroke-dashoffset="${(-rot / 360 * c).toFixed(2)}" transform="rotate(${rot.toFixed(2)} ${size / 2} ${size / 2})"><title>${esc(seg.name)}: ${esc(seg.pct ?? "")}</title></circle>`;
    })
    .join("\n      ");
  const legend = segments
    .map(
      (seg) =>
        `<li><span class="swatch" style="background:${seg.color}"></span><span class="lg-name">${esc(seg.name)}</span><span class="lg-val">${esc(seg.label)}</span></li>`,
    )
    .join("\n      ");
  return `<figure class="chart donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut chart: ${esc(opts.label ?? "spending shares")}">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#eee7d8" stroke-width="${thick}" />
      ${arcs}
      <text x="50%" y="47%" text-anchor="middle" class="donut-centre-big">${esc(opts.centreBig ?? "")}</text>
      <text x="50%" y="57%" text-anchor="middle" class="donut-centre-small">${esc(opts.centreSmall ?? "")}</text>
    </svg>
    <figcaption class="chart-cap">${esc(opts.caption ?? "")}</figcaption>
    <ul class="legend">${legend}</ul>
  </figure>`;
}

// Bars: rows [{label, value, color?}] with a $ formatter; horizontal bars
// scaled to the largest value, each labelled with its value.
export function barChart(rows, opts = {}) {
  const max = Math.max(...rows.map((r) => r.value));
  const fmt = opts.format ?? ((v) => "$" + Math.round(v).toLocaleString("en-US"));
  const bars = rows
    .map((row) => {
      const pct = ((row.value / max) * 100).toFixed(1);
      return `<div class="bar-row">
        <div class="bar-label">${esc(row.label)}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${row.color ?? "#1d4d3b"}"></div></div>
        <div class="bar-value">${esc(fmt(row.value))}</div>
      </div>`;
    })
    .join("\n      ");
  return `<figure class="chart">
    <div class="bar-chart">${bars}</div>
    <figcaption class="chart-cap">${esc(opts.caption ?? "")}</figcaption>
  </figure>`;
}
