// engine/styles/alla-prima.js
// Alla prima: the picture painted directly in oil, wet into wet, in one sitting (C-046; processes/oil-painting.md).
// The canvas is toned with a thin earth wash; the picture is drawn on it in thinned dark paint and its darks rubbed in
// transparently; then it is painted from the biggest flat brush to the smallest, each brush going only where the
// painting still differs from what the painter sees and only as far out from the centre of interest as the painting is
// carried. Each stroke is one mixture, so form turns in flat planes; the lights go on thicker than the darks (fat over
// lean); and where the painting stops, the ground and the drawing show. The painter paints from the picture simplified
// into flat shapes and a few value families, each stroke cut to its family (C-050, C-051). The brush and canvas are
// core/oil.js; C-046 to C-051 in CARD.md record how each part was tested.
import { pictureStyle } from '../picture-style.js';
import { canvas, stain, stroke, line, lit } from '../core/oil.js';
import { rng, noise2 } from '../core/random.js';
import { quantize, regions, smoothLabels } from '../core/picture.js';

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

// OKLab (Björn Ottosson, 2020): lightness and two opponent axes, green-red (a) and blue-yellow (b).
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
export function oklab(r, g, b) {
  r = lin(r); g = lin(g); b = lin(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
export function srgb(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map((c) => clamp(gam(Math.max(0, c))));
}

// A box blur run three times, close to a Gaussian of `sigma`, over `ch` interleaved channels.
function blur(f, W, H, ch, sigma) {
  if (!(sigma > 0.4)) return Float32Array.from(f);
  const r = Math.max(1, Math.round((Math.sqrt(4 * sigma * sigma + 1) - 1) / 2));
  let a = Float32Array.from(f), b = new Float32Array(f.length);
  const pass = (src, dst, len, count, stride, along) => {
    for (let line = 0; line < count; line++) for (let c = 0; c < ch; c++) {
      const base = along(line);
      let acc = 0;
      for (let i = -r; i <= r; i++) acc += src[base + Math.min(len - 1, Math.max(0, i)) * stride + c];
      for (let i = 0; i < len; i++) {
        dst[base + i * stride + c] = acc / (2 * r + 1);
        acc += src[base + Math.min(len - 1, i + r + 1) * stride + c] - src[base + Math.max(0, i - r) * stride + c];
      }
    }
  };
  for (let k = 0; k < 3; k++) {
    pass(a, b, W, H, ch, (y) => y * W * ch); [a, b] = [b, a];
    pass(a, b, H, W, W * ch, (x) => x * ch); [a, b] = [b, a];
  }
  return a;
}

// A Kuwahara filter of radius r over rgb: each point takes the mean colour of whichever of the four squares meeting at it
// varies least in brightness, so the inside of a shape goes flat and its edges stay hard (Kuwahara et al., 1976).
function kuwahara(img, W, H, r) {
  const W1 = W + 1, S = [0, 1, 2].map(() => new Float64Array(W1 * (H + 1))), Lsum = new Float64Array(W1 * (H + 1)), Q = new Float64Array(W1 * (H + 1));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, j = (y + 1) * W1 + x + 1, l = 0.2126 * img[i * 3] + 0.7152 * img[i * 3 + 1] + 0.0722 * img[i * 3 + 2];
    for (let c = 0; c < 3; c++) S[c][j] = img[i * 3 + c] + S[c][j - 1] + S[c][j - W1] - S[c][j - W1 - 1];
    Lsum[j] = l + Lsum[j - 1] + Lsum[j - W1] - Lsum[j - W1 - 1];
    Q[j] = l * l + Q[j - 1] + Q[j - W1] - Q[j - W1 - 1];
  }
  const box = (A, x0, y0, x1, y1) => A[y1 * W1 + x1] - A[y0 * W1 + x1] - A[y1 * W1 + x0] + A[y0 * W1 + x0];
  const out = new Float32Array(W * H * 3);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let best = Infinity, bx0 = 0, by0 = 0, bx1 = 1, by1 = 1;
    for (const [qx, qy] of [[x - r, y - r], [x, y - r], [x - r, y], [x, y]]) {
      const x0 = Math.max(0, qx), y0 = Math.max(0, qy), x1 = Math.min(W, qx + r + 1), y1 = Math.min(H, qy + r + 1), n = (x1 - x0) * (y1 - y0);
      if (n <= 0) continue;
      const m = box(Lsum, x0, y0, x1, y1) / n, v = box(Q, x0, y0, x1, y1) / n - m * m;
      if (v < best) { best = v; bx0 = x0; by0 = y0; bx1 = x1; by1 = y1; }
    }
    const n = (bx1 - bx0) * (by1 - by0), i = (y * W + x) * 3;
    for (let c = 0; c < 3; c++) out[i + c] = box(S[c], bx0, by0, bx1, by1) / n;
  }
  return out;
}

const GROUNDS = { sienna: [0.76, 0.48, 0.31], umber: [0.6, 0.5, 0.39], oxide: [0.74, 0.42, 0.34], grey: [0.62, 0.62, 0.6], white: [1, 1, 1] };
const DRAWING = [0.42, 0.36, 0.4]; // umber with a little blue, thinned: the drawing and the rubbed-in darks

export function treat(pic, p) {
  const W = pic.width, H = pic.height, N = W * H, S = Math.max(W, H), k = S / 600, rand = rng(p.seed * 7919 + 13);
  // What the painter mixes for each colour seen: paint can't reach a screen's black or white, lights are pushed warm
  // and shadows cool around the middle value, and the colour is pushed further than the eye saw it.
  // Temperature turns the form: the side of a form away from the light is cooler than the side toward it, so the shift
  // follows each place's brightness against its surroundings as well as against the middle value of the whole picture.
  const temp = p.temperature / 100, chroma = 1 + 0.9 * (p.colour / 100), seen = new Float32Array(N * 3), Lab = new Float32Array(N * 3);
  const L0s = new Float32Array(N);
  for (let i = 0; i < N; i++) L0s[i] = oklab(pic.rgb[i * 3], pic.rgb[i * 3 + 1], pic.rgb[i * 3 + 2])[0];
  const around = blur(L0s, W, H, 1, 0.04 * S);
  for (let i = 0; i < N; i++) {
    const [L0, a0, b0] = oklab(pic.rgb[i * 3], pic.rgb[i * 3 + 1], pic.rgb[i * 3 + 2]);
    let L = L0 + 0.16 * (1 - L0) ** 6 - 0.07 * L0 ** 6;
    if (p.contrast > 0) L = clamp(0.55 + (L - 0.55) * (1 + 0.5 * p.contrast / 100), 0.04, 0.97); // stronger contrast (C-053)
    const d = 0.5 * (L - 0.55) + 1.4 * (L0 - around[i]);
    const a = a0 * chroma + temp * 0.07 * d, b = b0 * chroma + temp * 0.16 * d + temp * 0.012;
    Lab[i * 3] = L; Lab[i * 3 + 1] = a; Lab[i * 3 + 2] = b;
    const c = srgb(L, a, b); seen[i * 3] = c[0]; seen[i * 3 + 1] = c[1]; seen[i * 3 + 2] = c[2];
  }
  const Lum = new Float32Array(N); for (let i = 0; i < N; i++) Lum[i] = Lab[i * 3];
  // What the painter paints from (C-050): the picture simplified into flat shapes with hard edges, and its values grouped
  // in seven steps. Each stroke is clipped to its step, so shapes are cut against each other instead of blended.
  const sharpness = p.sharp / 100, STEPS = 7;
  let flat = seen;
  if (sharpness > 0) { const r = Math.max(1, Math.round(4 * k * sharpness)); flat = kuwahara(kuwahara(seen, W, H, r), W, H, r); }
  const step = new Float32Array(N);
  if (p.families >= 2) {
    // Value families (C-051): the picture's values grouped into a few families by its own values (one-dimensional
    // k-means), each colour pulled toward its family's value so the planes separate, the darkest family darker still,
    // so the darks are painted as shapes; strokes are clipped to their family.
    const nf = Math.round(p.families), Lf = new Float32Array(N), Lab3 = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { const q = oklab(flat[i * 3], flat[i * 3 + 1], flat[i * 3 + 2]); Lab3[i * 3] = q[0]; Lab3[i * 3 + 1] = q[1]; Lab3[i * 3 + 2] = q[2]; Lf[i] = q[0]; }
    // the light pushed apart from the shadow (C-052): each value moved away from the value around it, as a painter
    // strengthens a weak or frontal light so the lit and shadow sides of a form separate
    if (p.light > 0) {
      const aroundF = blur(Lf, W, H, 1, 0.06 * S), gain = 0.9 * p.light / 100;
      for (let i = 0; i < N; i++) Lf[i] = clamp(Lf[i] + gain * (Lf[i] - aroundF[i]));
    }
    const sorted = Float32Array.from(Lf).sort();
    let centres = Array.from({ length: nf }, (_, g) => sorted[Math.floor(((g + 0.5) / nf) * (N - 1))]);
    const nearestF = (l) => { let g = 0; for (let j = 1; j < nf; j++) if (Math.abs(l - centres[j]) < Math.abs(l - centres[g])) g = j; return g; };
    for (let it = 0; it < 12; it++) {
      const sum = new Float64Array(nf), cnt = new Float64Array(nf);
      for (let i = 0; i < N; i += 2) { const g = nearestF(Lf[i]); sum[g] += Lf[i]; cnt[g]++; }
      centres = centres.map((c, g) => (cnt[g] ? sum[g] / cnt[g] : c)).sort((x, y) => x - y);
    }
    const out = new Float32Array(N * 3), fam = new Int32Array(N), keepShapes = p.shapes / 100;
    // (C-056) a place that stands out from what is around it, the rocket against the wall, an eye against the cheek,
    // keeps its difference in value; only gentle shading is pulled toward its family's value
    const aroundL = keepShapes > 0 ? blur(Lf, W, H, 1, 6 * k) : null;
    for (let i = 0; i < N; i++) {
      const con = p.contrast / 100, keep = keepShapes > 0 ? 0.3 + 0.7 * keepShapes * smooth(0.06, 0.16, Math.abs(Lf[i] - aroundL[i])) : 0.3;
      const g = nearestF(Lf[i]), L = Math.min(0.97, (centres[g] + keep * (Lf[i] - centres[g])) * (g === 0 ? 0.78 - 0.18 * con : g === nf - 1 ? 1 + 0.08 * con : 1));
      const c = srgb(L, Lab3[i * 3 + 1], Lab3[i * 3 + 2]);
      out[i * 3] = c[0]; out[i * 3 + 1] = c[1]; out[i * 3 + 2] = c[2];
      fam[i] = g;
    }
    // each connected area of a family painted close to one colour: a plane (C-052)
    const planes = p.planes / 100, smoothFam = planes > 0 ? smoothLabels(fam, W, H, 1) : fam;
    for (let i = 0; i < N; i++) step[i] = smoothFam[i] / (nf - 1);
    if (planes > 0) {
      const reg = regions(smoothFam, W, H, { minArea: Math.round(36 * k * k), pic: { width: W, height: H, rgb: out } });
      for (let i = 0; i < N; i++) {
        const m = reg.list[reg.map[i]].colour;
        for (let c = 0; c < 3; c++) out[i * 3 + c] = out[i * 3 + c] * (1 - planes) + m[c] * planes;
      }
    }
    flat = out;
  } else for (let i = 0; i < N; i++) step[i] = Math.round(oklab(flat[i * 3], flat[i * 3 + 1], flat[i * 3 + 2])[0] * STEPS) / STEPS;
  const stepTol = p.families >= 2 ? 0.5 / (Math.round(p.families) - 1) : 0.5 / STEPS;
  // (C-056) with shapes kept, a stroke also stops where the value jumps, not only at its family's edge
  let flatL = null;
  if (p.shapes > 0) { flatL = new Float32Array(N); for (let i = 0; i < N; i++) flatL[i] = oklab(flat[i * 3], flat[i * 3 + 1], flat[i * 3 + 2])[0]; }

  // Where the painting is carried furthest: the centre of interest, where the picture has most detail, drawn toward
  // the middle of the frame; the finish falls off from it, raggedly.
  const Lb = blur(Lum, W, H, 1, 3 * k), Lb2 = blur(Lum, W, H, 1, 6 * k);
  let cx = 0, cy = 0, cw = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const e = Math.abs(Lb[y * W + x] - Lb2[y * W + x]); cx += e * x; cy += e * y; cw += e; }
  cx = 0.5 * (cw ? cx / cw : W / 2) + 0.5 * W / 2; cy = 0.5 * (cw ? cy / cw : H / 2) + 0.5 * H * 0.45;
  const reachF = 0.35 + 0.8 * (p.finish / 100), F = new Float32Array(N);
  // Other centres of interest (C-056): a painter carries the painting to every object that matters, not only the
  // densest one. The strongest peaks of fine detail, well apart from each other and from the first centre and at least
  // half as strong as the strongest, each carried over 0.6 of the first one's reach.
  const others = [];
  if (p.centres > 1) {
    const Lb3 = blur(Lum, W, H, 1, 3 * k), D = new Float32Array(N);
    for (let i = 0; i < N; i++) D[i] = Math.abs(Lum[i] - Lb3[i]);
    const I = blur(D, W, H, 1, 0.06 * S);
    let top = 0; for (let i = 0; i < N; i++) if (I[i] > top) top = I[i];
    const sep = 0.22 * S, taken = [[cx, cy]];
    for (let n = 1; n < Math.round(p.centres); n++) {
      let best = -1, bi = -1;
      for (let i = 0; i < N; i++) {
        if (I[i] <= best) continue;
        const x = i % W, y = (i / W) | 0;
        if (taken.every(([tx, ty]) => Math.hypot(x - tx, y - ty) >= sep)) { best = I[i]; bi = i; }
      }
      if (bi < 0 || best < 0.5 * top) break;
      const c = [bi % W, (bi / W) | 0]; taken.push(c); others.push(c);
    }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const r = Math.hypot((x - cx) / (0.5 * W), (y - cy) / (0.5 * H)) / Math.SQRT2;
    let base = 1 - (r / reachF) ** 2;
    for (const [ox, oy] of others) {
      const ro = Math.hypot((x - ox) / (0.5 * W), (y - oy) / (0.5 * H)) / Math.SQRT2;
      base = Math.max(base, 1 - (ro / (0.6 * reachF)) ** 2);
    }
    F[y * W + x] = clamp(base + 0.22 * noise2(x / (0.16 * S), y / (0.16 * S), p.seed + 41) + 0.06 * noise2(x / (0.04 * S), y / (0.04 * S), p.seed + 42));
  }

  // 1. The toned canvas.
  // (C-057) 'picture': a painter tones the canvas for the picture. On a picture of middle value the ground is sienna; as
  // the picture gets darker it moves toward the colour of the picture's own darks, so an unfinished edge on a dark
  // picture reads as a dark ground, not as brown patches.
  let groundColour = GROUNDS[p.ground] || GROUNDS.sienna;
  if (p.ground === 'picture') {
    const sortedL = Float32Array.from(Lum).sort(), medianL = sortedL[N >> 1], cut = sortedL[Math.floor(0.4 * N)];
    const t = smooth(0.42, 0.18, medianL), dark = [0, 0, 0];
    let nd = 0;
    for (let i = 0; i < N; i++) if (Lum[i] <= cut) { dark[0] += seen[i * 3]; dark[1] += seen[i * 3 + 1]; dark[2] += seen[i * 3 + 2]; nd++; }
    const priming = [0.94, 0.92, 0.87];
    groundColour = GROUNDS.sienna.map((g, c) => {
      const target = priming[c] * g * (1 - t) + (nd ? dark[c] / nd : 0.1) * t;
      return Math.max(0.02, Math.min(1, target / priming[c]));
    });
  }
  const cv = canvas(W, H, { ground: groundColour, strength: p.ground === 'white' ? 0 : 1, thread: 2.6 * k, seed: p.seed });
  // 2. The drawing, in thinned dark paint with a small brush, a little beyond where the paint will go, and the darks
  //    rubbed in transparently over it.
  const D1 = blur(Lum, W, H, 1, 1.4 * k), D2 = blur(Lum, W, H, 1, 2.6 * k), draw = new Float32Array(N), rub = new Float32Array(N);
  const darks = blur(Lum, W, H, 1, 5 * k);
  for (let i = 0; i < N; i++) {
    const reachHere = smooth(-0.7, -0.25, F[i]);
    draw[i] = 0.9 * smooth(0.012, 0.04, D2[i] - D1[i]) * reachHere;
    rub[i] = 0.75 * smooth(0.5, 0.28, darks[i]) * smooth(-0.45, -0.05, F[i]);
  }
  stain(cv, rub, DRAWING);
  stain(cv, draw, DRAWING);
  // (C-057) the lay-in: the picture's local colour laid on thinly before the first brush, where the painting will be
  // carried, as direct painters begin in thinned paint [bas-sargent; tate-papers-39], so a gap left between later
  // strokes shows that colour and not the ground
  if (p.layin > 0) {
    const lay = blur(flat, W, H, 3, 0.3 * p.brush * k), li0 = p.layin / 100;
    for (let i = 0; i < N; i++) {
      const a = 0.85 * li0 * smooth(-0.05, 0.25, F[i]);
      if (a <= 0) continue;
      for (let c = 0; c < 3; c++) cv.rgb[i * 3 + c] = cv.rgb[i * 3 + c] * (1 - a) + lay[i * 3 + c] * a;
      cv.paint[i] += 0.1 * a;
    }
  }

  // 3. The painting: biggest flat brush to smallest. Lean and thin first, fat and thick last. The last brush is a small
  //    one laid with a light touch, so it puts paint on top instead of lifting what is under it (C-047).
  // (bold, C-053: the middle brushes wider, a higher bar before a smaller brush goes in, strokes carried further; and
  //  with features on, a last, smallest brush for the features alone)
  const bold = p.bold / 100, feat = p.features / 100;
  const big = p.brush * k, widths = [big, big * (0.55 + 0.1 * bold), big * (0.32 + 0.14 * bold), big * (0.2 + 0.1 * bold), big * 0.11];
  if (feat > 0) widths.push(big * 0.07);
  const reachAt = [0.02, 0.3, 0.55, 0.74, 0.8, 0.55];   // how finished a place must be for this brush to go there
  // (with hard edges, the paint inside the painting is opaque and takes up little of what is under it: C-050)
  const opacity = [0.82, 0.92, 0.97, 1, 1, 1].map((o) => o + (1 - o) * sharpness), load = [1.05, 1.2, 1.3, 1.4, 1.4, 1.5].map((l) => l + 0.2 * sharpness);
  const body = [0.25, 0.45, 0.7, 1, 1.1, 1.1], pickup = [0.15, 0.22, 0.29, 0.12, 0.04, 0.02].map((k2) => k2 * (1 - 0.75 * sharpness));
  // Where the features are (C-053): the most fine detail in the most finished part of the picture, an eye, a nostril, a
  // mouth. Only the features brush goes there.
  let featureZone = null;
  if (feat > 0) {
    const D = new Float32Array(N), Lb15 = blur(Lum, W, H, 1, 1.5 * k);
    for (let i = 0; i < N; i++) D[i] = Math.abs(Lum[i] - Lb15[i]);
    const E = blur(D, W, H, 1, 3 * k), vals = [];
    for (let i = 0; i < N; i += 3) if (F[i] > 0.5) vals.push(E[i]);
    vals.sort((a, b) => a - b);
    const thrE = vals.length ? vals[Math.floor(vals.length * (0.975 - 0.12 * feat))] : Infinity;
    featureZone = new Uint8Array(N);
    for (let i = 0; i < N; i++) featureZone[i] = E[i] > thrE && F[i] > 0.55 ? 1 : 0;
  }
  const tol = 0.015 + 0.06 * (1 - p.detail / 100);       // how far off the painting may be before a smaller brush goes in
  const hand = -0.95;                                    // a right hand's natural diagonal, up and to the right
  for (let li = 0; li < widths.length; li++) {
    const w = widths[li];
    if (w < 2.2) continue;
    const sharp = li >= 3 ? 0.3 : 0.45;                  // the small brushes look at the subject more closely
    const isFeat = li === 5;                             // the features brush looks at the unsimplified picture
    const ref = isFeat ? blur(seen, W, H, 3, 0.2 * w) : blur(flat, W, H, 3, sharp * w * (1 - 0.5 * sharpness)), refL = blur(Lum, W, H, 1, sharp * w);
    // the form's direction at this scale: the structure tensor of the brightness
    const gxx = new Float32Array(N), gyy = new Float32Array(N), gxy = new Float32Array(N);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, gx = refL[y * W + Math.min(W - 1, x + 1)] - refL[y * W + Math.max(0, x - 1)];
      const gy = refL[Math.min(H - 1, y + 1) * W + x] - refL[Math.max(0, y - 1) * W + x];
      gxx[i] = gx * gx; gyy[i] = gy * gy; gxy[i] = gx * gy;
    }
    const Txx = blur(gxx, W, H, 1, 0.6 * w), Tyy = blur(gyy, W, H, 1, 0.6 * w), Txy = blur(gxy, W, H, 1, 0.6 * w);
    const g = Math.max(2, 0.8 * w), cells = [];
    for (let y = 0; y < H; y += g) for (let x = 0; x < W; x += g) cells.push([x, y]);
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    for (const [gx0, gy0] of cells) {
      // where in this cell the painting is furthest from what is seen
      let err = 0, cnt = 0, best = -1, bx = gx0, by = gy0;
      for (let y = Math.floor(gy0); y < Math.min(H, gy0 + g); y++) for (let x = Math.floor(gx0); x < Math.min(W, gx0 + g); x++) {
        const i = y * W + x;
        const e = Math.abs(cv.rgb[i * 3] - ref[i * 3]) + Math.abs(cv.rgb[i * 3 + 1] - ref[i * 3 + 1]) + Math.abs(cv.rgb[i * 3 + 2] - ref[i * 3 + 2]);
        err += e; cnt++;
        if (e > best) { best = e; bx = x; by = y; }
      }
      if (!cnt) continue;
      const ci = Math.floor(gy0 + g / 2), cj = Math.floor(gx0 + g / 2), fi = Math.min(H - 1, ci) * W + Math.min(W - 1, cj);
      if (isFeat && !featureZone[fi]) continue;
      const f = F[fi];
      if (li === 0) { if (rand() > smooth(reachAt[0], reachAt[0] + 0.18, f)) continue; }
      else if (f < reachAt[li] + 0.08 * (rand() - 0.5) || err / cnt / 3 < (isFeat ? 0.02 : tol * (1 + 3 * bold))) continue;
      const x0 = bx + (rand() - 0.5) * g * 0.5, y0 = by + (rand() - 0.5) * g * 0.5;
      const i0 = Math.min(H - 1, Math.max(0, Math.round(y0))) * W + Math.min(W - 1, Math.max(0, Math.round(x0)));
      // direction: along the form where it has one, otherwise the hand's own diagonal
      const jxx = Txx[i0], jyy = Tyy[i0], jxy = Txy[i0], tr = jxx + jyy, disc = Math.sqrt(Math.max(0, (jxx - jyy) ** 2 / 4 + jxy * jxy));
      const coh = tr > 1e-9 ? (2 * disc) / tr : 0, strong = smooth(0.00002, 0.0005, tr) * coh;
      const along = 0.5 * Math.atan2(2 * jxy, jxx - jyy) + Math.PI / 2;
      const handA = hand + (rand() - 0.5) * 1.1;
      const vx = strong * Math.cos(2 * along) + (1 - strong) * Math.cos(2 * handA), vy = strong * Math.sin(2 * along) + (1 - strong) * Math.sin(2 * handA);
      const ang = 0.5 * Math.atan2(vy, vx) + (rand() - 0.5) * 0.25;
      // one mixture for the stroke: what is seen under the brush, a little off each time it is mixed
      let c0 = [ref[i0 * 3], ref[i0 * 3 + 1], ref[i0 * 3 + 2]];
      // (C-056) with shapes kept, the mixture is the colour of the shape being painted: the mean of the simplified
      // picture over the pixels near the stroke that belong to its own shape, not a blur across the shape's edge
      if (flatL && !isFeat) {
        const R = Math.max(1, Math.round(0.45 * w)), xi = i0 % W, yi = (i0 / W) | 0, acc = [0, 0, 0];
        let nn = 0;
        for (let y = Math.max(0, yi - R); y <= Math.min(H - 1, yi + R); y++) for (let x = Math.max(0, xi - R); x <= Math.min(W - 1, xi + R); x++) {
          const q = y * W + x;
          if (step[q] !== step[i0] || Math.abs(flatL[q] - flatL[i0]) > 0.1) continue;
          acc[0] += flat[q * 3]; acc[1] += flat[q * 3 + 1]; acc[2] += flat[q * 3 + 2]; nn++;
        }
        if (nn) c0 = acc.map((v) => v / nn);
      }
      const [L, A, Bb] = oklab(...c0);
      // (a big brush is mixed from a big pile and drifts more; small strokes are picked from the same mixture)
      const drift = isFeat ? 0 : (1 - 0.45 * Math.min(li, 3) / 3) * (1 - 0.7 * p.planes / 100);
      const colour = srgb(L + 0.05 * drift * (rand() - 0.5), A + 0.024 * drift * (rand() - 0.5), Bb + 0.024 * drift * (rand() - 0.5));
      const streak = srgb(L + 0.12 * (rand() - 0.5), A + 0.05 * (rand() - 0.5), Bb + 0.05 * (rand() - 0.5));
      // length: carry the stroke while what is seen stays near its mixture
      const dist = (x, y) => { const q = (Math.min(H - 1, Math.max(0, Math.round(y))) * W + Math.min(W - 1, Math.max(0, Math.round(x)))) * 3;
        return Math.hypot(ref[q] - c0[0], ref[q + 1] - c0[1], ref[q + 2] - c0[2]); };
      const ang0 = ang, ca = Math.cos(ang0), sa = Math.sin(ang0), stepL = w / 4, maxHalf = isFeat ? w : (li >= 3 ? 1.2 : 1.6) * w * (li <= 3 ? 1 + bold : 1),
        lim = isFeat ? 0.06 : (0.12 - 0.05 * Math.min(li, 3) / 3) * (li <= 3 ? 1 + 0.4 * bold : 1);
      let back = 0, fwd = 0;
      while (fwd < maxHalf && dist(x0 + ca * (fwd + stepL), y0 + sa * (fwd + stepL)) < lim) fwd += stepL;
      while (back < maxHalf && dist(x0 - ca * (back + stepL), y0 - sa * (back + stepL)) < lim) back += stepL;
      const len = Math.max(0.7 * w, back + fwd);
      // which end the brush starts from
      const fromBack = rand() < 0.5, sx = fromBack ? x0 - ca * back : x0 + ca * fwd, sy = fromBack ? y0 - sa * back : y0 + sa * fwd;
      const angle = fromBack ? ang : ang + Math.PI;
      const lc = 0.2126 * colour[0] + 0.7152 * colour[1] + 0.0722 * colour[2];
      const cut = !isFeat && (sharpness > 0 || p.families >= 2) ? { mask: step, maskValue: step[i0], maskTol: stepTol,
        ...(flatL ? { mask2: flatL, mask2Value: flatL[i0], mask2Tol: 0.1 } : {}) } : {};
      stroke(cv, { ...cut, x0: sx, y0: sy, angle, length: len, width: w * (0.85 + 0.3 * rand()), colour, streak, streakAmount: (0.35 + 0.25 * Math.min(li, 3) / 3) * (1 - 0.5 * sharpness),
        load: load[li] * (0.9 + 0.25 * rand()), reach: 1.1 + 0.4 * rand(), opacity: opacity[li],
        body: body[li] * (0.45 + 0.9 * lc), pickup: pickup[li], bend: (rand() - 0.5) * 0.3, seed: Math.floor(rand() * 1e9) });
    }
    if (li === 0) edgeColour();
    if (li === 2) brokenColour(Txx, Tyy, Txy);
  }
  // 4. The highlights, then the drawing restated on top.
  highlights();
  restate();

  // Highlights (C-054): impasto goes on the lights [ng-glossary "Impasto"; udel-r-and-m]. Short, thick strokes of a warm
  // near-white of the colour there, laid last along the brightest ridges of the most finished part (places lighter
  // than what is around them and in the top few percent of its values), each from a loaded flat brush that runs dry at
  // its tail, thick enough that the light catches it.
  function highlights() {
    const hl = p.highlights / 100;
    if (!(hl > 0)) return;
    const around = blur(Lum, W, H, 1, 4 * k), Ls = blur(Lum, W, H, 1, 1.2 * k), Lr = blur(Lum, W, H, 1, 2.5 * k), vals = [];
    for (let i = 0; i < N; i += 3) if (F[i] > 0.5) vals.push(Ls[i]);
    if (vals.length < 10) return;
    vals.sort((a, b) => a - b);
    const top = vals[Math.floor(vals.length * (0.985 - 0.06 * hl))], spots = [];
    // kept off the features and a margin round them: the crisp-features brush paints the eyes, nose and mouth (C-055)
    let near = null;
    if (featureZone) { const fz = new Float32Array(N); for (let i = 0; i < N; i++) fz[i] = featureZone[i]; near = blur(fz, W, H, 1, 5 * k); }
    // the form's direction at a highlight's scale, as the painting's own strokes take it
    const gxx = new Float32Array(N), gyy = new Float32Array(N), gxy = new Float32Array(N);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x, gx = (Lr[i + 1] - Lr[i - 1]) / 2, gy = (Lr[i + W] - Lr[i - W]) / 2;
      gxx[i] = gx * gx; gyy[i] = gy * gy; gxy[i] = gx * gy;
    }
    const Txx = blur(gxx, W, H, 1, 6 * k), Tyy = blur(gyy, W, H, 1, 6 * k), Txy = blur(gxy, W, H, 1, 6 * k);
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (F[i] > 0.5 && Ls[i] >= top && Ls[i] - around[i] > 0.04 && !(near && near[i] > 0.02)) spots.push(i);
    }
    for (let i = spots.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [spots[i], spots[j]] = [spots[j], spots[i]]; }
    const placed = [], want = Math.round(6 + 30 * hl), gap = 6 * k;
    for (const i of spots) {
      if (placed.length >= want) break;
      const x0 = (i % W) + 0.5, y0 = Math.floor(i / W) + 0.5;
      if (placed.some(([px, py]) => Math.hypot(px - x0, py - y0) < gap)) continue;
      placed.push([x0, y0]);
      // along the form where it has a direction, otherwise the hand's diagonal
      const jxx = Txx[i], jyy = Tyy[i], jxy = Txy[i], tr = jxx + jyy, disc = Math.sqrt(Math.max(0, (jxx - jyy) ** 2 / 4 + jxy * jxy));
      const strong = (tr > 1e-9 ? (2 * disc) / tr : 0) * smooth(0.00001, 0.0003, tr), along = 0.5 * Math.atan2(2 * jxy, jxx - jyy) + Math.PI / 2;
      const handA = hand + (rand() - 0.5) * 0.8, vx = strong * Math.cos(2 * along) + (1 - strong) * Math.cos(2 * handA);
      const vy = strong * Math.sin(2 * along) + (1 - strong) * Math.sin(2 * handA);
      const w = (4 + 3 * rand()) * k, ang = 0.5 * Math.atan2(vy, vx) + (rand() - 0.5) * 0.3, len = w * (1.6 + 1.4 * rand());
      const [L, a, b] = oklab(seen[i * 3], seen[i * 3 + 1], seen[i * 3 + 2]);
      // one value step lighter than what is under it, warmer, not white (C-055: near-white read as "too light splotches")
      const colour = srgb(Math.min(0.95, L + 0.07 + 0.03 * rand()), 0.8 * a + 0.003, 0.8 * b + 0.012);
      stroke(cv, { x0: x0 - Math.cos(ang) * len / 2, y0: y0 - Math.sin(ang) * len / 2, angle: ang, length: len, width: w, colour,
        streak: srgb(Math.min(0.95, L + 0.04), a, b), streakAmount: 0.25, load: 0.85 + 0.25 * rand(), reach: 0.7 + 0.4 * rand(),
        opacity: 1, body: 1.8, pickup: 0.05, bend: (rand() - 0.5) * 0.3, seed: Math.floor(rand() * 1e9) });
    }
  }

  // Broken colour: strokes of a pushed colour at the value of what is seen under them, across the painted area, before
  // the small brushes. The value carries the form, so the colour can move far from what is seen without the form
  // breaking. Asked for by C-047's judge (the colour "only staying at the edges"); derived here (C-048).
  function brokenColour(Txx, Tyy, Txy) {
    if (!(p.broken > 0)) return;
    const mixes = quantize({ width: W, height: H, rgb: seen }, 9, p.seed + 1).palette.map((c) => oklab(...c));
    const where = [];
    for (let i = 0; i < N; i += 5) if (F[i] > 0.15) where.push(i);
    if (!where.length) return;
    const w0 = big * 0.3, count = Math.round((p.broken / 100) * 0.3 * (where.length * 5) / (w0 * w0));
    for (let n = 0; n < count; n++) {
      const i = where[Math.floor(rand() * where.length)], x0 = i % W, y0 = (i / W) | 0;
      const [L, ah, bh] = oklab(seen[i * 3], seen[i * 3 + 1], seen[i * 3 + 2]);
      let a, b;
      if (rand() < 0.5) { const m = mixes[Math.floor(rand() * mixes.length)]; a = m[1]; b = m[2]; }
      else { const C = Math.hypot(ah, bh), h = Math.atan2(bh, ah) + (rand() < 0.5 ? -1 : 1) * (1 + 1.4 * rand()); a = C * Math.cos(h); b = C * Math.sin(h); }
      const C = Math.min(0.13, Math.max(0.04, 1.2 * Math.hypot(a, b))), h = Math.atan2(b, a);
      const colour = srgb(L + 0.04 * (rand() - 0.5), C * Math.cos(h), C * Math.sin(h));
      // along the form, as the painting's own strokes go
      const jxx = Txx[i], jyy = Tyy[i], jxy = Txy[i], tr = jxx + jyy, disc = Math.sqrt(Math.max(0, (jxx - jyy) ** 2 / 4 + jxy * jxy));
      const strong = (tr > 1e-9 ? (2 * disc) / tr : 0) * smooth(0.00002, 0.0005, tr), along = 0.5 * Math.atan2(2 * jxy, jxx - jyy) + Math.PI / 2;
      const handA = hand + (rand() - 0.5) * 1.1, vx = strong * Math.cos(2 * along) + (1 - strong) * Math.cos(2 * handA);
      const vy = strong * Math.sin(2 * along) + (1 - strong) * Math.sin(2 * handA), ang = 0.5 * Math.atan2(vy, vx) + (rand() - 0.5) * 0.3;
      // carried only while what is seen keeps the stroke's value, so it stays inside its plane
      const w = w0 * (0.6 + 0.6 * rand()), ca = Math.cos(ang), sa = Math.sin(ang), stepL = w / 3, maxHalf = 2.5 * w;
      const keeps = (d) => { const x = x0 + ca * d, y = y0 + sa * d; if (x < 0 || y < 0 || x >= W || y >= H) return false;
        return Math.abs(Lum[Math.floor(y) * W + Math.floor(x)] - L) < 0.06; };
      let fwd = 0, back = 0;
      while (fwd < maxHalf && keeps(fwd + stepL)) fwd += stepL;
      while (back < maxHalf && keeps(-(back + stepL))) back += stepL;
      if (fwd + back < 1.2 * w) continue;
      const len = fwd + back;
      stroke(cv, { x0: x0 - ca * back, y0: y0 - sa * back, angle: ang, length: len, width: w, colour,
        streak: srgb(L, ah, bh), streakAmount: 0.4, load: 0.95 + 0.25 * rand(), reach: 0.9 + 0.5 * rand(), opacity: 0.85,
        body: 0.4, pickup: 0.25, bend: (rand() - 0.5) * 0.4, seed: Math.floor(rand() * 1e9) });
    }
  }

  // The details drawn with the brush, at the end: dark accents laid as strokes in the picture's creases (where its
  // brightness dips in a line: an eyelid, a nostril, the line of the mouth) and along the shadow side of its strongest
  // edges. Each contour is cut into short strokes, each pressed down at one end and lifted at the other, with bristles
  // that run dry, so an outline is several marks with gaps, not one line. After a reference portrait Saif gave in
  // C-048 ("you can see the brush strokes, but the details are "outlined" still"); derived here (C-049).
  function restate() {
    if (!(p.lines > 0)) return;
    const sg = 1.6 * k, Lc = blur(Lum, W, H, 1, sg);
    const GX = new Float32Array(N), GY = new Float32Array(N), G = new Float32Array(N);
    const V = new Float32Array(N), VA = new Float32Array(N); // crease strength, and the crease's direction
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x, xm = Math.max(0, x - 1), xp = Math.min(W - 1, x + 1), ym = Math.max(0, y - 1), yp = Math.min(H - 1, y + 1);
      const c = Lc[i], l = Lc[y * W + xm], r = Lc[y * W + xp], u = Lc[ym * W + x], d = Lc[yp * W + x];
      GX[i] = (r - l) / 2; GY[i] = (d - u) / 2; G[i] = Math.hypot(GX[i], GY[i]);
      const hxx = r - 2 * c + l, hyy = d - 2 * c + u, hxy = (Lc[yp * W + xp] - Lc[yp * W + xm] - Lc[ym * W + xp] + Lc[ym * W + xm]) / 4;
      const lam = (hxx + hyy) / 2 + Math.sqrt(((hxx - hyy) / 2) ** 2 + hxy * hxy); // the larger curvature
      V[i] = Math.max(0, lam) * sg; // brightness bends up on both sides: a crease (scaled to compare with the gradient)
      VA[i] = 0.5 * Math.atan2(2 * hxy, hxx - hyy) + Math.PI / 2; // along the crease
    }
    // A crease is judged against the contrast around it (an eye in a face counts as much as a tie on a shirt), and only
    // if it is lighter on both sides (not the dark rim beside a light).
    const mean = blur(Lum, W, H, 1, 6 * k), dev = new Float32Array(N);
    for (let i = 0; i < N; i++) dev[i] = (Lum[i] - mean[i]) ** 2;
    const local = blur(dev, W, H, 1, 6 * k), off = 2 * sg;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!(V[i] > 0)) continue;
      const nx = -Math.sin(VA[i]), ny = Math.cos(VA[i]); // across the crease
      const a = Lc[Math.min(H - 1, Math.max(0, Math.round(y + ny * off))) * W + Math.min(W - 1, Math.max(0, Math.round(x + nx * off)))];
      const b = Lc[Math.min(H - 1, Math.max(0, Math.round(y - ny * off))) * W + Math.min(W - 1, Math.max(0, Math.round(x - nx * off)))];
      V[i] = Math.min(a, b) - Lc[i] > 0.03 ? (V[i] * 0.12) / (Math.sqrt(local[i]) + 0.04) : 0;
    }
    const idx = (x, y) => Math.min(H - 1, Math.max(0, Math.floor(y))) * W + Math.min(W - 1, Math.max(0, Math.floor(x)));
    const fields = [
      { S: V, q: 0.95, dir: (i) => [Math.cos(VA[i]), Math.sin(VA[i])], kind: 'crease' },
      { S: G, q: 0.92, dir: (i) => [-GY[i] / (G[i] || 1e-9), GX[i] / (G[i] || 1e-9)], kind: 'edge' },
    ];
    const cell = Math.max(2, 2.5 * k), cw = Math.ceil(W / cell), occ = new Uint8Array(cw * Math.ceil(H / cell));
    const cellOf = (x, y) => Math.floor(y / cell) * cw + Math.floor(x / cell);
    const step = 1.5 * k, found = [], dabs = [];
    for (const fl of fields) {
      const vals = [];
      for (let i = 0; i < N; i += 3) if (F[i] > 0.3) vals.push(fl.S[i]);
      if (vals.length < 10) continue;
      vals.sort((a, b) => a - b);
      const thr = Math.max(1e-5, vals[Math.floor(vals.length * fl.q)]);
      // ridge points of the field: as strong as their neighbours across it
      const cand = [];
      for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
        const i = y * W + x, sv = fl.S[i];
        if (sv < thr * (1.35 - 0.6 * F[i]) || F[i] < 0.3) continue; // a lower bar where the painting is most finished
        const [tx, ty] = fl.dir(i), nx = Math.round(-ty), ny = Math.round(tx);
        if (sv >= fl.S[(y + ny) * W + x + nx] && sv >= fl.S[(y - ny) * W + x - nx]) cand.push(i);
      }
      for (let i = cand.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [cand[i], cand[j]] = [cand[j], cand[i]]; }
      for (const i0 of cand) {
        const sx = (i0 % W) + 0.5, sy = Math.floor(i0 / W) + 0.5;
        if (occ[cellOf(sx, sy)]) continue;
        const mine = new Set([cellOf(sx, sy)]);
        const trace = (sign) => {
          const pts = [];
          let x = sx, y = sy, [tx, ty] = fl.dir(i0);
          tx *= sign; ty *= sign;
          for (let n = 0; n < 50; n++) {
            let nx = x + tx * step, ny = y + ty * step;
            if (nx < 0 || ny < 0 || nx >= W || ny >= H) break;
            let best = fl.S[idx(nx, ny)];
            for (const o of [-1, 1]) { const qx = nx - ty * o * 0.8 * k, qy = ny + tx * o * 0.8 * k, gq = fl.S[idx(qx, qy)]; if (gq > best) { best = gq; nx = qx; ny = qy; } }
            if (best < 0.55 * thr || F[idx(nx, ny)] < 0.2) break;
            const c = cellOf(nx, ny);
            if (occ[c] && !mine.has(c)) break;
            let [ux, uy] = fl.dir(idx(nx, ny));
            if (ux * tx + uy * ty < 0) { ux = -ux; uy = -uy; }
            if (ux * tx + uy * ty < 0.6) break;
            mine.add(c); tx = ux; ty = uy; x = nx; y = ny; pts.push([x, y]);
          }
          return pts;
        };
        const ahead = trace(1), behind = trace(-1), path = [...behind.reverse(), [sx, sy], ...ahead];
        // accents are in the darks: a crease in a light passage (a fold in a cloud) is left alone
        if (fl.kind === 'crease' && path.reduce((a, [x, y]) => a + Lum[idx(x, y)], 0) / path.length > 0.6) continue;
        if (fl.kind === 'crease' && path.length * step < 4 * k) {
          // too short to trace: a spot (an eye, a nostril), so one short dab along it
          if (fl.S[i0] > 1.3 * thr && F[i0] > 0.55) { const [tx, ty] = fl.dir(i0); dabs.push({ x: sx, y: sy, tx, ty, score: (fl.S[i0] / thr) * F[i0] }); }
          continue;
        }
        if (fl.kind === 'edge' && path.length * step < 10 * k) continue;
        const pxs = path.map((q) => q[0]), pys = path.map((q) => q[1]);
        const span = Math.hypot(Math.max(...pxs) - Math.min(...pxs), Math.max(...pys) - Math.min(...pys));
        const ends = Math.hypot(path[0][0] - path[path.length - 1][0], path[0][1] - path[path.length - 1][1]);
        if (ends < 0.35 * path.length * step && span < 80 * k) {
          // a ring round a small shape: for a crease small enough to be an eye or a nostril, one dab across its middle
          if (fl.kind === 'crease' && span < 18 * k) {
            const cx = pxs.reduce((a, b) => a + b, 0) / pxs.length, cy = pys.reduce((a, b) => a + b, 0) / pys.length;
            const wide = Math.max(...pxs) - Math.min(...pxs) >= Math.max(...pys) - Math.min(...pys);
            dabs.push({ x: cx, y: cy, tx: wide ? 1 : 0, ty: wide ? 0 : 1, score: (fl.S[idx(cx, cy)] / thr + 1) * F[idx(cx, cy)] });
          }
          continue;
        }
        for (const c of mine) occ[c] = 1;
        let st = 0; for (const [x, y] of path) st += fl.S[idx(x, y)] / thr;
        const fm = F[idx(path[path.length >> 1][0], path[path.length >> 1][1])];
        found.push({ path, score: fl.kind === 'crease' ? (st / path.length) * fm : (st / Math.sqrt(path.length)) * fm * fm, strength: st / path.length, kind: fl.kind });
      }
    }
    // creases and edges each get their own share, so the long edges don't crowd out the small creases of a face
    const share = (kind, n) => found.filter((f) => f.kind === kind).sort((a, b) => b.score - a.score).slice(0, n);
    const chosen = [...share('crease', Math.round(6 + 30 * p.lines / 100)), ...share('edge', Math.round(4 + 30 * p.lines / 100))];
    dabs.sort((a, b) => b.score - a.score);
    // dabs are small: keep them a dab's width apart
    const placed = [];
    for (const d of dabs) { if (placed.length >= Math.round(10 + 30 * p.lines / 100)) break; if (placed.every((q) => Math.hypot(q.x - d.x, q.y - d.y) > 5 * k)) placed.push(d); }
    for (const { x, y, tx, ty } of placed) {
      const i = idx(x, y), [L, a, b] = oklab(seen[i * 3], seen[i * 3 + 1], seen[i * 3 + 2]), h = (2.5 + 2 * rand()) * k;
      const seg = [[x - tx * h, y - ty * h], [x, y], [x + tx * h, y + ty * h]];
      line(cv, rand() < 0.5 ? seg : seg.reverse(), { width: k * (2.2 + 1.5 * rand()), colour: srgb(Math.min(0.24, 0.55 * L), 0.8 * a, 0.8 * b),
        opacity: 0.9, load: 1.3, reach: 1.4, body: 0.35, profile: 'press', bristles: 0.5, seed: Math.floor(rand() * 1e9) });
    }
    for (const { path, strength, kind } of chosen) {
      const mid = path[path.length >> 1], im = idx(mid[0], mid[1]), crisp = smooth(0.35, 0.75, F[im]);
      const w = k * (3 + 3.5 * clamp((strength - 1) / 1.5)) * (0.6 + 0.4 * crisp);
      // an edge's accent lies on its shadow side
      const pts = kind === 'edge' ? path.map(([x, y]) => { const i = idx(x, y), g = G[i] || 1e-9; return [x - GX[i] / g * 0.45 * w, y - GY[i] / g * 0.45 * w]; }) : path;
      // the colour of the dark there, darker still
      const di = kind === 'edge' ? idx(pts[pts.length >> 1][0], pts[pts.length >> 1][1]) : im;
      const [L, a, b] = oklab(seen[di * 3], seen[di * 3 + 1], seen[di * 3 + 2]);
      const colour = srgb(Math.min(0.24, 0.55 * L), 0.8 * a, 0.8 * b);
      // cut into strokes of 22 to 50 px (at 600), each laid from one end, now and then with a gap between them
      let j = 0;
      while (j < pts.length - 1) {
        const n = Math.max(2, Math.round(((22 + 28 * rand()) * k) / step)), seg = pts.slice(j, Math.min(pts.length, j + n + 1));
        if (seg.length >= 2) line(cv, rand() < 0.5 ? seg : seg.slice().reverse(), { width: w * (0.8 + 0.4 * rand()), colour,
          opacity: 0.6 + 0.35 * crisp, load: 1.15 + 0.2 * rand(), reach: 1, body: 0.35, profile: 'press', bristles: 0.8,
          seed: Math.floor(rand() * 1e9) });
        j += n + (rand() < 0.25 ? Math.max(1, Math.round((2 + 3 * rand()) * k / step)) : -1);
      }
    }
  }

  // Where the painting stops, loose strokes carry the painting's own mixtures, pushed further, out onto the ground: the
  // brush still holds paint from elsewhere on the palette. Asked for by C-046's judge ("more colors along the edges");
  // derived here, not from a source on the process.
  function edgeColour() {
    if (!(p.edges > 0)) return;
    const mixes = quantize({ width: W, height: H, rgb: seen }, 9, p.seed).palette.map((c) => {
      const [L, A, Bb] = oklab(...c); return [L, A * 1.35, Bb * 1.35];
    });
    const lo = reachAt[0] - 0.18, hi = reachAt[0] + 0.32, inBand = [];
    for (let i = 0; i < N; i += 7) if (F[i] > lo && F[i] < hi) inBand.push(i);
    if (!inBand.length) return;
    const count = Math.round((p.edges / 100) * 0.9 * (inBand.length * 7) / (big * big));
    for (let n = 0; n < count; n++) {
      const i = inBand[Math.floor(rand() * inBand.length)], x0 = i % W, y0 = (i / W) | 0;
      const here = oklab(seen[i * 3], seen[i * 3 + 1], seen[i * 3 + 2]);
      const m = rand() < 0.55 ? mixes[Math.floor(rand() * mixes.length)] : [here[0], here[1] * 1.35, here[2] * 1.35];
      const m2 = mixes[Math.floor(rand() * mixes.length)];
      const colour = srgb(m[0] + 0.08 * (rand() - 0.5), m[1] + 0.03 * (rand() - 0.5), m[2] + 0.03 * (rand() - 0.5));
      const w = big * (0.55 + 0.6 * rand()), len = w * (1.6 + 2 * rand());
      stroke(cv, { x0: x0 - Math.cos(hand) * len / 2, y0: y0 - Math.sin(hand) * len / 2, angle: hand + (rand() - 0.5) * 0.9, length: len,
        width: w, colour, streak: srgb(...m2), streakAmount: 0.5, load: 0.98 + 0.25 * rand(), reach: 1 + 0.5 * rand(),
        opacity: 0.92, body: 0.35, pickup: 0.2, bend: (rand() - 0.5) * 0.5, seed: Math.floor(rand() * 1e9) });
    }
  }
  // 5. The surface under the studio light.
  return lit(cv, { relief: p.relief / 100, shine: 0.6 * p.relief / 100, angle: 135 });
}

export default pictureStyle({
  id: 'alla-prima',
  name: 'Alla Prima',
  blurb: 'Painted directly in oil in one sitting: a toned canvas, the picture seen as a few value families with hard edges, flat opaque planes from the biggest brush to the smallest, each cut to its shape, warm lights and cool shadows, the details last with a light touch, and loose strokes of colour over the bare ground where the painting stops.',
  maxSide: 900,
  params: [
    { key: 'brush', label: 'Biggest brush', type: 'range', min: 12, max: 70, step: 1, default: 36 },
    { key: 'finish', label: 'How far it is carried', type: 'range', min: 0, max: 100, step: 1, default: 55 },
    { key: 'shapes', label: 'Keep shapes that stand out', type: 'range', min: 0, max: 100, step: 1, default: 70 },
    { key: 'centres', label: 'Centres of interest', type: 'range', min: 1, max: 3, step: 1, default: 3 },
    { key: 'detail', label: 'Small brushes', type: 'range', min: 0, max: 100, step: 1, default: 55 },
    { key: 'temperature', label: 'Warm lights, cool shadows', type: 'range', min: 0, max: 100, step: 1, default: 60 },
    { key: 'colour', label: 'Push the colour', type: 'range', min: 0, max: 100, step: 1, default: 40 },
    { key: 'sharp', label: 'Hard edges', type: 'range', min: 0, max: 100, step: 1, default: 60 },
    { key: 'families', label: 'Value families (0 for none)', type: 'range', min: 0, max: 6, step: 1, default: 4 },
    { key: 'bold', label: 'Bold strokes', type: 'range', min: 0, max: 100, step: 1, default: 60 },
    { key: 'features', label: 'Crisp features', type: 'range', min: 0, max: 100, step: 1, default: 60 },
    { key: 'contrast', label: 'Contrast', type: 'range', min: 0, max: 100, step: 1, default: 50 },
    { key: 'highlights', label: 'Highlights', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'light', label: 'Strengthen the light', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'planes', label: 'Flat planes', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'lines', label: 'Details drawn in dark strokes', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'broken', label: 'Colour in the painting', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'edges', label: 'Colour at the edges', type: 'range', min: 0, max: 100, step: 1, default: 50 },
    { key: 'layin', label: 'Thin lay-in of local colour', type: 'range', min: 0, max: 100, step: 1, default: 0 },
    { key: 'ground', label: 'Ground', type: 'select', default: 'sienna', options: [['picture', 'Toned for the picture'], ['sienna', 'Burnt sienna'], ['umber', 'Raw umber'], ['oxide', 'Red oxide'], ['grey', 'Grey'], ['white', 'White, untoned']] },
    { key: 'relief', label: 'Thickness of paint', type: 'range', min: 0, max: 100, step: 1, default: 20 },
    { key: 'seed', label: 'Paint it again', type: 'shuffle', default: 3 },
  ],
  treat,
});
