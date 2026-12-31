#!/usr/bin/env node
// node video/render.mjs <page.html> [--size 1080x1350] [--fps 30] [--out video.mp4] [--stills 0,5.5,12] [--audit 0.5]
//
// Films a scene page to an MP4, one exact frame at a time: headless Chrome (WebGPU on Metal is switched on, so shader
// pages work), the page advanced with window.__frame(i), each frame photographed and piped into ffmpeg. Nothing is
// screen-recorded, so a busy machine only takes longer and the video is always the same.
//
// Adapted from open-concept-lab hpc/metal-gpu-bench/cinema/render.mjs (2026-10-04), the renderer behind the GPU page's
// galaxy video, made general: any page that keeps the contract below.
//
// The page's contract:
//   window.__info  = { frames, fps }      set before __ready
//   window.__frame = async (i) => {...}   draw frame i (time i / fps) and resolve when it is on screen
//   window.__ready = true                 when fonts, data and drawing are set up (wait for document.fonts.ready)
//   window.__error = "message"            if it can't run
// The page is opened with ?render&w=W&h=H&fps=F, so it can tell filming from a preview in a browser.
// video/lib/timeline.js keeps the contract for you.
//
// --stills writes PNGs of the given seconds to <out dir>/stills/ and makes no video. "beats" is the end of every beat
// of window.__story (video/storyboard.mjs tiles them). "poster" is the moment the page
// names as its picture (window.__poster, in seconds), written as poster.png: the card and post images come from the
// video's own page, not from a separate screenshot script.
// window.__story = { beats: [{ say, at, role, defines }], terms } is the narration as beats (Timeline.beats returns it as
// B.story); it goes into the audit, and video/make.mjs checks it with patternbook's plain-story skill.
// --audit-only records the audit without filming (video/make.mjs --text).
// --audit S records the text on screen every S seconds (what it says, its size in pixels, how visible it is) to
// <out>.audit.json; video/make.mjs turns that into the type-size and reading-time checks. 0 turns it off.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const flag = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const page = args.find((a, i) => !a.startsWith("--") && (i === 0 || !args[i - 1].startsWith("--")));
if (!page) { console.log("usage: node video/render.mjs <page.html> [--size 1080x1350] [--fps 30] [--out video.mp4] [--stills 0,5] [--audit 0.5]"); process.exit(1); }
const [W, H] = flag("size", "1080x1350").split("x").map(Number);
const fps = +flag("fps", 30), auditEvery = +flag("audit", 0.5);
const out = path.resolve(flag("out", path.join(path.dirname(page), "video.mp4")));
const stills = flag("stills", null)?.split(",").map((x) => (x === "poster" || x === "beats" ? x : Number(x)));
fs.mkdirSync(path.dirname(out), { recursive: true });

const cache = path.join(os.homedir(), "Library/Caches/ms-playwright");
const chrome = [process.env.CHROME, ...(fs.existsSync(cache) ? fs.readdirSync(cache).filter((d) => d.startsWith("chromium_headless_shell")).sort().reverse()
  .flatMap((d) => ["chrome-headless-shell-mac-arm64", "chrome-headless-shell-mac-x64", "chrome-headless-shell-linux64"].map((p) => path.join(cache, d, p, "chrome-headless-shell"))) : []),
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"].filter(Boolean).find((c) => fs.existsSync(c));
if (!chrome) { console.log("no Chrome found (set CHROME=/path/to/chrome, or run `npx playwright install chromium-headless-shell`)"); process.exit(1); }

const port = 9300 + Math.floor(Math.random() * 600), profile = fs.mkdtempSync(path.join(os.tmpdir(), "video-render-"));
const proc = spawn(chrome, ["--headless", "--enable-unsafe-webgpu", "--use-angle=metal", "--hide-scrollbars", "--force-device-scale-factor=1",
  "--allow-file-access-from-files", "--font-render-hinting=none", `--window-size=${W},${H}`, `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`, "about:blank"], { stdio: "ignore" });
// a render that is stopped takes its browser with it (2026-12-31: a stopped film left a headless Chrome running)
for (const sig of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(sig, () => { proc.kill(); process.exit(130); });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const quit = async (code) => {
  try { ws?.close(); } catch {}
  proc.kill();
  await Promise.race([new Promise((r) => proc.once("exit", r)), wait(3000)]);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
  process.exit(code);
};
let tab, ws;
for (let i = 0; i < 80 && !tab; i++) { await wait(150); tab = await fetch(`http://127.0.0.1:${port}/json`).then((r) => r.json()).then((l) => l.find((t) => t.type === "page")).catch(() => null); }
if (!tab) { console.log("Chrome didn't start"); await quit(1); }
ws = new WebSocket(tab.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const pend = new Map(); const logs = [];
ws.onmessage = (m) => {
  const d = JSON.parse(m.data);
  if (d.id && pend.has(d.id)) { pend.get(d.id)(d); pend.delete(d.id); }
  if (d.method === "Runtime.exceptionThrown") logs.push(d.params.exceptionDetails?.exception?.description || "page exception");
  if (d.method === "Runtime.consoleAPICalled" && d.params.type === "error") logs.push(d.params.args.map((a) => a.value ?? a.description).join(" "));
};
const send = (method, params = {}) => new Promise((r) => { pend.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const evaluate = async (expression) => {
  const d = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (d.result?.exceptionDetails) throw new Error(d.result.exceptionDetails.exception?.description || "page error");
  return d.result?.result?.value;
};

await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
const url = pathToFileURL(path.resolve(page)).href + `?render&w=${W}&h=${H}&fps=${fps}`;
await send("Page.navigate", { url });
for (let i = 0; i < 300; i++) { if (await evaluate("window.__ready === true || !!window.__error").catch(() => false)) break; await wait(100); }
const err = await evaluate("window.__error || (window.__ready === true ? null : 'the page never set window.__ready')").catch((e) => e.message);
if (err) { console.log(`the page can't be filmed: ${err}${logs.length ? "\n  " + logs.join("\n  ") : ""}`); await quit(1); }
const info = await evaluate("window.__info");
if (!info?.frames) { console.log("the page set no window.__info.frames"); await quit(1); }
if (info.fps && info.fps !== fps) console.log(`  note: the page says ${info.fps} fps, filming at ${fps}`);

// What text is on screen, how big it is in the frame's own pixels, and how visible.
const AUDIT = `(() => {
  const items = new Map();
  const blockOf = (el) => { for (let e = el; e; e = e.parentElement) { if (e instanceof SVGTextElement) return e; if (!(e instanceof SVGElement)) { const d = getComputedStyle(e).display; if (d !== "inline" && d !== "contents") return e; } } return el; };
  const shown = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return 0; o *= +cs.opacity; } return o; };
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) {
    const n = w.currentNode, el = n.parentElement;
    if (!el || !n.textContent.trim() || el.closest("script,style,[data-audit-skip]")) continue;
    const r = document.createRange(); r.selectNodeContents(n); const box = r.getBoundingClientRect();
    if (box.width < 1 || box.bottom < 0 || box.top > innerHeight || box.right < 0 || box.left > innerWidth) continue;
    const o = shown(el); if (o < 0.05) continue;
    let px = parseFloat(getComputedStyle(el).fontSize);
    if (el instanceof SVGElement && el.getScreenCTM) { const m = el.getScreenCTM(); if (m) px *= Math.hypot(m.a, m.b); }
    else if (el.offsetWidth > 0) { const s = el.getBoundingClientRect().width / el.offsetWidth; if (s > 0) px *= s; }
    const b = blockOf(el);
    const it = items.get(b) || { text: b.textContent.replace(/\\s+/g, " ").trim(), px: [], opacity: 0, top: Math.round(box.top), clipped: false,
      l: Infinity, t: Infinity, r: -Infinity, b: -Infinity, outside: false, covered: true };
    it.px.push(Math.round(px)); it.opacity = Math.max(it.opacity, Math.round(o * 100) / 100);
    it.l = Math.min(it.l, box.left); it.t = Math.min(it.t, box.top); it.r = Math.max(it.r, box.right); it.b = Math.max(it.b, box.bottom);
    // its lines, for overlaps: one box round a two-line sentence also covers the gap at the end of its first line
    it.lines = it.lines || []; for (const q of r.getClientRects()) if (q.width >= 1 && it.lines.length < 16) it.lines.push([Math.round(q.left), Math.round(q.top), Math.round(q.right), Math.round(q.bottom)]);
    // partly outside the frame (a caption too long for its bar, a label pushed off the edge)
    if (box.top < -2 || box.bottom > innerHeight + 2 || box.left < -2 || box.right > innerWidth + 2) it.outside = true;
    // on top where it is drawn? The element at the middle of its visible part should be it, or inside it
    const cx = (Math.max(box.left, 0) + Math.min(box.right, innerWidth)) / 2, cy = (Math.max(box.top, 0) + Math.min(box.bottom, innerHeight)) / 2;
    // Everything stacked at that point, top first: skip what is faded out (it still answers a hit test) and what paints
    // nothing (a see-through wrapper); the first thing left either is the text, or a box drawn over it, or another text.
    const paints = (h) => h instanceof HTMLCanvasElement || h instanceof HTMLImageElement || h instanceof HTMLVideoElement || h instanceof SVGSVGElement ||
      getComputedStyle(h).backgroundImage !== "none" || !/^(transparent|rgba\\(.*,\\s*0\\))$/.test(getComputedStyle(h).backgroundColor);
    const ownText = (h) => [...h.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim());
    for (const h of document.elementsFromPoint(cx, cy)) {
      if (h === el || el.contains(h) || h.contains(el)) { it.covered = false; break; }
      if (shown(h) < 0.05) continue;
      if (paints(h)) { it.underText = false; break; }
      if (ownText(blockOf(h))) { it.underText = true; break; }
    }
    // cut off by a box smaller than the frame that hides its overflow (a sheet): the frame's own edge is not counted
    for (let e = el.parentElement; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (!/hidden|clip/.test(cs.overflowX + cs.overflowY)) continue;
      const c = e.getBoundingClientRect();
      if (c.width * c.height > 0.9 * innerWidth * innerHeight) continue;
      if (box.left < c.left - 2 || box.right > c.right + 2 || box.top < c.top - 2 || box.bottom > c.bottom + 2) { it.clipped = true; break; }
    }
    items.set(b, it);
  }
  return [...items.values()].map((it) => ({ text: it.text, px: Math.min(...it.px), opacity: it.opacity, top: it.top, clipped: it.clipped,
    box: [Math.round(it.l), Math.round(it.t), Math.round(it.r), Math.round(it.b)], lines: it.lines, outside: it.outside, covered: it.covered, underText: !!it.underText }));
})()`;

// Sheets on screen with nothing on them: a box marked .sheet or [data-sheet], at least 2% of the frame, visible, with
// no visible text, picture or canvas inside. A sheet that grows empty and fills afterwards reads as a blank box.
// The titles a reader sees (the tab, h1, #title, [data-title]), for the plain-story check: a title is read first, so
// it has to state the finding (2026-12-31: a hook title survived the story's rewrite because nothing read it).
const TITLES = `[...new Set([document.title, ...[...document.querySelectorAll("h1, #title, [data-title]")].map((e) => e.textContent.trim())].filter(Boolean))]`;
const SHEETS = `(() => {
  const shown = (el) => { let o = 1; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === "none" || cs.visibility === "hidden") return 0; o *= +cs.opacity; } return o; };
  const out = [];
  for (const sh of document.querySelectorAll(".sheet, [data-sheet]")) {
    // only the part that shows: cut by the frame and by every box around it that hides its overflow (a stage)
    let r = sh.getBoundingClientRect(), [l, t, rt, b] = [Math.max(0, r.left), Math.max(0, r.top), Math.min(innerWidth, r.right), Math.min(innerHeight, r.bottom)];
    for (let e = sh.parentElement; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e); if (!/hidden|clip/.test(cs.overflowX + cs.overflowY)) continue;
      const c = e.getBoundingClientRect(); l = Math.max(l, c.left); t = Math.max(t, c.top); rt = Math.min(rt, c.right); b = Math.min(b, c.bottom);
    }
    if (rt <= l || b <= t || (rt - l) * (b - t) < 0.02 * innerWidth * innerHeight || shown(sh) < 0.6) continue;
    let filled = [...sh.querySelectorAll("canvas, svg, img, video")].some((e) => { const b = e.getBoundingClientRect(); return b.width > 20 && b.height > 20 && shown(e) > 0.3; });
    if (!filled) {
      const w = document.createTreeWalker(sh, NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const n = w.currentNode; if (n.textContent.trim() && shown(n.parentElement) > 0.3) { filled = true; break; } }
    }
    if (!filled) out.push(sh.id || sh.className || "sheet");
  }
  return out;
})()`;

const audits = [];
const t0 = Date.now();
if (stills) {
  const dir = path.join(path.dirname(out), "stills"); fs.mkdirSync(dir, { recursive: true });
  // "beats": the end of every beat of window.__story, named by beat, with beats.json saying which file is which
  if (stills.includes("beats")) {
    const st = await evaluate("window.__story || null"), secs = info.frames / fps;
    if (!st?.beats?.length) { console.log("  the page sets no window.__story"); await quit(1); }
    // just before the beat ends (Timeline.story gives `end`), or before the next caption when a page has no ends
    const B = st.beats, shots = B.map((b, k) => ({ t: Math.max(b.at + 0.3, b.end !== undefined ? Math.min(b.end, secs) - 0.1 : (k + 1 < B.length ? B[k + 1].at : secs) - 0.35),
      name: `beat${String(k + 1).padStart(2, "0")}-${String(b.id || "").replace(/[^\w-]/g, "")}.png`, id: b.id, say: b.say, at: b.at }));
    fs.writeFileSync(path.join(dir, "beats.json"), JSON.stringify(shots, null, 1));
    stills.splice(stills.indexOf("beats"), 1, ...shots);
  }
  for (let s of stills) {
    let name = null;
    if (typeof s === "object") { name = s.name; s = s.t; }
    if (s === "poster") {
      s = await evaluate("window.__poster");
      if (typeof s !== "number") { console.log("  the page sets no window.__poster"); await quit(1); }
      name = "poster.png";
    }
    const i = Math.min(info.frames - 1, Math.round(s * fps));
    await evaluate(`window.__frame(${i})`);
    const shot = await send("Page.captureScreenshot", { format: "png" });
    const f = path.join(dir, name || `t${s.toFixed(1).padStart(5, "0")}.png`);
    fs.writeFileSync(f, Buffer.from(shot.result.data, "base64"));
    console.log(`  ${f}`);
  }
  await quit(0);
}

// --audit-only: draw only the moments the audit samples and record the text, no screenshots and no video (a text check
// in about a minute instead of a film's twelve)
if (args.includes("--audit-only")) {
  const step = Math.max(1, Math.round((auditEvery || 0.5) * fps));
  for (let i = 0; i < info.frames; i += step) { await evaluate(`window.__frame(${i})`); audits.push({ t: +(i / fps).toFixed(3), items: await evaluate(AUDIT), empty_sheets: await evaluate(SHEETS) }); }
  const story = await evaluate("window.__story || null").catch(() => null), titles = await evaluate(TITLES).catch(() => []);
  fs.writeFileSync(out.replace(/\.mp4$/, "") + ".audit.json", JSON.stringify({ fps, every_s: step / fps, size: [W, H], story, titles, samples: audits }));
  console.log(`${audits.length} moments audited, no film (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  await quit(0);
}
console.log(`${info.frames} frames · ${W}×${H} @ ${fps} fps (${(info.frames / fps).toFixed(1)} s) → ${path.relative(process.cwd(), out)}`);
const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-i", "-", "-an",
  "-c:v", "libx264", "-preset", "slow", "-crf", "16", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709",
  "-color_trc", "bt709", "-movflags", "+faststart", out], { stdio: ["pipe", "inherit", "inherit"] });
const auditStep = auditEvery > 0 ? Math.max(1, Math.round(auditEvery * fps)) : 0;
for (let i = 0; i < info.frames; i++) {
  await evaluate(`window.__frame(${i})`);
  if (auditStep && i % auditStep === 0) audits.push({ t: +(i / fps).toFixed(3), items: await evaluate(AUDIT), empty_sheets: await evaluate(SHEETS) });
  const shot = await send("Page.captureScreenshot", { format: "png" });
  if (!ff.stdin.write(Buffer.from(shot.result.data, "base64"))) await new Promise((r) => ff.stdin.once("drain", r));
  if (i % 60 === 0 || i === info.frames - 1) {
    const el = (Date.now() - t0) / 1000, left = (el / (i + 1)) * (info.frames - i - 1);
    process.stdout.write(`\r  frame ${i + 1}/${info.frames} · ${el.toFixed(0)} s · ~${left.toFixed(0)} s left   `);
  }
}
ff.stdin.end();
await new Promise((r) => ff.on("close", r));
const story = auditStep ? await evaluate("window.__story || null").catch(() => null) : null, titles = auditStep ? await evaluate(TITLES).catch(() => []) : [];
if (auditStep) fs.writeFileSync(out.replace(/\.mp4$/, "") + ".audit.json", JSON.stringify({ fps, every_s: auditStep / fps, size: [W, H], story, titles, samples: audits }));
if (logs.length) console.log(`\n  page errors:\n  ${logs.slice(0, 10).join("\n  ")}`);
console.log(`\n  done in ${((Date.now() - t0) / 1000).toFixed(0)} s → ${out}`);
await quit(0);
