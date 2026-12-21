#!/usr/bin/env node
// engine/generate.mjs: a generator's source from the command line (C-058). Node only, no browser: it writes the SVG
// and its recipe; to render through a style, use service/batch.mjs or the MCP server's generate tool.
//
//   node engine/generate.mjs list
//   node engine/generate.mjs <generator> (--parts <parts.json> | --weights 5,3,2) --out <file.svg> [key=value ...]
//
// parts.json is a list of { "label": ..., "weight": ... }. Keys: width, height, margin, frame (none | border | circle), palette
// (a name), seed, and the generator's own (gap, count, relax). Writes <file.svg> and <file>.json (the recipe).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { generate, GENERATORS, PALETTE_NAMES, CLASSES, generatorsOf } from './core/generators.js';

const args = process.argv.slice(2), opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null), [name] = args;
if (!name || name === 'help' || name === '--help') {
  console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).slice(1).map((l) => l.slice(3)).join('\n'));
  process.exit(0);
}
if (name === 'list') {
  for (const cls of Object.keys(CLASSES)) {
    console.log(`${cls === 'background' ? 'Backgrounds' : 'Profile pictures'} (default ${CLASSES[cls].join(' x ')}):`);
    for (const g of generatorsOf(cls)) console.log(`  ${g.padEnd(13)} ${GENERATORS[g].about}`);
  }
  console.log(`\npalettes: ${PALETTE_NAMES.join(', ')}`);
  process.exit(0);
}
const out = opt('--out');
if (!out) { console.error('Give --out <file.svg>.'); process.exit(2); }
const parts = opt('--parts') ? JSON.parse(readFileSync(opt('--parts'), 'utf8'))
  : opt('--weights') ? opt('--weights').split(',').map((w, i) => ({ label: `part ${i + 1}`, weight: Number(w) })) : null;
if (!parts) { console.error('Give --parts <parts.json> or --weights 5,3,2.'); process.exit(2); }
const opts = {};
for (const a of args) {
  const m = /^(\w+)=(.*)$/.exec(a);
  if (m) opts[m[1]] = /^-?\d+(\.\d+)?$/.test(m[2]) ? Number(m[2]) : m[2];
}
try {
  const { svg, recipe } = generate(name, parts, opts);
  mkdirSync(dirname(out) || '.', { recursive: true });
  writeFileSync(out, svg);
  writeFileSync(out.replace(/\.svg$/, '') + '.json', JSON.stringify(recipe, null, 1) + '\n');
  console.log(JSON.stringify({ wrote: out, generator: recipe.generator, parts: recipe.parts.length, seed: recipe.seed }));
} catch (e) { console.error(e.message); process.exit(1); }
