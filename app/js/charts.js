// The Household Ledger — charts.js
// Hand-drawn SVG charts, built from the data. No library, no images.

const PALETTE = ["#1d4d3b", "#d98e2b", "#7a9e7e", "#c96f4a", "#4a7a8c", "#8a6d3b", "#5b7a4a", "#a34d2d"];

export function donut(parts, size = 220) {
  // parts: [{ label, value, color }]. Returns an SVG string.
  const total = parts.reduce((s, p) => s + p.value, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r * 0.62;
  let angle = -Math.PI / 2;
  let arcs = "";
  parts.forEach((p, i) => {
    const frac = p.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1), yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0), yi0 = cy + inner * Math.sin(a0);
    arcs += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${p.color || PALETTE[i % PALETTE.length]}"><title>${p.label}: ${(frac * 100).toFixed(1)}%</title></path>`;
    angle = a1;
  });
  const legend = parts.map((p, i) =>
    `<span class="legend-item"><i style="background:${p.color || PALETTE[i % PALETTE.length]}"></i>${p.label} · ${(p.value / total * 100).toFixed(0)}%</span>`).join("");
  return `<svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart: ${parts.map(p => p.label + " " + Math.round(p.value / total * 100) + "%").join(", ")}">${arcs}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-centre-big">100%</text><text x="${cx}" y="${cy + 16}" text-anchor="middle" class="donut-centre-small">of income</text></svg><div class="legend">${legend}</div>`;
}

export function hbars(rows, maxLabel = 34) {
  // rows: [{ label, value, display, color }]. Horizontal bars, scaled to the max.
  const max = Math.max(...rows.map(r => r.value));
  const bars = rows.map((r, i) => {
    const pct = (r.value / max * 100).toFixed(1);
    const short = r.label.length > maxLabel ? r.label.slice(0, maxLabel - 1) + "…" : r.label;
    return `<div class="bar-row"><span class="bar-label">${short}</span><span class="bar-track"><span class="bar-fill" style="width:${pct}%;background:${r.color || PALETTE[i % PALETTE.length]}"></span></span><span class="bar-value">${r.display}</span></div>`;
  }).join("");
  return `<div class="hbars" role="img" aria-label="Bar chart">${bars}</div>`;
}

export function stacked(parts, width = 640) {
  // parts: [{ label, value, color }]. One stacked horizontal bar with a legend.
  const total = parts.reduce((s, p) => s + p.value, 0);
  let x = 0;
  const segs = parts.map((p, i) => {
    const w = p.value / total * width;
    const s = `<rect x="${x.toFixed(1)}" y="0" width="${w.toFixed(1)}" height="34" fill="${p.color || PALETTE[i % PALETTE.length]}"><title>${p.label}: ${(p.value / total * 100).toFixed(1)}%</title></rect>`;
    x += w;
    return s;
  }).join("");
  const legend = parts.map((p, i) =>
    `<span class="legend-item"><i style="background:${p.color || PALETTE[i % PALETTE.length]}"></i>${p.label} · ${(p.value / total * 100).toFixed(1)}%</span>`).join("");
  return `<svg viewBox="0 0 ${width} 34" class="stacked" role="img" aria-label="Stacked bar: ${parts.map(p => p.label + " " + (p.value / total * 100).toFixed(0) + "%").join(", ")}">${segs}</svg><div class="legend">${legend}</div>`;
}
