// video/looks/working-papers.js — the working-papers look's motion, for scene pages (video/looks/working-papers.md).
// Load after video/lib/timeline.js, treatments/treatments.js and video/lib/ink.js. Sets window.WP.
//
//   const hand = WP.hand();                  // one hand, one mark at a time, with uneven pauses between
//   hand.t = 1.8; hand.stroke("ring1", 0.5); hand.pause(); hand.write("note1", "because ...");
//   const sheets = WP.sheets([{ el: $("#A"), in: 0, out: 7, rot: 0.5 }, ...]);   // each slid on by hand
//   setup: await WP.inkUp(); hand.bind();     // treatments on every sheet and picture; strokes measured
//   draw:  sheets.draw(t); hand.draw(t); await Ink.renderAll();
//
// Geometry for pencil marks (wobble, rings, ticks) is here too, as the look's notes give it: a hand's line wobbles
// 1–2 px along its length; a ring is one stroke from about two o'clock, overshooting by 10–20°; a tick overshoots.
(function () {
  const { clamp, seeded, held, pen, typedCount, $, $$ } = Timeline;
  const FPS = 30;

  // ---- pencil geometry -------------------------------------------------------------------------------------------
  const dOf = (pts) => "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
  const lenOf = (pts) => pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  function wobble(pts, seed, amp = 1.4) {
    const r = seeded(seed), p1 = r() * 6.283, p2 = r() * 6.283, out = [];
    let s = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L, ny = dx / L, n = Math.max(1, Math.ceil(L / 8));
      for (let k = i ? 1 : 0; k <= n; k++) {
        const u = k / n, w = amp * (0.7 * Math.sin((s + u * L) / 45 + p1) + 0.3 * Math.sin((s + u * L) / 13 + p2));
        out.push([x0 + dx * u + nx * w, y0 + dy * u + ny * w]);
      }
      s += L;
    }
    return out;
  }
  function ringPts(cx, cy, rx, ry, seed) {
    const r = seeded(seed), over = (10 + 10 * r()) * Math.PI / 180, start = (30 + (r() - 0.5) * 10) * Math.PI / 180;
    const p1 = r() * 6.283, p2 = r() * 6.283, tilt = (r() - 0.5) * 0.12, pts = [];
    for (let i = 0; i <= 140; i++) {
      const u = i / 140, th = start + (2 * Math.PI + over) * u, g = 1 + 0.07 * u;
      const w = 1.2 * Math.sin(2 * th + p1) + 0.6 * Math.sin(5 * th + p2);
      const x = (rx * g + w) * Math.cos(th), y = -(ry * g + w) * Math.sin(th);
      pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
    }
    return pts;
  }
  const tickPts = (x, y, seed) => wobble([[x - 26, y + 2], [x - 9, y + 26], [x + 34, y - 36]], seed, 0.8);
  // an arrow in pencil: the shaft, then the head as a second short stroke (returned as two point lists)
  function arrowPts(x0, y0, x1, y1, seed) {
    const a = Math.atan2(y1 - y0, x1 - x0), h = 26;
    return [wobble([[x0, y0], [x1, y1]], seed, 1.1),
      wobble([[x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)], [x1, y1], [x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)]], seed + 1, 0.6)];
  }

  // where elements sit inside a sheet's layer, for rings round them; the sheet is shown square while measuring
  function measure(sheet, ids, pad = [10, 4]) {
    const was = sheet.style.display, tf = sheet.style.transform;
    sheet.style.display = "block"; sheet.style.transform = "none";
    const base = sheet.querySelector(".layer").getBoundingClientRect(), out = {};
    for (const id of ids) {
      const r = $("#" + id).getBoundingClientRect();
      out[id] = { cx: r.left - base.left + r.width / 2, cy: r.top - base.top + r.height / 2, rx: r.width / 2 + pad[0], ry: r.height / 2 + pad[1] };
    }
    sheet.style.display = was; sheet.style.transform = tf;
    return out;
  }

  // ---- the hand: one mark at a time, uneven pauses -----------------------------------------------------------------
  function hand({ cps = 9, speed = 700, seed = 20261209 } = {}) {
    const rp = seeded(seed), marks = [];
    let T = 0, seedN = 11;
    const writeDur = (text, s) => { const r = seeded(s); let at = 0; for (const ch of text) at += (0.55 + 0.9 * r()) / cps * (ch === " " ? 0.6 : 1); return at; };
    return {
      marks, cps, speed,
      get t() { return T; }, set t(v) { T = v; },
      wait(s) { T += s; return this; },
      pause() { T += 0.25 + 0.45 * rp(); return this; },
      write(id, text) { const s = seedN++, dur = writeDur(text, s); marks.push({ kind: "write", id, text, seed: s, t0: T }); T += dur; return this; },
      // a stroke of a set duration, or (dur omitted) at the hand's speed once its length is known
      stroke(id, dur) { if (dur == null) throw new Error("stroke needs a duration; use strokePts"); marks.push({ kind: "stroke", id, t0: T, dur }); T += dur; return this; },
      strokePts(id, pts) { const dur = lenOf(pts) / speed; marks.push({ kind: "stroke", id, t0: T, dur }); T += dur; return this; },
      bind() {
        for (const m of marks) {
          m.el = $("#" + m.id);
          if (!m.el) throw new Error("no element #" + m.id);
          if (m.kind === "stroke") { m.el.__len = m.el.getTotalLength(); m.speed = m.el.__len / m.dur; }
        }
      },
      draw(t) {
        const ht = held(t, FPS, 2);       // the pencil works on twos, as drawn animation does
        for (const m of marks) {
          if (m.kind === "write") m.el.textContent = m.text.slice(0, typedCount(m.text, ht, m.t0, cps, m.seed));
          else pen(m.el, ht, m.t0, m.speed);
        }
      },
    };
  }

  // ---- sheets: each slid on by a hand, minimum-jerk over SLIDE seconds ---------------------------------------------
  const SLIDE = 0.8;
  function sheets(defs) {
    return {
      defs,
      // one sheet can be laid more than once (the lead sheet comes back at the end): hide every sheet, then show each
      // entry in play, the later entry winning
      draw(t) {
        for (const d of defs) d.el.style.display = "none";
        for (const d of defs) {
          const on = t >= d.in && t < (d.out ?? 1e9);
          if (!on) continue;
          d.el.style.display = "block";
          const x = (1 - Ink.minJerk((t - d.in) / SLIDE)) * (d.from === "left" ? -1120 : 1120);
          const y = d.y ? d.y(t) : 0;
          d.el.style.zIndex = d.z ?? 1;
          d.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${d.rot ?? 0}deg)`;
        }
      },
    };
  }

  // ---- the ground, and the treatments on every sheet ------------------------------------------------------------------
  function ruleGround(g, rows = 42) {
    g.innerHTML = Array.from({ length: rows }, (_, i) => `<line x1="0" x2="1080" y1="${17 + 34 * i}" y2="${17 + 34 * i}" stroke="#25272d" stroke-width="2"/>`).join("");
  }
  const INK = { red: "#ff7a7a", teal: "#4fd1c5", blue: "#8fb0ff", quiet: "#b9b0a1", cream: "#ece4d6" };
  async function inkUp() {
    await Promise.all(["600 60px Spectral", "500 74px 'Public Sans'", "400 48px 'Public Sans'", "600 72px Caveat", "500 40px 'Plex Mono'"].map((f) => document.fonts.load(f)));
    const shown = $$(".sheet").map((s) => [s, s.style.display, s.style.transform]);
    for (const [s] of shown) { s.style.display = "block"; s.style.transform = "none"; }
    $$(".sheet").forEach((s, i) => Ink.paper(s, { ground: "#222429", seed: 61 + i }));
    $$("svg[data-ink]").forEach((svg, i) => { const [proc, col] = svg.dataset.ink.split(" "); Ink.layer(svg, { process: proc, colour: INK[col], seed: 101 + i * 17 }); });
    const penStyle = Ink.textStyle({ process: "pencil", colour: "#ff8f8f", seed: 7 }), tealStyle = Ink.textStyle({ process: "pencil", colour: "#4fd1c5", seed: 8 });
    $$(".pen").forEach((el) => { Ink.room(el); el.style.cssText += el.classList.contains("tealE") ? tealStyle : penStyle; el.dataset.inked = "pencil"; });
    $$(".sheet").forEach((sh, i) => Ink.textureText(sh, { process: "press", seed: 201 + i }));
    for (const [s, d, tf] of shown) { s.style.display = d; s.style.transform = tf; }
  }

  window.WP = { dOf, lenOf, wobble, ringPts, tickPts, arrowPts, measure, hand, sheets, SLIDE, ruleGround, inkUp, INK };
})();
