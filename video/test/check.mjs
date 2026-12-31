#!/usr/bin/env node
// node video/test/check.mjs — tests the pipeline's own checks and the timing helpers.
// Films faults.html through video/make.mjs and fails if a planted fault goes unreported or a fine thing is reported;
// then runs Timeline.holds and Timeline.clock on known inputs. About 30 seconds.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import vm from "node:vm";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url)), video = path.dirname(here);
const out = fs.mkdtempSync(path.join(os.tmpdir(), "video-check-"));
let failed = 0;
const expect = (what, ok) => { console.log(`${ok ? "  ok  " : "  FAIL"} ${what}`); if (!ok) failed++; };

// The timing helpers, without a browser.
const box = { URLSearchParams, window: {}, location: { search: "" }, document: {}, addEventListener() {}, requestAnimationFrame() {}, performance: { now: () => 0 } };
vm.runInNewContext(fs.readFileSync(path.join(video, "lib/timeline.js"), "utf8"), box);
const T = box.window.Timeline;
const SAY = [[0, "one two three four five six seven eight nine"], [2, "short"], [6, "a b c d e f"]];
const h = T.holds(SAY, { end: 8, at: { 2: 7.5 } });
expect("holds: a 9-word caption with 2 s gets 2.2 s more, just before the next one", JSON.stringify(h[0]) === "[1.55,2.2]");
expect("holds: a caption long enough gets none", h.length === 2);
expect("holds: `at` moves a hold", h[1][0] === 7.5);
const c = T.clock(h);
expect("clock: story time stops during a hold", c.story(1.55) === 1.55 && c.story(3.0) === 1.55 && Math.abs(c.story(4.0) - 1.8) < 1e-9);
const B = T.beats([{ id: "a", say: "one two three four five six" }, { id: "b", say: "short", moves: 3 }, { id: "c", min: 2 }]);
expect("beats: a beat lasts as long as its caption needs, after its lead", Math.abs(B.at.a.d - (0.4 + 6 / 3 + 0.5 + 0.7)) < 1e-9 && B.says[0][0] === 0.4);
expect("beats: or as long as its moves take", B.at.b.d === 3 && B.when("b", 0.5) === B.at.a.d + 0.5);
expect("crossfade: two contents hand over as exact complements, clamped", JSON.stringify(T.crossfade(0.25)) === "[0.75,0.25]" && JSON.stringify(T.crossfade(1.4)) === "[0,1]");
const flags = [1, 0, 1, 1, 0], stub = {};
expect("tally: nothing face up before it starts, all of it after", T.tally(stub, flags, 0.9, 1) === 0 && T.tally(stub, flags, 5, 1) === 3);
expect("beats: captions and end follow", B.says.length === 2 && Math.abs(B.end - (B.at.a.d + 3 + 2)) < 1e-9);
const S = T.beats([{ id: "a", say: "why", role: "why" }, { id: "b", moves: 1 }, { id: "c", say: "x", defines: ["edge"] }]).story;
expect("beats: the story carries each caption with its time, role and the words it explains", S.length === 2 && S[0].role === "why" && S[1].defines[0] === "edge" && S[1].at > S[0].at);
const B2 = T.beats([{ id: "a", say: "one two three" }, { id: "b", say: "four", moves: 2 }]), St = T.story(B2, 3, { terms: ["x"] });
expect("story: caption times and beat ends shifted by the opening, terms kept", St.beats[0].at === B2.story[0].at + 3 && St.beats[1].end === B2.at.b.t1 + 3 && St.terms[0] === "x");

// The pipeline's checks, on a page with each fault planted.
const r = spawnSync("node", [path.join(video, "make.mjs"), path.join(here, "faults.html"), "--out", out, "--secs", "8-9"], { encoding: "utf8" });
expect("make.mjs runs", r.status === 0);
if (r.status === 0) {
  const rep = JSON.parse(fs.readFileSync(path.join(out, "report.json"), "utf8"));
  const has = (list, text) => list.some((e) => (e.text || e.sheet || e).startsWith(text));
  expect("a 5+ word label under 48 px is reported", has(rep.type.sentences_under_48, "A label with more than four words"));
  expect("a caption on screen too briefly is reported", has(rep.reading_time, "This first caption"));
  expect("a caption with its time is not", !has(rep.reading_time, "Then a second one"));
  expect("text cut off by its sheet is reported", has(rep.clipped, "third line"));
  expect("text that fits its sheet is not", !has(rep.clipped, "A second line"));
  expect("a sheet on screen with nothing on it is reported", has(rep.empty_sheets, "b"));
  expect("a sheet with text on it is not", !has(rep.empty_sheets, "a"));
  expect("a sheet parked out of sight behind its stage's edge is not", !has(rep.empty_sheets, "parked"));
  expect("a beat where nothing moves is reported, by its caption", rep.still_beats.some((b) => b.say === "Nothing moves after this."));
  expect("beats where something moves are not, though most frames are still", rep.still_beats.length === 1 && rep.still_over_60 === false);
  expect("text typed in is read once, finished", !rep.reading_time.some((e) => e.text.startsWith("When two")) || rep.reading_time.filter((e) => e.text.startsWith("When two")).length === 1);
  expect("a counter is one text, not one per number", !has(rep.reading_time, "0 of 50") && !has(rep.reading_time, "1"));
  expect("type is measured at rest, not while its sheet grows in", !has(rep.type.sentences_under_48, "When two") && !has(rep.type.labels_under_39, "50 of 50"));
  expect("text under another element the whole time is reported", has(rep.hidden, "hidden label"));
  expect("text on top is not", !has(rep.hidden, "the logit") && !has(rep.hidden, "This first caption"));
  expect("text running outside the frame is reported", has(rep.outside, "spills below"));
  expect("text inside the frame is not", !has(rep.outside, "This first caption") && !has(rep.outside, "the logit"));
  expect("two labels on top of each other are reported", rep.overlaps.some((e) => [e.a, e.b].sort().join("|") === "first label|second label"));
  expect("labels apart are not", !rep.overlaps.some((e) => [e.a, e.b].includes("the logit")));
  expect("a number waiting at zero for 3 s is reported", has(rep.waiting_at_zero, "0%"));
  expect("a counter that starts after 1 s is not", !has(rep.waiting_at_zero, "0 of 50"));
  expect("text under an element faded to nothing is not reported hidden", !has(rep.hidden, "seen under a ghost"));
  expect("text under a see-through wrapper is not reported hidden", !has(rep.hidden, "seen under a wrapper"));
  expect("a word set apart on a sentence's second line is not an overlap", !rep.overlaps.some((e) => [e.a, e.b].some((x) => x.startsWith("A sentence long"))));
  const pf = rep.plain_story?.fails || [];
  expect("plain story: a field word on screen before the story explains it is reported", pf.some((f) => f.kind === "term" && f.term === "logit"));
  expect("plain story: no main point and no limits are reported", ["turn", "limits"].every((r) => pf.some((f) => f.kind === "roles" && f.term === r)));
  expect("plain story: an opening marked why is not", !pf.some((f) => f.term === "why"));
  expect("plain story: its failures are in To fix", rep.to_fix.some((x) => x.startsWith("plain story")));
  expect("plain story: a teaser title is reported, and named as the title in To fix", pf.some((f) => f.kind === "title" && f.text === "The page that hid a label") && rep.to_fix.some((x) => x.startsWith("plain story, title:")));
  expect("every fault has a line in To fix", rep.to_fix.length >= 5);
}
// --text: the same text checks without filming, quicker
{
  const tout = path.join(out, "text"), t1 = Date.now();
  const rt = spawnSync("node", [path.join(video, "make.mjs"), path.join(here, "faults.html"), "--out", tout, "--secs", "8-9", "--text"], { encoding: "utf8" });
  const rep = rt.status === 0 ? JSON.parse(fs.readFileSync(path.join(tout, "report.json"), "utf8")) : null;
  expect("make.mjs --text runs the text checks without a film", rep && !fs.existsSync(path.join(tout, "video.mp4")) && rep.hidden.some((e) => e.text === "hidden label") && rep.to_fix.some((x) => x.startsWith("plain story")));
  console.log(`        (--text took ${((Date.now() - t1) / 1000).toFixed(0)} s)`);
}
// The template every new video starts from passes every text check, its title and story included (2026-12-31: it
// opened on a teaser title, hid its counter under its own drawing, and set no story, so nothing read its words).
{
  const tout = path.join(out, "template");
  const rt = spawnSync("node", [path.join(video, "make.mjs"), path.join(video, "template/index.html"), "--size", "1080x1350", "--out", tout, "--secs", "5-40", "--text"], { encoding: "utf8" });
  const rep = rt.status === 0 ? JSON.parse(fs.readFileSync(path.join(tout, "report.json"), "utf8")) : null;
  const clean = rep && rep.plain_story && !rep.plain_story.fails.length && !rep.hidden.length && !rep.outside.length && !rep.overlaps.length
    && !rep.clipped.length && !rep.waiting_at_zero.length && !rep.empty_sheets.length && !rep.reading_time.length;
  expect("the template passes every text check, its title and story included", clean);
  if (rep && !clean) console.log("        " + rep.to_fix.join("\n        "));
}
// The engines: three.js through lib/scene3d.js, and CSS / Web Animations put at the video's time by film().
const eo = path.join(out, "engines.mp4");
const re = spawnSync("node", [path.join(video, "render.mjs"), path.join(here, "engines.html"), "--size", "640x480", "--fps", "10", "--out", eo, "--audit", "0.5"], { encoding: "utf8" });
expect("engines.html films", re.status === 0);
if (re.status === 0) {
  const ea = JSON.parse(fs.readFileSync(eo.replace(/\.mp4$/, ".audit.json"), "utf8"));
  const op = (text, t) => ea.samples.find((x) => Math.abs(x.t - t) < 1e-6)?.items.find((i) => i.text === text)?.opacity ?? 0;
  expect("three.js draws in the headless browser, on every frame once the graph has started", ea.samples.filter((x) => x.t >= 0.5).every((x) => x.items.some((i) => i.text === "webgl ok")));
  const said = (text) => ea.samples.some((x) => x.items.some((i) => i.text === text));
  expect("S.fit frames the points inside the margin, and tightly", said("fit ok"));
  expect("a graph on a transparent stage is refused", said("transparent refused"));
  expect("S.label shows a label inside the canvas and hides one whose point is off it", said("label in view") && !said("label out of view"));
  const built = (t) => ea.samples.find((x) => Math.abs(x.t - t) < 1e-6)?.items.find((i) => / built$/.test(i.text))?.text;
  expect("grow: one connection alone first, then all of them", built(0) === "0 built" && built(0.5) === "1 built" && built(2) === "8 built");
  expect("a CSS animation is at the video's time: a quarter at 0.5 s, half at 1 s of 2", Math.abs(op("css fade", 0.5) - 0.25) < 0.05 && Math.abs(op("css fade", 1) - 0.5) < 0.05);
  expect("Timeline.animate keeps the CSS before it starts, then runs on the video's time", op("animate fade", 0.5) < 0.05 && Math.abs(op("animate fade", 1.5) - 0.5) < 0.05 && op("animate fade", 2.5) > 0.95);
}
// A render that is stopped part way takes its browser with it.
{
  const { spawn } = await import("node:child_process");
  const kid = spawn("node", [path.join(video, "render.mjs"), path.join(here, "engines.html"), "--size", "320x240", "--fps", "2000", "--out", path.join(out, "stop.mp4"), "--audit", "0"], { stdio: "ignore" });
  const chrome = () => spawnSync("pgrep", ["-f", "window-size=320,240"], { encoding: "utf8" }).stdout.trim();
  let before = ""; for (let k = 0; k < 80 && !before; k++) { await new Promise((r) => setTimeout(r, 100)); before = chrome(); }   // until its browser is up
  await new Promise((r) => setTimeout(r, 500));
  kid.kill("SIGTERM"); await new Promise((r) => setTimeout(r, 1500));
  const after = chrome();
  expect("a stopped render closes its headless Chrome", before !== "" && after === "");
}
fs.rmSync(out, { recursive: true, force: true });
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
