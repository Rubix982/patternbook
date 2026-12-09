// video/lib/timeline.js — keeps video/render.mjs's contract for a scene page, plays it in a browser for previewing,
// and holds the small motion helpers. A classic script (not a module), so pages open straight from disk.
//
//   <script src="../lib/timeline.js"></script>
//   <script>
//     Timeline.film({
//       secs: 36,
//       setup: async () => { /* load data, build the DOM */ },
//       draw: (t, frame) => { /* set every element for time t (seconds); nothing may depend on wall-clock time */ },
//     });
//   </script>
//
// Filmed (the page is opened with ?render): sets window.__info, __frame and __ready, and waits for fonts.
// Previewed (opened normally): plays in real time and loops; space pauses, arrow keys step a frame, ?t=12.5 opens frozen
// at 12.5 s. The preview's time readout is marked data-audit-skip, so the render's text audit ignores it.
//
// The draw function gets time in seconds, not progress: write scenes as windows of time (ramp(t, 4, 4.6)), so a
// scene can move without rewriting the others.
(function () {
  const q = new URLSearchParams(location.search);
  const filming = q.has("render");

  // ---- numbers ---------------------------------------------------------------------------------------------------
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  // 0 before a, 1 after b, linear between
  const ramp = (t, a, b) => (b <= a ? (t >= a ? 1 : 0) : clamp((t - a) / (b - a)));
  const lerp = (a, b, u) => a + (b - a) * u;
  // A seeded generator (mulberry32): the same seed always gives the same numbers, so every render is the same.
  const seeded = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let r = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };

  // ---- easing ----------------------------------------------------------------------------------------------------
  // cubicOut and cubicInOut are what an unguided agent uses for everything (C-044: all three videos). They are here so
  // a page can use them on purpose, not by default. Prefer motion from the look's own process (T-062, video/README.md).
  const cubicOut = (u) => 1 - Math.pow(1 - clamp(u), 3);
  const cubicInOut = (u) => (u = clamp(u), u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  // n equal jumps: a counter, a stamp coming down, a page turned in steps
  const steps = (u, n) => Math.min(n, Math.floor(clamp(u) * n)) / n;

  // ---- motion from a process ---------------------------------------------------------------------------------------
  // Time held for n frames at a time, as drawn animation is "on twos": hand-made texture changes every second frame.
  const held = (t, fps, n = 2) => Math.floor(t * fps / n) * n / fps;
  // Draw an SVG path at a pen's speed (pixels per second, in the path's own units), from time t0. A hand writes figures
  // at roughly 100–200 px/s at this size; returns how much of the path is drawn (0–1).
  function pen(pathEl, t, t0, pxPerSec) {
    const L = pathEl.__len || (pathEl.__len = pathEl.getTotalLength());
    const drawn = clamp((t - t0) * pxPerSec, 0, L);
    pathEl.style.strokeDasharray = `${L} ${L}`;
    pathEl.style.strokeDashoffset = String(L - drawn);
    pathEl.style.visibility = drawn > 0 ? "visible" : "hidden";
    return drawn / L;
  }
  // How long pen() takes for a path, so the next thing can start when the hand lifts.
  const penTime = (pathEl, pxPerSec) => (pathEl.__len || (pathEl.__len = pathEl.getTotalLength())) / pxPerSec;
  // Typed or written text: characters appear one at a time at an uneven rate (seeded), the way a hand or a typist works.
  // Returns the number of characters shown at time t; cps is characters per second on average.
  function typedCount(text, t, t0, cps, seed = 1) {
    const r = seeded(seed); let at = t0, n = 0;
    for (const ch of text) { at += (0.55 + 0.9 * r()) / cps * (ch === " " ? 0.6 : 1); if (at > t) break; n++; }
    return n;
  }

  // ---- DOM ---------------------------------------------------------------------------------------------------------
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  // Show an element with opacity o (0 hides it completely, so the text audit doesn't count it).
  function show(el, o = 1) { el.style.opacity = String(o); el.style.visibility = o > 0.001 ? "visible" : "hidden"; }

  // ---- the contract ------------------------------------------------------------------------------------------------
  function film({ secs, fps = +(q.get("fps") || 30), setup = async () => {}, draw }) {
    const frames = Math.round(secs * fps);
    let ready = false;
    const paint = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    window.__info = { frames, fps };
    window.__frame = async (i) => { await draw(i / fps, i); await paint(); return true; };   // draw may be async (ink.js)
    (async () => {
      try {
        await setup();
        if (document.fonts) await document.fonts.ready;
        await draw(0, 0);
        await paint();
        ready = true;
        window.__ready = true;
        if (!filming) preview();
      } catch (e) { window.__error = String(e && e.message || e); console.error(e); }
    })();

    function preview() {
      const at = q.get("t");
      let t = at ? +at : 0, playing = !at, last = performance.now();
      const tag = document.createElement("div");
      tag.setAttribute("data-audit-skip", "");
      tag.style.cssText = "position:fixed;right:10px;bottom:10px;font:12px/1 ui-monospace,monospace;color:#fff;background:#000a;padding:6px 8px;border-radius:4px;z-index:99999";
      document.body.appendChild(tag);
      addEventListener("keydown", (e) => {
        if (e.code === "Space") { playing = !playing; e.preventDefault(); }
        if (e.code === "ArrowRight") { playing = false; t = Math.min(secs, t + 1 / fps); }
        if (e.code === "ArrowLeft") { playing = false; t = Math.max(0, t - 1 / fps); }
      });
      const loop = (now) => {
        if (playing) { t += (now - last) / 1000; if (t > secs) t = 0; }
        last = now;
        const i = Math.min(frames - 1, Math.floor(t * fps));
        draw(i / fps, i);
        tag.textContent = `${(i / fps).toFixed(2)} s / ${secs} s${playing ? "" : " · paused"}`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }
    return { frames, fps, get ready() { return ready; } };
  }

  window.Timeline = { film, filming, clamp, ramp, lerp, seeded, cubicOut, cubicInOut, steps, held, pen, penTime, typedCount, show, $, $$ };
})();
