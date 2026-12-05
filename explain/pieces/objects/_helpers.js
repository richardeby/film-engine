/* EXPLAIN.objectKit: private deterministic objects pack helpers.
   Requires window.FLAT, film.js, parts.js. Local units: 100 = 1 metre.
   No FIGURE, DOM, clocks, network, text, or load-time drawing.
   Original affine painter arithmetic retained from FIGURE; source receipts in INVENTORY.json. */
(function(){'use strict';
const EX=window.EXPLAIN,FL=window.FLAT,P=EX.parts;
const H=EX.objectKit={core:{PROPS:{}},specs:{},names:[]},F=H.core;
const OBJ41=H,TAU=Math.PI*2;
  const U = F.U = {};
  U.TAU = TAU;
  U.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.seg = (t, a, b) => (b === a ? (t >= b ? 1 : 0) : U.clamp((t - a) / (b - a)));
  U.smooth = (p) => { p = U.clamp(p); return p * p * (3 - 2 * p); };
  U.ease = {
    in: (p) => Math.pow(U.clamp(p), 3),
    out: (p) => 1 - Math.pow(1 - U.clamp(p), 3),
    inOut: (p) => { p = U.clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    in2: (p) => U.clamp(p) * U.clamp(p),
    out2: (p) => { p = U.clamp(p); return 1 - (1 - p) * (1 - p); },
    sine: (p) => 0.5 - 0.5 * Math.cos(Math.PI * U.clamp(p)),
  };
  U.fract = (x) => x - Math.floor(x);
  /* a 0 -> 1 -> 0 bump centred on c, half-width w (no wrap) */
  U.bump = (x, c, w) => { const d = Math.abs(x - c) / w; return d >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * d); };
  /* the same on a loop: u and c are phases (0..1, wrapping), so a pulse at c = 0 shows at both ends */
  U.pulse = (u, c, w) => { let d = Math.abs(U.fract(u - c + 0.5) - 0.5); return U.bump(d, 0, w); };
  /* phase-locked decay: 1 at each beat of the cycle (k beats per cycle), falling over `fall` of a beat */
  U.beatDecay = (u, k, fall = 0.35) => { const v = U.fract(u * k); return Math.exp(-v / fall) * (v < 0.999 ? 1 : 0); };
  /* the dip of a bounce: 0 at the top, 1 at the bottom, the bottom ON each beat (k beats per cycle) */
  U.dip = (u, k) => 0.5 + 0.5 * Math.cos(TAU * U.fract(u * k));
  U.hash = (i, salt = 0) => {
    let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((salt | 0) + 0x632be5ab, 0xc2b2ae35);
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  };
  /* smooth value noise in -1..1 */
  U.noise = (x, seed = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); const a = U.hash(i, seed) * 2 - 1, b = U.hash(i + 1, seed) * 2 - 1; return a + (b - a) * u; };
  /* noise that loops: n(u) for a phase u (0..1), with `k` wiggles per cycle; returns -1..1 and n(0) == n(1) */
  U.loopNoise = (u, k = 3, seed = 0) => {
    let s = 0, a = 1, tot = 0;
    for (let o = 1; o <= 2; o++) { s += a * Math.sin(TAU * (k * o) * u + 6.2831 * U.hash(o, seed)); tot += a; a *= 0.5; }
    return s / tot;
  };
  /* keyframes on a loop: keys = [{u: 0, ...}, ..., {u: 1, ...}] sorted by u, the last the same pose as the first.
     U.track(keys, u, 'field') (or a function key -> number) passes smoothly through every key (cubic Hermite with
     finite-difference slopes). key.stop: it comes to rest there (slope 0 in and out). key.hit: it arrives at speed and
     stops dead (slope 0 out only): a strike, a landing, a clap. */
  U.track = function (keys, u, f) {
    const n = keys.length, val = (k) => (typeof f === 'function' ? f(k) : k[f]);
    let i = 0;
    while (i < n - 2 && u >= keys[i + 1].u) i++;
    const a = keys[i], b = keys[i + 1], dt = b.u - a.u, t = dt > 0 ? U.clamp((u - a.u) / dt) : 0;
    const slope = (j) => {
      const k = keys[j];
      if (k.stop) return 0;
      const p = j > 0 ? keys[j - 1] : keys[n - 2], q = j < n - 1 ? keys[j + 1] : keys[1];
      const pu = j > 0 ? p.u : p.u - 1, qu = j < n - 1 ? q.u : q.u + 1;
      return (val(q) - val(p)) / Math.max(1e-6, qu - pu);
    };
    const mA = a.hit ? 0 : slope(i), mB = slope(i + 1);
    const t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * val(a) + (t3 - 2 * t2 + t) * dt * mA + (-2 * t3 + 3 * t2) * val(b) + (t3 - t2) * dt * mB;
  };
  /* colour */
  const hexCache = {};
  U.hex = (h) => hexCache[h] || (hexCache[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  U.mix = (a, b, t) => { const A = U.hex(a), B = U.hex(b), u = U.clamp(t); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  U.rgba = (h, a = 1) => { const c = U.hex(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + U.clamp(a) + ')'; };
  /* 3-vectors as [x, y, z] */
  const V = U.v = {
    add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
    addk: (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    len: (a) => Math.hypot(a[0], a[1], a[2]),
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]); return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 1, 0]; },
    lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
    /* turn about the up axis: + turns toward the figure's right (forward [1,0,0] -> [cos, 0, sin]) */
    rotY: (a, ang) => { const c = Math.cos(ang), s = Math.sin(ang); return [a[0] * c - a[2] * s, a[1], a[0] * s + a[2] * c]; },
    /* Rodrigues: rotate a about the unit axis k by ang */
    rot: (a, k, ang) => {
      const c = Math.cos(ang), s = Math.sin(ang), d = V.dot(k, a) * (1 - c), x = V.cross(k, a);
      return [a[0] * c + x[0] * s + k[0] * d, a[1] * c + x[1] * s + k[1] * d, a[2] * c + x[2] * s + k[2] * d];
    },
  };


F.STYLE = {
    skin: '#c98a6a', hair: '#2a1830', hairStyle: 'crop',
    shirt: '#ff6f8a', sleeves: 'short', pants: '#2b1d5c', legs: 'long', shoes: '#f2e8ff',
    size: 1, build: 1, head: 0,
    rim: '#ffd8a0', rimA: 0.95, rimW: 1, light: [-0.6, -0.8],
    shade: '#160a2e', far: 0.3, cel: 0.32,
    shadow: 0.42, shadowCol: '#0a0214',
    glass: null, alpha: 1,
  };
F.ANGLES = { side: 0, profile: 0, '3q': 0.7, 'three-quarter': 0.7, front: Math.PI / 2, back: -Math.PI / 2, 'back-3q': -0.7, 'front-3q': 1.05 };
F.view = function (v = {}) {
    let yaw = typeof v.angle === 'number' ? v.angle : (F.ANGLES[v.angle || 'side'] || 0);
    if ((v.dir || 1) < 0) yaw = Math.PI - yaw;
    const tilt = v.tilt || 0;
    const out = { x: v.x === undefined ? 640 : v.x, y: v.y === undefined ? 600 : v.y, h: v.h || 300, yaw, tilt, follow: !!v.follow, cy: Math.cos(yaw), sy: Math.sin(yaw), ct: Math.cos(tilt), st: Math.sin(tilt) };
    if (typeof v.project === 'function') out.project = v.project;
    if (typeof v.debugProject === 'function') out.debugProject = v.debugProject;
    return out;
  };
const capsule = (ctx, a, b, ra, rb) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    if (d <= Math.abs(ra - rb) + 0.01) { const big = ra >= rb ? a : b, r = Math.max(ra, rb); ctx.moveTo(big[0] + r, big[1]); ctx.arc(big[0], big[1], r, 0, TAU); return; }
    const ang = Math.atan2(dy, dx), be = Math.asin(U.clamp((ra - rb) / d, -1, 1)), q = Math.PI / 2 - be;
    ctx.moveTo(a[0] + ra * Math.cos(ang + q), a[1] + ra * Math.sin(ang + q));
    ctx.arc(a[0], a[1], ra, ang + q, ang + TAU - q);
    ctx.arc(b[0], b[1], rb, ang - q, ang + q);
    ctx.closePath();
  };
const circle = (ctx, c, r) => { ctx.moveTo(c[0] + r, c[1]); ctx.arc(c[0], c[1], r, 0, TAU); };
const poly = (ctx, pts) => {
    let s = 0;
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; }
    const P = s >= 0 ? pts : pts.slice().reverse();
    ctx.moveTo(P[0][0], P[0][1]);
    for (let i = 1; i < P.length; i++) ctx.lineTo(P[i][0], P[i][1]);
    ctx.closePath();
  };
const PROP_PTS = { ball: ['at'], bar: ['a', 'b'], stick: ['a', 'b'], plate: ['at'], block: ['at'], dumbbell: ['at'], book: ['at'], bow: ['grip', 'string'], arrow: ['tail', 'tip'], guitar: ['at'], glow: ['at'], box: ['at'] };
F.PROP_PTS = PROP_PTS;
const twoTone = (ctx, X, path, col, k = 0.85) => {
    ctx.fillStyle = U.mix(col, X.S.shade, X.S.cel * 0.9); ctx.beginPath(); path(0, 0, 1); OBJ41.ink(ctx,X,"surface-41",()=>ctx.fill());
    ctx.fillStyle = col; ctx.beginPath(); path(X.S.light[0] * (1 - k) * 0.5, X.S.light[1] * (1 - k) * 0.5, k); OBJ41.ink(ctx,X,"surface-42",()=>ctx.fill());
  };
F.PROPS.ball = {
    draw(ctx, it, X, pass) {
      
      const c = X.p(it.at), r = (it.r || 0.03) * X.px;
      if (pass === 'rim') { circle(ctx, [c[0] + X.ro[0], c[1] + X.ro[1]], r); return; }
      const col = it.col || '#ffb26b', hi = it.hi || U.mix(col, '#ffffff', 0.7);
      const g = ctx.createRadialGradient(c[0] + X.S.light[0] * r * 0.4, c[1] + X.S.light[1] * r * 0.4, r * 0.05, c[0], c[1], r * 1.05);
      g.addColorStop(0, hi); g.addColorStop(0.5, col); g.addColorStop(1, U.mix(col, X.S.shade, 0.45));
      ctx.fillStyle = g; ctx.beginPath(); circle(ctx, c, r); OBJ41.ink(ctx,X,"surface-52",()=>ctx.fill());
    },
  };
const stickDraw = (it, X) => (ctx, pass) => {
    
    const a = X.p(it.a), b = X.p(it.b), r = (it.r || 0.012) * X.px;
    if (pass === 'rim') { capsule(ctx, [a[0] + X.ro[0], a[1] + X.ro[1]], [b[0] + X.ro[0], b[1] + X.ro[1]], r, r * (it.taper || 1)); return; }
    twoTone(ctx, X, (dx, dy, k) => capsule(ctx, [a[0] + dx * r, a[1] + dy * r], [b[0] + dx * r, b[1] + dy * r], r * k, r * k * (it.taper || 1)), it.col || '#d8d0e8', 0.7);
    if (it.shine !== false) { ctx.strokeStyle = U.rgba('#ffffff', 0.35); ctx.lineWidth = Math.max(1, r * 0.35); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0] + X.S.light[0] * r * 0.45, a[1] + X.S.light[1] * r * 0.45); ctx.lineTo(b[0] + X.S.light[0] * r * 0.45, b[1] + X.S.light[1] * r * 0.45); OBJ41.ink(ctx,X,"edge-60",()=>ctx.stroke()); }
  };
F.PROPS.bar = { draw: (ctx, it, X, pass) => stickDraw(Object.assign({ r: 0.011, col: '#d8d0e8' }, it), X)(ctx, pass) };
F.PROPS.stick = { draw: (ctx, it, X, pass) => stickDraw(it, X)(ctx, pass) };
const discPath = (ctx, c, axis, r, X, k = 1) => {
    const d = X.p.dir(axis), sl = Math.hypot(d[0], d[1]);
    const minor = Math.max(0.06, Math.abs(d[2])) * r * k, major = r * k;
    const ang = sl > 1e-6 ? Math.atan2(d[1], d[0]) : 0;
    ctx.moveTo(c[0] + Math.cos(ang) * minor, c[1] + Math.sin(ang) * minor);
    ctx.ellipse(c[0], c[1], minor, major, ang, 0, TAU);
  };
F.PROPS.plate = {
    draw(ctx, it, X, pass) {
      
      const c = X.p(it.at), r = (it.r || 0.12) * X.px, ax = it.axis || [0, 0, 1], col = it.col || '#ff6f61';
      if (pass === 'rim') { discPath(ctx, [c[0] + X.ro[0], c[1] + X.ro[1]], ax, r, X); return; }
      // the plate's thickness: an offset copy along the axis, darker
      const d = X.p.dir(ax), th = (it.th || 0.035) * X.px;
      const back = [c[0] + d[0] * th * Math.sign(d[2] || 1), c[1] + d[1] * th * Math.sign(d[2] || 1)];   // the face away from us
      ctx.fillStyle = U.mix(col, X.S.shade, 0.5); ctx.beginPath(); discPath(ctx, back, ax, r, X); OBJ41.ink(ctx,X,"surface-79",()=>ctx.fill());
      ctx.fillStyle = U.mix(col, X.S.shade, 0.25); ctx.beginPath(); discPath(ctx, c, ax, r, X); OBJ41.ink(ctx,X,"surface-80",()=>ctx.fill());
      ctx.fillStyle = col; ctx.beginPath(); discPath(ctx, [c[0] + X.S.light[0] * r * 0.06, c[1] + X.S.light[1] * r * 0.06], ax, r, X, 0.9); OBJ41.ink(ctx,X,"surface-81",()=>ctx.fill());
      ctx.strokeStyle = it.ring || U.mix(col, '#ffe0a0', 0.6); ctx.lineWidth = Math.max(1.2, r * 0.07); ctx.beginPath(); discPath(ctx, c, ax, r, X, 0.78); OBJ41.ink(ctx,X,"edge-82",()=>ctx.stroke());
      ctx.fillStyle = U.mix(col, X.S.shade, 0.6); ctx.beginPath(); discPath(ctx, c, ax, r, X, 0.2); OBJ41.ink(ctx,X,"surface-83",()=>ctx.fill());
    },
  };
F.PROPS.block = {
    /* a fat short cylinder along axis (a hammer head, a can): drawn as a capsule with a lit face */
    draw(ctx, it, X, pass) {
      
      const ax = V.norm(it.axis || [1, 0, 0]), half = (it.len || 0.12) / 2, r = (it.r || 0.04) * X.px;
      const a = X.p(V.addk(it.at, ax, -half)), b = X.p(V.addk(it.at, ax, half));
      if (pass === 'rim') { capsule(ctx, [a[0] + X.ro[0], a[1] + X.ro[1]], [b[0] + X.ro[0], b[1] + X.ro[1]], r, r); return; }
      const col = it.col || '#ff8a6a';
      twoTone(ctx, X, (dx, dy, k) => capsule(ctx, [a[0] + dx * r, a[1] + dy * r], [b[0] + dx * r, b[1] + dy * r], r * k, r * k), col, 0.78);
      // the striking faces: bright bands at both ends
      ctx.fillStyle = it.face || '#ffd06a';
      for (const e of [a, b]) { ctx.beginPath(); circle(ctx, e, r * 0.42); OBJ41.ink(ctx,X,"surface-97",()=>ctx.fill()); }
    },
  };
F.PROPS.dumbbell = {
    draw(ctx, it, X, pass) {
      
      const ax = V.norm(it.axis || [0, 0, 1]), half = (it.len || 0.1) / 2, col = it.col || '#5a5fb4';
      const ends = [V.addk(it.at, ax, -half), V.addk(it.at, ax, half)];
      if (pass === 'rim') { for (const e of ends) discPath(ctx, (q => [q[0] + X.ro[0], q[1] + X.ro[1]])(X.p(e)), ax, (it.r || 0.04) * X.px, X); return; }
      const order = ends.map((e) => ({ e, p: X.p(e) })).sort((p, q) => q.p[2] - p.p[2]);
      const a = X.p(ends[0]), b = X.p(ends[1]);
      ctx.strokeStyle = '#c8c4e0'; ctx.lineWidth = Math.max(2, 0.012 * X.px); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); OBJ41.ink(ctx,X,"edge-109",()=>ctx.stroke());
      for (const o of order) OBJ41.child(ctx,X,"disc-110",Y=>F.PROPS.plate.draw(ctx, { at: o.e, axis: ax, r: it.r || 0.04, col, th: 0.022, ring: 'rgba(170,210,255,0.8)' }, Y, 'fill'),"plate");
    },
  };
F.PROPS.glow = {
    draw(ctx, it, X, pass) {
      
      if (pass === 'rim') return;
      const c = X.p(it.at), r = (it.r || 0.08) * X.px, a = it.a === undefined ? 0.6 : it.a;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], r);
      g.addColorStop(0, U.rgba(it.col || '#ffd34d', a)); g.addColorStop(0.35, U.rgba(it.col || '#ffd34d', a * 0.45)); g.addColorStop(1, U.rgba(it.col || '#ffd34d', 0));
      ctx.fillStyle = g; OBJ41.ink(ctx,X,"surface-121",()=>ctx.fillRect(c[0] - r, c[1] - r, 2 * r, 2 * r)); ctx.restore();
    },
  };
F.PROPS.arrow = {
    draw(ctx, it, X, pass) {
      
      const a = X.p(it.tail), b = X.p(it.tip), w = Math.max(1.5, 0.008 * X.px);
      if (pass === 'rim') return;
      ctx.strokeStyle = it.col || '#f0e0c8'; ctx.lineWidth = w; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); OBJ41.ink(ctx,X,"edge-130",()=>ctx.stroke());
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, s = 0.022 * X.px;
      ctx.fillStyle = '#c8d0e0'; ctx.beginPath(); ctx.moveTo(b[0] + ux * s, b[1] + uy * s); ctx.lineTo(b[0] - uy * s * 0.45, b[1] + ux * s * 0.45); ctx.lineTo(b[0] + uy * s * 0.45, b[1] - ux * s * 0.45); ctx.closePath(); OBJ41.ink(ctx,X,"surface-132",()=>ctx.fill());
      ctx.fillStyle = it.fletch || '#7fd8ff';
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + ux * s * 1.3 - uy * s * 0.6, a[1] + uy * s * 1.3 + ux * s * 0.6); ctx.lineTo(a[0] + ux * s * 1.8, a[1] + uy * s * 1.8); ctx.lineTo(a[0] + ux * s * 1.3 + uy * s * 0.6, a[1] + uy * s * 1.3 - ux * s * 0.6); ctx.closePath(); OBJ41.ink(ctx,X,"surface-134",()=>ctx.fill());
    },
  };
F.PROPS.bow = {
    /* a recurve: limbs up and down from the grip, tips curving back; the string to the tips through `string` (the draw
       hand) or straight. grip: point; up, fwd: unit directions (floor frame); len: half the bow's height */
    draw(ctx, it, X, pass) {
      
      const up = V.norm(it.up || [0, 1, 0]), fw = V.norm(it.fwd || [1, 0, 0]), h = it.len || 0.3;
      const g = it.grip, P3 = (k, f) => V.addk(V.addk(g, up, k * h), fw, f * h);
      const pts = [P3(1, -0.2), P3(0.75, 0.04), P3(0.35, 0.16), P3(0, 0.18), P3(-0.35, 0.16), P3(-0.75, 0.04), P3(-1, -0.2)].map((p) => X.p(p));
      const w = Math.max(2.5, 0.016 * X.px);
      if (pass === 'rim') return;
      const top = pts[0], bot = pts[pts.length - 1], s = it.string ? X.p(it.string) : null;
      ctx.strokeStyle = it.stringCol || '#ffd34d'; ctx.lineWidth = Math.max(1, 0.0035 * X.px); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(top[0], top[1]); if (s) ctx.lineTo(s[0], s[1]); ctx.lineTo(bot[0], bot[1]); OBJ41.ink(ctx,X,"edge-149",()=>ctx.stroke());
      ctx.lineJoin = 'round';
      ctx.strokeStyle = U.mix(it.col || '#ff6f61', X.S.shade, 0.3); ctx.lineWidth = w * 1.25;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); OBJ41.ink(ctx,X,"edge-152",()=>ctx.stroke());
      ctx.strokeStyle = it.col || '#ff6f61'; ctx.lineWidth = w;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0] + X.S.light[0], p[1] + X.S.light[1]) : ctx.moveTo(p[0] + X.S.light[0], p[1] + X.S.light[1]))); OBJ41.ink(ctx,X,"edge-154",()=>ctx.stroke());
      const gp = X.p(g); ctx.fillStyle = '#3a1a30'; ctx.beginPath(); circle(ctx, gp, w * 0.9); OBJ41.ink(ctx,X,"surface-155",()=>ctx.fill());
    },
  };
F.PROPS.book = {
    /* an open notebook: at = the spine's middle; right = along the open pages (unit), up = from the spine to the top
       edge (unit); w = one page's width, h = the page height; ink = 0..1 how much of the right page's rows are written,
       inkL the left page's; flip 0..1 turns the right page over to the left. The writing is loops only, never readable.
       FIGURE.bookRow(it, page, row, s) gives the 3D point of a row's writing (s = 0..1 along it), for a pen. */
    draw(ctx, it, X, pass) {
      const rt = V.norm(it.right || [0, 0, 1]), up = V.norm(it.up || [0, 1, 0]), w = it.w || 0.075, h = it.h || 0.1;
      const nrm = V.norm(V.cross(rt, up)), c = it.at, P3 = (a, b, n = 0) => X.p(V.addk(V.addk(V.addk(c, rt, a), up, b), nrm, n));
      const quad = (a0, a1) => [P3(a0, -h / 2), P3(a1, -h / 2), P3(a1, h / 2), P3(a0, h / 2)];
      if (pass === 'rim') { poly(ctx, quad(-w - 0.006, w + 0.006).map((p) => [p[0] + X.ro[0], p[1] + X.ro[1]])); return; }
      ctx.fillStyle = it.col || '#4a2f8a'; ctx.beginPath(); poly(ctx, [P3(-w - 0.007, -h / 2 - 0.006, -0.006), P3(w + 0.007, -h / 2 - 0.006, -0.006), P3(w + 0.007, h / 2 + 0.006, -0.006), P3(-w - 0.007, h / 2 + 0.006, -0.006)]); OBJ41.ink(ctx,X,"surface-168",()=>ctx.fill());
      for (const [a0, a1, tone] of [[-w, -0.002, 0.08], [0.002, w, 0]]) { ctx.fillStyle = U.mix(it.page || '#fff4dc', X.S.shade, tone); ctx.beginPath(); poly(ctx, quad(a0, a1)); OBJ41.ink(ctx,X,"surface-169",()=>ctx.fill()); }
      const rows = it.rows || 4;
      const writing = (ink, side) => {
        if (!(ink > 0)) return;
        ctx.strokeStyle = it.inkCol || '#7a4fd0'; ctx.lineWidth = Math.max(1, 0.0028 * X.px); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
        for (let r = 0; r < rows; r++) {
          const pr = U.clamp(ink * rows - r); if (pr <= 0) break;
          ctx.beginPath();
          const n = 18;
          for (let k = 0; k <= n * pr; k++) { const q = X.p(F.bookRow(it, side, r, k / n)); k ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }
          OBJ41.ink(ctx,X,"edge-179",()=>ctx.stroke());
        }
      };
      writing(U.clamp(it.inkL || 0), 0); writing(U.clamp(it.ink || 0), 1);
      const fl = U.clamp(it.flip || 0);
      if (fl > 0 && fl < 1) {
        const a = Math.PI * U.ease.inOut(fl), e = V.addk(V.mul(rt, Math.cos(a) * w), nrm, Math.sin(a) * w);
        const Q = (b) => X.p(V.addk(V.addk(c, e, 1), up, b)), S0 = (b) => X.p(V.addk(c, up, b));
        ctx.fillStyle = U.mix(it.page || '#fff4dc', X.S.shade, 0.15 + 0.2 * Math.sin(a)); ctx.beginPath(); poly(ctx, [S0(-h / 2), Q(-h / 2), Q(h / 2), S0(h / 2)]); OBJ41.ink(ctx,X,"surface-187",()=>ctx.fill());
      }
    },
  };
F.bookRow = function (it, page, row, s) {
    const rt = V.norm(it.right || [0, 0, 1]), up = V.norm(it.up || [0, 1, 0]), w = it.w || 0.075, h = it.h || 0.1, rows = it.rows || 4;
    const nrm = V.norm(V.cross(rt, up));
    const a = (page ? 0.008 : -w + 0.008) + (w - 0.016) * s;
    const b = h / 2 - 0.02 - row * (h - 0.034) / Math.max(1, rows - 1) + 0.0045 * Math.abs(Math.sin(s * 22 + row * 1.7));
    return V.addk(V.addk(V.addk(it.at, rt, a), up, b), nrm, 0.002);
  };
F.PROPS.guitar = {
    /* at = the body's centre; face = the soundboard's normal; neck = the direction toward the headstock */
    draw(ctx, it, X, pass) {
      
      const n = V.norm(it.face || [1, 0, 0]); let nk = V.norm(it.neck || [0, 1, 0]);
      nk = V.norm(V.sub(nk, V.mul(n, V.dot(nk, n))));
      const c = it.at, lower = V.addk(c, nk, -0.035), upper = V.addk(c, nk, 0.06);
      const head = V.addk(c, nk, it.len || 0.36), nut = V.addk(c, nk, (it.len || 0.36) - 0.03);
      const col = it.col || '#ff9a4d', P = (q) => X.p(q);
      const disc = (q, r, k = 1) => discPath(ctx, P(q), n, r * X.px, X, k);
      if (pass === 'rim') { ctx.save(); ctx.translate(X.ro[0], X.ro[1]); disc(lower, 0.085); disc(upper, 0.062); capsule(ctx, P(upper), P(head), 0.014 * X.px, 0.012 * X.px); ctx.restore(); return; }
      ctx.fillStyle = U.mix(col, X.S.shade, 0.45); ctx.beginPath(); disc(lower, 0.088); disc(upper, 0.065); OBJ41.ink(ctx,X,"surface-209",()=>ctx.fill());
      ctx.fillStyle = col; ctx.beginPath(); disc(lower, 0.08); disc(upper, 0.058); OBJ41.ink(ctx,X,"surface-210",()=>ctx.fill());
      ctx.fillStyle = U.mix(col, '#ffffff', 0.25); ctx.beginPath(); disc(V.addk(lower, nk, 0.012), 0.05); OBJ41.ink(ctx,X,"surface-211",()=>ctx.fill());
      ctx.fillStyle = '#2a1020'; ctx.beginPath(); disc(V.addk(c, nk, 0.022), 0.022); OBJ41.ink(ctx,X,"surface-212",()=>ctx.fill());
      ctx.fillStyle = '#4a1f38'; ctx.beginPath(); capsule(ctx, P(upper), P(nut), 0.013 * X.px, 0.011 * X.px); OBJ41.ink(ctx,X,"surface-213",()=>ctx.fill());
      ctx.fillStyle = '#2a1020'; ctx.beginPath(); capsule(ctx, P(nut), P(head), 0.018 * X.px, 0.016 * X.px); OBJ41.ink(ctx,X,"surface-214",()=>ctx.fill());
      ctx.strokeStyle = 'rgba(255,240,210,0.7)'; ctx.lineWidth = Math.max(0.6, 0.0016 * X.px);
      const br = V.addk(c, nk, -0.05), sd = V.norm(V.cross(n, nk));
      for (let k = -1; k <= 1; k++) { const a = P(V.addk(br, sd, k * 0.006)), b = P(V.addk(nut, sd, k * 0.004)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); OBJ41.ink(ctx,X,"edge-217",()=>ctx.stroke()); }
    },
  };
F.PROPS.box = {
    /* a box: a chair seat, a bench, a desk, a crate, a keyboard. at = its centre; size = [along x, height, along z];
       yaw = its turn; col; top (the top face's colour). Only the faces turned to the camera are drawn, far first.
       Give it depth: +0.05 or so when a figure sits on it or stands behind it, so the body draws over it. */
    draw(ctx, it, X, pass) {
      const s = it.size || [0.3, 0.2, 0.3], c = it.at, yw = it.yaw || 0, col = it.col || '#4a3a8a';
      const Vw = X.p.view || F.view({}), cam = X.p.perspective ? V.mul(X.p.frame(c).normal, -1) : [Math.sin(Vw.yaw) * Vw.ct, Vw.st, Math.cos(Vw.yaw) * Vw.ct];   // toward the camera
      const P3 = (i, j, k) => X.p(V.add(c, V.rotY([i * s[0] / 2, j * s[1] / 2, k * s[2] / 2], yw)));
      const faces = [
        { n: [0, 1, 0], q: [P3(-1, 1, -1), P3(1, 1, -1), P3(1, 1, 1), P3(-1, 1, 1)], tone: -0.12 },
        { n: [1, 0, 0], q: [P3(1, -1, -1), P3(1, 1, -1), P3(1, 1, 1), P3(1, -1, 1)], tone: 0.18 },
        { n: [-1, 0, 0], q: [P3(-1, -1, -1), P3(-1, 1, -1), P3(-1, 1, 1), P3(-1, -1, 1)], tone: 0.18 },
        { n: [0, 0, 1], q: [P3(-1, -1, 1), P3(1, -1, 1), P3(1, 1, 1), P3(-1, 1, 1)], tone: 0.3 },
        { n: [0, 0, -1], q: [P3(-1, -1, -1), P3(1, -1, -1), P3(1, 1, -1), P3(-1, 1, -1)], tone: 0.3 },
      ].filter((f) => V.dot(V.rotY(f.n, yw), cam) > 1e-3);
      if (pass === 'rim') { for (const f of faces) poly(ctx, f.q.map((p) => [p[0] + X.ro[0], p[1] + X.ro[1]])); return; }
      faces.sort((a, b) => b.q.reduce((s0, p) => s0 + p[2], 0) - a.q.reduce((s0, p) => s0 + p[2], 0));
      for (const f of faces) {
        ctx.fillStyle = f.tone < 0 ? (it.top || U.mix(col, '#ffffff', -f.tone)) : U.mix(col, X.S.shade, f.tone);
        ctx.beginPath(); poly(ctx, f.q); OBJ41.ink(ctx,X,"surface-239",()=>ctx.fill());
      }
      const tp = faces.find((f) => f.n[1] === 1);
      if (tp) { ctx.strokeStyle = U.rgba(X.S.rim || '#ffffff', 0.35); ctx.lineWidth = Math.max(1, 0.004 * X.px); ctx.beginPath(); poly(ctx, tp.q); OBJ41.ink(ctx,X,"edge-242",()=>ctx.stroke()); }
    },
  };
// Runtime inserted into _helpers.js; no body solver and no source-move dependency.
H.unitMetres=1.75;
H.fields=type=>F.PROPS[type]?.pts||F.PROP_PTS[type]||['at'];
H.projection=function(view={},o={},pivot=[0,0,0]){
 const yaw=Number.isFinite(o.projection?.yaw)?o.projection.yaw:-.6,tilt=Number.isFinite(o.projection?.tilt)?o.projection.tilt:.22;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),ct=Math.cos(tilt),st=Math.sin(tilt),s=Number.isFinite(view.s)?view.s:1,px=100*H.unitMetres*s;
 const dir=d=>{const e=d[0]*cy-d[2]*sy,n=-d[0]*sy-d[2]*cy;return [e,-(d[1]*ct+n*st),n];};
 const p=q=>{if(o.sourceScreen){const e=q[0]*cy-q[2]*sy,n=-q[0]*sy-q[2]*cy;return [o.sourceScreen[0]+o.sourcePx*e,o.sourceScreen[1]-o.sourcePx*(q[1]*ct+n*st),n];}const d=dir(V.sub(q,pivot)),a=FL.pt([d[0]*100*H.unitMetres,d[1]*100*H.unitMetres],{ox:view.ox||0,oy:view.oy||0,s});return [a[0],a[1],d[2]];};
 p.dir=dir;p.px=px;p.view={yaw,tilt,cy,sy,ct,st};return p;
};
const paletteKeys=['teal','blue','amber','indigo','tealLt','blueLt','coral','textDim'];
// Semantic names replace extraction-site labels; private paint fragments keep their stable source IDs elsewhere.
const semantic={
 cup:{'handle-13':'handle','surface-15':'body','surface-21':'body','liquid-23':'liquid'},
 phone:{'surface-12':'case','surface-13':'case','screen-14':'screen'},
 broom:{'handle-3':'shaft','handle-6':'bristles','handle-7':'ferrule'},
 guitar:{'surface-209':'body','surface-210':'body','surface-211':'soundboard','surface-212':'sound-hole','surface-213':'neck','surface-214':'headstock','edge-217':'strings'},
 book:{'surface-168':'cover','surface-169':'pages','edge-179':'ink','surface-187':'turning-page'},
 labGlass:{'surface-9':'glass','liquid-12':'liquid','liquid-13':'reflection','edge-15':'rim'},
 pourcoffee_pot:{'detail-5':'body','disc-6':'lid','handle-7':'spout','handle-8':'handle'},
 violin_body:{'surface-10':'body','handle-11':'neck','body-12':'headstock','handle-13':'strings'},
 iron_iron:{'body-8':'sole','body-9':'body','handle-10':'handle','handle-11':'handle'},
 kettlebell_bell:{'detail-4':'weight','handle-6':'handle'},
 bow:{'edge-149':'string','edge-152':'limbs','edge-154':'limbs','surface-155':'grip'},
 arrow:{'edge-130':'shaft','surface-132':'tip','surface-134':'fletching'},
 plate:{'surface-79':'edge','surface-80':'face','surface-81':'face','edge-82':'rim','surface-83':'hub'},
 stick:{'surface-41':'body','surface-42':'body','edge-60':'shine'},bar:{'surface-41':'body','surface-42':'body','edge-60':'shine'},
 box:{'surface-239':'faces','edge-242':'top-edge'},ball:{'surface-52':'surface'},
 laptop:{'body-18':'base','surface-12':'panels','surface-13':'panels','screen-14':'screen'}
};
H.semantic=(X,id)=>semantic[X.painter]?.[id]||id;
H.color=function(o,id){
 const colors=o.colors||{},short=id.split('/').pop(),component=id.split('/')[1];
 if(colors[id]!=null)return colors[id];if(colors[short]!=null)return colors[short];if(colors[component]!=null)return colors[component];
 for(const ancestor of id.split('/').slice(0,-1).reverse())if(colors[ancestor]!=null)return colors[ancestor];
 if(o.palette==='flat'){let h=0;for(const c of short)h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return FL.C[paletteKeys[h%paletteKeys.length]];}
 return null;
};
H.ink=function(ctx,X,id,draw){
 id=H.semantic(X,id);const path=X.scope+'/'+id;
 return P.fragment(ctx,path,id.startsWith('edge')?'edge':'region',X.scope,()=>{
  const color=H.color(X.o,path),progress=P.progress(Number.isFinite(X.o.p)?FL.clamp(X.o.p):1);
  const pulse=X.painter==='phone'&&id==='screen'&&!X.o.geometry?1-.03*(1-Math.cos((X.o.t||0)*2)):1;
  if(color!==null||progress!==1||pulse!==1){ctx.save();try{if(color!==null){ctx.fillStyle=color;ctx.strokeStyle=color;}ctx.globalAlpha*=FL.ease.out(progress)*pulse;return draw();}finally{ctx.restore();}}
  return draw();
 });
};
H.child=function(ctx,X,id,draw,painter){id=H.semantic(X,id);const scope=X.scope+'/'+id;return P.fragment(ctx,scope,'group',X.scope,()=>draw({...X,scope,painter:painter||X.painter}));};
H.state=function(sp,slot,o){
 const geometry=o.geometry?.[slot.id],it=Object.assign({},geometry||slot.item);
 if(geometry)return it; // An exact migration supplies the source state explicitly.
 const t=Number.isFinite(o.t)?o.t:0;
 for(const key of Object.keys(sp.states))if(key in it&&o[key]!==undefined&&key!=='alpha')it[key]=Array.isArray(it[key])&&!Array.isArray(o[key])?it[key].map(()=>o[key]):o[key];
 if('alpha' in it&&o.opacity!==undefined)it.alpha=FL.clamp(o.opacity);
 if('spin' in it&&o.spin===undefined)it.spin+=t*Math.PI*2;
 if('angle' in it&&o.angle===undefined)it.angle+=t*Math.PI*2;
 if('u' in it&&o.u===undefined)it.u=((it.u||0)+t/4)%1;
 if('phase' in it&&o.phase===undefined)it.phase+=t*Math.PI*2;
 if('scroll' in it&&o.scroll===undefined)it.scroll+=.05*(t%1);
 if('t' in it)it.t=t%1;
 if('level' in it)it.level=FL.clamp(it.level);
 if(o.visible!==undefined)it.visible=!!o.visible;
 if(sp.name==='objMug'&&o.level!==undefined)it.level=FL.clamp(o.level);
 if(sp.name==='objPhone'){it.screenOn=o.screenOn!==false;it.glow=.94+.06*Math.sin(t*2);}
 if(sp.name==='objLaptop')it.open=o.open===undefined?1:FL.clamp(o.open);
 if(sp.name==='objCoffeePot'&&o.lidOpen!==undefined)it.lidOpen=FL.clamp(o.lidOpen);
 if(sp.name==='objWheelbarrow'&&slot.type==='wheelbarrow_bucket'&&o.load!==undefined)it.load=FL.clamp(o.load);
 if(sp.name==='objCloth'){if(o.foldAcross!==undefined)it.a=Math.PI*FL.clamp(o.foldAcross);if(o.foldAlong!==undefined)it.b=Math.PI*FL.clamp(o.foldAlong);}
 if(['objDoor','objFridge'].includes(sp.name)&&o.open){
  const a=FL.clamp(o.open)*1.35;if(slot.id==='panel'||slot.id==='handle'){const axis=sp.slots[0].item.at;if(it.at)it.at=V.add(axis,V.rotY(V.sub(it.at,axis),a));if(it.a)it.a=V.add(axis,V.rotY(V.sub(it.a,axis),a));if(it.b)it.b=V.add(axis,V.rotY(V.sub(it.b,axis),a));it.yaw=(it.yaw||0)+a;}
 }
 if(['objSteam','objSmoke','objWaterDrops','objRain'].includes(sp.name)&&it.at&&t){it.at=V.add(it.at,[.008*Math.sin(t*2+sp.slots.indexOf(slot)),(sp.name==='objRain'?-.03:.018)*Math.sin(t*1.5+sp.slots.indexOf(slot)),0]);}
 if((sp.name==='objShovel'||sp.name==='objSnowShovel')&&slot.id.startsWith('load'))it.r=Math.max(.000001,.032*FL.clamp(o.load===undefined?sp.states.load:o.load));
 if(sp.name==='objDjDeck'&&slot.id==='record-marker'){
  const record=sp.slots.find(s=>s.id==='record').item.at,a=o.angle===undefined?t*2*Math.PI:o.angle;
  it.at=[record[0]+.082*Math.cos(a),record[1]+.006,record[2]+.082*Math.sin(a)];
 }
 return it;
};
H.register=function(sp){
 // Dispatch nested extracted primitives through the host perspective painter too.
 // The wrapper is inert for standalone draws and bind()'s affine contract.
 for(const [type,painter] of Object.entries(F.PROPS))if(!painter.figureBridge){
  const draw=painter.draw;
  painter.draw=(g,it,X,pass)=>X.figurePaint?X.figurePaint(g,{...it,type},X,pass,draw,H.fields(type)):draw(g,it,X,pass);
  painter.figureBridge=true;
 }
 H.specs[sp.name]=sp;H.names.push(sp.name);
 const api={meta:sp.meta,states:Object.freeze({...sp.states}),draw(ctx,view={ox:0,oy:0,s:1},o={}){
  // Accept both boolean whole-object and exact-ID highlights.
  if(o.highlight){const id=typeof o.highlight==='string'?o.highlight:'object';o={...o,parts:{...o.parts,[id]:{highlight:1,...o.parts?.[id]}}};}
  if(Number.isFinite(o.alpha)&&o.alpha!==1){const root=o.parts?.object||{};o={...o,parts:{...o.parts,object:{...root,alpha:(root.alpha??1)*FL.clamp(o.alpha)}}};}
  return P.run(ctx,o,g=>{
   const origin=o.origin3D||sp.pivot,p=o.figure?.project||H.projection(view,o,origin),style=o.figure?.style||{...F.STYLE,...o.sourceStyle};
   const X={p,px:o.figure?.px||p.px,S:style,ro:o.figure?.ro||o.rimOffset||[0,0],o,scope:'object',figurePaint:o.figure?.paint};
   if(!o.figure)g.save();try{
    if(o.sourceScreen)g.translate((view.ox||0)-o.sourceAnchor[0],(view.oy||0)-o.sourceAnchor[1]);
    P.fragment(g,'object','group',null,()=>{});
    // Declare every authored ID even when a state hides its geometry.
    for(const part of sp.partIds)if(part.id!=='object')P.fragment(g,part.id,part.kind,part.parent,()=>{});
    for(const slot of sp.slots){if(o.component&&o.component!==slot.id)continue;const scope='object/'+slot.id;
     P.fragment(g,scope,'group','object',()=>{
      const it=H.state(sp,slot,o);
      if(it.visible===false)return;
      const col=H.color(o,scope);if(col!==null)it.col=col;
      F.PROPS[slot.type].draw(g,it,{...X,scope,painter:slot.type},o.pass==='rim'?'rim':'fill');
     });
    }
   }finally{if(!o.figure)g.restore();}
  });
 }};
 // run is used explicitly so changing highlight can enter controlled painting.
 EX[sp.name]=EX.pieces[sp.name]=api;
};
H.bind=function(entry,resolvedItem,X,jointPoint=[0,0],handAngle=0){
 const sp=H.specs[entry.piece],slot=entry.part.slice(7),item={...resolvedItem};
 const anchor=item.at||item.grip||item.a||item.tail||[0,0,0],point=X.p(anchor),scale=X.px/(100*H.unitMetres);
 const g=sp.meta.grips[entry.grip||'main'];
 const projection={yaw:X.p.view.yaw,tilt:X.p.view.tilt};
 const options={labels:false,origin3D:anchor,projection,sourceStyle:X.S,rimOffset:X.ro||[0,0]};
 if(entry.status==='same'){
  options.geometry={[slot]:item};options.component=slot;
  options.sourceScreen=X.p([0,0,0]);options.sourceAnchor=point;options.sourcePx=X.px;
 }else{
  // Canonical replacement keeps the original object's anchor; the map records the visual difference.
  options.origin3D=sp.pivot;
  if(entry.action==='covered-by-object')options.only=[];
 }
 return {piece:entry.piece,grip:entry.grip||'main',joint:entry.joint,
  offset:[point[0]-jointPoint[0],point[1]-jointPoint[1]],
  translate:[point[0]+g[0]*scale,point[1]+g[1]*scale],angle:-handAngle,
  V:{ox:-g[0]*scale,oy:-g[1]*scale,s:scale},options};
};

})();
