// engine/check/generators.mjs
// C-058, C-059: the generators in engine/core/generators.js checked against their own maths, before any craft is involved.
// Each must give a well-formed SVG for 1 to 24 parts at any size, the same bytes for the same input, different bytes
// for another seed, and refuse bad input with a message. Then the constructions themselves: treemap areas match the
// weights, packed circles do not overlap, Voronoi cells tile the frame, the superformula and the star's inner radius
// give their known values.
//   node engine/check/generators.mjs [--out runs/c058/samples]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { generate, GENERATOR_NAMES, GENERATORS, CLASSES, squarify, packCircles, voronoiCells, superformula, starInner, partsOf, rng, GOLDEN_ANGLE,
  sampleField, isolines, streamlines, vortexField, hypotrochoid, discLevels } from '../core/generators.js';

const out = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : null;
const R = { generators: {}, maths: {}, refusals: {} };
const parts = (n, seed = 1) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => ({ label: `s${i}`, weight: 50 + Math.round(r() * 900) })); };
const wellFormed = (svg) => /^<svg [^>]*viewBox="0 0 \d+ \d+"/.test(svg) && svg.endsWith('</svg>') && !/NaN|undefined|Infinity/.test(svg);

for (const g of GENERATOR_NAMES) {
  const r = { sizes: true, counts: true, deterministic: true, seeded: true };
  for (const n of [1, 3, 7, 15, 24]) if (!wellFormed(generate(g, parts(n)).svg)) r.counts = false;
  for (const [w, h] of [[1100, 770], [1200, 630], [1080, 1920], [1500, 500], [64, 64]]) if (!wellFormed(generate(g, parts(7), { width: w, height: h, frame: GENERATORS[g].class === 'profile' ? 'circle' : 'border' }).svg)) r.sizes = false;
  const def = generate(g, parts(4)).recipe;
  r.classSize = def.width === CLASSES[GENERATORS[g].class][0] && def.height === CLASSES[GENERATORS[g].class][1];
  const a = generate(g, parts(9), { seed: 'x' }).svg, b = generate(g, parts(9), { seed: 'x' }).svg, c = generate(g, parts(9), { seed: 'y' }).svg;
  r.deterministic = a === b;
  r.seeded = a !== c;
  r.ok = Object.values(r).every(Boolean);
  R.generators[g] = r;
  if (out) { mkdirSync(out, { recursive: true }); writeFileSync(join(out, `${g}.svg`), generate(g, parts(9, 4), { seed: 'sample', palette: 'teal' }).svg); }
}

// treemap: every tile's area is its share of the frame
{
  const ps = partsOf(parts(12)), tiles = squarify(ps.map((p) => ({ ...p, value: p.weight })), 0, 0, 1000, 600);
  const err = Math.max(...tiles.map((t) => Math.abs((t.w * t.h) / 600000 - t.share)));
  R.maths.treemapAreaError = +err.toExponential(2);
  R.maths.treemapOk = err < 1e-9 && tiles.length === 12;
}
// circle packing: no two circles overlap, and each area is its share
{
  const placed = packCircles(partsOf(parts(20)), rng(3), 0);
  let worst = Infinity;
  for (let i = 0; i < placed.length; i++) for (let j = i + 1; j < placed.length; j++) {
    const a = placed[i], b = placed[j];
    worst = Math.min(worst, Math.hypot(a.x - b.x, a.y - b.y) - a.rad - b.rad);
  }
  R.maths.circleClearance = +worst.toFixed(6);
  R.maths.circlepackOk = worst >= -1e-9 && placed.every((c) => Math.abs(c.rad * c.rad - c.share) < 1e-12);
}
// Voronoi: the cells tile the frame exactly
{
  const r = rng(5), sites = Array.from({ length: 60 }, () => [r() * 800, r() * 500]), cells = voronoiCells(sites, 0, 0, 800, 500);
  const area = (p) => Math.abs(p.reduce((s, v, i) => { const w = p[(i + 1) % p.length]; return s + v[0] * w[1] - w[0] * v[1]; }, 0)) / 2;
  const total = cells.reduce((s, c) => s + area(c), 0);
  R.maths.voronoiAreaError = +Math.abs(total / 400000 - 1).toExponential(2);
  R.maths.voronoiOk = Math.abs(total / 400000 - 1) < 1e-9;
}
// superformula: m = 4, n1 = n2 = n3 = 2 is the unit circle; star {5/2}'s inner radius is 1/φ²
{
  const circle = Math.max(...Array.from({ length: 64 }, (_, i) => Math.abs(superformula((i / 64) * Math.PI * 2, 4, 2, 2, 2) - 1)));
  const phi = (1 + Math.sqrt(5)) / 2;
  R.maths.superformulaCircleError = +circle.toExponential(2);
  R.maths.starInner52 = +starInner(5, 2).toFixed(6);
  R.maths.goldenAngleDeg = +((GOLDEN_ANGLE * 180) / Math.PI).toFixed(4);
  R.maths.formulasOk = circle < 1e-12 && Math.abs(starInner(5, 2) - 1 / (phi * phi)) < 1e-12 && Math.abs(R.maths.goldenAngleDeg - 137.5078) < 1e-4;
}
// C-059: a level line of the cone f = R − |p − c| at level 0 is the circle of radius R; filled bands at the quantiles
// of the cumulative shares cover those shares; streamlines keep their spacing; every hypotrochoid closes on itself.
{
  const G = sampleField((x, y) => 100 - Math.hypot(x - 200, y - 150), 0, 0, 400, 300, 161), loops = isolines(G, 0);
  const radial = loops.flat().map(([x, y]) => Math.abs(Math.hypot(x - 200, y - 150) - 100));
  R.maths.isolineRadiusError = +Math.max(...radial).toFixed(4);
  R.maths.isolineOk = loops.length === 1 && Math.max(...radial) < 0.05;
  const r = rng(9), hills = Array.from({ length: 5 }, () => [r() * 400, r() * 300, 20 + r() * 80]);
  const H = sampleField((x, y) => hills.reduce((a, [hx, hy, s]) => a + Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / (2 * s * s)), 0), 0, 0, 400, 300, 121);
  const shares = [0.4, 0.25, 0.2, 0.15];
  let acc = 0, worst = 0;
  for (const sh of shares.slice(0, -1)) { acc += sh; const t = H.quantile(acc); let above = 0, n = 0; for (let j = 1; j < H.NY - 1; j++) for (let i = 1; i < H.NX - 1; i++) { n++; if (H.F[j * H.NX + i] > t) above++; } worst = Math.max(worst, Math.abs(above / n - (1 - acc))); }
  R.maths.bandShareError = +worst.toFixed(4);
  R.maths.bandsOk = worst < 0.01;
  const ps = partsOf(parts(5)), o = { width: 600, height: 300 }, { vel } = vortexField(ps, o, rng(4)), dsep = 300 / 16;
  const lines = streamlines(vel, 600, 300, dsep, rng(4));
  let gap = Infinity;
  const pts = lines.flatMap((l, li) => l.filter((_, k) => k % 3 === 0).map((p) => [p[0], p[1], li]));
  for (let a = 0; a < pts.length; a++) for (let b = a + 1; b < pts.length; b++) if (pts[a][2] !== pts[b][2]) gap = Math.min(gap, Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]));
  R.maths.streamlines = lines.length;
  R.maths.streamlineGapOverDsep = +(gap / dsep).toFixed(3);
  R.maths.streamlinesOk = lines.length > 20 && gap >= dsep * 0.45;
  let open = 0;
  for (const [p, q] of [[2, 5], [3, 7], [3, 8], [4, 9], [5, 12], [2, 7], [3, 10], [5, 13], [4, 11], [3, 11]]) {
    const c = hypotrochoid(p, q, 0.9, 4000), first = c[0], next = hypotrochoid(p, q, 0.9, 1)[0];
    // the point after the last sample, t = 2πp, is the first point again
    const t = Math.PI * 2 * p, rr = p / q, k = (1 - rr) / rr, end = [(1 - rr) * Math.cos(t) + 0.9 * rr * Math.cos(k * t), (1 - rr) * Math.sin(t) - 0.9 * rr * Math.sin(k * t)];
    open = Math.max(open, Math.hypot(end[0] - first[0], end[1] - first[1]), Math.hypot(next[0] - first[0], next[1] - first[1]));
  }
  R.maths.hypotrochoidGap = +open.toExponential(2);
  R.maths.hypotrochoidOk = open < 1e-9;
}
// survey: levels taken over the disc, not its square, so each band covers its part's share of the disc
{
  const r = rng(11), cx = 300, cy = 300, Rd = 260, hills = Array.from({ length: 4 }, () => [cx + (r() - 0.5) * Rd, cy + (r() - 0.5) * Rd, 40 + r() * 90]);
  const fn = (x, y) => hills.reduce((a, [hx, hy, s]) => a + Math.exp(-((x - hx) ** 2 + (y - hy) ** 2) / (2 * s * s)), 0);
  const shares = [0.35, 0.3, 0.2, 0.15], { G, levels } = discLevels(fn, cx, cy, Rd, 161, shares);
  let worst = 0, acc = 0;
  levels.forEach((t, k) => {
    acc += shares[k];
    let above = 0, n = 0;
    for (let j = 1; j < G.NY - 1; j++) for (let i = 1; i < G.NX - 1; i++) {
      const x = G.x0 + (i - 1) * G.sx, y = G.y0 + (j - 1) * G.sy;
      if ((x - cx) ** 2 + (y - cy) ** 2 > Rd * Rd) continue;
      n++; if (G.F[j * G.NX + i] > t) above++;
    }
    worst = Math.max(worst, Math.abs(above / n - (1 - acc)));
  });
  R.maths.surveyShareError = +worst.toFixed(4);
  R.maths.surveyOk = worst < 0.01 && generate('survey', parts(3), { label: 'AB' }).svg.includes('>AB</text>');
}
// bad input is refused with a message that says what to give
for (const [name, fn] of [
  ['unknownGenerator', () => generate('spiral', parts(3))],
  ['noParts', () => generate('treemap', [])],
  ['zeroWeight', () => generate('treemap', [{ label: 'a', weight: 0 }])],
  ['badPalette', () => generate('treemap', parts(3), { palette: ['#000'] })],
  ['badSize', () => generate('treemap', parts(3), { width: 5 })],
  ['badFrame', () => generate('swirl', parts(3), { frame: 'oval' })],
  ['badLabel', () => generate('survey', parts(3), { label: 'ABCDE' })],
]) { try { fn(); R.refusals[name] = 'accepted'; } catch (e) { R.refusals[name] = e.message.length > 15 ? 'refused' : 'refused without a message'; } }

R.pass = Object.values(R.generators).every((g) => g.ok && g.classSize) && R.maths.treemapOk && R.maths.circlepackOk && R.maths.voronoiOk && R.maths.formulasOk &&
  R.maths.isolineOk && R.maths.bandsOk && R.maths.streamlinesOk && R.maths.hypotrochoidOk && R.maths.surveyOk &&
  Object.values(R.refusals).every((v) => v === 'refused');
console.log(JSON.stringify(R, null, 1));
process.exit(R.pass ? 0 : 1);
