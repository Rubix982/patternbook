// Renders index.html frame by frame with Playwright's Chromium and pipes the
// frames into ffmpeg.
//
//   node render.mjs stills 0,8.6,20,31,42   -> stills/t_<sec>.png
//   node render.mjs video                   -> video.mp4 (1080x1350, H.264, 30 fps, no audio)
import { createRequire } from "module";
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const require = createRequire("/Users/saifulislam/code/agentic-mapbox/");
const { chromium } = require("playwright");

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DATA = "/Users/saifulislam/code/style/runs/c044/data/subq_savant.json";
const W = 1080, H = 1350, FPS = 30;

const [mode = "video", arg = ""] = process.argv.slice(2);
const data = JSON.parse(fs.readFileSync(DATA, "utf8"));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on("pageerror", e => { console.error("page error:", e.message); process.exit(1); });
await page.addInitScript(d => { window.__DATA__ = d; }, data);
await page.goto("file://" + path.join(HERE, "index.html"));
await page.waitForFunction(() => window.__READY__ === true);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);

const frameAt = async t => {
  await page.evaluate(tt => window.renderAt(tt), t);
  return page.screenshot({ type: "png", clip: { x: 0, y: 0, width: W, height: H } });
};

if (mode === "stills") {
  const dir = path.join(HERE, "stills");
  fs.mkdirSync(dir, { recursive: true });
  for (const s of arg.split(",").map(Number)) {
    fs.writeFileSync(path.join(dir, `t_${s.toFixed(1)}.png`), await frameAt(s));
  }
  console.log("stills written to", dir);
} else {
  const out = path.join(HERE, "video.mp4");
  const ff = spawn("ffmpeg", [
    "-y", "-hide_banner", "-loglevel", "error",
    "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
    "-c:v", "libx264", "-preset", "slow", "-crf", "18", "-profile:v", "high",
    "-pix_fmt", "yuv420p", "-r", String(FPS), "-an", "-movflags", "+faststart",
    out,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const frames = Math.round(duration * FPS);
  const t0 = Date.now();
  for (let i = 0; i < frames; i++) {
    const buf = await frameAt(i / FPS);
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
    if (i % 150 === 0) console.log(`frame ${i}/${frames}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on("close", c => c === 0 ? res() : rej(new Error("ffmpeg exit " + c))));
  console.log(`wrote ${out}: ${frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
