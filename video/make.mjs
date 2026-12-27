#!/usr/bin/env node
// node video/make.mjs <page.html> [--out DIR] [--size 1080x1350] [--fps 30] [--secs 30-45] [--skip-render]
//
// One command from a scene page to a checked video: films the page (video/render.mjs, with the text audit), measures
// the video (tools/video-profile.py), and writes DIR/report.md and DIR/report.json with every check this library
// knows for an explainer video in a feed. DIR defaults to the page's folder. --skip-render re-checks an existing
// DIR/video.mp4 and its audit.
//
// The checks, and where each came from:
//   format          the feed's file: size, 30 fps, H.264 in yuv420p, no audio, length inside --secs (C-044's brief)
//   default         METHOD.md's video default checklist (C-044): 0–6, lower is further from what an unguided agent makes
//   type            sentences under 48 px and labels under 39 px: a phone shows the 1080-wide frame about 390 px wide,
//                   so these read as about 17 px and 14 px, where the writeup pages settled (field notes, 2026-12-06)
//   reading time    every text of 3 or more words stays readable for at least words / 3 + 0.5 s (about 180 words a
//                   minute, the rate subtitle guidelines allow)
//   thumbnail       the first frame's text, since the feed shows it before anything plays (all three C-044 agents
//                   made frame 0 complete on their own; one of them opened on context instead of the finding)
//   controls        text in the bottom 140 px, where the feed's own controls may sit over it (assumed, not measured)
//   scenes          the sentences on screen at each scene, to read for the two lessons a script can't judge: the
//                   first scene says what was found and why, and every term is defined where it first appears
//   handovers       hard cuts, where one picture is swapped for the next in a single frame. Not wrong in themselves, but
//                   the first prmap video had one at every change of scene, and its viewer found it abrupt
//   story           every sentence in order, to read aloud against four questions a script can't answer
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(here);
const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const page = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));
if (!page) { console.log("usage: node video/make.mjs <page.html> [--out DIR] [--size 1080x1350] [--fps 30] [--secs 30-45] [--skip-render]"); process.exit(1); }
const dir = path.resolve(flag("out", path.dirname(page)));
const size = flag("size", "1080x1350"), fps = +flag("fps", 30);
const [W, H] = size.split("x").map(Number);
const [minS, maxS] = flag("secs", "30-45").split("-").map(Number);
const video = path.join(dir, "video.mp4"), auditFile = path.join(dir, "video.audit.json");
fs.mkdirSync(dir, { recursive: true });

if (!args.includes("--skip-render")) {
  const r = spawnSync("node", [path.join(here, "render.mjs"), page, "--size", size, "--fps", String(fps), "--out", video, "--audit", "0.5"], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status || 1);
}
const py = fs.existsSync(path.join(root, ".venv/bin/python")) ? path.join(root, ".venv/bin/python") : "python3";
const pr = spawnSync(py, ["-I", path.join(root, "tools/video-profile.py"), video, "--out", dir], { encoding: "utf8" });
if (pr.status !== 0) { console.log(pr.stdout, pr.stderr); process.exit(1); }
const profile = Object.values(JSON.parse(fs.readFileSync(path.join(dir, "profile.json"), "utf8")))[0];
const audit = fs.existsSync(auditFile) ? JSON.parse(fs.readFileSync(auditFile, "utf8")) : null;
const source = [page, ...fs.readdirSync(path.dirname(page)).filter((f) => /\.(js|mjs|css)$/.test(f) && !/^(timeline|render|make)\.m?js$/.test(f)).map((f) => path.join(path.dirname(page), f))]
  .filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, "utf8")).join("\n");

// ---- colour helpers ----
const hls = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (!d) return { h: 0, l, s: 0 };
  const s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
  const h = mx === r ? ((g - b) / d + (g < b ? 6 : 0)) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: h * 60, l, s };
};
const hexes = [...new Set((source.match(/#[0-9a-fA-F]{6}\b/g) || []).map((h) => h.toLowerCase()))];

// ---- format ----
const f = profile.format;
const format = [
  ["size", `${f.width}×${f.height}`, f.width === W && f.height === H],
  ["frame rate", `${f.fps} fps`, Math.abs(f.fps - fps) < 0.01],
  ["codec", `${f.codec} ${f.pix_fmt}`, f.codec === "h264" && f.pix_fmt === "yuv420p"],
  ["audio", f.audio ? "has an audio track" : "none", !f.audio],
  ["length", `${f.duration_s} s (allowed ${minS}–${maxS})`, f.duration_s >= minS - 0.05 && f.duration_s <= maxS + 0.05],
];

// ---- the video default checklist (METHOD.md, C-044) ----
// Uppercase labels: a CSS text-transform with letter-spacing, or (on a canvas) an all-caps string of two or more words.
const capsString = (source.match(/['"`]([A-Z][A-Z0-9&]+(?:\s+[·•|\-–—]?\s*[A-Z0-9&]+)+)['"`]/) || [])[1];
const upper = (/text-transform:\s*uppercase/.test(source) && /letter-spacing/.test(source)) || capsString || false;
// Fade-and-rise: a vertical offset that shrinks while the opacity grows (translateY in CSS, or a "rise" on a canvas).
const rises = /translateY|\brise\b|fadeRise|riseIn/.test(source);
const cubic = /Math\.pow\(\s*1\s*-\s*\w+\s*,\s*3\s*\)|4\s*\*\s*(\w)\s*\*\s*\1\s*\*\s*\1|cubic-bezier|ease-out|ease-in-out|cubicOut\(|cubicInOut\(/.test(source);
const c = profile.colours, m = profile.motion;
const def = [
  ["near-black blue-green ground", `${c.ground} (hue ${c.ground_hue}°, light ${c.ground_light})`,
    c.ground_light < 0.16 && c.ground_sat > 0.08 && c.ground_hue >= 150 && c.ground_hue <= 235],
  ["warm off-white text", hexes.filter((h) => { const x = hls(h); return x.l > 0.82 && x.h >= 25 && x.h <= 55 && x.s > 0.08 && x.s < 0.7; }).join(" ") || "none in the source",
    hexes.some((h) => { const x = hls(h); return x.l > 0.82 && x.h >= 25 && x.h <= 55 && x.s > 0.08 && x.s < 0.7; })],
  ["amber or orange accent", c.accents.filter((a) => a.hue >= 20 && a.hue <= 45).map((a) => `${a.hex} (${a.hue}°)`).join(" ") || "none on screen",
    c.accents.some((a) => a.hue >= 20 && a.hue <= 45)],
  ["uppercase letter-spaced label", upper ? (upper === true ? "text-transform: uppercase in the source" : `“${upper}” in the source`) : "—", !!upper],
  ["fade-and-rise with cubic easing", [rises && "text rises as it fades in", cubic && "cubic easing"].filter(Boolean).join(" + ") || "—", rises && cubic],
  ["no cuts and nothing sliding", `${profile.cuts_at_s.length} cuts, large motion ${(m.large_motion_share * 100).toFixed(0)}%, sliding ${((m.moving_share ?? 0) * 100).toFixed(1)}% of frames`,
    profile.cuts_at_s.length === 0 && m.large_motion_share === 0 && (m.moving_share ?? 0) < 0.005],
];
const defScore = def.filter((d) => d[2]).length;

// ---- text: type size, reading time, thumbnail, controls ----
const words = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
const isSentence = (s) => words(s) >= 5 || /[.!?:]$/.test(s);
const texts = new Map();
for (const smp of audit?.samples || []) for (const it of smp.items) {
  if (it.opacity < 0.6) continue;
  const e = texts.get(it.text) || { text: it.text, px: it.px, first: smp.t, seen: 0, top: it.top };
  e.px = Math.min(e.px, it.px); e.seen += 1; e.top = Math.max(e.top, it.top); texts.set(it.text, e);
}
const every = audit?.every_s || 0.5;
// text written in letter by letter shows up as many prefixes of one text: keep only the finished text
const all = [...texts.values()].filter((e) => ![...texts.keys()].some((k) => k !== e.text && k.startsWith(e.text)));
const smallSent = all.filter((e) => isSentence(e.text) && e.px < 48);
const smallLabel = all.filter((e) => !isSentence(e.text) && e.px < 39);
const tooShort = all.filter((e) => words(e.text) >= 3).map((e) => ({ ...e, had: +(e.seen * every).toFixed(1), need: +(words(e.text) / 3 + 0.5).toFixed(1) })).filter((e) => e.had < e.need);
const bottom = all.filter((e) => e.top > H - 140);
const first = (audit?.samples?.[0]?.items || []).filter((it) => it.opacity >= 0.6).map((it) => it.text);
const sceneStarts = [0, ...m.scene_changes_at_s];
const scenes = sceneStarts.map((s) => {
  const smp = (audit?.samples || []).reduce((best, x) => (Math.abs(x.t - (s + 1.5)) < Math.abs(best.t - (s + 1.5)) ? x : best), { t: 1e9, items: [] });
  return { at: s, text: smp.items.filter((it) => it.opacity >= 0.6 && isSentence(it.text)).map((it) => it.text) };
});

// The sentences in the order they appear, leaving out ones that only sit in a page or a file being shown (small type).
const script = all.filter((e) => isSentence(e.text) && e.px >= 40 && !/[{};=]/.test(e.text)).sort((a, b) => a.first - b.first);
const cutsAt = profile.cuts_at_s;

// ---- report ----
const ok = (b) => (b ? "✓" : "✗");
const short = (s, n = 90) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
let md = `# Video report — ${path.relative(root, video)}\n\nMade ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC by video/make.mjs from \`${path.relative(root, path.resolve(page))}\`. Contact sheet: \`${path.basename(profile.contact_sheet)}\`.\n\n`;
md += `## Format\n\n| | | |\n|---|---|---|\n${format.map(([k, v, b]) => `| ${ok(b)} | ${k} | ${v} |`).join("\n")}\n\n`;
md += `## The video default checklist: ${defScore}/6\n\nWhat an unguided agent makes (METHOD.md, C-044). Each ✓ is a trait of that default; lower is further from it.\n\n| | trait | here |\n|---|---|---|\n${def.map(([k, v, b]) => `| ${b ? "✓" : "·"} | ${k} | ${v} |`).join("\n")}\n\n`;
md += `## Handovers\n\n${cutsAt.length ? `Hard cuts at ${cutsAt.map((s) => s + " s").join(", ")}. For each: what in the picture before could the next one grow out of? Keep a cut only if the jump is the point.` : "No hard cuts."}\n\n`;
if (!audit) md += `## Text\n\nNo text audit (the page draws on a canvas, or the render ran with --audit 0), so type size and reading time weren't checked.\n\n`;
else {
  md += `## Type size\n\n${all.length} texts seen. Sentences under 48 px: ${smallSent.length}. Labels under 39 px: ${smallLabel.length}.\n\n`;
  for (const e of [...smallSent, ...smallLabel]) md += `- ${e.px} px at ${e.first} s — “${short(e.text)}”\n`;
  md += `\n## Reading time\n\nTexts of 3 or more words on screen for less than words / 3 + 0.5 s: ${tooShort.length}.\n\n`;
  for (const e of tooShort) md += `- ${e.had} s, needs ${e.need} s — “${short(e.text)}”\n`;
  md += `\n## Thumbnail (frame 0)\n\n${first.length ? first.map((t) => `- “${short(t, 120)}”`).join("\n") : "- **no text**: the feed shows this frame before anything plays"}\n\n`;
  md += `## Bottom 140 px (may sit under the feed's controls)\n\n${bottom.length ? bottom.map((e) => `- “${short(e.text)}” (top at ${e.top} px)`).join("\n") : "- nothing"}\n\n`;
  md += `## The story, to read aloud\n\n${script.map((e) => `- ${e.first.toFixed(1)} s: “${short(e.text, 140)}”`).join("\n")}\n\nWho has the problem? Does something go wrong for them? Would a viewer say "that has happened to me"? Does the ending answer the opening?\n\n`;
  md += `## Scenes, to read for what a script can't judge\n\nDoes the first scene say what was found and why? Is every term defined where it first appears?\n\n`;
  for (const s of scenes) md += `- **${s.at.toFixed(1)} s**: ${s.text.length ? s.text.map((t) => `“${short(t, 140)}”`).join(" / ") : "(no sentences)"}\n`;
}
md += `\n## Motion\n\n${m.scenes} scenes (median ${m.median_scene_s} s), ${profile.cuts_at_s.length} cuts; still ${(m.still_share * 100).toFixed(0)}% of frames, large motion ${(m.large_motion_share * 100).toFixed(0)}%; ${m.holds_over_1s} holds over 1 s (${m.hold_seconds_total} s, longest ${m.longest_hold_s} s).\n`;
fs.writeFileSync(path.join(dir, "report.md"), md);
fs.writeFileSync(path.join(dir, "report.json"), JSON.stringify({ format, default: { score: defScore, traits: def }, type: { sentences_under_48: smallSent, labels_under_39: smallLabel },
  handovers: { hard_cuts_at_s: cutsAt }, story: script.map((e) => ({ t: e.first, text: e.text })), reading_time: tooShort, thumbnail: first, bottom, scenes, motion: m }, null, 1));
console.log(`\n${path.relative(process.cwd(), path.join(dir, "report.md"))}`);
console.log(`  format ${format.every((x) => x[2]) ? "ok" : "✗ " + format.filter((x) => !x[2]).map((x) => x[0]).join(", ")} · default ${defScore}/6 · hard cuts ${cutsAt.length} · ` +
  (audit ? `small sentences ${smallSent.length} · small labels ${smallLabel.length} · too short ${tooShort.length} · thumbnail ${first.length ? "has text" : "EMPTY"}` : "no text audit"));
