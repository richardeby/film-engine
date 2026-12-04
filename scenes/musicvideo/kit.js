/* scenes/musicvideo/kit.js: the shared drawing kit of the music-video skeleton (AP.kit, short K).
   The look is RICH FLAT: flat-vector shapes with real depth (layered planes, soft gradients, glow, rim light, saturated
   colour, rounded shapes, particles). The helpers are pure functions of their arguments. The only state kept is
   caches keyed by their inputs (sphere sprites), so a frame is the same image whatever was drawn before it.
   MUSIC-VIDEO.md lists them. */
(function () {
  'use strict';
  const AP = window.AP = window.AP || {};
  const TAU = Math.PI * 2;
  const K = AP.kit = {};

  /* ---------- maths ---------- */
  K.TAU = TAU;
  K.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  K.lerp = (a, b, t) => a + (b - a) * t;
  K.seg = (t, a, b) => (b === a ? (t >= b ? 1 : 0) : K.clamp((t - a) / (b - a)));
  K.smooth = (p) => { p = K.clamp(p); return p * p * (3 - 2 * p); };
  K.ease = {
    out: (p) => 1 - Math.pow(1 - K.clamp(p), 3),
    in: (p) => Math.pow(K.clamp(p), 3),
    inOut: (p) => { p = K.clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    back: (p, s = 1.4) => { p = K.clamp(p); const c = s + 1; return 1 + c * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
  };
  /* a 0 -> 1 -> 0 bump centred on c, half-width w */
  K.bump = (t, c, w) => { const d = Math.abs(t - c) / w; return d >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * d); };
  /* seeded PRNG (an LCG): rng(7)() -> 0..1, the same sequence every frame */
  K.rng = (seed) => { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
  /* a stable 0..1 hash of an integer (and an optional salt): for per-item constants without an rng sequence */
  K.hash = (i, salt = 0) => {
    let h = Math.imul((i | 0) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul((salt | 0) + 0x632be5ab, 0xc2b2ae35);
    h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15;
    return (h >>> 0) / 4294967296;
  };
  /* smooth 1-D value noise in -1..1 (period-free), for organic drift: noise(t * 0.7, seed) */
  K.noise = (x, seed = 0) => {
    const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
    const a = K.hash(i, seed) * 2 - 1, b = K.hash(i + 1, seed) * 2 - 1;
    return a + (b - a) * u;
  };
  K.fract = (x) => x - Math.floor(x);

  /* ---------- colour ---------- */
  const hexCache = {};
  K.hex = (h) => hexCache[h] || (hexCache[h] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
  /* mix two '#rrggbb' colours -> 'rgb(...)' (or 'rgba' with a) */
  K.mix = (a, b, t, alpha) => {
    const A = K.hex(a), B = K.hex(b), u = K.clamp(t);
    const c = A.map((v, i) => Math.round(v + (B[i] - v) * u));
    return alpha === undefined ? 'rgb(' + c.join(',') + ')' : 'rgba(' + c.join(',') + ',' + K.clamp(alpha) + ')';
  };
  K.mixHex = (a, b, t) => { const A = K.hex(a), B = K.hex(b), u = K.clamp(t); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join(''); };
  K.rgba = (h, a = 1) => { const c = K.hex(h); return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + K.clamp(a) + ')'; };

  /* ---------- paths and fills ---------- */
  K.lin = (c, x0, y0, x1, y1, stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  K.rad = (c, x, y, r0, r1, stops) => { const g = c.createRadialGradient(x, y, r0, x, y, r1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; };
  K.poly = (c, pts) => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
  K.rr = (c, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); };
  /* a full-frame vertical gradient from a palette's sky stops [top, mid, bottom] */
  K.sky = (c, pal, W = 1280, H = 720) => { c.fillStyle = K.lin(c, 0, 0, 0, H, [[0, pal.sky[0]], [0.55, pal.sky[1]], [1, pal.sky[2]]]); c.fillRect(0, 0, W, H); };
  /* darken the edges: a = 0..1 */
  K.vignette = (c, a, W = 1280, H = 720, col = '6,0,16') => {
    c.fillStyle = K.rad(c, W / 2, H / 2, 260, 820, [[0, 'rgba(' + col + ',0)'], [1, 'rgba(' + col + ',' + a + ')']]);
    c.fillRect(0, 0, W, H);
  };
  /* additive glow (screen): a soft light of colour col, radius r, strength a */
  K.glow = (c, x, y, r, col, a = 1) => {
    if (a <= 0.003 || r <= 0) return;
    c.save(); c.globalCompositeOperation = 'screen';
    c.fillStyle = K.rad(c, x, y, 0, r, [[0, K.rgba(col, a)], [0.35, K.rgba(col, a * 0.45)], [1, K.rgba(col, 0)]]);
    c.fillRect(x - r, y - r, 2 * r, 2 * r);
    c.restore();
  };
  /* step a busy setting back so a fact can be read: dims toward the palette's deep colour and desaturates.
     amt 0..1 (0.5 = dim to about 50%) */
  K.stepBack = (c, amt, pal, W = 1280, H = 720) => {
    if (amt <= 0.003) return;
    c.save();
    c.globalCompositeOperation = 'saturation'; c.fillStyle = 'rgba(128,128,128,' + K.clamp(amt * 0.6) + ')'; c.fillRect(0, 0, W, H);
    c.globalCompositeOperation = 'source-over'; c.fillStyle = K.rgba(pal.deep, K.clamp(amt * 0.55)); c.fillRect(0, 0, W, H);
    c.restore();
  };

  /* ---------- spheres: shaded balls (ions, vesicles, nodes) drawn from cached sprites, so hundreds stay cheap ----------
     K.ball(c, x, y, r, '#ff8a3d', '#ffe0bf') draws a lit sphere (highlight top-left, darker rim), as in the stills. */
  const spriteCache = new Map();
  K.sprite = (col, hi, rim = '#1a0820') => {
    const key = col + hi + rim;
    let s = spriteCache.get(key);
    if (s) return s;
    const R = 48;
    s = document.createElement('canvas'); s.width = s.height = 2 * R + 4;
    const c = s.getContext('2d', { willReadFrequently: true });   // CPU-backed, like the view canvas: same pixels every time
    c.fillStyle = K.rad(c, R + 2 - R * 0.35, R + 2 - R * 0.4, R * 0.05, R * 1.05, [[0, hi], [0.5, col], [1, K.mix(col, rim, 0.45)]]);
    c.beginPath(); c.arc(R + 2, R + 2, R, 0, TAU); c.fill();
    spriteCache.set(key, s);
    return s;
  };
  K.ball = (c, x, y, r, col, hi, rim) => {
    if (r < 0.4) return;
    const s = K.sprite(col, hi, rim), k = r / 48;
    c.drawImage(s, x - r - 2 * k, y - r - 2 * k, s.width * k, s.height * k);
  };
  /* a soft round light dot (for sparks, particles, stars) from a cached sprite */
  const dotCache = new Map();
  K.dot = (c, x, y, r, col, a = 1) => {
    if (r < 0.3 || a <= 0.003) return;
    let s = dotCache.get(col);
    if (!s) {
      s = document.createElement('canvas'); s.width = s.height = 64;
      const g = s.getContext('2d', { willReadFrequently: true });
      g.fillStyle = K.rad(g, 32, 32, 0, 32, [[0, K.rgba(col, 1)], [0.25, K.rgba(col, 0.75)], [1, K.rgba(col, 0)]]);
      g.fillRect(0, 0, 64, 64);
      dotCache.set(col, s);
    }
    const ga = c.globalAlpha; c.globalAlpha = ga * K.clamp(a);
    c.drawImage(s, x - r, y - r, 2 * r, 2 * r);
    c.globalAlpha = ga;
  };

  /* ---------- particles: a deterministic drifting field. Each particle is a pure function of (seed, i, t).
     K.field(c, {seed, n, t, x0, y0, w, h, vx, vy, size:[a,b], col, alpha, wobble}) */
  K.field = (c, o) => {
    const n = o.n || 40, t = o.t || 0, x0 = o.x0 || 0, y0 = o.y0 || 0, w = o.w || 1280, h = o.h || 720;
    const vx = o.vx || 0, vy = o.vy === undefined ? -12 : o.vy, sz = o.size || [1, 3], wob = o.wobble === undefined ? 10 : o.wobble;
    for (let i = 0; i < n; i++) {
      const hx = K.hash(i, o.seed || 1), hy = K.hash(i, (o.seed || 1) + 7), hs = K.hash(i, (o.seed || 1) + 13);
      const sp = 0.6 + 0.8 * K.hash(i, (o.seed || 1) + 21);
      const x = x0 + K.fract(hx + (vx * sp * t) / w) * w + wob * Math.sin(t * (0.6 + hs) + i);
      const y = y0 + K.fract(hy + (vy * sp * t) / h) * h + wob * 0.6 * Math.cos(t * (0.5 + hx) + i * 1.7);
      const r = K.lerp(sz[0], sz[1], hs);
      const tw = 0.65 + 0.35 * Math.sin(t * (1.3 + 2 * hy) + i * 2.1);
      K.dot(c, x, y, r * 2.2, o.col || '#ffffff', (o.alpha === undefined ? 0.8 : o.alpha) * tw);
    }
  };

  /* ---------- a glowing polyline (traces, arcs, bolts): pts [[x,y],...] ---------- */
  K.trace = (c, pts, o = {}) => {
    if (pts.length < 2) return;
    c.save();
    c.lineJoin = 'round'; c.lineCap = 'round';
    const path = () => { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); };
    if (o.glow) { c.shadowColor = o.glow; c.shadowBlur = o.blur || 18; }
    c.strokeStyle = o.col || '#ffffff'; c.lineWidth = o.width || 4; c.globalAlpha *= o.alpha === undefined ? 1 : o.alpha;
    path(); c.stroke();
    if (o.core) { c.shadowBlur = 0; c.strokeStyle = o.core; c.lineWidth = Math.max(1, (o.width || 4) * 0.4); path(); c.stroke(); }
    c.restore();
  };
  /* a jagged electric bolt from a to b (seeded): returns its points */
  K.boltPts = (a, b, seed, jag = 0.12, n = 14) => {
    const r = K.rng(seed), pts = [];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    for (let i = 0; i <= n; i++) {
      const u = i / n, off = (i === 0 || i === n) ? 0 : (r() - 0.5) * 2 * jag * L * Math.sin(Math.PI * u);
      pts.push([a[0] + dx * u + nx * off, a[1] + dy * u + ny * off]);
    }
    return pts;
  };

  /* ---------- type (sung words and numbers only: MUSIC-VIDEO.md, "On-screen words") ----------
     K.runs(c, x, y, [{t, px, w, col, glow}]): one line of mixed runs, left-aligned at x, baseline y; returns the end x */
  K.runs = (c, x, y, parts) => {
    const BP = window.BLUEPRINT;
    let cx = x;
    parts.forEach((p) => {
      c.save();
      c.font = BP.font(p.px, p.w);
      c.shadowColor = p.glow || 'rgba(8,0,20,0.6)'; c.shadowBlur = p.glow ? 26 : 12; c.shadowOffsetY = p.glow ? 0 : 3;
      c.fillStyle = p.col; c.fillText(p.t, cx, y);
      cx += c.measureText(p.t).width;
      c.restore();
    });
    return cx;
  };
})();
