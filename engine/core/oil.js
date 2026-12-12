// engine/core/oil.js
// Direct oil painting as a process model (C-046; processes/oil-painting.md): a primed canvas with its weave, a toned
// ground stained over it, and a flat bristle brush that lays one stroke at a time. A stroke carries a load of paint
// that runs out along its length, so its tail breaks up on the tops of the canvas threads (dry brush); it picks up the
// wet paint it passes over and drags it along (wet into wet); its bristles leave furrows and streaks of a second,
// unmixed colour; and it leaves paint with a thickness, so the finished surface can be lit. Pure functions on
// Float32Arrays, no canvas; every random choice is seeded.
import { hash2, noise1, noise2 } from './random.js';

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// The canvas's weave as a height in [0, 1]: plain weave, each thread passing over one crossing and under the next, the
// threads of uneven thickness. `thread` is the spacing of the threads in pixels.
export function weave(W, H, { thread = 3, seed = 1 } = {}) {
  const T = new Float32Array(W * H), p = Math.max(1.5, thread);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    // threads are never quite straight or evenly spaced
    const xw = x + 0.7 * p * noise2(x / 61, y / 47, seed + 1), yw = y + 0.7 * p * noise2(x / 53, y / 67, seed + 2);
    const i = Math.floor(xw / p), j = Math.floor(yw / p), fx = xw / p - i, fy = yw / p - j;
    const warp = Math.sin(Math.PI * fx) * (0.8 + 0.35 * hash2(i, 7, seed));
    const weft = Math.sin(Math.PI * fy) * (0.8 + 0.35 * hash2(j, 13, seed));
    // the thread on top at this crossing is round in section and rises toward the middle of the crossing
    const v = (i + j) & 1 ? warp * (0.5 + 0.5 * Math.sin(Math.PI * fy)) : weft * (0.5 + 0.5 * Math.sin(Math.PI * fx));
    // the priming lies unevenly over the weave, so the tooth is part weave, part the priming's own grain
    const grain = 0.5 + 0.5 * noise2(x / 2.3, y / 2.3, seed + 4);
    T[y * W + x] = clamp((0.55 * v + 0.45 * grain) * (0.9 + 0.15 * noise2(x / 37, y / 37, seed + 3)));
  }
  return T;
}

// Thin paint as a stain: transparent colour that filters what is under it, `amount` in [0, 1] per pixel (or one
// number). A toned ground, a drawing in thinned paint and a transparent lay-in are all stains.
export function stain(cv, amount, colour) {
  const { rgb } = cv, N = cv.width * cv.height, one = typeof amount === 'number';
  for (let p = 0; p < N; p++) {
    const d = one ? amount : amount[p];
    if (!(d > 0)) continue;
    for (let c = 0; c < 3; c++) rgb[p * 3 + c] *= Math.pow(Math.max(0.02, colour[c]), d);
  }
}

// A primed canvas with a toned ground: white priming, then a thin wash of `ground` rubbed on unevenly with a rag. The
// wash is thin, so it settles between the threads and is paler on their tops.
export function canvas(W, H, { ground = [0.6, 0.42, 0.28], strength = 1, thread = 3, seed = 1 } = {}) {
  const tooth = weave(W, H, { thread, seed });
  const rgb = new Float32Array(W * H * 3), paint = new Float32Array(W * H), priming = [0.94, 0.92, 0.87];
  for (let p = 0; p < W * H; p++) for (let c = 0; c < 3; c++) rgb[p * 3 + c] = priming[c];
  const cv = { width: W, height: H, rgb, paint, tooth };
  if (strength > 0) {
    const d = new Float32Array(W * H);
    for (let p = 0; p < W * H; p++) {
      const x = p % W, y = (p / W) | 0;
      const rub = 0.78 + 0.2 * noise2(x / 110, y / 110, seed + 5) + 0.07 * noise2(x / 14, y / 45, seed + 6);
      d[p] = strength * rub * (1.1 - 0.3 * tooth[p]);
    }
    stain(cv, d, ground);
  }
  return cv;
}

// One stroke of a flat brush, laid from (x0, y0) along `angle` (radians) for `length` pixels.
//   width      the brush's width in pixels
//   colour     the mixture on the brush, rgb in [0, 1]; `streak` a second, unmixed colour some bristles carry, and
//              `streakAmount` how much of it shows
//   load       paint on the brush at the start (1 covers the canvas's valleys; below 1 only thread tops take paint)
//   reach      how far the load lasts, as a fraction of the length (the load falls by e over reach x length)
//   opacity    how opaque the paint is (thinned paint lets the ground through)
//   body       how thick the paint is, for the relief
//   pickup     how strongly the brush takes up the wet paint it passes over
//   bend       a slight arc, as a fraction of the width
//   mask, maskValue, maskTol   (C-050; and mask2, mask2Value, mask2Tol, C-056) clip the stroke to its shape: paint goes only where mask is within maskTol of
//              maskValue, so a stroke stops at the edge of the shape it belongs to, the way a painter cuts one shape
//              against the next
export function stroke(cv, s) {
  const { width: W, height: H, rgb, paint, tooth } = cv;
  const ca = Math.cos(s.angle), sa = Math.sin(s.angle), L = Math.max(1, s.length), w = Math.max(1, s.width), hw = w / 2;
  const seed = (s.seed | 0) + 1, load = s.load ?? 1.3, reach = (s.reach ?? 1.2) * L, opacity = s.opacity ?? 1;
  const body = s.body ?? 0.6, pickup = s.pickup ?? 0.25, bend = (s.bend ?? 0) * w;
  const streak = s.streak || s.colour, streakAmount = s.streakAmount ?? 0.45;
  // The brush's colour along its path, worked out before any paint goes down: it takes up the wet paint it crosses.
  const step = Math.max(1, w / 6), n = Math.ceil((L + w) / step) + 2, B = new Float32Array(n * 3);
  const b = s.colour.slice();
  for (let j = 0; j < n; j++) {
    const t = j * step, xi = Math.round(s.x0 + ca * t), yi = Math.round(s.y0 + sa * t);
    if (xi >= 0 && yi >= 0 && xi < W && yi < H) {
      const q = yi * W + xi, k = pickup * clamp(paint[q] / 0.5) * Math.min(1, step / w);
      for (let c = 0; c < 3; c++) b[c] += k * (rgb[q * 3 + c] - b[c]);
    }
    B[j * 3] = b[0]; B[j * 3 + 1] = b[1]; B[j * 3 + 2] = b[2];
  }
  // Bounds: the rectangle, the arc and the ragged ends.
  const ext = [[-0.2 * w, -hw * 1.2 - Math.abs(bend)], [L + 0.5 * w, -hw * 1.2 - Math.abs(bend)], [-0.2 * w, hw * 1.2 + Math.abs(bend)], [L + 0.5 * w, hw * 1.2 + Math.abs(bend)]]
    .map(([t, u]) => [s.x0 + ca * t - sa * u, s.y0 + sa * t + ca * u]);
  const x0 = Math.max(0, Math.floor(Math.min(...ext.map((e) => e[0])))), x1 = Math.min(W - 1, Math.ceil(Math.max(...ext.map((e) => e[0]))));
  const y0 = Math.max(0, Math.floor(Math.min(...ext.map((e) => e[1])))), y1 = Math.min(H - 1, Math.ceil(Math.max(...ext.map((e) => e[1]))));
  const clump = Math.max(1.1, w / 14); // bristles move in clumps a pixel or two wide
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const dx = x + 0.5 - s.x0, dy = y + 0.5 - s.y0, t = dx * ca + dy * sa;
    if (t < -0.2 * w || t > L + 0.5 * w) continue;
    const tn = clamp(t / L);
    const u = -dx * sa + dy * ca - bend * 4 * tn * (1 - tn), au = Math.abs(u);
    // each side of the stroke wanders a little along its length
    const side = hw * (1 + 0.09 * noise1(t / (0.4 * w) + (u >= 0 ? 0 : 50), seed + 11));
    if (au > side + 0.8) continue;
    // the brush touches down along a ragged line, and each bristle runs out at its own length
    const ub = u / clump;
    const start = -0.12 * w * (0.5 + 0.5 * noise1(ub * 0.7, seed + 12));
    const end = L + 0.3 * w * noise1(ub * 0.9 + 31, seed + 13);
    if (t < start || t > end + 0.8) continue;
    const edge = smooth(side + 0.8, side - 0.8, au) * smooth(start - 0.8, start + 0.8, t) * smooth(end + 0.8, end - 0.8, t);
    if (edge <= 0) continue;
    const p = y * W + x;
    const cut = (s.mask ? smooth(s.maskTol + 0.025, s.maskTol - 0.01, Math.abs(s.mask[p] - s.maskValue)) : 1)
      * (s.mask2 ? smooth(s.mask2Tol + 0.025, s.mask2Tol - 0.01, Math.abs(s.mask2[p] - s.mask2Value)) : 1);
    if (cut <= 0) continue;
    const q = load * Math.exp(-Math.max(0, t) / reach);                   // paint left on the brush
    const br = 1 + 0.25 * noise1(ub, seed + 14);                          // this clump's share of the paint
    const need = 0.72 - 0.55 * tooth[p];                                   // thread tops take paint first
    const a = smooth(need - 0.22, need + 0.22, q * br) * edge * opacity * cut;
    if (a <= 0.002) continue;
    const j = Math.min(n - 1, Math.max(0, Math.round(t / step)));
    const st = streakAmount * smooth(0.25, 0.75, noise1(ub * 0.45 + 70, seed + 15));
    const furrow = 1 - 0.05 * Math.max(0, -noise1(ub * 1.7 + 90, seed + 16));
    for (let c = 0; c < 3; c++) {
      const col = (B[j * 3 + c] * (1 - st) + streak[c] * st) * furrow;
      rgb[p * 3 + c] = rgb[p * 3 + c] * (1 - a) + col * a;
    }
    // thickness: more where the brush was loaded, with lips along the sides where the paint is pushed out
    paint[p] += a * body * (0.7 * Math.min(q, 1.3) * br + 0.22 * smooth(0.6, 0.95, au / hw));
  }
}

// One line drawn with a small round brush along `path` ([[x, y], ...]): the drawing restated on top of the paint (C-048).
// With profile 'swell' it is `width` wide at its middle and tapers where the brush touches down and lifts; with 'press'
// (C-049) it is widest just after the brush lands and thins as it lifts toward the end. Its paint runs out along it, so
// a long line breaks up on the weave toward its end; `bristles` (0 to 1) gives it streaks where some hairs run dry
// first. Where segments overlap, a pixel takes the most paint any of them leaves, so the joints don't darken.
export function line(cv, path, { width = 2, colour, opacity = 0.9, load = 1.35, reach = 1.6, body = 0.25, seed = 1, profile = 'swell', bristles = 0 } = {}) {
  if (!path || path.length < 2) return;
  const { width: W, height: H, rgb, paint, tooth } = cv;
  const cum = [0];
  for (let i = 1; i < path.length; i++) cum.push(cum[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const L = cum[cum.length - 1];
  if (L < 1) return;
  const pad = width + 2;
  const xs = path.map((q) => q[0]), ys = path.map((q) => q[1]);
  const bx0 = Math.max(0, Math.floor(Math.min(...xs) - pad)), by0 = Math.max(0, Math.floor(Math.min(...ys) - pad));
  const bx1 = Math.min(W - 1, Math.ceil(Math.max(...xs) + pad)), by1 = Math.min(H - 1, Math.ceil(Math.max(...ys) + pad));
  if (bx1 < bx0 || by1 < by0) return;
  const bw = bx1 - bx0 + 1, bh = by1 - by0 + 1, cover = new Float32Array(bw * bh), at = new Float32Array(bw * bh), side = new Float32Array(bw * bh);
  for (let i = 1; i < path.length; i++) {
    const [ax, ay] = path[i - 1], [cx, cy] = path[i], dx = cx - ax, dy = cy - ay, l2 = dx * dx + dy * dy || 1e-9;
    const x0 = Math.max(bx0, Math.floor(Math.min(ax, cx) - pad)), x1 = Math.min(bx1, Math.ceil(Math.max(ax, cx) + pad));
    const y0 = Math.max(by0, Math.floor(Math.min(ay, cy) - pad)), y1 = Math.min(by1, Math.ceil(Math.max(ay, cy) + pad));
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x + 0.5 - ax, py = y + 0.5 - ay, t = clamp((px * dx + py * dy) / l2), d = Math.hypot(px - t * dx, py - t * dy);
      const s = cum[i - 1] + t * Math.sqrt(l2), sn = clamp(s / L);
      const shape = profile === 'press' ? (0.35 + 0.65 * smooth(0, 0.12, sn)) * (1 - 0.8 * Math.pow(sn, 1.3))
        : 0.25 + 0.75 * Math.pow(Math.sin(Math.PI * sn), 0.6);
      const r = 0.5 * width * shape * (1 + 0.22 * noise1(s / 5, seed + 21));
      const a = smooth(r + 0.7, r - 0.7, d);
      const q = (y - by0) * bw + (x - bx0);
      if (a > cover[q]) { cover[q] = a; at[q] = s; side[q] = (px * dy - py * dx) >= 0 ? d : -d; }
    }
  }
  for (let y = by0; y <= by1; y++) for (let x = bx0; x <= bx1; x++) {
    const q = (y - by0) * bw + (x - bx0), a0 = cover[q];
    if (a0 <= 0.002) continue;
    const br = bristles > 0 ? 1 + 0.4 * bristles * noise1(side[q] / Math.max(0.7, width / 7) + 50, seed + 23) : 1;
    const p = y * W + x, qLoad = load * Math.exp(-at[q] / (reach * L)) * (1 + 0.2 * noise1(at[q] / 3, seed + 22)) * br;
    const need = 0.72 - 0.55 * tooth[p], a = a0 * smooth(need - 0.25, need + 0.25, qLoad) * opacity;
    for (let c = 0; c < 3; c++) rgb[p * 3 + c] = rgb[p * 3 + c] * (1 - a) + colour[c] * a;
    paint[p] += a * body;
  }
}

// The finished surface under one light: the paint's thickness over the canvas's weave (thick paint fills the weave
// and levels it), shaded by its slopes, with a small wet shine on the thick paint.
export function lit(cv, { relief = 0.4, shine = 0.25, angle = 135 } = {}) {
  const { width: W, height: H, rgb, paint, tooth } = cv, N = W * H, h = new Float32Array(N), out = new Float32Array(N * 3);
  for (let p = 0; p < N; p++) h[p] = paint[p] + 0.12 * tooth[p] * Math.exp(-paint[p] / 0.25);
  const k = 0.2 + 1.8 * relief, A = (angle * Math.PI) / 180;
  let lx = Math.cos(A), ly = -Math.sin(A), lz = 0.9; const ll = Math.hypot(lx, ly, lz); lx /= ll; ly /= ll; lz /= ll;
  let hx = lx, hy = ly, hz = lz + 1; const hl = Math.hypot(hx, hy, hz); hx /= hl; hy /= hl; hz /= hl;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const p = y * W + x, xm = Math.max(0, x - 1), xp = Math.min(W - 1, x + 1), ym = Math.max(0, y - 1), yp = Math.min(H - 1, y + 1);
    const gx = (h[y * W + xp] - h[y * W + xm]) * 0.5 * k, gy = (h[yp * W + x] - h[ym * W + x]) * 0.5 * k;
    const nl = Math.hypot(gx, gy, 1), nx = -gx / nl, ny = -gy / nl, nz = 1 / nl;
    const d = Math.max(0, nx * lx + ny * ly + nz * lz) / lz;
    const sp = shine * 0.3 * Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), 40) * clamp(paint[p] / 0.6);
    const shade = 1 + 0.55 * (d - 1);
    for (let c = 0; c < 3; c++) out[p * 3 + c] = clamp(rgb[p * 3 + c] * shade + sp);
  }
  return { width: W, height: H, rgb: out };
}
