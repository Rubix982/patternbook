// service/check-batch.mjs
// C-058's measurement: every generator over a set of items through one style, in two cuttings (the style's own
// seed), to see whether the pictures of one set stay apart. For each generator: likeness of each picture to its
// source (Pearson r of brightness, 48 x 48, as explore's min_likeness); each picture's distance to its nearest other
// picture in the set (explore's dist); and the "hand" distance, one item rendered in two cuttings, as the baseline a
// difference between two items has to beat.
//   node service/check-batch.mjs <items.json> --style parchin-kari --out runs/c058/measure.json [--width 600 --height 315]
import { readFileSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Renderer } from './renderer.mjs';
import { runBatch, dist } from './batch.mjs';
import { GENERATOR_NAMES } from '../engine/core/generators.js';

const args = process.argv.slice(2), opt = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const file = args[0], style = opt('--style', 'parchin-kari'), out = opt('--out', null), width = Number(opt('--width', 600)), height = Number(opt('--height', 315));
const { items } = JSON.parse(readFileSync(file, 'utf8'));
const renderer = new Renderer(), scratch = mkdtempSync(join(tmpdir(), 'c058-')), R = { style, size: [width, height], items: items.length, generators: {} };
const median = (xs) => { const s = [...xs].sort((a, b) => a - b); return s[Math.floor(s.length / 2)]; };
try {
  for (const g of (opt('--generators', GENERATOR_NAMES.join(','))).split(',')) {
    const run = async (craft_seed) => runBatch({ defaults: { generator: g, style, width, height, craft_seed }, items: items.map(({ name, parts, palette }) => ({ name, parts, palette })) },
      { out: join(scratch, `${g}-${craft_seed}`), keep: true }, renderer);
    const a = await run(2), b = await run(9);
    const nn = a.results.map((x, i) => Math.min(...a.results.filter((_, j) => j !== i).map((y) => dist(x.px, y.px))));
    const hand = a.results.map((x, i) => dist(x.px, b.results[i].px)), handMedian = median(hand);
    const like = a.results.map((x) => x.likeness), close = [];
    for (let i = 0; i < a.results.length; i++) for (let j = i + 1; j < a.results.length; j++) if (dist(a.results[i].px, a.results[j].px) <= handMedian) close.push([a.results[i].name, a.results[j].name]);
    await renderer.call('drop', [...a.results, ...b.results].map((x) => x.handle));
    R.generators[g] = {
      likenessMedian: +median(like).toFixed(3), likenessMin: +Math.min(...like).toFixed(3), likenessAtLeast03: +(like.filter((l) => l >= 0.3).length / like.length).toFixed(3),
      nearestMin: +Math.min(...nn).toFixed(4), nearestMedian: +median(nn).toFixed(4), handMedian: +handMedian.toFixed(4), pairsWithinHand: close.length, closest: close.slice(0, 5),
      msPerPicture: Math.round((a.ms + b.ms) / (2 * items.length)),
    };
    R.generators[g].pass = R.generators[g].likenessAtLeast03 >= 0.9 && R.generators[g].nearestMin > handMedian;
    console.error(g, JSON.stringify(R.generators[g]));
  }
} finally { await renderer.close(); }
if (out) writeFileSync(out, JSON.stringify(R, null, 1) + '\n');
console.log(JSON.stringify(Object.fromEntries(Object.entries(R.generators).map(([g, v]) => [g, v.pass]))));
