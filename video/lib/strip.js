// video/lib/strip.js — a strip of many items (sentences, prompts, samples) as dots around a reference line, moved
// between states by interventions. First made for the epistasis writeup (2026-12-30): 1,000 sentences around the
// full model's answer, moved by a circuit search's swaps. Load after timeline.js:
//
//   const strip = Strip.create(canvas, { states: { start: [...], after: [...] }, plot: { x0, x1, y0, y1 } });
//   // in draw(t):
//   strip.draw(t, { arrive: [4, 1.3], line: [3.4, 4], moves: [[10, 11.8, "start", "after"]], trails: [[10, 14, "start"]] });
//   strip.stats(t)   // { meanAbs, above, n }: computed from the dots as drawn, so a readout can't disagree with them
//
// What each option does, and why:
//   arrive   [t0, span]: each dot drops into place at its own moment across span s (a population, not a picture)
//   line     [a, b]: the reference line is drawn down from the top
//   distance [a, b, c, d]: each dot's distance to the line is drawn out from the line (a → b) and taken back (c → d)
//   moves    [[a, b, from, to]]: every dot glides from one state to the next, each a little late (a hand, not a jump)
//   trails   [[a, until, from]]: while and after a move, a line from where each dot was: which way and how far
//   zoom     [a, b, z]: the camera goes closer about the line, which stays put; dots past the edge fade out
//            (a small effect, 14 px on a phone, was invisible without both trails and zoom)
//   ring     [a, b]: a ring closes around the followed item's dot (opts.follow)
(function () {
  const { glide, ramp, lerp, seeded } = window.Timeline;

  function create(canvas, opts) {
    const { states, plot, range = [-8, 7], seed = 7, follow = null, followY = null, lag = 0.3, radius = 4.5,
      colors = { below: [51, 140, 237], above: [231, 102, 36], belowDot: [110, 178, 255], aboveDot: [255, 150, 96], line: [242, 244, 248] } } = opts;
    const S = Object.fromEntries(Object.entries(states).map(([k, v]) => [k, Float32Array.from(v)]));
    const n = Object.values(S)[0].length, r = seeded(seed);
    const Y = new Float32Array(n), LAG = new Float32Array(n), ARR = new Float32Array(n);
    for (let i = 0; i < n; i++) { Y[i] = plot.y0 + r() * (plot.y1 - plot.y0); LAG[i] = lag * r(); ARR[i] = r(); }
    if (follow !== null && followY !== null) Y[follow] = followY;
    const [G0, G1] = range, UNIT = (plot.x1 - plot.x0) / (G1 - G0), ZERO = plot.x0 - G0 * UNIT;
    const first = Object.keys(S)[0], P = new Float32Array(n);
    const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
    let Z = 1;

    // where every dot is at time t: each move in turn, each dot a little late
    function positions(t, moves = []) {
      P.set(S[first]);
      for (const [a, b, f, to] of moves) {
        if (t < a) break;
        for (let i = 0; i < n; i++) P[i] = lerp(S[f][i], S[to][i], glide(t, a + LAG[i], b + LAG[i]));
      }
      return P;
    }
    const zoomAt = (t, zoom) => (zoom ? 1 + (zoom[2] - 1) * glide(t, zoom[0], zoom[1]) : 1);
    // a value's x: clamped to the range at rest, free once the camera has moved in (the dots then fade at the edge)
    const x = (g) => (Z === 1 ? ZERO + Math.max(G0, Math.min(G1, g)) * UNIT : ZERO + g * UNIT * Z);

    function draw(t, o = {}) {
      Z = zoomAt(t, o.zoom);
      const pos = positions(t, o.moves), c = canvas.getContext("2d");
      c.clearRect(0, 0, canvas.width, canvas.height);
      c.save(); c.beginPath(); c.rect(plot.x0 - 12, 0, plot.x1 - plot.x0 + 24, canvas.height); c.clip();
      const edge = (px) => Math.min(1, Math.max(0, 1 - Math.max(plot.x0 - px, px - plot.x1) / 24)), zero = x(0);
      if (o.line) {
        const u = glide(t, o.line[0], o.line[1]);
        if (u > 0) { c.strokeStyle = rgba(colors.line, 0.9); c.lineWidth = 3; c.beginPath(); c.moveTo(zero, plot.line0 ?? plot.y0 - 40); c.lineTo(zero, lerp(plot.line0 ?? plot.y0 - 40, plot.line1 ?? plot.y1 + 36, u)); c.stroke(); }
      }
      if (o.distance) {
        const [a, b, cc, d] = o.distance, u = glide(t, a, b) * (1 - glide(t, cc, d));
        if (u > 0) {
          c.lineWidth = 1.5;
          for (let i = 0; i < n; i++) { c.strokeStyle = rgba(pos[i] > 0 ? colors.above : colors.below, 0.24); c.beginPath(); c.moveTo(zero, Y[i]); c.lineTo(lerp(zero, x(pos[i]), u), Y[i]); c.stroke(); }
        }
      }
      for (const [a, until, f] of o.trails || []) {
        const k = ramp(t, a, a + 0.2) * (1 - ramp(t, until, until + 0.4));
        if (k <= 0) continue;
        c.lineWidth = 2;
        for (let i = 0; i < n; i++) { c.strokeStyle = rgba(pos[i] > 0 ? colors.aboveDot : colors.belowDot, 0.45 * k); c.beginPath(); c.moveTo(x(S[f][i]), Y[i]); c.lineTo(x(pos[i]), Y[i]); c.stroke(); }
      }
      const [a0, span] = o.arrive || [-1, 0];
      for (let i = 0; i < n; i++) {
        const t0 = a0 + span * ARR[i], d = glide(t, t0, t0 + 0.5); if (d <= 0) continue;
        const px = x(pos[i]), py = Y[i] - 150 * (1 - d), a = edge(px) * ramp(t, t0, t0 + 0.15);
        if (a <= 0) continue;
        const up = pos[i] > 0;
        c.fillStyle = rgba(up ? colors.above : colors.below, 0.2 * a); c.beginPath(); c.arc(px, py, 2 * radius, 0, 7); c.fill();
        c.fillStyle = rgba(up ? colors.aboveDot : colors.belowDot, 0.9 * a); c.beginPath(); c.arc(px, py, radius, 0, 7); c.fill();
      }
      if (o.ring && follow !== null) {
        const u = glide(t, o.ring[0], o.ring[1]);
        if (u > 0) { c.strokeStyle = rgba(colors.line, 0.95); c.lineWidth = 3; c.beginPath(); c.arc(x(pos[follow]), Y[follow], lerp(60, 15, u), 0, 7 * u); c.stroke(); }
      }
      c.restore();
      return pos;
    }

    // the readouts, from the dots themselves
    function stats(t, o = {}) {
      const pos = positions(t, o.moves); let s = 0, above = 0;
      for (let i = 0; i < n; i++) { s += Math.abs(pos[i]); above += pos[i] > 0; }
      return { meanAbs: s / n, above: above / n, n };
    }
    // how many items a move brings closer to the line
    const closer = (f, to) => { let k = 0; for (let i = 0; i < n; i++) k += Math.abs(S[to][i]) < Math.abs(S[f][i]); return k; };
    return { draw, stats, positions, closer, x: (g, t, o = {}) => { Z = zoomAt(t, o.zoom); return x(g); }, y: (i) => Y[i], n };
  }

  window.Strip = { create };
})();
