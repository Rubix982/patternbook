#!/usr/bin/env node
// service/batch.mjs: many pictures from data in one run (C-058).
//
//   node service/batch.mjs <manifest.json> --out <dir> [--sheet <sheet.png>] [--report <report.json>] [--svg]
//
// A manifest names a generator and a style once and lists the items, each with its own parts:
//
//   { "defaults": { "generator": "treemap", "style": "parchin-kari", "preset": "card", "palette": "teal" },
//     "items": [ { "name": "fairness", "parts": [ { "label": "Neutrality vs fairness", "weight": 412 }, ... ] },
//                { "name": "privacy", "parts": [ ... ], "palette": "wine", "seed": 7 } ] }
//
// Any default can be overridden per item: generator, style ("source" for the drawing itself), dials, seed (the
// generator's; the item's name when not given), craft_seed (the style's own seed dial), palette (a name or five
// colours), frame, margin, preset or width and height (default: the generator's class size), format (webp or png), quality. Every picture is saved as
// <out>/<name>.<format>; --svg also saves each source; the report gives each picture's time and likeness (how far the
// result's brightness follows its source's, Pearson r over 48 x 48 thumbnails, as explore's min_likeness).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Renderer, PRESETS } from './renderer.mjs';
import { generate, GENERATORS, CLASSES } from '../engine/core/generators.js';

export function likeness(a, b) {
  const la = [], lb = [];
  for (let i = 0; i < a.length; i += 4) { la.push(0.2126 * a[i] + 0.7152 * a[i + 1] + 0.0722 * a[i + 2]); lb.push(0.2126 * b[i] + 0.7152 * b[i + 1] + 0.0722 * b[i + 2]); }
  const m = (x) => x.reduce((p, q) => p + q, 0) / x.length, ma = m(la), mb = m(lb);
  let s = 0, sa = 0, sb = 0;
  for (let i = 0; i < la.length; i++) { const u = la[i] - ma, v = lb[i] - mb; s += u * v; sa += u * u; sb += v * v; }
  return sa && sb ? s / Math.sqrt(sa * sb) : 0;
}
// mean absolute difference of two thumbnails' colours, 0 to 1 (explore's dist)
export const dist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i += 4) s += Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]); return s / (a.length * 0.75 * 255); };

const SAFE = /^[A-Za-z0-9._-]+$/;
// a size given, or a preset, or the generator's class (a 1500 x 500 banner for backgrounds, a 1080 x 1080 square for profiles)
const sizeOf = (o) => (o.width || o.height ? [o.width, o.height] : o.preset ? PRESETS[o.preset] : GENERATORS[o.generator] ? CLASSES[GENERATORS[o.generator].class] : PRESETS.cover);

// runBatch(manifest, { out, sheet, svg, keep }, renderer) -> report; with keep, results carry their handles and
// 48 x 48 pixels so a caller can measure them, and the caller drops the handles.
export async function runBatch(manifest, { out, sheet = null, svg = false, keep = false, cols = 6 } = {}, renderer = new Renderer()) {
  if (!manifest || !Array.isArray(manifest.items) || !manifest.items.length) throw new Error('A manifest has an "items" list, each with a name and parts.');
  if (!out) throw new Error('Give an output folder.');
  mkdirSync(out, { recursive: true });
  const styles = await renderer.styles(), d = manifest.defaults || {}, results = [], seen = new Set();
  for (const item of manifest.items) {
    const o = { generator: 'treemap', style: 'source', format: 'webp', quality: 0.88, ...d, ...item, dials: { ...(d.dials || {}), ...(item.dials || {}) } };
    if (!o.name || !SAFE.test(o.name)) throw new Error(`Each item needs a file-safe name (letters, digits, . _ -); got "${o.name}".`);
    if (seen.has(o.name)) throw new Error(`Two items are named "${o.name}".`);
    seen.add(o.name);
    const size = sizeOf(o);
    if (!size || !(size[0] >= 16 && size[1] >= 16)) throw new Error(`Item "${o.name}": unknown preset "${o.preset}" or bad size.`);
    const t0 = Date.now();
    const { svg: source, recipe } = generate(o.generator, o.parts, { width: size[0], height: size[1], palette: o.palette, seed: o.seed ?? o.name, frame: o.frame, margin: o.margin });
    const src = await renderer.load({ svg: source }, size);
    let handle = src;
    if (o.style !== 'source') {
      const s = styles.find((x) => x.id === o.style);
      if (!s) throw new Error(`Item "${o.name}": unknown style "${o.style}".`);
      const shuffle = (s.params || []).find((p) => p.type === 'shuffle'), dials = { ...o.dials };
      if (shuffle && o.craft_seed != null && dials[shuffle.key] == null) dials[shuffle.key] = o.craft_seed;
      handle = (await renderer.treat(src, s.id, dials, Math.max(...size))).handle;
    }
    const file = join(out, `${o.name}.${o.format === 'png' ? 'png' : 'webp'}`);
    writeFileSync(file, await renderer.encode(handle, o.format === 'png' ? 'png' : 'webp', o.quality));
    if (svg) writeFileSync(join(out, `${o.name}.svg`), source);
    const srcPx = await renderer.pixels(src, 48, 48), px = handle === src ? srcPx : await renderer.pixels(handle, 48, 48);
    const r = { name: o.name, file, generator: o.generator, style: o.style, ms: Date.now() - t0, likeness: +likeness(px, srcPx).toFixed(3), seed: recipe.seed };
    if (keep) Object.assign(r, { handle, px });
    if (handle !== src) await renderer.call('drop', [src]);
    if (!keep && !sheet) await renderer.call('drop', [handle]);
    else r._handle = handle;
    results.push(r);
  }
  let sheetPath = null;
  if (sheet) {
    sheetPath = resolve(sheet);
    mkdirSync(dirname(sheetPath), { recursive: true });
    writeFileSync(sheetPath, Buffer.from(await renderer.sheet(results.map((r) => r._handle), results.map((r) => r.name), cols, 300), 'base64'));
  }
  if (!keep) { const hs = results.map((r) => r._handle).filter(Boolean); if (hs.length) await renderer.call('drop', hs); }
  for (const r of results) delete r._handle;
  const ls = results.map((r) => r.likeness).sort((a, b) => a - b);
  return { count: results.length, sheet: sheetPath, ms: results.reduce((a, r) => a + r.ms, 0), likenessMedian: ls[Math.floor(ls.length / 2)], likenessMin: ls[0], results };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
  const file = args.find((a) => !a.startsWith('--') && a !== opt('--out') && a !== opt('--sheet') && a !== opt('--report') && a !== opt('--cols'));
  if (!file || !opt('--out')) { console.error(readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).slice(1, 18).join('\n')); process.exit(2); }
  const renderer = new Renderer();
  try {
    const report = await runBatch(JSON.parse(readFileSync(file, 'utf8')), { out: opt('--out'), sheet: opt('--sheet'), svg: args.includes('--svg'), cols: Number(opt('--cols') || 6) }, renderer);
    const { results, ...summary } = report;
    if (opt('--report')) writeFileSync(opt('--report'), JSON.stringify(report, null, 1) + '\n');
    console.log(JSON.stringify(summary));
  } finally { await renderer.close(); }
}
