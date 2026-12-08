// Renders scene.html frame by frame in headless Chromium and pipes the frames to ffmpeg.
//
//   node render.mjs                 -> video.mp4 (1080x1350, H.264, 30 fps, no audio)
//   node render.mjs --stills 2,9,20 -> check/still_<t>.png for the given times in seconds
//
// The data file is read once and handed to the page; every number on screen is computed
// from it, and the computed headline numbers are checked against the file's "numbers" block.
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire('/Users/saifulislam/code/agentic-mapbox/');
const { chromium } = require('playwright');

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA = process.env.DATA || '/Users/saifulislam/code/style/runs/c044/data/bending_spoons.json';
const OUT = path.join(HERE, 'video.mp4');
const FPS = 30, W = 1080, H = 1350;

const raw = JSON.parse(fs.readFileSync(DATA, 'utf8'));
const argv = process.argv.slice(2);
const stillsArg = argv.includes('--stills') ? argv[argv.indexOf('--stills') + 1] : null;

function check(summary) {
  const n = raw.numbers;
  const near = (a, b, tol) => Math.abs(a - b) <= tol;
  const checks = [
    ['peak week', summary.peakWeek === n.cost_peak_week],
    ['peak value', near(summary.peak, n.per_contrib_peak, 0.001)],
    ['last value', near(summary.last, n.per_contrib_last, 0.001)],
    ['fall since peak %', near(summary.fallPct, n.per_contrib_change_since_peak_pct, 0.05)],
    ['times week 1', near(summary.vsW1, n.per_contrib_change_since_w1_x, 0.01)],
    ['cost per PR peak', near(summary.cppPeak, n.cost_peak, 0.001)],
    ['cost per PR last', near(summary.cppLast, n.cost_last, 0.001)],
    ['PRs per contributor last', near(summary.prsLast, n.prs_change_since_w1_x, 0.001)],
  ];
  for (const [name, ok] of checks) if (!ok) throw new Error(`number check failed: ${name}`);
  // the derived series really is the product of the two charts
  for (const w of Object.keys(raw.cost_per_contributor)) {
    const prod = raw.cost_per_pr[w] * raw.prs_per_contributor[w];
    if (!near(prod, raw.cost_per_contributor[w], 0.002)) throw new Error(`product check failed at week ${w}`);
  }
  console.log('numbers ok:', JSON.stringify(summary.labels), 'font ok:', summary.fontOk);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(HERE, 'scene.html'));
const summary = await page.evaluate(d => window.init(d), raw);
check(summary);
const DUR = await page.evaluate(() => window.DUR);
const clip = { x: 0, y: 0, width: W, height: H };

if (stillsArg) {
  console.log('zoom card vs line:', JSON.stringify(await page.evaluate(() => window.debugCard())));
  const dir = path.join(HERE, 'check');
  fs.mkdirSync(dir, { recursive: true });
  for (const s of stillsArg.split(',').map(Number)) {
    await page.evaluate(t => window.renderFrame(t), s);
    await page.screenshot({ path: path.join(dir, `still_${s.toFixed(2)}.png`), clip });
  }
  await browser.close();
  console.log('stills written to', dir);
  process.exit(0);
}

const frames = Math.round(DUR * FPS);
const ff = spawn('ffmpeg', [
  '-y', '-hide_banner', '-loglevel', 'error',
  '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'png', '-i', '-',
  '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-profile:v', 'high', '-tune', 'animation',
  '-r', String(FPS), '-g', String(FPS * 2),
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
  '-an', '-movflags', '+faststart', OUT,
], { stdio: ['pipe', 'inherit', 'inherit'] });
const done = new Promise((res, rej) => ff.on('close', c => (c === 0 ? res() : rej(new Error('ffmpeg exit ' + c)))));

const t0 = Date.now();
for (let i = 0; i < frames; i++) {
  await page.evaluate(t => window.renderFrame(t), i / FPS);
  const buf = await page.screenshot({ type: 'png', clip });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  if (i % 150 === 0) console.log(`frame ${i}/${frames}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ff.stdin.end();
await done;
await browser.close();
console.log(`wrote ${OUT}: ${frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
