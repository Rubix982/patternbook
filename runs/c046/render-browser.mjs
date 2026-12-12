// runs/c046/render-browser.mjs
// Renders the five C-029 test pictures through oil-impasto, impressionist and alla-prima at their default dials, in a
// browser (Lumenary's styles draw on a canvas), and writes PNGs to runs/c046/browser/<style>/<picture>.png.
//   PLAYWRIGHT=<path to the playwright package> node runs/c046/render-browser.mjs
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { decodePng, encodePng } from '../../engine/png.js';

const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..', '..');
const { chromium } = process.env.PLAYWRIGHT ? createRequire(process.env.PLAYWRIGHT + '/')('playwright') : await import('playwright');
const page = join(here, 'browser', 'page.html');
writeFileSync(page, '<!doctype html><meta charset="utf-8"><body><script src="../../../engine/engine.js"></script></body>');
const pics = readdirSync(join(root, 'engine/check/pictures')).filter((f) => f.endsWith('.png')).sort();
const styles = ['oil-impasto', 'impressionist', 'alla-prima'];
const browser = await chromium.launch(), tab = await browser.newPage();
tab.on('pageerror', (e) => console.log('page error', String(e).slice(0, 200)));
await tab.goto(pathToFileURL(page).href);
for (const f of pics) {
  const img = decodePng(readFileSync(join(root, 'engine/check/pictures', f)));
  for (const id of styles) {
    const t0 = Date.now();
    const out = await tab.evaluate(({ id, w, h, data }) => {
      const r = window.PatternbookEngine.service.treat(id, { width: w, height: h, data: new Uint8ClampedArray(data) }, {});
      return { width: r.image.width, height: r.image.height, data: Array.from(r.image.data) };
    }, { id, w: img.width, h: img.height, data: Array.from(img.data) });
    mkdirSync(join(here, 'browser', id), { recursive: true });
    writeFileSync(join(here, 'browser', id, f), encodePng({ width: out.width, height: out.height, data: Uint8Array.from(out.data) }));
    console.log(id, f, out.width + 'x' + out.height, Date.now() - t0, 'ms');
  }
}
await browser.close();
