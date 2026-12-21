// engine/check/generators.mjs
// C-058: the generators in engine/core/generators.js checked against their own maths, before any craft is involved.
// Each must give a well-formed SVG for 1 to 24 parts at any size, the same bytes for the same input, different bytes
// for another seed, and refuse bad input with a message. Then the constructions themselves: treemap areas match the
// weights, packed circles do not overlap, Voronoi cells tile the frame, the superformula and the star's inner radius
// give their known values.
//   node engine/check/generators.mjs [--out runs/c058/samples]
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { generate, GENERATOR_NAMES, squarify, packCircles, voronoiCells, superformula, starInner, partsOf, rng, GOLDEN_ANGLE } from '../core/generators.js';

const out = process.argv.includes('--out') ? process.argv[process.argv.indexOf('--out') + 1] : null;
const R = { generators: {}, maths: {}, refusals: {} };
const parts = (n, seed = 1) => { const r = rng(seed); return Array.from({ length: n }, (_, i) => ({ label: `s${i}`, weight: 50 + Math.round(r() * 900) })); };
const wellFormed = (svg) => /^<svg [^>]*viewBox="0 0 \d+ \d+"/.test(svg) && svg.endsWith('</svg>') && !/NaN|undefined|Infinity/.test(svg);

for (const g of GENERATOR_NAMES) {
  const r = { sizes: true, counts: true, deterministic: true, seeded: true };
  for (const n of [1, 3, 7, 15, 24]) if (!wellFormed(generate(g, parts(n)).svg)) r.counts = false;
  for (const [w, h] of [[1100, 770], [1200, 630], [1080, 1920], [1500, 500], [64, 64]]) if (!wellFormed(generate(g, parts(7), { width: w, height: h, frame: 'border' }).svg)) r.sizes = false;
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
// bad input is refused with a message that says what to give
for (const [name, fn] of [
  ['unknownGenerator', () => generate('spiral', parts(3))],
  ['noParts', () => generate('treemap', [])],
  ['zeroWeight', () => generate('treemap', [{ label: 'a', weight: 0 }])],
  ['badPalette', () => generate('treemap', parts(3), { palette: ['#000'] })],
  ['badSize', () => generate('treemap', parts(3), { width: 5 })],
]) { try { fn(); R.refusals[name] = 'accepted'; } catch (e) { R.refusals[name] = e.message.length > 15 ? 'refused' : 'refused without a message'; } }

R.pass = Object.values(R.generators).every((g) => g.ok) && R.maths.treemapOk && R.maths.circlepackOk && R.maths.voronoiOk && R.maths.formulasOk &&
  Object.values(R.refusals).every((v) => v === 'refused');
console.log(JSON.stringify(R, null, 1));
process.exit(R.pass ? 0 : 1);
