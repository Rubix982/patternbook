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
  if (o.frame === 'circle') {
    const R = Math.min(o.width, o.height) / 2 - o.margin * 0.4;
    return `<circle cx="${f(o.width / 2)}" cy="${f(o.height / 2)}" r="${f(R)}" fill="none" stroke="${pal[0]}" stroke-width="${f(o.margin * 0.3)}"/>`;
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
  // the ring of dots sits at 1.1 R, so R leaves room for it inside the frame (a profile picture's circle, C-059)
  const cx = o.width / 2, cy = o.height / 2, R = (Math.min(o.width, o.height) / 2 - o.margin) / 1.14, rot = r() * TAU;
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

// ================================================================ curves (C-059)
// Smooth, moving shapes for the two classes: backgrounds (full-bleed: waves, flowfield, contours, ripples) and profile
// pictures (one centred figure: harmonograph, spirograph, swirl, agate). Filled bands carry the data as area wherever
// the construction allows; strokes are kept thick, since crafts lose thin lines (C-030).

// Catmull-Rom through the points, as cubic Béziers: a smooth path, open or closed.
export function smoothPath(pts, closed = false) {
  const n = pts.length;
  if (n < 2) return '';
  if (n < 3) return `M${f(pts[0][0])} ${f(pts[0][1])}L${f(pts[1][0])} ${f(pts[1][1])}${closed ? 'Z' : ''}`;
  const P = (i) => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0, last = closed ? n : n - 1; i < last; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d + (closed ? 'Z' : '');
}

// A scalar field sampled on a grid one cell wider than the frame on every side, the outer ring set far below any level,
// so every level line closes inside the grid.
export function sampleField(fn, x0, y0, w, h, nx) {
  const ny = Math.max(4, Math.round((nx * h) / w)), sx = w / (nx - 1), sy = h / (ny - 1), NX = nx + 2, NY = ny + 2;
  const F = new Float64Array(NX * NY).fill(-1e12);
  let lo = Infinity, hi = -Infinity;
  const vals = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = fn(x0 + i * sx, y0 + j * sy);
    F[(j + 1) * NX + (i + 1)] = v; vals.push(v);
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  vals.sort((a, b) => a - b);
  return { F, NX, NY, sx, sy, x0, y0, lo, hi, quantile: (q) => vals[Math.min(vals.length - 1, Math.max(0, Math.floor(q * vals.length)))] };
}

// Marching squares: the closed loops where the field crosses level t, in frame coordinates. With fill-rule evenodd the
// loops of one level together fill exactly where the field is above it.
export function isolines(G, t) {
  const { F, NX, NY } = G, at = (i, j) => F[j * NX + i];
  const pt = new Map(), adj = new Map();
  const edge = (k, x, y) => { if (!pt.has(k)) pt.set(k, [G.x0 + (x - 1) * G.sx, G.y0 + (y - 1) * G.sy]); return k; };
  const cross = (va, vb) => (t - va) / (vb - va);
  const link = (a, b) => { (adj.get(a) || adj.set(a, []).get(a)).push(b); (adj.get(b) || adj.set(b, []).get(b)).push(a); };
  for (let j = 0; j < NY - 1; j++) for (let i = 0; i < NX - 1; i++) {
    const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1);
    const code = (a > t ? 8 : 0) | (b > t ? 4 : 0) | (c > t ? 2 : 0) | (d > t ? 1 : 0);
    if (code === 0 || code === 15) continue;
    const T = () => edge(`h${i},${j}`, i + cross(a, b), j), R = () => edge(`v${i + 1},${j}`, i + 1, j + cross(b, c));
    const B = () => edge(`h${i},${j + 1}`, i + cross(d, c), j + 1), L = () => edge(`v${i},${j}`, i, j + cross(a, d));
    const mid = (a + b + c + d) / 4 > t;
    switch (code) {
      case 1: case 14: link(L(), B()); break;
      case 2: case 13: link(B(), R()); break;
      case 3: case 12: link(L(), R()); break;
      case 4: case 11: link(T(), R()); break;
      case 6: case 9: link(T(), B()); break;
      case 7: case 8: link(T(), L()); break;
      case 5: if (mid) { link(T(), L()); link(R(), B()); } else { link(T(), R()); link(L(), B()); } break;
      case 10: if (mid) { link(T(), R()); link(L(), B()); } else { link(T(), L()); link(R(), B()); } break;
    }
  }
  const loops = [], seen = new Set();
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const loop = [];
    let prev = null, cur = start;
    while (cur && !seen.has(cur)) {
      seen.add(cur); loop.push(pt.get(cur));
      const next = (adj.get(cur) || []).find((k) => k !== prev && !seen.has(k));
      prev = cur; cur = next;
    }
    if (loop.length > 3) loops.push(loop);
  }
  return loops;
}
// filled bands: the frame in the lowest band's colour, then each level's region above it in the next colour.
// Levels at the field's quantiles of the parts' cumulative shares, so each band's area is its part's share.
function bands(parts, G, pal, shift, line) {
  let out = '', acc = 0;
  parts.forEach((p, k) => {
    if (k === 0) { acc += p.share; return; }
    const loops = isolines(G, G.quantile(acc));
    acc += p.share;
    if (!loops.length) return;
    out += `<path d="${loops.map((l) => smoothPath(l, true)).join('')}" fill="${tone(pal, k + shift)}" fill-rule="evenodd"${line ? ` stroke="${line}" stroke-width="${f(line === pal[4] ? 3 : 1.6)}"` : ''}/>`;
  });
  return `<rect x="${f(G.x0)}" y="${f(G.y0)}" width="${f((G.NX - 3) * G.sx)}" height="${f((G.NY - 3) * G.sy)}" fill="${tone(pal, shift)}"/>` + out;
}

// ---------------------------------------------------------------- waves (background)
// Ribbons whose edges are sums of a few sines, tilted so they read as moving, not as a horizon; ribbon width by weight.
function waves(parts, o, pal, r) {
  const W = o.width, H = o.height, D = Math.hypot(W, H), cx = W / 2, cy = H / 2;
  const tilt = (r() < 0.5 ? -1 : 1) * (12 + r() * 16), th = (tilt * Math.PI) / 180;
  // the ribbons share out what the frame shows across the tilted axis, not the whole rotated square: spread over the
  // square, a note's widest ribbon could fill the frame alone (C-059's first measurement)
  const span = W * Math.abs(Math.sin(th)) + H * Math.abs(Math.cos(th));
  const harm = [1, 2, 3].map((k) => ({ fr: k + r() * 0.6, ph: r() * TAU, amp: (span * 0.09) / k })), drift = harm.map(() => (r() - 0.5) * 1.2);
  let acc = 0, out = '';
  parts.forEach((p, k) => {
    const base = k === 0 ? -D : -span / 2 + span * acc;
    const edgePts = Array.from({ length: 97 }, (_, s) => {
      const x = -D / 2 + (D * s) / 96, u = (x + D / 2) / D;
      const y = base + harm.reduce((a, h, j) => a + h.amp * Math.sin(TAU * h.fr * u + h.ph + k * drift[j]), 0);
      return [cx + x, cy + y];
    });
    const shape = smoothPath(edgePts) + `L${f(cx + D / 2)} ${f(cy + D)}L${f(cx - D / 2)} ${f(cy + D)}Z`;
    out += `<path d="${shape}" fill="${tone(pal, k)}"/>`;
    acc += p.share;
  });
  return `<g transform="rotate(${f(tilt)} ${f(cx)} ${f(cy)})">${out}</g>`;
}

// ---------------------------------------------------------------- flowfield (background)
// A stream function made of one Gaussian vortex per part (strength by weight, turning either way); the velocity is its
// curl, so the flow neither sources nor sinks. Evenly spaced streamlines (Jobard & Lefer 1997) traced by RK2.
export function vortexField(parts, o, r) {
  const W = o.width, H = o.height, S = Math.min(W, H);
  const vs = parts.map((p) => ({ x: r() * W, y: r() * H, s: (r() < 0.5 ? -1 : 1) * (0.6 + p.share * 2), sig: S * (0.22 + 0.35 * Math.sqrt(p.share)), i: p.i }));
  const shear = { a: S * 0.15 * (r() - 0.5), k: TAU / (W * (0.6 + r())), ph: r() * TAU };
  const vel = (x, y) => {
    let u = 0, v = shear.a * shear.k * Math.cos(shear.k * x + shear.ph); // a gentle shear, ψ = a·sin(kx + φ)
    for (const q of vs) {
      const dx = x - q.x, dy = y - q.y, e = Math.exp(-(dx * dx + dy * dy) / (2 * q.sig * q.sig)) * q.s;
      u += -dy * e; v += dx * e; // curl of s·σ²·exp(−r²/2σ²): (∂ψ/∂y, −∂ψ/∂x)
    }
    return [u, v];
  };
  const owner = (x, y) => { let best = 0, bv = -1; vs.forEach((q, k) => { const w = Math.abs(q.s) * Math.exp(-((x - q.x) ** 2 + (y - q.y) ** 2) / (2 * q.sig * q.sig)); if (w > bv) { bv = w; best = k; } }); return vs[best].i; };
  return { vel, owner, vortices: vs };
}
export function streamlines(vel, W, H, dsep, r, maxSteps = 400) {
  const cell = dsep / 2, gw = Math.ceil(W / cell) + 1, grid = new Map(), lines = [], h = dsep / 4, dtest = dsep * 0.5;
  const key = (x, y) => `${Math.floor(x / cell)},${Math.floor(y / cell)}`;
  const near = (x, y, d, own) => {
    const gx = Math.floor(x / cell), gy = Math.floor(y / cell), R = Math.ceil(d / cell);
    for (let j = gy - R; j <= gy + R; j++) for (let i = gx - R; i <= gx + R; i++) for (const p of grid.get(`${i},${j}`) || []) if (p.l !== own && (p.x - x) ** 2 + (p.y - y) ** 2 < d * d) return true;
    return false;
  };
  const step = (x, y, dir) => {
    const [u1, v1] = vel(x, y), m1 = Math.hypot(u1, v1);
    if (m1 < 1e-9) return null;
    const mx = x + (dir * h * u1) / m1 / 2, my = y + (dir * h * v1) / m1 / 2, [u2, v2] = vel(mx, my), m2 = Math.hypot(u2, v2);
    if (m2 < 1e-9) return null;
    return [x + (dir * h * u2) / m2, y + (dir * h * v2) / m2];
  };
  const seeds = [];
  for (let y = dsep / 2; y < H; y += dsep) for (let x = dsep / 2; x < W; x += dsep) seeds.push([x + (r() - 0.5) * dsep * 0.6, y + (r() - 0.5) * dsep * 0.6]);
  for (let i = seeds.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [seeds[i], seeds[j]] = [seeds[j], seeds[i]]; }
  for (const [sx, sy] of seeds) {
    if (near(sx, sy, dsep, -1)) continue;
    const id = lines.length, halves = [];
    for (const dir of [1, -1]) {
      const pts = [];
      let p = [sx, sy];
      for (let s = 0; s < maxSteps; s++) {
        p = step(p[0], p[1], dir);
        if (!p || p[0] < 0 || p[1] < 0 || p[0] > W || p[1] > H || near(p[0], p[1], dtest, id)) break;
        if (pts.length > 8 && (pts[0][0] - p[0]) ** 2 + (pts[0][1] - p[1]) ** 2 < h * h) break;
        pts.push(p);
      }
      halves.push(pts);
    }
    const line = [...halves[1].reverse(), [sx, sy], ...halves[0]];
    if (line.length < 6) continue;
    for (const [x, y] of line) { const k = key(x, y); (grid.get(k) || grid.set(k, []).get(k)).push({ x, y, l: id }); }
    lines.push(line);
  }
  return lines;
}
function flowfield(parts, o, pal, r) {
  const { vel, owner } = vortexField(parts, o, r), dsep = Math.min(o.width, o.height) / o.density;
  const lines = streamlines(vel, o.width, o.height, dsep, r);
  return lines.map((l) => {
    // lines take the dark, mid or accent value, never the light one: a light line on the pale ground all but vanishes,
    // and it was the busiest months that did (C-060's pilot)
    const m = l[Math.floor(l.length / 2)], c = [pal[0], pal[1], pal[3]][owner(m[0], m[1]) % 3];
    return `<path d="${smoothPath(l.filter((_, k) => k % 2 === 0 || k === l.length - 1))}" fill="none" stroke="${c}" stroke-width="${f(dsep * 0.56)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }).join('');
}

// ---------------------------------------------------------------- contours (background)
// A terrain of one Gaussian hill per part (height by weight) over a low ripple, cut into filled bands at the quantiles
// of the parts' cumulative shares, so each band covers its part's share of the frame; level lines drawn between.
function contours(parts, o, pal, r) {
  const W = o.width, H = o.height, S = Math.min(W, H);
  const hills = parts.map((p) => ({ x: r() * W, y: r() * H, h: 0.4 + p.share * 3, sig: S * (0.25 + 0.45 * r()) }));
  const wav = [0, 1].map(() => ({ kx: (TAU * (1 + r() * 2)) / W, ky: (TAU * (1 + r() * 2)) / H, ph: r() * TAU }));
  const fn = (x, y) => hills.reduce((a, q) => a + q.h * Math.exp(-((x - q.x) ** 2 + (y - q.y) ** 2) / (2 * q.sig * q.sig)), 0) +
    0.12 * wav.reduce((a, w) => a + Math.sin(w.kx * x + w.ph) * Math.cos(w.ky * y - w.ph), 0);
  return bands(parts, sampleField(fn, 0, 0, W, H, o.grid), pal, Math.floor(r() * 3), pal[0]);
}

// ---------------------------------------------------------------- ripples (background)
// Circular waves from one source per part (amplitude by weight), added: their interference makes the curls. Banded at
// the cumulative shares like contours.
function ripples(parts, o, pal, r) {
  const W = o.width, H = o.height, S = Math.min(W, H), lam = S * (0.35 + r() * 0.25);
  const src = parts.map((p) => ({ x: (r() * 1.6 - 0.3) * W, y: (r() * 1.6 - 0.3) * H, a: 0.5 + p.share * 2, ph: r() * TAU, k: (TAU / lam) * (0.8 + r() * 0.4) }));
  const fn = (x, y) => src.reduce((a, q) => { const d = Math.hypot(x - q.x, y - q.y); return a + (q.a * Math.cos(q.k * d + q.ph)) / (1 + d / (S * 1.5)); }, 0);
  return bands(parts, sampleField(fn, 0, 0, W, H, o.grid), pal, Math.floor(r() * 3), null);
}

// ---------------------------------------------------------------- profile pictures: shared frame
const disc = (o) => ({ cx: o.width / 2, cy: o.height / 2, R: Math.min(o.width, o.height) / 2 - o.margin });

// ---------------------------------------------------------------- harmonograph (profile)
// Two damped pendulums per axis: x(t) = Σ A sin(f t + p) e^(−d t), frequencies near small whole ratios. The trace is
// shared out among the parts in time, each part a stretch of the curve by its weight.
function harmonograph(parts, o, pal, r) {
  const { cx, cy, R } = disc(o), [fa, fb] = [[2, 3], [3, 4], [1, 2], [2, 5], [3, 5], [1, 3]][Math.floor(r() * 6)];
  // each y pendulum a quarter turn after its x partner, so the trace turns round instead of swinging along a diagonal
  const d = 0.016 + r() * 0.01, T = Math.log(1 / 0.12) / d, p1 = r() * TAU, p2 = r() * TAU, det = () => (r() - 0.5) * 0.03;
  const xs = [{ fr: fa + det(), ph: p1, a: 1 }, { fr: fb + det(), ph: p2, a: 0.55 + r() * 0.4 }];
  const ys = [{ fr: fa + det(), ph: p1 + Math.PI / 2 + (r() - 0.5) * 0.3, a: 1 }, { fr: fb + det(), ph: p2 + Math.PI / 2 + (r() - 0.5) * 0.3, a: xs[1].a }];
  const N = 9000, pts = [];
  for (let s = 0; s <= N; s++) {
    const t = (s / N) * T, e = Math.exp(-d * t), sum = (qs) => qs.reduce((acc, q) => acc + q.a * Math.sin(q.fr * t + q.ph), 0) * e;
    pts.push([sum(xs), sum(ys)]);
  }
  const mx = Math.max(...pts.map((q) => Math.max(Math.abs(q[0]), Math.abs(q[1])))) || 1;
  const P = pts.map(([x, y]) => [cx + (x / mx) * R, cy + (y / mx) * R]);
  // the trace decays inward, so the parts run from the outside in, each a stretch of time by its weight
  let acc = 0, out = '';
  parts.forEach((p, k) => {
    const lo = Math.floor(acc * N), hi = Math.min(N, Math.floor((acc + p.share) * N) + 1);
    acc += p.share;
    if (hi - lo > 2) out += `<path d="M${P.slice(lo, hi).map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}" fill="none" stroke="${tone(pal, k)}" stroke-width="${f(R * o.weight)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return out;
}

// ---------------------------------------------------------------- spirograph (profile)
// One hypotrochoid per part, outer to inner: x = (R−r)cos t + d cos((R−r)t/r), y = (R−r)sin t − d sin((R−r)t/r).
// With r/R = p/q in lowest terms the curve closes after t = 2πp.
// r/R = p/q in lowest terms; d as a fraction of r. Returns the closed curve sampled over its full period, t in [0, 2πp).
export function hypotrochoid(p, q, dOverR, steps) {
  const rr = p / q, d = dOverR * rr, k = (1 - rr) / rr;
  return Array.from({ length: steps }, (_, s) => { const t = (s / steps) * TAU * p; return [(1 - rr) * Math.cos(t) + d * Math.cos(k * t), (1 - rr) * Math.sin(t) - d * Math.sin(k * t)]; });
}
const RATIOS = [[2, 5], [3, 7], [3, 8], [4, 9], [5, 12], [2, 7], [3, 10], [5, 13], [4, 11], [3, 11]];
function spirograph(parts, o, pal, r) {
  const { cx, cy, R } = disc(o);
  let scale = 1, out = '';
  parts.slice(0, 10).forEach((p, k) => {
    const [pn, qn] = RATIOS[Math.floor(r() * RATIOS.length)];
    const raw = hypotrochoid(pn, qn, 0.7 + r() * 0.45, 260 * qn), mx = Math.max(...raw.map(([x, y]) => Math.hypot(x, y)));
    const rot = r() * TAU, cs = Math.cos(rot), sn = Math.sin(rot);
    const pts = raw.map(([x, y]) => [cx + ((x * cs - y * sn) / mx) * R * scale, cy + ((x * sn + y * cs) / mx) * R * scale]);
    // drawn as a line, not filled: a curve that crosses itself, filled, leaves thin shards (C-059's first gallery)
    out += `<path d="M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z" fill="none" stroke="${tone(pal, k)}" stroke-width="${f(R * o.weight)}" stroke-linejoin="round"/>`;
    scale = Math.max(0.2, scale - Math.max(0.08, p.share * 0.7));
  });
  return out;
}

// ---------------------------------------------------------------- swirl (profile)
// A disc in rings, one per part, ring area by weight (radius √ of the cumulative share), cut by m arms that wind as
// θ = θ0 + 2πj/m + τ(ρ/R)^1.2: a pinwheel vortex. Arms alternate between the ring's value and the next.
function swirl(parts, o, pal, r) {
  const { cx, cy, R } = disc(o), m = 5 + Math.floor(r() * 5), tau = (r() < 0.5 ? -1 : 1) * (2.2 + r() * 2.4), th0 = r() * TAU, S = 14;
  const arm = (j, rho) => th0 + (TAU * j) / m + tau * Math.pow(rho / R, 1.2);
  const at = (rho, th) => [cx + rho * Math.cos(th), cy + rho * Math.sin(th)];
  let out = '', inner = 0, acc = 0;
  parts.forEach((p, k) => {
    acc += p.share;
    const outer = R * Math.sqrt(Math.min(1, acc));
    for (let j = 0; j < m; j++) {
      const pts = [];
      for (let s = 0; s <= S; s++) { const rho = inner + ((outer - inner) * s) / S; pts.push(at(rho, arm(j, rho))); }
      for (let s = 1; s <= S; s++) pts.push(at(outer, arm(j, outer) + ((TAU / m) * s) / S));
      for (let s = S - 1; s >= 0; s--) { const rho = inner + ((outer - inner) * s) / S; pts.push(at(rho, arm(j + 1, rho))); }
      for (let s = S - 1; s >= 1; s--) pts.push(at(inner, arm(j, inner) + ((TAU / m) * s) / S));
      out += `<path d="M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}Z" fill="${tone(pal, k + (j % 2))}"/>`;
    }
    inner = outer;
  });
  return out + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 0.06)}" fill="${pal[3]}"/>`;
}

// ---------------------------------------------------------------- agate (profile)
// Nested closed curves ρ(θ) = Rk(1 + Σ a sin(kθ + φ)), outer to inner, the harmonics drifting a little from layer to
// layer like the bands of a cut agate; layer area by weight (Rk = R√ of the share still inside).
function agate(parts, o, pal, r) {
  const { cx, cy, R } = disc(o), harm = [2, 3, 5].map((k) => ({ k, a: 0.025 + r() * 0.05, ph: r() * TAU, drift: (r() - 0.5) * 0.9 }));
  let out = '', left = 1;
  parts.forEach((p, n) => {
    const Rk = R * 0.92 * Math.sqrt(left);
    const pts = Array.from({ length: 160 }, (_, s) => {
      const th = (s / 160) * TAU, rho = Rk * (1 + harm.reduce((a, h) => a + h.a * Math.sin(h.k * th + h.ph + n * h.drift), 0));
      return [cx + rho * Math.cos(th), cy + rho * Math.sin(th)];
    });
    out += `<path d="${smoothPath(pts, true)}" fill="${tone(pal, n)}" stroke="${pal[4]}" stroke-width="${f(R * 0.008 + 1)}"/>`;
    left -= p.share;
  });
  return out + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 0.05)}" fill="${pal[3]}"/>`;
}

// ---------------------------------------------------------------- survey (profile)
// A contour survey drawn as a blueprint. The disc is the dark value; under it, one Gaussian hill per part (height by
// weight) over a low ripple, cut into bands at the quantiles of the parts' cumulative shares taken over the disc only, so
// each band covers its part's share of the disc. The bands lift from the dark value toward the mid; every level line is
// drawn in the light value; the disc clips the terrain, so its edge stays a clean circle. `label`, up to three letters
// (a monogram), is set on top in the ground colour.
const hexMix = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// the field sampled over the disc's square, and the levels that cut the disc (not the square) at the cumulative shares
export function discLevels(fn, cx, cy, R, nx, shares) {
  const G = sampleField(fn, cx - R, cy - R, 2 * R, 2 * R, nx), inside = [];
  for (let j = 1; j < G.NY - 1; j++) for (let i = 1; i < G.NX - 1; i++) {
    const x = G.x0 + (i - 1) * G.sx, y = G.y0 + (j - 1) * G.sy;
    if ((x - cx) ** 2 + (y - cy) ** 2 <= R * R) inside.push(G.F[j * G.NX + i]);
  }
  inside.sort((a, b) => a - b);
  const q = (t) => inside[Math.min(inside.length - 1, Math.max(0, Math.floor(t * inside.length)))];
  let acc = 0;
  return { G, levels: shares.slice(0, -1).map((sh) => q((acc += sh))) };
}
function survey(parts, o, pal, r) {
  const { cx, cy, R } = disc(o);
  const hills = parts.map((p) => { const a = r() * TAU, d = Math.sqrt(r()) * R * 0.7; return { x: cx + d * Math.cos(a), y: cy + d * Math.sin(a), h: 0.4 + p.share * 3, sig: R * (0.2 + 0.3 * r()) }; });
  const wav = [0, 1].map(() => ({ k: (TAU * (1 + r() * 1.5)) / (2 * R), ph: r() * TAU }));
  const fn = (x, y) => hills.reduce((a, q) => a + q.h * Math.exp(-((x - q.x) ** 2 + (y - q.y) ** 2) / (2 * q.sig * q.sig)), 0) +
    0.1 * Math.sin(wav[0].k * x + wav[0].ph) * Math.cos(wav[1].k * y - wav[1].ph);
  const { G, levels } = discLevels(fn, cx, cy, R, o.grid, parts.map((p) => p.share));
  const lift = (k) => hexMix(pal[0], pal[1], Math.min(1, (0.85 * (k + 1)) / Math.max(1, levels.length)));
  const line = f(R * o.weight);
  let body = '';
  levels.forEach((t, k) => {
    const loops = isolines(G, t);
    if (loops.length) body += `<path d="${loops.map((l) => smoothPath(l, true)).join('')}" fill="${lift(k)}" fill-rule="evenodd" stroke="${pal[2]}" stroke-width="${line}" stroke-opacity="0.75"/>`;
  });
  const esc = (x) => x.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const mono = o.label ? `<text x="${f(cx)}" y="${f(cy)}" text-anchor="middle" dominant-baseline="central" font-family="Inter, Helvetica, Arial, sans-serif" font-weight="600" font-size="${f(R * 0.62)}" fill="${pal[4]}">${esc(o.label)}</text>` : '';
  return `<defs><clipPath id="survey-disc"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}"/></clipPath></defs>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="${pal[0]}"/><g clip-path="url(#survey-disc)">${body}</g>${mono}`;
}

export const GENERATORS = {
  // backgrounds: fill the frame edge to edge, nothing in the middle asking for attention
  treemap: { class: 'background', about: 'Squarified treemap: one tile per part, area by weight, a mark in each tile.', defaults: { gap: 14 }, make: treemap },
  voronoi: { class: 'background', about: 'Lloyd-relaxed Voronoi cells grouped by angle into one region per part, area by weight.', defaults: { count: 90, relax: 2, gap: 5 }, make: voronoi },
  truchet: { class: 'background', about: "Smith's quarter-circle Truchet tiles, the grid shared out among the parts in reading order.", defaults: { count: 96 }, make: truchet },
  waves: { class: 'background', about: 'Tilted ribbons whose edges are sums of sines; ribbon width by weight.', defaults: {}, make: waves },
  flowfield: { class: 'background', about: 'Evenly spaced streamlines round one vortex per part (strength by weight), the flow being the curl of a stream function.', defaults: { density: 16 }, make: flowfield },
  contours: { class: 'background', about: 'A terrain of one hill per part cut into filled bands at the parts\' cumulative shares, so each band covers its share; level lines between.', defaults: { grid: 150 }, make: contours },
  ripples: { class: 'background', about: 'Circular waves from one source per part, added; their interference banded so each band covers its part\'s share.', defaults: { grid: 150 }, make: ripples },
  // profile pictures: one centred figure, square by default
  rosette: { class: 'profile', about: 'Polar petals: one petal per part, length by the square root of its weight.', defaults: {}, make: rosette },
  phyllotaxis: { class: 'profile', about: "Vogel's sunflower model: discs on the golden angle, consecutive runs coloured by part.", defaults: { count: 160 }, make: phyllotaxis },
  circlepack: { class: 'profile', about: 'One circle per part, area by weight, packed by a spiral search.', defaults: { gap: 8 }, make: circlepack },
  superformula: { class: 'profile', about: "Gielis's superformula: nested rings, the part count as symmetry, ring width by weight.", defaults: {}, make: superformulaGen },
  star: { class: 'profile', about: 'An n-fold star rosette as in girih: nested stars, one layer per part, band width by weight.', defaults: {}, make: star },
  harmonograph: { class: 'profile', about: 'The trace of two damped pendulums per axis, each y a quarter turn after its x; the parts share the trace in time by weight, outside in.', defaults: { weight: 0.016 }, make: harmonograph },
  spirograph: { class: 'profile', about: 'Nested hypotrochoids, one per part, drawn as lines; each closes after 2πp turns for r/R = p/q.', defaults: { weight: 0.018 }, make: spirograph },
  swirl: { class: 'profile', about: 'A pinwheel vortex: rings by weight (area), cut by winding arms that alternate in value.', defaults: {}, make: swirl },
  agate: { class: 'profile', about: 'Nested wavy rings like a cut agate, the harmonics drifting layer to layer; layer area by weight.', defaults: {}, make: agate },
  survey: { class: 'profile', about: 'A contour survey drawn as a blueprint: one hill per part in a dark disc, cut into bands that each cover their part\'s share of the disc, level lines in the light value; an optional monogram (label).', defaults: { grid: 140, weight: 0.012, label: '' }, make: survey },
};
export const CLASSES = { background: [1500, 500], profile: [1080, 1080] };
export const generatorsOf = (cls) => Object.keys(GENERATORS).filter((g) => GENERATORS[g].class === cls);
export const GENERATOR_NAMES = Object.keys(GENERATORS);
// size: the class's (a 1500 x 500 banner for backgrounds, a 1080 x 1080 square for profile pictures) unless given
export const COMMON_DEFAULTS = { margin: 24, frame: 'none' };

// generate(name, items, opts) -> { svg, recipe }; opts: width, height, margin, frame ('none' | 'border'), palette
// (a name or five colours), seed (number or string), and the generator's own (gap, count, relax).
export function generate(name, items, given = {}) {
  const opts = Object.fromEntries(Object.entries(given).filter(([, v]) => v !== undefined && v !== null));
  const g = GENERATORS[name];
  if (!g) throw new Error(`Unknown generator "${name}". Generators: ${GENERATOR_NAMES.join(', ')}.`);
  const parts = partsOf(items), seed = opts.seed ?? parts.map((p) => p.label).join('|');
  const [cw, ch] = CLASSES[g.class];
  const o = { width: cw, height: ch, ...COMMON_DEFAULTS, ...g.defaults, ...opts };
  for (const k of ['width', 'height']) if (!(o[k] >= 16 && o[k] <= 4096)) throw new Error(`${k} must be 16 to 4096.`);
  if (!['none', 'border', 'circle'].includes(o.frame)) throw new Error('frame is "none", "border" or "circle" (a ring round a profile picture).');
  if (o.label != null && (typeof o.label !== 'string' || [...o.label.trim()].length > 3)) throw new Error('label is a monogram: up to three letters, such as initials.');
  if (typeof o.label === 'string') o.label = o.label.trim();
  const pal = paletteOf(opts.palette, seed);
  const svg = wrap(o, pal, g.make(parts, o, pal, rng(seed)));
  return { svg, recipe: { generator: name, class: g.class, seed: typeof seed === 'number' ? seed : String(seed), palette: pal, ...Object.fromEntries(Object.entries(o).filter(([k]) => k !== 'palette' && k !== 'seed')), parts: parts.map((p) => ({ label: p.label, weight: p.weight })) } };
}
