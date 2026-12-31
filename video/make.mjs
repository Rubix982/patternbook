#!/usr/bin/env node
// node video/make.mjs <page.html> [--out DIR] [--size 1080x1350] [--fps 30] [--secs 30-45] [--shown PX] [--skip-render] [--text]
// --text runs every check on the text and the story in about a minute without filming; film once they pass.
//
// One command from a scene page to a checked video: films the page (video/render.mjs, with the text audit), measures
// the video (tools/video-profile.py), and writes DIR/report.md and DIR/report.json with every check this library
// knows for an explainer video in a feed. DIR defaults to the page's folder. --skip-render re-checks an existing
// DIR/video.mp4 and its audit.
//
// The checks, and where each came from:
//   format          the feed's file: size, 30 fps, H.264 in yuv420p, no audio, length inside --secs (C-044's brief)
//   default         METHOD.md's video default checklist (C-044): 0–6, lower is further from what an unguided agent makes
//   type            sentences under 48 px and labels under 39 px in a 1080-wide frame: a phone shows it about 390
//                   px wide, so these read as about 17 and 14 px, where the writeup pages settled (field notes,
//                   2026-12-06). --shown PX is the width the frame is shown at (390, a phone, by default), and the
//                   thresholds are those 17 and 14 px at that width: a wide video for a README read on a desktop
//                   (--shown 830) is held to what its reader sees (2026-12-30: a 1600-wide video failed at 44 px)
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
//   plain story     the page's narration (window.__story, from Timeline.beats) and its labels, through
//                   skill/plain-story/check_story.py: field words before they are explained, internal names, numbers
//                   with nothing to compare to, and no why, main point or limits (2026-12-31: the epistasis video
//                   passed every check here, and its viewer said "it assumes vast built knowledge ... no one can read
//                   this outside of mechanistics"); and the page's titles (tab, h1, #title), which must state the
//                   finding, and lists of counted fragments ("one model, one task, three runs."), both added
//                   2026-12-31 when a hook title and such a list read to the viewer as machine writing
//   clipped         text cut off by the sheet it sits on, for 1.5 s or more (2026-12-30: the last line of two sheets
//                   was hidden once their labels went up to 48 px, and nothing else noticed)
//   hidden          text that is shown but under another element in every frame it is shown in (2026-12-31: a label
//                   under the sheet in front of it, and one under a 3D canvas, both found only by eye)
//   outside         text running outside the frame (2026-12-31: a four-line caption cut off at the top of its bar)
//   overlaps        two visible texts on top of each other (2026-12-31: a sketch's label on the line's label)
//   waiting at 0    a number sitting at zero for 2 s or more before it counts (2026-12-31: "0%" for 9 s)
//   empty sheets    a sheet on screen with nothing on it (2026-12-30: a tally sheet grew as an empty box before its
//                   numbers came in; the README already said not to, and it happened anyway)
//   still beats     beats in which nothing moves outside the captions for even a quarter of a second: a slide with
//                   a caption. On 2026-12-30 the viewer asked for "actual animations": numbers that count, bars that
//                   fill, 3D turns. This replaced "still frames over 60%" on 2026-12-31, which mostly measured the
//                   time captions are read (the epistasis videos were 75-77% still and the warning was dismissed every
//                   time); the share is still reported, and still judged at 60% for a page with no story.
//
// Every failed check ends up in "To fix" at the end of the report, with the helper in lib/timeline.js that fixes it.
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), root = path.dirname(here);
const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const page = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));
if (!page) { console.log("usage: node video/make.mjs <page.html> [--out DIR] [--size 1080x1350] [--fps 30] [--secs 30-45] [--shown PX] [--skip-render]"); process.exit(1); }
const dir = path.resolve(flag("out", path.dirname(page)));
const size = flag("size", "1080x1350"), fps = +flag("fps", 30);
const [W, H] = size.split("x").map(Number);
// the type thresholds in the frame's own pixels: about 17 and 14 px as seen, at the width the frame is shown at
const shown = +flag("shown", 390), SENT_PX = Math.round(17.33 * W / shown), LABEL_PX = Math.round(14.04 * W / shown);
const [minS, maxS] = flag("secs", "30-45").split("-").map(Number);
const video = path.join(dir, "video.mp4"), auditFile = path.join(dir, "video.audit.json");
fs.mkdirSync(dir, { recursive: true });

// --text: every check on the text and the story, without filming (format, motion and the default checklist need the film)
const TEXT = args.includes("--text");
if (!args.includes("--skip-render")) {
  const r = spawnSync("node", [path.join(here, "render.mjs"), page, "--size", size, "--fps", String(fps), "--out", video, "--audit", "0.5", ...(TEXT ? ["--audit-only"] : [])], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status || 1);
}
const py = fs.existsSync(path.join(root, ".venv/bin/python")) ? path.join(root, ".venv/bin/python") : "python3";
const audit = fs.existsSync(auditFile) ? JSON.parse(fs.readFileSync(auditFile, "utf8")) : null;
// The captions' boxes, left out when measuring whether the picture moves: a new caption changes pixels, not the picture.
const capBox = (() => {
  const says = new Set((audit?.story?.beats || []).map((b) => b.say));
  let u = null;
  for (const smp of audit?.samples || []) for (const it of smp.items || []) if (says.has(it.text) && it.box) {
    const [x0, y0, x1, y1] = it.box;
    u = u ? [Math.min(u[0], x0), Math.min(u[1], y0), Math.max(u[2], x1), Math.max(u[3], y1)] : [x0, y0, x1, y1];
  }
  return u && [u[0] - 8, u[1] - 8, u[2] + 8, u[3] + 8];
})();
let profile = { format: null, colours: null, motion: null, cuts_at_s: [], contact_sheet: "(text only: not filmed)" };
if (!TEXT) {
  const pr = spawnSync(py, ["-I", path.join(root, "tools/video-profile.py"), video, "--out", dir, ...(capBox ? ["--mask", capBox.join(",")] : [])], { encoding: "utf8" });
  if (pr.status !== 0) { console.log(pr.stdout, pr.stderr); process.exit(1); }
  profile = Object.values(JSON.parse(fs.readFileSync(path.join(dir, "profile.json"), "utf8")))[0];
}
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
const format = !f ? [] : [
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
const c = profile.colours, m = profile.motion || { scene_changes_at_s: [], still_share: 0, scenes: 0, median_scene_s: 0, large_motion_share: 0, holds_over_1s: 0, hold_seconds_total: 0, longest_hold_s: 0 };
const def = !c ? [] : [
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
// A counter (0 of 197, 3 of 197, … 81 of 197) is one text whose number changes: grouped by its words, shown as the last.
const shape = (t) => t.replace(/\d+(?:[.,]\d+)*/g, "#");
const texts = new Map();
// Read only where it can be read: shown, and not behind a sheet (2026-12-31: labels on a sheet that had stepped back,
// a little smaller, behind another were measured at 38 px; nobody reads them there)
for (const smp of audit?.samples || []) for (const it of smp.items) {
  if (it.opacity < 0.6 || (it.covered && !it.underText)) continue;
  const key = shape(it.text), e = texts.get(key) || { text: it.text, sizes: [], first: smp.t, seen: 0, top: it.top };
  e.text = it.text; e.sizes.push(it.px); e.seen += 1; e.top = Math.max(e.top, it.top); texts.set(key, e);
}
// Type size at rest: the size the text is shown at most of the time, not while its sheet grows or turns (the median).
for (const e of texts.values()) { const z = [...e.sizes].sort((a, b) => a - b); e.px = z[Math.floor(z.length / 2)]; }
const every = audit?.every_s || 0.5;
// Text written in letter by letter shows up as many partial texts of one text: keep only the finished one. A partial
// text is a shorter text whose letters all appear, in order, in a longer one that starts the same way (typed text can
// end in a word that was already there, like an answer after a blank).
const within = (a, b) => { let i = 0; for (const ch of b) if (ch === a[i]) i++; return i === a.length; };
const partial = (a, b) => a.length >= 6 && a.length < b.length && b.startsWith(a.slice(0, 6)) && within(a, b);
const all = [...texts.values()].filter((e) => ![...texts.values()].some((o) => o !== e && partial(e.text, o.text)));
const smallSent = all.filter((e) => isSentence(e.text) && e.px < SENT_PX);
const smallLabel = all.filter((e) => !isSentence(e.text) && e.px < LABEL_PX);
const tooShort = all.filter((e) => words(e.text) >= 3).map((e) => ({ ...e, had: +(e.seen * every).toFixed(1), need: +(words(e.text) / 3 + 0.5).toFixed(1) })).filter((e) => e.had < e.need);
const bottom = all.filter((e) => e.top > H - 140);
// clipped: seen cut off by its sheet in 3 or more samples (a sheet growing over its contents clips them for about a second)
const clipCount = new Map();
for (const smp of audit?.samples || []) for (const it of smp.items) if (it.clipped && it.opacity >= 0.6) clipCount.set(it.text, (clipCount.get(it.text) || 0) + 1);
const clipped = [...clipCount].filter(([, n]) => n >= 3).map(([text, n]) => ({ text, seconds: +(n * every).toFixed(1) }));
// empty sheets: when each sheet was on screen with nothing on it
// Text never seen: shown (opacity 0.6+) in 3 or more samples and under another element in every one of them. Text that
// is visible first and covered later (a sheet coming forward) is ordinary layering and is not counted.
const cover = new Map();
for (const smp of audit?.samples || []) for (const it of smp.items) {
  if (it.opacity < 0.6 || it.clipped || it.covered === undefined) continue;
  const e = cover.get(shape(it.text)) || { text: it.text, shown: 0, covered: 0, first: smp.t }; e.shown += 1; e.covered += it.covered ? 1 : 0; cover.set(shape(it.text), e);
}
const hidden = [...cover.values()].filter((e) => e.shown >= 3 && e.covered === e.shown);
// Text running outside the frame (a caption too long for its bar) in 3 or more samples.
const outCount = new Map();
for (const smp of audit?.samples || []) for (const it of smp.items) if (it.outside && it.opacity >= 0.6) outCount.set(shape(it.text), { text: it.text, n: (outCount.get(shape(it.text))?.n || 0) + 1 });
const outside = [...outCount.values()].filter((e) => e.n >= 3);
// Two visible texts on top of each other (more than a fifth of the smaller one's box) in 3 or more samples.
const pairs = new Map();
for (const smp of audit?.samples || []) {
  const vis = smp.items.filter((it) => it.box && it.opacity >= 0.6 && (!it.covered || it.underText));   // not text behind a sheet
  const area = (r) => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
  const meet = (a, b) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
  for (let i = 0; i < vis.length; i++) for (let j = i + 1; j < vis.length; j++) {
    const A = vis[i].lines?.length ? vis[i].lines : [vis[i].box], B = vis[j].lines?.length ? vis[j].lines : [vis[j].box];   // line by line
    const both = A.reduce((s, a) => s + B.reduce((t, b) => t + meet(a, b), 0), 0);
    const small = Math.min(A.reduce((s, a) => s + area(a), 0), B.reduce((s, b) => s + area(b), 0));
    if (both < 0.2 * small) continue;
    const key = [shape(vis[i].text), shape(vis[j].text)].sort().join(" | ");
    const e = pairs.get(key) || { a: vis[i].text, b: vis[j].text, n: 0, first: smp.t }; e.n += 1; pairs.set(key, e);
  }
}
const overlaps = [...pairs.values()].filter((e) => e.n >= 3);
// A number waiting at zero ("0%", "0 of 197") for 2 s or more before it counts: show it when it starts to move.
const zeros = new Map();
for (const smp of audit?.samples || []) for (const it of smp.items) {
  const nums = it.text.match(/\d[\d,.]*/g);
  if (!nums || it.opacity < 0.6 || !nums.every((x) => +x.replace(/,/g, "") === 0)) continue;
  const e = zeros.get(it.text) || { text: it.text, n: 0, first: smp.t }; e.n += 1; zeros.set(it.text, e);
}
const waiting = [...zeros.values()].filter((e) => e.n * (audit?.every_s || 0.5) >= 2);

const empties = new Map();
for (const smp of audit?.samples || []) for (const id of smp.empty_sheets || []) empties.set(id, [...(empties.get(id) || []), smp.t]);
const empty = [...empties].map(([sheet, at]) => ({ sheet, at }));
const first = (audit?.samples?.[0]?.items || []).filter((it) => it.opacity >= 0.6).map((it) => it.text);
const sceneStarts = [0, ...m.scene_changes_at_s];
const scenes = sceneStarts.map((s) => {
  const smp = (audit?.samples || []).reduce((best, x) => (Math.abs(x.t - (s + 1.5)) < Math.abs(best.t - (s + 1.5)) ? x : best), { t: 1e9, items: [] });
  return { at: s, text: smp.items.filter((it) => it.opacity >= 0.6 && isSentence(it.text)).map((it) => it.text) };
});

// The sentences in the order they appear, leaving out ones that only sit in a page or a file being shown (small type).
const script = all.filter((e) => isSentence(e.text) && e.px >= 40 && !/[{};=]/.test(e.text)).sort((a, b) => a.first - b.first);
const cutsAt = profile.cuts_at_s;

// The plain-story check (skill/plain-story), on the narration and on every other text on screen.
let plain = null;
if (audit?.story?.beats?.length) {
  const says = new Set(audit.story.beats.map((b) => b.say));
  const labels = all.filter((e) => !says.has(e.text)).map((e) => ({ text: e.text, at: e.first }));
  const sf = path.join(dir, "story.json"), lf = path.join(dir, "labels.json");
  fs.writeFileSync(sf, JSON.stringify({ ...audit.story, titles: audit.titles || [] }, null, 1)); fs.writeFileSync(lf, JSON.stringify(labels, null, 1));
  const pc = spawnSync(py, ["-I", path.join(root, "skill/plain-story/check_story.py"), sf, "--labels", lf, "--json"], { encoding: "utf8" });
  try { plain = JSON.parse(pc.stdout); } catch { console.log(`  the plain-story check failed to run: ${pc.stderr}`); }
}

// ---- report ----
const ok = (b) => (b ? "✓" : "✗");
const short = (s, n = 90) => (s.length > n ? s.slice(0, n - 1) + "…" : s);
let md = `# Video report — ${path.relative(root, video)}\n\nMade ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC by video/make.mjs from \`${path.relative(root, path.resolve(page))}\`. Contact sheet: \`${path.basename(profile.contact_sheet)}\`.\n\n`;
md += `## Format\n\n| | | |\n|---|---|---|\n${format.map(([k, v, b]) => `| ${ok(b)} | ${k} | ${v} |`).join("\n")}\n\n`;
md += `## The video default checklist: ${defScore}/6\n\nWhat an unguided agent makes (METHOD.md, C-044). Each ✓ is a trait of that default; lower is further from it.\n\n| | trait | here |\n|---|---|---|\n${def.map(([k, v, b]) => `| ${b ? "✓" : "·"} | ${k} | ${v} |`).join("\n")}\n\n`;
md += `## Handovers\n\n${cutsAt.length ? `Hard cuts at ${cutsAt.map((s) => s + " s").join(", ")}. For each: what in the picture before could the next one grow out of? Keep a cut only if the jump is the point.` : "No hard cuts."}\n\n`;
if (!audit) md += `## Text\n\nNo text audit (the page draws on a canvas, or the render ran with --audit 0), so type size and reading time weren't checked.\n\n`;
else {
  md += `## Type size\n\n${all.length} texts seen. Sentences under ${SENT_PX} px: ${smallSent.length}. Labels under ${LABEL_PX} px: ${smallLabel.length} (the frame shown ${shown} px wide).\n\n`;
  for (const e of [...smallSent, ...smallLabel]) md += `- ${e.px} px at ${e.first} s — “${short(e.text)}”\n`;
  md += `\n## Reading time\n\nTexts of 3 or more words on screen for less than words / 3 + 0.5 s: ${tooShort.length}.\n\n`;
  for (const e of tooShort) md += `- ${e.had} s, needs ${e.need} s — “${short(e.text)}”\n`;
  md += `\n## Clipped by its sheet\n\n${clipped.length ? clipped.map((e) => `- ${e.seconds} s — “${short(e.text)}”`).join("\n") : "- nothing"}\n`;
  md += `\n## Hidden, outside the frame, on top of each other, waiting at zero\n\n${[...hidden.map((e) => `- never visible: “${short(e.text)}”`), ...outside.map((e) => `- outside the frame: “${short(e.text)}”`),
    ...overlaps.map((e) => `- on top of each other: “${short(e.a, 50)}” / “${short(e.b, 50)}”`), ...waiting.map((e) => `- waits at zero: “${short(e.text)}”`)].join("\n") || "- nothing"}\n`;
  md += `\n## Sheets with nothing on them\n\n${empty.length ? empty.map((e) => `- ${e.sheet} at ${e.at.map((t) => t.toFixed(1) + " s").join(", ")}`).join("\n") : "- none"}\n`;
  md += `\n## Thumbnail (frame 0)\n\n${first.length ? first.map((t) => `- “${short(t, 120)}”`).join("\n") : "- **no text**: the feed shows this frame before anything plays"}\n\n`;
  md += `## Bottom 140 px (may sit under the feed's controls)\n\n${bottom.length ? bottom.map((e) => `- “${short(e.text)}” (top at ${e.top} px)`).join("\n") : "- nothing"}\n\n`;
  if (plain) {
    const st = plain.stats;
    md += `## Plain story (skill/plain-story)\n\n${st.beats} beats, ${st.words} words, ${st.words_per_sentence} words a sentence, reading ease ${st.reading_ease} (60+ is plain English).\n\nRead it aloud, as someone new to the field would hear it:\n\n> ${plain.narration}\n\n`;
    md += plain.fails.length || plain.warnings.length
      ? [...plain.fails.map((f) => `- ✗ ${f.kind}, beat ${f.beat}: ${f.fix}${f.text ? ` — “${short(f.text, 100)}”` : ""}`),
         ...plain.warnings.map((f) => `- · ${f.kind}, beat ${f.beat}: ${f.fix}`)].join("\n") + "\n\n"
      : "Nothing to fix: no field word before it is explained, no internal names, no bare numbers; the why, the main point and the limits are marked.\n\n";
  } else md += `## The story, to read aloud\n\n${script.map((e) => `- ${e.first.toFixed(1)} s: “${short(e.text, 140)}”`).join("\n")}\n\nThe page sets no window.__story, so the plain-story check didn't run.\n\n`;
  md += `## Scenes, to read for what a script can't judge\n\nDoes the first scene say what was found and why? Is every term defined where it first appears?\n\n`;
  for (const s of scenes) md += `- **${s.at.toFixed(1)} s**: ${s.text.length ? s.text.map((t) => `“${short(t, 140)}”`).join(" / ") : "(no sentences)"}\n`;
}
md += TEXT ? "\n## Motion\n\nNot filmed (--text): format, motion and the default checklist weren't checked.\n" : `\n## Motion\n\n${m.scenes} scenes (median ${m.median_scene_s} s), ${profile.cuts_at_s.length} cuts; still ${(m.still_share * 100).toFixed(0)}% of frames, large motion ${(m.large_motion_share * 100).toFixed(0)}%; ${m.holds_over_1s} holds over 1 s (${m.hold_seconds_total} s, longest ${m.longest_hold_s} s).\n`;
// Beats where nothing moves outside the captions. A picture holding still while a caption is read is fine, and the
// share of still frames mostly measured that reading time (the epistasis videos: 75-77%, every one dismissed); a beat
// in which nothing moves at all is a slide (2026-12-30: "make it so that the animations are actually animations, not
// pictures"). Pages with no story fall back to the share of still frames.
const beatsS = audit?.story?.beats || [], perFrame = m.per_frame_changed_outside || [], vfps = f?.fps || fps;
const stillBeats = [];
if (!TEXT && perFrame.length && beatsS.length) beatsS.forEach((b, i) => {
  const from = Math.max(0, b.at - 0.4), to = b.end ?? beatsS[i + 1]?.at ?? perFrame.length / vfps;
  let moving = 0;
  for (let k = Math.floor(from * vfps); k < Math.min(perFrame.length, Math.ceil(to * vfps)); k++) if (perFrame[k] >= 0.0005) moving++;
  if (moving < vfps / 4) stillBeats.push({ at: b.at, end: to, id: b.id, say: b.say });
});
const still = !TEXT && !beatsS.length && m.still_share > 0.6;
if (!TEXT && beatsS.length) md += `\nBeats where nothing moves outside the captions: ${stillBeats.length} of ${beatsS.length}${stillBeats.length ? "\n\n" + stillBeats.map((b) => `- ${b.at.toFixed(1)} s: “${short(b.say, 100)}”`).join("\n") : "."}\n`;
// What to do about each failed check, with the helper that does it.
const fixes = [
  ...format.filter((x) => !x[2]).map((x) => `format: ${x[0]} is ${x[1]}`),
  ...smallSent.map((e) => /[.!?:]$/.test(e.text) ? `“${short(e.text, 60)}” is a sentence at ${e.px} px: set it at ${SENT_PX} px or more`
    : `“${short(e.text, 60)}” is a label of ${words(e.text)} words at ${e.px} px: cut it to 4 words, or set it at ${SENT_PX} px`),
  ...smallLabel.map((e) => `“${short(e.text, 60)}” is a label at ${e.px} px: set it at ${LABEL_PX} px or more`),
  ...tooShort.map((e) => `“${short(e.text, 60)}” needs ${(e.need - e.had).toFixed(1)} s more: build the holds with Timeline.holds(SAY, { end }) and Timeline.clock()`),
  ...clipped.map((e) => `“${short(e.text, 60)}” is cut off by its sheet: make the sheet taller or the text shorter`),
  ...hidden.map((e) => `“${short(e.text, 60)}” is never visible: it is under another element from ${e.first.toFixed(1)} s on (raise its z-index, or check which sheet is in front)`),
  ...outside.map((e) => `“${short(e.text, 60)}” runs outside the frame: shorten it (a caption: split the beat) or give its box room`),
  ...overlaps.map((e) => `“${short(e.a, 40)}” and “${short(e.b, 40)}” sit on top of each other from ${e.first.toFixed(1)} s: move one of them`),
  ...waiting.map((e) => `“${short(e.text, 40)}” waits at zero for ${(e.n * (audit?.every_s || 0.5)).toFixed(1)} s from ${e.first.toFixed(1)} s: show it when it starts to count`),
  ...empty.map((e) => `${e.sheet} is on screen empty at ${e.at[0].toFixed(1)} s: let its contents ride the sheet's own fade (show them at full from the moment the sheet starts to appear), cross-fade one content into the next with Timeline.crossfade, or hand over to another sheet with Timeline.flip`),
  ...(still ? [`${(m.still_share * 100).toFixed(0)}% of frames are still: move what's on the sheets with what is said (Timeline.count, bar, flip, hinge, typed)`] : []),
  ...(stillBeats.length ? [`nothing moves while ${stillBeats.length === 1 ? "this is" : `these ${stillBeats.length} are`} said: ${stillBeats.map((b) => `“${short(b.say, 50)}” (${b.at.toFixed(1)} s)`).join(", ")}: move what's on the sheets with what is said (Timeline.count, bar, flip, hinge, typed), or fold the caption into the beat before it`] : []),
  ...(first.length ? [] : ["frame 0 has no text: the feed shows it before anything plays"]),
  ...(plain ? plain.fails.map((f) => `plain story, ${f.beat ? `beat ${f.beat}` : f.kind === "title" ? "title" : "story"}: ${f.fix}${f.text ? ` (“${short(f.text, 60)}”)` : ""}`)
    : audit ? ["the page sets no window.__story: set window.__story = { beats: B.story } (Timeline.beats) so the plain-story check runs"] : []),
];
md += `\n## To fix\n\n${fixes.length ? fixes.map((x) => `- ${x}`).join("\n") : "- nothing"}\n`;
fs.writeFileSync(path.join(dir, "report.md"), md);
fs.writeFileSync(path.join(dir, "report.json"), JSON.stringify({ format, default: { score: defScore, traits: def }, type: { sentences_under_48: smallSent, labels_under_39: smallLabel },
  handovers: { hard_cuts_at_s: cutsAt }, clipped, hidden, outside, overlaps, waiting_at_zero: waiting, empty_sheets: empty, still_over_60: still, still_beats: stillBeats, to_fix: fixes, story: script.map((e) => ({ t: e.first, text: e.text })), plain_story: plain, reading_time: tooShort, thumbnail: first, bottom, scenes, motion: m }, null, 1));
console.log(`\n${path.relative(process.cwd(), path.join(dir, "report.md"))}`);
console.log((TEXT ? "  text only, not filmed · " : `  format ${format.every((x) => x[2]) ? "ok" : "✗ " + format.filter((x) => !x[2]).map((x) => x[0]).join(", ")} · default ${defScore}/6 · hard cuts ${cutsAt.length} · `) +
  (audit ? `small sentences ${smallSent.length} · small labels ${smallLabel.length} · too short ${tooShort.length} · clipped ${clipped.length} · hidden ${hidden.length} · outside ${outside.length} · overlaps ${overlaps.length} · at zero ${waiting.length} · empty sheets ${empty.length} · thumbnail ${first.length ? "has text" : "EMPTY"}` : "no text audit") +
  (TEXT ? "" : ` · still ${(m.still_share * 100).toFixed(0)}%${still ? " (over 60%)" : ""}${beatsS.length ? ` · still beats ${stillBeats.length}` : ""}`) + ` · plain story ${plain ? `${plain.fails.length} to fix` : "not checked"}`);
if (fixes.length) { console.log(`  to fix (${fixes.length}):`); for (const x of fixes) console.log(`   - ${x}`); }
