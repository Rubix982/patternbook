#!/usr/bin/env node
// node video/blind.mjs <run-dir> <video-x.mp4> <video-y.mp4> ["question" ...]
//
// The video version of tools/blind.sh: puts two videos in random order on one page, at the size a phone's feed shows
// them (390 px wide), each muted and looping as the feed plays it, with a button to see it full size. Writes
// <run-dir>/blind/index.html, video-1.mp4 and video-2.mp4 (copies, so file names give nothing away) and
// <run-dir>/.blind-key, and opens the page. Don't open the key, or compare file sizes, until the judge has answered.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";

const [dir, x, y, ...questions] = process.argv.slice(2);
if (!dir || !x || !y) { console.log('usage: node video/blind.mjs <run-dir> <video-x.mp4> <video-y.mp4> ["question" ...]'); process.exit(1); }
const out = path.join(dir, "blind");
fs.mkdirSync(out, { recursive: true });
const flip = crypto.randomInt(2) === 1;
const [first, second] = flip ? [y, x] : [x, y];
fs.copyFileSync(first, path.join(out, "video-1.mp4"));
fs.copyFileSync(second, path.join(out, "video-2.mp4"));
fs.writeFileSync(path.join(dir, ".blind-key"), `video-1=${path.resolve(first)}\nvideo-2=${path.resolve(second)}\n`);
const qs = questions.length ? questions : ["Which looks less AI-made?", "Which would you rather watch to the end in your feed?", "One line on each: what gives it away?"];
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
fs.writeFileSync(path.join(out, "index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Blind pick</title>
<style>
  body { margin: 0; background: #ececea; color: #151515; font: 17px/1.5 -apple-system, system-ui, sans-serif; }
  main { max-width: 980px; margin: 0 auto; padding: 32px 24px 64px; }
  h1 { font-size: 22px; margin: 0 0 6px; } p { margin: 0 0 18px; color: #444; }
  .pair { display: flex; gap: 48px; justify-content: center; flex-wrap: wrap; }
  figure { margin: 0; text-align: center; } figcaption { font-weight: 600; margin: 10px 0 6px; }
  video { width: 390px; height: 487.5px; background: #000; border-radius: 10px; }
  .big video { width: min(1080px, 92vw); height: auto; }
  button { font: inherit; padding: 6px 12px; border: 1px solid #999; border-radius: 6px; background: #fff; cursor: pointer; }
  ol { margin: 28px auto 0; max-width: 820px; }
</style></head><body><main>
<h1>Blind pick</h1>
<p>Two videos, shown at the size a phone's feed plays them, muted and looping. Watch both all the way through, then answer below.</p>
<div class="pair">
  <figure><video src="video-1.mp4" muted loop autoplay playsinline></video><figcaption>Video 1</figcaption><button data-v="0">Full size</button></figure>
  <figure><video src="video-2.mp4" muted loop autoplay playsinline></video><figcaption>Video 2</figcaption><button data-v="1">Full size</button></figure>
</div>
<ol>${qs.map((q) => `<li>${esc(q)}</li>`).join("")}</ol>
</main>
<script>
for (const b of document.querySelectorAll("button")) b.onclick = () => {
  const f = b.closest("figure"); f.classList.toggle("big"); b.textContent = f.classList.contains("big") ? "Phone size" : "Full size";
};
</script></body></html>
`);
spawnSync("open", [path.join(out, "index.html")]);
console.log(`Blind page ready: file://${path.resolve(out, "index.html")}\nKey: ${path.join(dir, ".blind-key")} (don't open it until the judge has answered)`);
