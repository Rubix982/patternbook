// Scene3D: three.js scenes that film frame by frame. Load lib/vendor/three.js and lib/timeline.js first.
//
// render.mjs films a page by asking for frame i and taking a screenshot, so a 3D scene here is drawn from the time
// alone: the camera follows keyframes and what is lit follows a schedule, as with Strip. Words stay in the page, as HTML
// placed over the scene with label(), so the text checks (type size, reading time, the plain-story check) still see
// them. Use depth where it shows something about the subject (a model's layers, a path through them), not as a look.
//
//   const S = Scene3D.stage(canvas, { background })         a renderer, scene and camera on a canvas sized in pixels
//   S.path([[t, { az, el, dist, at }], ...], t)               the camera at time t: degrees round, degrees up, distance
//   S.label(el, [x, y, z], { dx, dy })                        put a page element over a 3D point
//   S.fit(points, { az, el }, { margin })                     a camera view that frames those points, for keyframes
//   const net = Scene3D.network(S, { nodes, edges, kept })   a transformer's graph, layers stacked bottom to top
//   net.draw(t, { reveal, hint, off, lit, cut, camera })     what is lit at time t, then render; see network() below
(function () {
  const T = window.THREE, TL = window.Timeline;
  if (!T) throw new Error("Scene3D needs lib/vendor/three.js loaded first");
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ramp = TL ? TL.ramp : (t, a, b) => clamp((t - a) / (b - a));
  const glide = TL ? TL.glide : (t, a, b) => { const u = ramp(t, a, b); return u * u * (3 - 2 * u); };
  const seeded = TL ? TL.seeded : (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const lerp = (a, b, u) => a + (b - a) * u;

  function stage(canvas, { fov = 30, near = 0.1, far = 400, background = null } = {}) {
    // preserveDrawingBuffer keeps the frame for the screenshot; pixel ratio 1 because the canvas is sized in the
    // video's own pixels
    // background: the sheet's colour, opaque. Lines added on top of each other (network's) need one: on a transparent
    // canvas a line drawn dark still paints its pixels black over the sheet
    const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: background === null, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1); renderer.setSize(canvas.width, canvas.height, false);
    renderer.setClearColor(background ?? 0x000000, background === null ? 0 : 1);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(fov, canvas.width / canvas.height, near, far);
    const target = new T.Vector3(), v = new T.Vector3();
    const look = ({ az = 0, el = 15, dist = 30, at = [0, 0, 0] }) => {
      target.set(at[0], at[1], at[2]);
      const A = az * Math.PI / 180, E = el * Math.PI / 180;
      camera.position.set(target.x + dist * Math.cos(E) * Math.sin(A), target.y + dist * Math.sin(E), target.z + dist * Math.cos(E) * Math.cos(A));
      camera.lookAt(target);
    };
    // the camera between keyframes, gliding from one to the next; the first holds before, the last after
    const path = (keys, t) => {
      let k = 0; while (k < keys.length - 1 && t >= keys[k + 1][0]) k++;
      const [t0, a] = keys[k], [t1, b] = keys[Math.min(k + 1, keys.length - 1)];
      const u = t1 > t0 ? glide(t, t0, t1) : 1, mix = {};
      for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
        const x = a[key] ?? b[key], y = b[key] ?? a[key];
        mix[key] = Array.isArray(x) ? x.map((xi, i) => lerp(xi, y[i], u)) : lerp(x, y, u);
      }
      look(mix);
    };
    // a page element over a 3D point, in the canvas's pixels (give it position: absolute in the canvas's parent). With
    // show, it is also shown at that opacity, but only while all of it is inside the canvas: a label whose point has
    // left the frame (the camera moving) is hidden, not cut off (2026-12-31: "answer out" cut off while the camera
    // pulled back). Returns whether it is inside.
    const label = (el, [x, y, z], { dx = 0, dy = 0, show } = {}) => {
      v.set(x, y, z).project(camera);
      el.style.left = ((v.x + 1) / 2 * canvas.width + dx) + "px"; el.style.top = ((1 - v.y) / 2 * canvas.height + dy) + "px";
      const e = el.getBoundingClientRect(), c = canvas.getBoundingClientRect();
      const inside = v.z < 1 && e.left >= c.left - 1 && e.right <= c.right + 1 && e.top >= c.top - 1 && e.bottom <= c.bottom + 1;
      if (show !== undefined) { const o = inside ? show : 0; el.style.opacity = String(o); el.style.visibility = o > 0.001 ? "visible" : "hidden"; }
      return inside;
    };
    // the view that frames these points: the distance at which all of them sit inside the frame with `margin` (a share of
    // the frame) to spare on every side, for this canvas's shape; `at` defaults to their middle. Use it for camera keys
    // instead of distances tuned by hand for each layout (2026-12-31: tuned four times for one video's two layouts).
    const fit = (points, view = {}, { margin = 0.08 } = {}) => {
      const lo = [0, 1, 2].map((i) => Math.min(...points.map((p) => p[i]))), hi = [0, 1, 2].map((i) => Math.max(...points.map((p) => p[i])));
      const at = view.at ?? lo.map((x, i) => (x + hi[i]) / 2);
      const inside = (dist) => {
        look({ ...view, at, dist }); camera.updateMatrixWorld();
        return points.every(([x, y, z]) => { v.set(x, y, z).project(camera); return v.z < 1 && Math.abs(v.x) <= 1 - 2 * margin && Math.abs(v.y) <= 1 - 2 * margin; });
      };
      let a = 0.01, b = 1; while (!inside(b) && b < 1e5) b *= 2;
      for (let k = 0; k < 40; k++) { const m = (a + b) / 2; if (inside(m)) b = m; else a = m; }
      return { ...view, at, dist: b };
    };
    look({});
    return { THREE: T, renderer, scene, camera, look, path, label, fit, opaque: background !== null, render: () => renderer.render(scene, camera) };
  }

  // A transformer's graph as its layers stacked from the input (bottom, or left with axis "x") to the output: each layer a ring of its
  // attention heads around its MLP, every connection a line from the node that writes to the node that reads, and the
  // kept connections (a circuit) as tubes that can be lit. Node names follow TransformerLens and MIB: "input",
  // "a3.h7" (layer 3, head 7), "m3" (layer 3's MLP), "logits". edges: [[from, to, qkv], ...] as indices into nodes,
  // qkv 0 none, 1 q, 2 k, 3 v (a head's three inputs are drawn a little apart, so they read as one thicker bundle).
  //
  // draw(t, o) lights the graph for time t, every field optional, times in video seconds:
  //   reveal [a, b]          layers light from the bottom up
  //   grow [a, b]            the graph is built in front of the viewer instead: one connection draws itself alone (the
  //                          `from` edge, a kept one from the input by default), then the rest spread out from it,
  //                          a few at a time and then by thousands, each line dimming as more arrive. count(t, o) says
  //                          how many have started, for a label that counts with it; first and mid(k) aim a camera
  //   hint [a, b, c, d]      the kept connections glow up over a..b and fade over c..d (pointing at them before they matter)
  //   off [a, b]             every connection not kept goes dark, each at its own moment in a..b
  //   lit [a, b]             the kept connections come up and stay
  //   cut [edge, a, b]       one kept connection is cut: its tube greys and opens in the middle
  //   camera [[t, view]...]  the camera's keyframes (see stage().path)
  // base: each line's brightness. Lines add up, so the default comes from how many there are: about 65 lines on top of
  // each other make full brightness (GPT-2 small's 32,491 edges get 0.002; at 0.007 its middle layers were solid white)
  function network(S, { nodes, edges, kept = [], gap = 2.0, radius = 4.4, axis = "y", seed = 7, base = Math.min(0.5, Math.max(0.0015, 65 / edges.length)),
                        colors = { line: [0.42, 0.62, 0.66], kept: 0x3fd9b8, node: 0x9fb2bf, ring: 0x2a3446 } } = {}) {
    if (!S.opaque) throw new Error("Scene3D.network needs an opaque stage: Scene3D.stage(canvas, { background: <the sheet's colour> }); on a transparent canvas its lines paint black over the sheet");
    const layerOf = (n) => n === "input" ? -1 : n === "logits" ? Infinity : +n.slice(1).split(".")[0];
    const L = Math.max(...nodes.map(layerOf).filter(Number.isFinite)) + 1;
    const heads = Math.max(...nodes.filter((n) => /^a\d+\.h\d+$/.test(n)).map((n) => +n.split(".h")[1])) + 1;
    const level = (n) => { const l = layerOf(n); return l === -1 ? 0 : l === Infinity ? L + 1 : l + 1; };
    // u runs along the stack (input to output), (a, b) round each layer's ring; axis "y" stands the stack up, "x" lays it
    // left to right (input on the left), which fits a landscape sheet
    const P = axis === "x" ? (u, a, b) => [u, a, b] : (u, a, b) => [a, u, b];
    const u0 = -(L + 1) * gap / 2, U = (lv) => u0 + lv * gap;
    const xyz = nodes.map((n) => {
      if (/^a\d+\.h\d+$/.test(n)) { const h = +n.split(".h")[1], a = 2 * Math.PI * h / heads; return P(U(level(n)), radius * Math.cos(a), radius * Math.sin(a)); }
      return P(U(level(n)), 0, 0);
    });
    const byName = new Map(nodes.map((n, i) => [n, i]));
    const group = new T.Group(); S.scene.add(group);

    // the layers' floors: a faint ring each
    const ringMat = new T.LineBasicMaterial({ color: colors.ring, transparent: true, opacity: 0.9 });
    const rings = [];
    for (let l = 0; l < L; l++) {
      const pts = Array.from({ length: 73 }, (_, k) => { const a = 2 * Math.PI * k / 72; return new T.Vector3(...P(U(l + 1), radius * Math.cos(a), radius * Math.sin(a))); });
      const ring = new T.Line(new T.BufferGeometry().setFromPoints(pts), ringMat.clone()); group.add(ring); rings.push(ring);
    }
    // every connection: one line each, added together so a dense bundle glows
    const n = edges.length, pos = new Float32Array(n * 6), col = new Float32Array(n * 6), lev = new Float32Array(n);
    edges.forEach(([p, c, q], k) => {
      const a = xyz[p], b = xyz[c], d = P(q ? (q - 2) * 0.14 : 0, 0, 0);   // q, k, v end a little apart along the stack
      pos.set([a[0], a[1], a[2], b[0] + d[0], b[1] + d[1], b[2] + d[2]], k * 6); lev[k] = level(nodes[p]);
    });
    const full = pos.slice();   // where each line ends when fully drawn
    const edgeMid = (k) => [0, 1, 2].map((i) => (full[k * 6 + i] + full[k * 6 + 3 + i]) / 2);
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.BufferAttribute(pos, 3)); geo.setAttribute("color", new T.BufferAttribute(col, 3));
    group.add(new T.LineSegments(geo, new T.LineBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })));
    // the kept connections: two half tubes each, so a cut can open in the middle
    const keptList = [...kept], tubeGeo = new T.CylinderGeometry(1, 1, 1, 8, 1, true);
    const first = keptList.find((k) => nodes[edges[k][0]] === "input") ?? keptList[0] ?? 0;   // grow's first connection
    const tubeMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending });
    const tubes = new T.InstancedMesh(tubeGeo, tubeMat, keptList.length * 2); group.add(tubes);
    const nodeMat = new T.MeshBasicMaterial({ color: 0xffffff, transparent: true });
    const dots = new T.InstancedMesh(new T.SphereGeometry(0.17, 14, 10), nodeMat, nodes.length); group.add(dots);
    const keptNodes = new Set(keptList.flatMap((k) => [edges[k][0], edges[k][1]]));
    const m4 = new T.Matrix4(), q4 = new T.Quaternion(), up = new T.Vector3(0, 1, 0), dir = new T.Vector3(), mid = new T.Vector3(), sc = new T.Vector3();
    const cNode = new T.Color(colors.node), cKept = new T.Color(colors.kept), cGrey = new T.Color(0x56607a), tmp = new T.Color();
    nodes.forEach((_, i) => { m4.makeTranslation(...xyz[i]); dots.setMatrixAt(i, m4); });
    const halfTube = (slot, A, B, r) => {   // a cylinder from A to B of radius r
      dir.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]); const len = dir.length();
      if (len < 1e-6 || r <= 0) { m4.makeScale(0, 0, 0); tubes.setMatrixAt(slot, m4); return; }
      mid.set((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2); q4.setFromUnitVectors(up, dir.normalize()); sc.set(r, len, r);
      m4.compose(mid, q4, sc); tubes.setMatrixAt(slot, m4);
    };
    const offCache = new Map();
    const offTimes = (a, b) => {   // each connection's own moment to go dark, the same on every frame
      const key = a + ":" + b; if (offCache.has(key)) return offCache.get(key);
      const r = seeded(seed), keptSet = new Set(keptList);
      const out = Float32Array.from({ length: n }, (_, k) => keptSet.has(k) ? Infinity : a + (b - a) * r());
      offCache.set(key, out); return out;
    };

    const growCache = new Map();
    const growTimes = (a, b, from = first) => {   // when each line starts: the first alone, then outward by distance
      const key = a + ":" + b + ":" + from; if (growCache.has(key)) return growCache.get(key);
      const r = seeded(seed + 1), m0 = edgeMid(from);
      const d = Float32Array.from({ length: n }, (_, k) => k === from ? -1 : Math.hypot(...edgeMid(k).map((x, i) => x - m0[i])) + 0.6 * gap * r());
      const order = Array.from({ length: n }, (_, k) => k).sort((x, y) => d[x] - d[y]);
      const start = new Float32Array(n), s0 = a + 1.2, sorted = new Float32Array(n);
      order.forEach((k, rank) => { start[k] = rank === 0 ? a : s0 + (b - s0) * Math.log1p(rank) / Math.log1p(n - 1); sorted[rank] = start[k]; });
      const nodeT = new Float32Array(nodes.length).fill(Infinity);
      edges.forEach(([p, c], k) => { nodeT[p] = Math.min(nodeT[p], start[k]); nodeT[c] = Math.min(nodeT[c], start[k] + 0.3); });
      const ringT = Array.from({ length: L }, (_, l) => Math.min(...nodes.map((nm, i) => level(nm) === l + 1 ? nodeT[i] : Infinity)));
      const out = { start, sorted, nodeT, ringT, from }; growCache.set(key, out); return out;
    };
    const started = (G, t) => { let lo = 0, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (G.sorted[m] <= t) lo = m + 1; else hi = m; } return lo; };
    const drawFor = (k, G) => (k === G.from ? 0.8 : 0.4);

    function draw(t, o = {}) {
      if (o.camera) S.path(o.camera, t);
      const rev = o.reveal ? ramp(t, o.reveal[0], o.reveal[1]) * (L + 2) : L + 2;
      const hint = o.hint ? ramp(t, o.hint[0], o.hint[1]) * (1 - ramp(t, o.hint[2], o.hint[3])) : 0;
      const lit = Math.max(hint, o.lit ? glide(t, o.lit[0], o.lit[1]) : 0);
      const off = o.off ? offTimes(o.off[0], o.off[1]) : null;
      const [lr, lg, lb] = colors.line;
      const G = o.grow ? growTimes(o.grow[0], o.grow[1], o.from) : null;
      // each line's brightness: with grow, about 65 lines' worth of light shared by those drawn so far
      const each = G ? clamp(65 / Math.max(1, started(G, t)), base, 1) : base;
      for (let k = 0; k < n; k++) {
        const g = G ? ramp(t, G.start[k], G.start[k] + drawFor(k, G)) : 1;
        const shown = G ? (g > 0 ? 1 : 0) : clamp(rev - lev[k]), dark = off ? ramp(t, off[k], off[k] + 0.25) : 0, a = each * shown * (1 - dark);
        col[k * 6] = col[k * 6 + 3] = lr * a; col[k * 6 + 1] = col[k * 6 + 4] = lg * a; col[k * 6 + 2] = col[k * 6 + 5] = lb * a;
        if (G) for (let i = 0; i < 3; i++) pos[k * 6 + 3 + i] = lerp(full[k * 6 + i], full[k * 6 + 3 + i], g);
      }
      geo.attributes.color.needsUpdate = true; if (G) geo.attributes.position.needsUpdate = true;
      rings.forEach((ring, l) => { ring.material.opacity = 0.9 * (G ? ramp(t, G.ringT[l], G.ringT[l] + 0.4) : clamp(rev - (l + 1))); });
      // the first connection, alone, as a tube while it draws itself (when it is a kept one)
      const solo = G ? ramp(t, G.start[G.from], G.start[G.from] + 0.5) * (1 - ramp(t, G.sorted[1] + 0.6, G.sorted[1] + 1.4)) : 0;
      const cutEdge = o.cut ? o.cut[0] : -1, cutU = o.cut ? glide(t, o.cut[1], o.cut[2]) : 0;
      keptList.forEach((k, i) => {
        const gk = G ? ramp(t, G.start[k], G.start[k] + drawFor(k, G)) : 1;
        const A = xyz[edges[k][0]], B0 = xyz[edges[k][1]], B = [0, 1, 2].map((j) => lerp(A[j], B0[j], gk));
        const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2];
        const r = 0.045 * Math.max(lit, G && k === G.from ? solo : 0), g = k === cutEdge ? 0.35 * cutU : 0;   // the cut opens a gap of up to 35% each side of the middle
        halfTube(2 * i, A, [lerp(M[0], A[0], g), lerp(M[1], A[1], g), lerp(M[2], A[2], g)], r);
        halfTube(2 * i + 1, [lerp(M[0], B[0], g), lerp(M[1], B[1], g), lerp(M[2], B[2], g)], B, r);
        tmp.copy(cKept).lerp(cGrey, k === cutEdge ? cutU : 0);
        tubes.setColorAt(2 * i, tmp); tubes.setColorAt(2 * i + 1, tmp);
      });
      tubes.instanceMatrix.needsUpdate = true; if (tubes.instanceColor) tubes.instanceColor.needsUpdate = true;
      nodes.forEach((_, i) => {
        const shown = G ? ramp(t, G.nodeT[i], G.nodeT[i] + 0.3) : clamp(rev - level(nodes[i])), bright = keptNodes.has(i) ? lit : 0;
        tmp.copy(cNode).multiplyScalar(0.55 * shown * (1 - 0.5 * (off ? ramp(t, o.off[0], o.off[1]) : 0))).lerp(cKept, bright * shown);
        dots.setColorAt(i, tmp);
        m4.makeScale(shown, shown, shown); m4.setPosition(xyz[i][0], xyz[i][1], xyz[i][2]); dots.setMatrixAt(i, m4);   // a node not reached yet isn't there
      });
      dots.instanceMatrix.needsUpdate = true; if (dots.instanceColor) dots.instanceColor.needsUpdate = true;
      S.render();
    }
    // a point just outside a node's ring, below it on screen: where a label for that end of the stack can sit
    const below = (name, k = 1.35) => { const p = xyz[byName.get(name)]; return axis === "x" ? [p[0], p[1] - radius * k, p[2]] : [p[0] + radius * k, p[1], p[2]]; };
    const count = (t, o) => (o.grow ? started(growTimes(o.grow[0], o.grow[1], o.from), t) : n);
    const ends = (k) => [xyz[edges[k][0]], xyz[edges[k][1]]];
    return { draw, count, first, mid: edgeMid, ends, points: xyz, xyz: (name) => xyz[byName.get(name)], below, layers: L, heads, group };
  }

  window.Scene3D = { stage, network };
})();
