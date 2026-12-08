// Renders video.html to video.mp4: 1080x1350, 30 fps, H.264, no audio.
//
//   node render.mjs                 -> video.mp4
//   node render.mjs --stills 0,9,34 -> check/still-<t>.png, one per time in seconds
//
// Each frame is a screenshot of video.html after window.setTime(frame / 30),
// piped straight into ffmpeg, so the output is the same on every run.
import { createRequire } from "node:module";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const require = createRequire("/Users/saifulislam/code/agentic-mapbox/");
const { chromium } = require("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const FPS = 30, W = 1080, H = 1350;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.goto(pathToFileURL(path.join(here, "video.html")).href);
await page.evaluate(() => document.fonts.ready);
const duration = await page.evaluate(() => window.DURATION);

const stillsArg = process.argv.indexOf("--stills");
if (stillsArg !== -1) {
  mkdirSync(path.join(here, "check"), { recursive: true });
  for (const t of process.argv[stillsArg + 1].split(",").map(Number)) {
    await page.evaluate((s) => window.setTime(s), t);
    await page.screenshot({ path: path.join(here, "check", `still-${t.toFixed(1)}.png`) });
  }
  await browser.close();
  process.exit(0);
}

const out = path.join(here, "video.mp4");
const ff = spawn("ffmpeg", [
  "-y", "-loglevel", "error",
  "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-",
  "-an",
  "-c:v", "libx264", "-preset", "slow", "-crf", "17", "-tune", "animation",
  "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
  "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
  "-profile:v", "high", "-r", String(FPS), "-movflags", "+faststart",
  out,
], { stdio: ["pipe", "inherit", "inherit"] });
const done = new Promise((res, rej) => ff.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg exited ${c}`)))));

const frames = Math.round(duration * FPS);
const t0 = Date.now();
for (let i = 0; i < frames; i++) {
  await page.evaluate((s) => window.setTime(s), i / FPS);
  const png = await page.screenshot({ type: "png" });
  if (!ff.stdin.write(png)) await new Promise((r) => ff.stdin.once("drain", r));
  if (i % 150 === 0) console.log(`frame ${i}/${frames}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ff.stdin.end();
await done;
await browser.close();
console.log(`wrote ${out}: ${frames} frames in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
