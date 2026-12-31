#!/usr/bin/env node
// node video/storyboard.mjs <page.html> [--size 1080x1350] [--out DIR] [--per 10]
//
// The whole video's layout in a minute, before filming it: one still at the end of every beat of the page's story
// (window.__story, from Timeline.beats), tiled into sheets of --per, with storyboard.md listing each beat's time and
// caption. Look at it for what no check judges: a sheet dimmed until it reads as empty, one sheet showing behind
// another, a picture that doesn't match its caption. (2026-12-31: this was done by hand about ten times for one video,
// with a scratch script for the beat times; two runs wrote into one folder and overwrote each other.)
// DIR defaults to <page's folder>/storyboard/<size>, so the tall and wide boards never share a folder.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const page = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));
if (!page) { console.log("usage: node video/storyboard.mjs <page.html> [--size 1080x1350] [--out DIR] [--per 10]"); process.exit(1); }
const size = flag("size", "1080x1350"), [W, H] = size.split("x").map(Number), per = +flag("per", 10);
const dir = path.resolve(flag("out", path.join(path.dirname(page), "storyboard", size)));
fs.rmSync(path.join(dir, "stills"), { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });

const r = spawnSync("node", [path.join(here, "render.mjs"), page, "--size", size, "--stills", "beats", "--out", path.join(dir, "board.mp4")], { encoding: "utf8" });
if (r.status !== 0) { console.log(r.stdout + r.stderr); process.exit(r.status || 1); }
const shots = JSON.parse(fs.readFileSync(path.join(dir, "stills", "beats.json"), "utf8"));

// sheets of `per` tiles: five across for a tall frame, four for a wide one
const cols = W < H ? 5 : 4, tw = W < H ? 432 : 480, th = Math.round(tw * H / W), sheets = [];
for (let s = 0; s * per < shots.length; s++) {
  const part = shots.slice(s * per, (s + 1) * per), n = part.length, out = path.join(dir, `storyboard-${s + 1}.png`);
  const inputs = part.flatMap((x) => ["-i", path.join(dir, "stills", x.name)]);
  const scale = part.map((_, k) => `[${k}:v]scale=${tw}:${th}[s${k}];`).join("");
  const stack = n === 1 ? "[s0]null" : part.map((_, k) => `[s${k}]`).join("") + `xstack=inputs=${n}:layout=` +
    part.map((_, k) => `${(k % cols) * tw}_${Math.floor(k / cols) * th}`).join("|") + ":fill=black";
  const f = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...inputs, "-filter_complex", scale + stack, out], { encoding: "utf8" });
  if (f.status !== 0) { console.log(f.stderr); process.exit(1); }
  sheets.push(out);
}
const md = `# Storyboard — ${path.basename(page)} at ${size}\n\nOne still at the end of each beat. Sheets: ${sheets.map((x) => path.basename(x)).join(", ")}.\n\n` +
  `| # | beat | at | caption |\n|---|---|---|---|\n` + shots.map((x, k) => `| ${k + 1} | ${x.id} | ${x.at.toFixed(1)} s | ${String(x.say).replace(/\|/g, "/")} |`).join("\n") + "\n";
fs.writeFileSync(path.join(dir, "storyboard.md"), md);
console.log(`${shots.length} beats → ${sheets.map((x) => path.relative(process.cwd(), x)).join(", ")}`);
