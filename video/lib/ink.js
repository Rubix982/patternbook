// video/lib/ink.js — treated pictures for a scene page: each colour of a picture becomes a layer of ink, worked out
// from the process that laid it, and drawn on whatever ground the look has, dark or light.
//
// Load after video/lib/timeline.js and treatments/treatments.js (for the press and its seeded noise):
//   <script src=".../treatments/treatments.js"></script>
//   <script src=".../video/lib/ink.js"></script>
//
//   const lines = Ink.layer(svgEl, { process: "pencil", colour: "#ff7a7a", seed: 3 });   // our working, in pencil
//   const chart = Ink.layer(svgEl, { process: "press",  colour: "#ece4d6", seed: 9 });   // the source, printed
//   await Ink.paper(el, { ground: "#222429", seed: 5 });                                  // a sheet's fibre and tooth
//   ...in draw(t), after the strokes are set:  await Ink.renderAll();
//
// Why layers of ink and not the treatments' own canvases: the treatments model ink on white paper and sit on the page
// by multiplying, which vanishes on a dark ground. Here each layer is reduced to coverage (how much ink, 0–1, at
// each pixel), the process turns coverage into ink actually laid down, and the ink is coloured onto the ground with
// that as its alpha: light ink on dark stock works the same as dark ink on white.
//
// The motion that goes with each process:
//   pencil — pigment catches on the paper's tooth; the texture belongs to the paper, so the seed never changes and a
//            line being drawn keeps the grain it already has. Re-rendered only on the frames its strokes change.
//   press  — printed once, before the sheet is seen (printed figures don't appear or move). Rendered once.
// The SVG stays in the page (hidden) as the source of truth; its strokes are set as usual, e.g. by Timeline.pen().
(function () {
  const T = window.Treatments;
  const F = T && T.foundations;
  const layers = [];
  const NS = "http://www.w3.org/2000/svg";
  // Everything here is sized for a feed: a phone shows the 1080-wide frame about 390 px wide, so texture finer than
  // about 3 frame pixels is lost to the downscale and to the encoder. Grain sizes below are in frame pixels.
  const hexRgb = (h) => { h = h.replace("#", ""); const n = parseInt(h.length === 3 ? h.replace(/(.)/g, "$1$1") : h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };

  // The SVG as black ink on white paper at its current state (dashes, visibility, masks), so coverage = 1 - grey.
  const PROPS = ["fill", "fill-opacity", "stroke", "stroke-width", "stroke-opacity", "stroke-linecap", "stroke-linejoin",
    "stroke-dasharray", "stroke-dashoffset", "opacity", "visibility", "mask", "display"];
  function asInk(svg, W, H) {
    const clone = svg.cloneNode(true);
    const src = [svg, ...svg.querySelectorAll("*")], dst = [clone, ...clone.querySelectorAll("*")];
    src.forEach((s, i) => {
      const cs = getComputedStyle(s);
      let decl = PROPS.map((p) => `${p}:${cs.getPropertyValue(p)}`).join(";");
      const inMask = s.closest("mask");
      if (!inMask && s !== svg && cs.stroke && cs.stroke !== "none") decl += ";stroke:#000";
      if (!inMask && s !== svg && cs.fill && cs.fill !== "none" && s.tagName !== "g") decl += ";fill:#000";
      dst[i].setAttribute("style", decl);
    });
    clone.setAttribute("style", "visibility:visible;opacity:1;background:#fff");
    clone.setAttribute("xmlns", NS); clone.setAttribute("width", W); clone.setAttribute("height", H);
    if (!clone.getAttribute("viewBox")) clone.setAttribute("viewBox", `0 0 ${W} ${H}`);
    const xml = new XMLSerializer().serializeToString(clone);
    const url = URL.createObjectURL(new Blob([xml], { type: "image/svg+xml;charset=utf-8" }));
    return new Promise((res, rej) => { const im = new Image(); im.onload = () => { URL.revokeObjectURL(url); res(im); }; im.onerror = rej; im.src = url; });
  }

  // ---- the processes: coverage in, ink laid down out (both 0–1, one value per pixel) ----------------------------
  // Coloured pencil on toothed paper. Pigment rubs off on the tooth's peaks: where the paper stands higher than a
  // threshold set by the pressure, it catches. Light pressure leaves the valleys bare, so a thin line breaks up; a
  // heavy one fills in. The tooth is the paper's, seeded once; the pressure drifts slowly along the hand's path.
  function pencil(cov, w, h, o) {
    const out = new Float32Array(w * h), s = o.seed, g = o.grain, tooth = o.tooth;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x, c = cov[i];
      if (c < 0.02) continue;
      const peak = 0.6 * F.valueNoise(x / tooth, y / tooth, s) + 0.4 * F.hash2(x >> 1, y >> 1, s + 3);
      const press = o.pressure * (0.82 + 0.18 * F.valueNoise(x / 60, y / 60, s + 7));
      const th = 1 - press * c;
      out[i] = (0.35 + 0.65 * smooth(th - g, th + g, peak)) * smooth(0.02, 0.35, c);
    }
    return out;
  }
  // Letterpress, from treatments.js: ink spread, wobbly plate edges, grain at the threshold, starved solids. The
  // picture goes in as black on white and the key plate's ink comes back.
  function press(img, o) {
    // The press separates a picture into a key and a spot ink by least squares, so the two inks must differ in hue:
    // two neutral inks (black and grey) are collinear and the solve divides by zero. Its own defaults are used, and
    // coverage is read back against the key ink's darkness. No paper fibre here: the sheet has its own (paper()).
    const KEY = 0x1a;
    const res = T.apply(img, "press", { ink: "#1a1a1a", spot: "#3f6e96", paper: "#ffffff", seed: o.seed, unit: o.unit || 1.6,
      spread: o.spread ?? 0.7, wobble: o.wobble ?? 1.1, grain: o.grain ?? 0.45, starve: o.starve ?? 0.3, fibre: 0, misregister: 0 });
    const d = res.data, out = new Float32Array(res.width * res.height);
    for (let i = 0; i < out.length; i++) {
      const L = (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3;
      out[i] = Math.min(1, Math.max(0, (255 - L) / (255 - KEY)));
    }
    return out;
  }

  // ---- a layer ---------------------------------------------------------------------------------------------------
  function layer(svg, opt) {
    const o = Object.assign({ process: "pencil", colour: "#000", seed: 1, pressure: 0.9, tooth: 3.2, grain: 0.18 }, opt);
    const W = +svg.getAttribute("width"), H = +svg.getAttribute("height");
    const cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    cv.style.cssText = `position:absolute;left:${svg.style.left || 0};top:${svg.style.top || 0};width:${W}px;height:${H}px;pointer-events:none`;
    cv.setAttribute("data-audit-skip", "");
    svg.after(cv);
    svg.style.opacity = "0";             // the source stays in the DOM; the canvas shows its ink
    const scratch = document.createElement("canvas"); scratch.width = W; scratch.height = H;
    const sx = scratch.getContext("2d", { willReadFrequently: true }), cx = cv.getContext("2d");
    const rgb = hexRgb(o.colour);
    let key = null, busy = null;
    const L = { svg, canvas: cv, opt: o, async render(force) {
      // a cheap fingerprint of the current state: only re-ink when a stroke has moved
      const k = [...svg.querySelectorAll("path,line,polyline,circle,rect,text")].map((e) => e.style.strokeDashoffset + "|" + e.style.visibility + "|" + e.getAttribute("d")?.length).join(",");
      if (!force && k === key) return;
      key = k;
      if (o.process === "press" && busy) return busy;
      busy = (async () => {
        const im = await asInk(svg, W, H);
        sx.fillStyle = "#fff"; sx.fillRect(0, 0, W, H); sx.drawImage(im, 0, 0, W, H);
        const img = sx.getImageData(0, 0, W, H), d = img.data, N = W * H;
        let ink;
        if (o.process === "press") ink = press(img, o);
        else { const cov = new Float32Array(N); for (let i = 0; i < N; i++) cov[i] = 1 - (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 765; ink = pencil(cov, W, H, o); }
        const out = cx.createImageData(W, H), q = out.data;
        for (let i = 0; i < N; i++) { q[i * 4] = rgb[0]; q[i * 4 + 1] = rgb[1]; q[i * 4 + 2] = rgb[2]; q[i * 4 + 3] = Math.round(255 * Math.min(1, ink[i])); }
        cx.putImageData(out, 0, 0);
      })();
      await busy;
    } };
    layers.push(L);
    return L;
  }
  async function renderAll() { for (const L of layers) if (L.opt.process !== "press" || !L.done) { await L.render(); if (L.opt.process === "press") L.done = true; } }

  // ---- paper -------------------------------------------------------------------------------------------------------
  // A sheet's own surface, made once: broad uneven tone (the pulp settles unevenly), fibre streaks along the machine
  // direction, and fine tooth. Paper doesn't move, so this is a still background for the element.
  function paper(el, opt) {
    const o = Object.assign({ ground: "#222429", seed: 5, tone: 0.05, fibre: 0.05, tooth: 0.035 }, opt);
    const W = el.offsetWidth, H = el.offsetHeight, cv = document.createElement("canvas");
    cv.width = W; cv.height = H;
    const cx = cv.getContext("2d"), img = cx.createImageData(W, H), d = img.data, g = hexRgb(o.ground), s = o.seed;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const n = o.tone * (F.valueNoise(x / 160, y / 160, s) - 0.5) * 2
        + o.fibre * (F.valueNoise(x / 3, y / 26, s + 1) - 0.5) * 2
        + o.tooth * (F.hash2(x >> 1, y >> 1, s + 2) - 0.5) * 2;
      const i = (y * W + x) * 4;
      for (let c = 0; c < 3; c++) d[i + c] = Math.max(0, Math.min(255, Math.round(g[c] * (1 + n) + 6 * n)));
      d[i + 3] = 255;
    }
    cx.putImageData(img, 0, 0);
    el.style.backgroundImage = `url(${cv.toDataURL("image/png")})`;
    el.style.backgroundSize = `${W}px ${H}px`;
  }

  // A tile of the process's own texture at full coverage, for text written or printed the same way: set as the text's
  // mask, so the letters carry the grain and stay real text for the audit.
  //   el.style.cssText += Ink.textStyle({ process: "pencil", colour: "#ff8f8f", seed: 4 });
  // Every element under root with its own text gets the texture of the process, in its own colour (each colour's
  // tile is made once). Run it after the DOM is built, and skip elements already styled.
  function textureText(root, opt) {
    const tiles = new Map();
    const todo = [...root.querySelectorAll("*")].filter((el) => !el.closest("svg") && !el.dataset.inked &&
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()))
      .map((el) => [el, "#" + getComputedStyle(el).color.match(/\d+/g).slice(0, 3).map((v) => (+v).toString(16).padStart(2, "0")).join("")]);
    for (const [el, hex] of todo) {
      if (!tiles.has(hex)) tiles.set(hex, textStyle(Object.assign({}, opt, { colour: hex })));
      if (getComputedStyle(el).display !== "inline") room(el);
      el.style.cssText += tiles.get(hex);
      el.dataset.inked = opt.process;
    }
  }

  // A mask covers only the element's own box, and glyphs reach past it: ascenders above a tight line box, a script
  // letter leaning past its advance (Caveat's d). Give the box room on those sides with padding, and cancel it with a
  // negative margin so the text doesn't move. An element that shifts itself by its own width (translateX(-100%) to
  // align right, -50% to centre) also shifts by the padding, so its left margin takes that back.
  function room(el, top = 0.4, right = 0.35) {
    const fs = parseFloat(getComputedStyle(el).fontSize), pt = Math.round(top * fs), pr = Math.round(right * fs);
    const empty = !el.textContent.trim();           // a note still to be written: measure it with a stand-in letter
    if (empty) el.textContent = "M";
    const w = el.offsetWidth, tf = getComputedStyle(el).transform;
    const shift = w && tf && tf !== "none" ? Math.max(0, Math.min(1, -new DOMMatrix(tf).e / w)) : 0;
    if (empty) el.textContent = "";                 // only undo what was done: children (a ringed figure) stay
    el.style.paddingTop = pt + "px";
    el.style.marginTop = -pt + "px";
    el.style.paddingRight = pr + "px";
    el.style.marginLeft = Math.round(shift * pr) + "px";
  }

  function textStyle(opt) {
    const o = Object.assign({ process: "pencil", colour: "#000", seed: 1, pressure: 0.9, tooth: 3.2, grain: 0.18, size: 384 }, opt);
    const n = o.size, cov = new Float32Array(n * n).fill(1);
    let ink;
    if (o.process === "pencil") ink = pencil(cov, n, n, o);
    else {
      // a solid printed by the press: its starved, grainy patches are what printed type carries
      const solid = new ImageData(n, n); solid.data.fill(0); for (let i = 3; i < solid.data.length; i += 4) solid.data[i] = 255;
      ink = press(solid, Object.assign({ starve: 0.55, grain: 0.5 }, o)).map((v) => 0.55 + 0.45 * v);
    }
    const cv = document.createElement("canvas"); cv.width = cv.height = n;
    const cx = cv.getContext("2d"), img = cx.createImageData(n, n), d = img.data, rgb = hexRgb(o.colour);
    for (let i = 0; i < n * n; i++) { d[i * 4] = rgb[0]; d[i * 4 + 1] = rgb[1]; d[i * 4 + 2] = rgb[2]; d[i * 4 + 3] = Math.round(255 * ink[i]); }
    cx.putImageData(img, 0, 0);
    // A mask, not background-clip: text. The text keeps its own colour and the tile's alpha takes ink away where the
    // process leaves gaps. (background-clip: text dropped some text inside a transformed sheet once it stopped moving.)
    const url = cv.toDataURL("image/png");
    return `;mask-image:url(${url});mask-size:${n}px ${n}px;`;
  }

  // A hand moving something (sliding a sheet, pulling it up the desk) follows a minimum-jerk path: it speeds up and
  // slows down smoothly, with no jolt at either end (Flash and Hogan, 1985, for human reaching movements).
  const minJerk = (u) => { u = Math.min(1, Math.max(0, u)); return u * u * u * (10 - 15 * u + 6 * u * u); };

  window.Ink = { layer, renderAll, paper, textStyle, textureText, room, minJerk, layers };
})();
