// engine/core/generators.js: sources drawn from data instead of by hand (C-058).
//
// A generator takes parts, [{ label, weight }], and a seed, and returns an SVG source that any style can render.
// The parts are whatever a picture should be built from: a document's sections weighted by length, a budget's lines,
// a survey's answers. Each layout is a geometric construction, written out in pieces/generators/README.md:
//
//   treemap       squarified treemap (Bruls, Huizing & van Wijk 2000): one tile per part, area by weight
//   rosette       polar petals: one petal per part, length by the square root of its weight
//   phyllotaxis   Vogel's sunflower model: discs on the golden angle, consecutive runs coloured by part
//   voronoi       Lloyd-relaxed Voronoi cells, grouped by angle into one region per part, area by weight
//   circlepack    one circle per part, area by weight, placed by a spiral search for the nearest free spot
//   superformula  Gielis's superformula: nested rings with the part count as symmetry, ring width by weight
//   star          an n-fold star rosette, as in girih: nested stars, one layer per part, band width by weight
//   truchet       Smith's quarter-circle Truchet tiles, the grid shared out among the parts in reading order
//
// Everything is deterministic: the same parts, options and seed give the same SVG, byte for byte. Large shapes and
// strong value contrast are kept on purpose; C-030 found that crafts keep those and lose small detail.

import { rng as seeded } from './random.js';

const TAU = Math.PI * 2;
export const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5)); // 137.5078°

// FNV-1a: a string (or number) to a 32-bit seed for random.js's mulberry32 (processes/primitives.md, seeded-random)
export function seedOf(x) {
  if (typeof x === 'number' && Number.isFinite(x)) return (x >>> 0) || 1;
  let h = 2166136261;
  for (const ch of String(x)) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 0) || 1;
}
export const rng = (seed) => seeded(seedOf(seed));

// [dark, mid, light, accent, ground]: three values of one hue, an accent across the wheel, and a pale ground
export const PALETTES = {
  indigo: ['#1f2d66', '#3f63a8', '#9fb7dd', '#d98c2b', '#f3efe6'],
  madder: ['#5a1d1a', '#a8392c', '#e7a37c', '#2f6b5c', '#f5eee4'],
  forest: ['#2c3b2a', '#5f7f3f', '#b9cf8a', '#c2552d', '#f2f0e4'],
  plum: ['#3b2257', '#7a4c9e', '#c9b3e0', '#e0a32e', '#f4f0ea'],
  teal: ['#14424a', '#2f8a8a', '#a7d8cf', '#d4552b', '#eef3ef'],
  slate: ['#20232b', '#4b5d7a', '#a9b9cf', '#e3b23c', '#f1f1ee'],
  wine: ['#4a1c2c', '#8f2f4f', '#df9bb0', '#3a6a8a', '#f6efef'],
  harbour: ['#2b3440', '#5b7c8f', '#b8d0db', '#c7782b', '#f1f4f4'],
  ochre: ['#3d2a14', '#9a6a2b', '#e8c98d', '#2f6d8a', '#f6f1e6'],
  moss: ['#1d3a2a', '#3f7f55', '#a8d4b4', '#b8453a', '#f0f4ee'],
  umber: ['#33251f', '#7a5a48', '#d4bfae', '#476e8c', '#f5f0ea'],
};
export const PALETTE_NAMES = Object.keys(PALETTES);
const HEX = /^#[0-9a-f]{6}$/i;
export function paletteOf(p, seed) {
  if (Array.isArray(p)) {
    if (p.length !== 5 || !p.every((c) => HEX.test(c))) throw new Error('A palette is five #rrggbb colours: dark, mid, light, accent, ground.');
    return p;
  }
  if (p == null) return PALETTES[PALETTE_NAMES[seedOf(seed) % PALETTE_NAMES.length]];
  if (!PALETTES[p]) throw new Error(`Unknown palette "${p}". Palettes: ${PALETTE_NAMES.join(', ')}, or five #rrggbb colours.`);
  return PALETTES[p];
}
// neighbours differ in value, so a craft that keeps only tones still separates them
const TONES = [0, 1, 2, 1, 0, 2];
const tone = (pal, i) => pal[TONES[i % TONES.length]];

const f = (x) => +x.toFixed(2);
export function partsOf(items) {
  if (!Array.isArray(items) || !items.length) throw new Error('Give parts as a non-empty list of { label, weight }.');
  const ps = items.map((it, i) => ({ label: String(it.label ?? `part ${i + 1}`), weight: Number(it.weight), i }));
  const bad = ps.find((p) => !(p.weight > 0) || !Number.isFinite(p.weight));
  if (bad) throw new Error(`Every part needs a positive weight; "${bad.label}" has ${items[bad.i].weight}.`);
  const total = ps.reduce((a, p) => a + p.weight, 0);
  return ps.map((p) => ({ ...p, share: p.weight / total }));
}

function frame(o, pal) {
  if (o.frame === 'border') {
    const m = o.margin * 0.45;
    return `<rect x="${f(m)}" y="${f(m)}" width="${f(o.width - 2 * m)}" height="${f(o.height - 2 * m)}" fill="none" stroke="${pal[0]}" stroke-width="${f(m * 0.35)}"/>` +
      `<rect x="${f(m * 1.6)}" y="${f(m * 1.6)}" width="${f(o.width - 3.2 * m)}" height="${f(o.height - 3.2 * m)}" fill="none" stroke="${pal[3]}" stroke-width="${f(m * 0.12)}"/>`;
  }
  return '';
}
const wrap = (o, pal, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${o.width} ${o.height}" width="${o.width}" height="${o.height}">` +
  `<rect width="${o.width}" height="${o.height}" fill="${pal[4]}"/>${body}${frame(o, pal)}</svg>`;

// ---------------------------------------------------------------- treemap
// Squarified layout: lay parts along the shorter side while the row's worst aspect ratio improves.
export function squarify(values, x, y, w, h) {
  const total = values.reduce((a, v) => a + v.value, 0), scale = (w * h) / total, out = [];
  let rest = values.map((v) => ({ ...v, area: v.value * scale }));
  while (rest.length) {
    const side = Math.min(w, h);
    const worst = (row) => {
      const s = row.reduce((a, q) => a + q.area, 0), mx = Math.max(...row.map((q) => q.area)), mn = Math.min(...row.map((q) => q.area));
      return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn));
    };
    let row = [rest[0]], k = 1;
    while (k < rest.length && worst([...row, rest[k]]) <= worst(row)) row = [...row, rest[k++]];
    const s = row.reduce((a, q) => a + q.area, 0), thick = s / side;
    let off = 0;
    for (const q of row) {
      const len = q.area / thick;
      out.push(w >= h ? { ...q, x, y: y + off, w: thick, h: len } : { ...q, x: x + off, y, w: len, h: thick });
      off += len;
    }
    if (w >= h) { x += thick; w -= thick; } else { y += thick; h -= thick; }
    rest = rest.slice(k);
  }
  return out;
}
function treemap(parts, o, pal, r) {
  const tiles = squarify([...parts].sort((a, b) => b.weight - a.weight).map((p) => ({ ...p, value: p.weight })),
    o.margin, o.margin, o.width - 2 * o.margin, o.height - 2 * o.margin);
  const g = o.gap / 2, shift = Math.floor(r() * 3);
  return tiles.map((t) => {
    const x = t.x + g, y = t.y + g, w = Math.max(1, t.w - 2 * g), h = Math.max(1, t.h - 2 * g);
    const cx = x + w / 2, cy = y + h / 2, s = Math.min(w, h), kind = Math.floor(r() * 4);
    const mark = s < 36 ? '' :
      kind === 0 ? `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(s * 0.28)}" fill="${pal[3]}"/>` :
      kind === 1 ? `<rect x="${f(cx - s * 0.22)}" y="${f(cy - s * 0.22)}" width="${f(s * 0.44)}" height="${f(s * 0.44)}" transform="rotate(45 ${f(cx)} ${f(cy)})" fill="${pal[4]}"/>` :
      kind === 2 ? `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(s * 0.3)}" fill="none" stroke="${pal[4]}" stroke-width="${f(s * 0.07)}"/>` :
      `<path d="M${f(cx - s * 0.3)} ${f(cy + s * 0.2)}L${f(cx)} ${f(cy - s * 0.28)}L${f(cx + s * 0.3)} ${f(cy + s * 0.2)}Z" fill="${pal[3]}"/>`;
    // a tile over a fifth of the picture never takes the light value: a craft that renders light as its ground
    // (parchin-kari's white marble) would make it vanish into the ground (C-058, the recommended-reading note)
    const fill = t.share > 0.2 && tone(pal, t.i + shift) === pal[2] ? pal[(t.i + shift) % 2] : tone(pal, t.i + shift);
    return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(6, s / 8))}" fill="${fill}"/>${mark}`;
  }).join('');
}

// ---------------------------------------------------------------- rosette
function rosette(parts, o, pal, r) {
  const ps = parts.slice(0, 24), n = ps.length, cx = o.width / 2, cy = o.height / 2;
  const R = Math.min(o.width, o.height) / 2 - o.margin, max = Math.max(...ps.map((p) => p.weight)), rot = r() * 360;
  const hub = R * 0.2, wid = Math.max(R * 0.1, Math.min(R * 0.42, (TAU * R * 0.55) / Math.max(n, 3)));
  const petals = ps.map((p, i) => {
    const len = (R - hub) * (0.45 + 0.55 * Math.sqrt(p.weight / max)) - wid * 0.25;
    return `<g transform="rotate(${f(rot + (360 * i) / n)} ${f(cx)} ${f(cy)})">` +
      `<ellipse cx="${f(cx)}" cy="${f(cy - hub - len / 2)}" rx="${f(wid / 2)}" ry="${f(len / 2)}" fill="${tone(pal, i)}"/>` +
      `<circle cx="${f(cx)}" cy="${f(cy - hub - len - wid * 0.32)}" r="${f(wid * 0.2)}" fill="${pal[3]}"/></g>`;
  }).join('');
  return petals + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(hub)}" fill="${pal[3]}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(hub * 0.48)}" fill="${pal[4]}"/>`;
}

// ---------------------------------------------------------------- phyllotaxis
// Vogel (1979): the k-th floret sits at radius c·√k and angle k·137.508°, which packs discs evenly.
function phyllotaxis(parts, o, pal, r) {
  const N = o.count, cx = o.width / 2, cy = o.height / 2, R = Math.min(o.width, o.height) / 2 - o.margin, c = R / Math.sqrt(N);
  const rot = r() * TAU, bounds = [];
  let acc = 0;
  for (const p of parts) { acc += p.share; bounds.push(Math.round(acc * N)); }
  let part = 0, out = '';
  for (let k = 1; k <= N; k++) {
    while (part < parts.length - 1 && k > bounds[part]) part++;
    const rad = c * Math.sqrt(k), a = rot + k * GOLDEN_ANGLE, x = cx + rad * Math.cos(a), y = cy + rad * Math.sin(a);
    const size = c * (0.42 + 0.16 * Math.sqrt(k / N));
    const fill = k % 13 === 0 ? pal[3] : tone(pal, part);
    out += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(size)}" fill="${fill}"/>`;
  }
  return out;
}

// ---------------------------------------------------------------- voronoi
// Cells by half-plane clipping (Sutherland–Hodgman against each perpendicular bisector), relaxed by Lloyd's method
// (each site moved to its cell's centroid), then grouped by angle round the centre into one region per part.
function clip(poly, px, py, qx, qy) {
  const mx = (px + qx) / 2, my = (py + qy) / 2, dx = qx - px, dy = qy - py, inside = (v) => (v[0] - mx) * dx + (v[1] - my) * dy <= 0;
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length], ia = inside(a), ib = inside(b);
    if (ia) out.push(a);
    if (ia !== ib) {
      const da = (a[0] - mx) * dx + (a[1] - my) * dy, db = (b[0] - mx) * dx + (b[1] - my) * dy, t = da / (da - db);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  }
  return out;
}
export function voronoiCells(sites, x0, y0, x1, y1) {
  return sites.map(([px, py], i) => {
    let poly = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
    for (let j = 0; j < sites.length && poly.length; j++) if (j !== i) poly = clip(poly, px, py, sites[j][0], sites[j][1]);
    return poly;
  });
}
function centroid(poly) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length], k = x1 * y2 - x2 * y1;
    a += k; cx += (x1 + x2) * k; cy += (y1 + y2) * k;
  }
  return a ? [cx / (3 * a), cy / (3 * a)] : poly[0];
}
function voronoi(parts, o, pal, r) {
  const x0 = o.margin, y0 = o.margin, x1 = o.width - o.margin, y1 = o.height - o.margin, N = Math.max(o.count, parts.length * 3);
  let sites = Array.from({ length: N }, () => [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)]);
  let cells;
  for (let it = 0; it <= o.relax; it++) {
    cells = voronoiCells(sites, x0, y0, x1, y1);
    if (it < o.relax) sites = cells.map((c, i) => (c.length ? centroid(c) : sites[i]));
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, rot = r() * TAU;
  const order = sites.map((s, i) => ({ i, a: (Math.atan2(s[1] - cy, s[0] - cx) - rot + 2 * TAU) % TAU })).sort((a, b) => a.a - b.a);
  const owner = new Array(N);
  let acc = 0, k = 0;
  parts.forEach((p, pi) => { acc += p.share; const end = pi === parts.length - 1 ? N : Math.round(acc * N); for (; k < end; k++) owner[order[k].i] = pi; });
  const accent = Math.floor(r() * N);
  return cells.map((c, i) => c.length < 3 ? '' :
    `<path d="M${c.map((v) => `${f(v[0])} ${f(v[1])}`).join('L')}Z" fill="${i === accent ? pal[3] : tone(pal, owner[i])}" stroke="${pal[4]}" stroke-width="${f(o.gap)}" stroke-linejoin="round"/>`).join('');
}

// ---------------------------------------------------------------- circle packing
// Largest first; each circle goes to the first free spot on an outward spiral, then the cluster is fitted to the frame.
export function packCircles(parts, r, gap = 0) {
  const ps = [...parts].sort((a, b) => b.weight - a.weight), placed = [];
  for (const p of ps) {
    const rad = Math.sqrt(p.share);
    if (!placed.length) { placed.push({ ...p, x: 0, y: 0, rad }); continue; }
    const a0 = r() * TAU;
    let spot = null;
    for (let d = 0; !spot && d < 40; d += 0.01) {
      for (let s = 0; s < 72; s++) {
        const a = a0 + (s / 72) * TAU, x = d * Math.cos(a), y = d * Math.sin(a);
        if (placed.every((q) => Math.hypot(q.x - x, q.y - y) >= q.rad + rad + gap)) { spot = { x, y }; break; }
      }
    }
    placed.push({ ...p, ...spot, rad });
  }
  return placed;
}
function circlepack(parts, o, pal, r) {
  const placed = packCircles(parts, r, o.gap / 300);
  const minX = Math.min(...placed.map((c) => c.x - c.rad)), maxX = Math.max(...placed.map((c) => c.x + c.rad));
  const minY = Math.min(...placed.map((c) => c.y - c.rad)), maxY = Math.max(...placed.map((c) => c.y + c.rad));
  const W = o.width - 2 * o.margin, H = o.height - 2 * o.margin, k = Math.min(W / (maxX - minX), H / (maxY - minY));
  const ox = o.margin + (W - k * (maxX - minX)) / 2 - k * minX, oy = o.margin + (H - k * (maxY - minY)) / 2 - k * minY;
  return placed.map((c) => {
    const x = ox + k * c.x, y = oy + k * c.y, R = k * c.rad;
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R)}" fill="${tone(pal, c.i)}"/>` +
      (R > 30 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.62)}" fill="none" stroke="${pal[4]}" stroke-width="${f(R * 0.06)}"/>` +
        `<circle cx="${f(x)}" cy="${f(y)}" r="${f(R * 0.2)}" fill="${pal[3]}"/>` : '');
  }).join('');
}

// ---------------------------------------------------------------- superformula
// Gielis (2003): r(φ) = (|cos(mφ/4)/a|^n2 + |sin(mφ/4)/b|^n3)^(-1/n1), with m the number of parts.
export function superformula(phi, m, n1, n2, n3, a = 1, b = 1) {
  const t = (m * phi) / 4;
  return Math.pow(Math.pow(Math.abs(Math.cos(t) / a), n2) + Math.pow(Math.abs(Math.sin(t) / b), n3), -1 / n1);
}
function superformulaGen(parts, o, pal, r) {
  const m = Math.max(3, Math.min(16, parts.length)), n1 = 0.6 + r() * 2.2, n2 = 0.8 + r() * 2.6, n3 = n2 * (0.8 + r() * 0.4);
  const cx = o.width / 2, cy = o.height / 2, R = Math.min(o.width, o.height) / 2 - o.margin, S = 720, rot = r() * TAU;
  const raw = Array.from({ length: S }, (_, s) => superformula((s / S) * TAU, m, n1, n2, n3)).map((v) => (Number.isFinite(v) ? v : 0));
  const max = Math.max(...raw) || 1;
  const ring = (scale) => `M${raw.map((v, s) => { const a = rot + (s / S) * TAU, rr = R * scale * (v / max); return `${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`; }).join('L')}Z`;
  let scale = 1, out = '';
  parts.forEach((p, i) => { out += `<path d="${ring(scale)}" fill="${tone(pal, i)}"/>`; scale -= p.share * 0.86; });
  return out + `<path d="${ring(0.12)}" fill="${pal[3]}"/>`;
}

// ---------------------------------------------------------------- star rosette
// A {n/k} star has inner radius cos(πk/n)/cos(π(k−1)/n) of its outer radius; layers alternate by π/n, as in girih.
export const starInner = (n, k) => Math.cos((Math.PI * k) / n) / Math.cos((Math.PI * (k - 1)) / n);
function star(parts, o, pal, r) {
  const n = Math.max(5, Math.min(16, parts.length * 2)), k = n >= 8 ? 3 : 2, rho = starInner(n, k);
  const cx = o.width / 2, cy = o.height / 2, R = Math.min(o.width, o.height) / 2 - o.margin, rot = r() * TAU;
  const poly = (Rs, turn) => `M${Array.from({ length: 2 * n }, (_, j) => {
    const a = rot + turn + (j * Math.PI) / n, rr = j % 2 ? Rs * rho : Rs;
    return `${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
  }).join('L')}Z`;
  let scale = 1, out = `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 1.02)}" fill="none" stroke="${pal[0]}" stroke-width="${f(R * 0.015)}"/>`;
  parts.forEach((p, i) => { out += `<path d="${poly(R * scale, i % 2 ? Math.PI / n : 0)}" fill="${tone(pal, i)}"/>`; scale -= p.share * 0.84; });
  const dots = Array.from({ length: n }, (_, j) => { const a = rot + (j * TAU) / n; return `<circle cx="${f(cx + R * 1.1 * Math.cos(a))}" cy="${f(cy + R * 1.1 * Math.sin(a))}" r="${f(R * 0.035)}" fill="${pal[3]}"/>`; }).join('');
  return out + dots + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 0.08)}" fill="${pal[3]}"/>`;
}

// ---------------------------------------------------------------- truchet
// Smith (1987): each square holds two quarter-circle arcs joining edge midpoints, turned one of two ways at random;
// the arcs join across tiles into continuous paths. The cells are shared out among the parts in reading order.
function truchet(parts, o, pal, r) {
  const W = o.width - 2 * o.margin, H = o.height - 2 * o.margin, cell = Math.max(24, Math.sqrt((W * H) / o.count));
  const cols = Math.max(2, Math.round(W / cell)), rows = Math.max(2, Math.round(H / cell)), cw = W / cols, ch = H / rows, N = cols * rows;
  const owner = new Array(N);
  let acc = 0, k = 0;
  parts.forEach((p, pi) => { acc += p.share; const end = pi === parts.length - 1 ? N : Math.round(acc * N); for (; k < end; k++) owner[k] = pi; });
  let bg = '', arcs = '';
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = o.margin + i * cw, y = o.margin + j * ch, pi = owner[j * cols + i], flip = r() < 0.5;
    bg += `<rect x="${f(x)}" y="${f(y)}" width="${f(cw + 0.5)}" height="${f(ch + 0.5)}" fill="${pi % 2 ? pal[2] : pal[4]}"/>`;
    const rx = cw / 2, ry = ch / 2, sw = Math.min(cw, ch) * 0.3, c = tone(pal, pi + 1) === pal[2] ? pal[0] : tone(pal, pi + 1);
    const d = flip
      ? `M${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x + cw)} ${f(y + ry)}M${f(x)} ${f(y + ry)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x + rx)} ${f(y + ch)}`
      : `M${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x)} ${f(y + ry)}M${f(x + cw)} ${f(y + ry)}A${f(rx)} ${f(ry)} 0 0 0 ${f(x + rx)} ${f(y + ch)}`;
    arcs += `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(sw)}" stroke-linecap="butt"/>`;
  }
  return bg + arcs;
}

export const GENERATORS = {
  treemap: { about: 'Squarified treemap: one tile per part, area by weight, a mark in each tile.', defaults: { gap: 14 }, make: treemap },
  rosette: { about: 'Polar petals: one petal per part, length by the square root of its weight.', defaults: {}, make: rosette },
  phyllotaxis: { about: "Vogel's sunflower model: discs on the golden angle, consecutive runs coloured by part.", defaults: { count: 160 }, make: phyllotaxis },
  voronoi: { about: 'Lloyd-relaxed Voronoi cells grouped by angle into one region per part, area by weight.', defaults: { count: 90, relax: 2, gap: 5 }, make: voronoi },
  circlepack: { about: 'One circle per part, area by weight, packed by a spiral search.', defaults: { gap: 8 }, make: circlepack },
  superformula: { about: "Gielis's superformula: nested rings, the part count as symmetry, ring width by weight.", defaults: {}, make: superformulaGen },
  star: { about: 'An n-fold star rosette as in girih: nested stars, one layer per part, band width by weight.', defaults: {}, make: star },
  truchet: { about: "Smith's quarter-circle Truchet tiles, the grid shared out among the parts in reading order.", defaults: { count: 96 }, make: truchet },
};
export const GENERATOR_NAMES = Object.keys(GENERATORS);
export const COMMON_DEFAULTS = { width: 1100, height: 770, margin: 24, frame: 'none' };

// generate(name, items, opts) -> { svg, recipe }; opts: width, height, margin, frame ('none' | 'border'), palette
// (a name or five colours), seed (number or string), and the generator's own (gap, count, relax).
export function generate(name, items, given = {}) {
  const opts = Object.fromEntries(Object.entries(given).filter(([, v]) => v !== undefined && v !== null));
  const g = GENERATORS[name];
  if (!g) throw new Error(`Unknown generator "${name}". Generators: ${GENERATOR_NAMES.join(', ')}.`);
  const parts = partsOf(items), seed = opts.seed ?? parts.map((p) => p.label).join('|');
  const o = { ...COMMON_DEFAULTS, ...g.defaults, ...opts };
  for (const k of ['width', 'height']) if (!(o[k] >= 16 && o[k] <= 4096)) throw new Error(`${k} must be 16 to 4096.`);
  if (!['none', 'border'].includes(o.frame)) throw new Error('frame is "none" or "border".');
  const pal = paletteOf(opts.palette, seed);
  const svg = wrap(o, pal, g.make(parts, o, pal, rng(seed)));
  return { svg, recipe: { generator: name, seed: typeof seed === 'number' ? seed : String(seed), palette: pal, ...Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'palette' && k !== 'seed')), parts: parts.map((p) => ({ label: p.label, weight: p.weight })) } };
}
