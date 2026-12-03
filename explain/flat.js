/* ============================================================================
   explain/flat.js [explain-lab]: the flat explainer style kit.
   ----------------------------------------------------------------------------
   Our own look: deep navy grounds, structures in cool teals and blues, signals
   in warm amber with soft glows, coral as the one highlight. Flat shapes with
   gentle gradients, no outlines unless a shape needs separating. Everything is
   a pure function of time (no state kept between frames, seeded randomness
   only), drawn on CPU-backed 2D canvases (willReadFrequently), so every frame
   is the same image whatever was drawn before it.
   Exposes window.FLAT. See EXPLAIN.md for every call.
   ========================================================================== */
(function (global) {
  'use strict';
  const F = {};
  const TAU = Math.PI * 2;
  F.TAU = TAU;

  /* ---------- palette (6 colours + text) ---------- */
  F.C = {
    ink: '#070b24',      // deepest ground
    navy: '#0d1336',     // ground top
    indigo: '#18205c',   // ground bottom
    dusk: '#2a3486',     // light pool in the ground
    teal: '#2ba39c',     // structures
    tealLt: '#74dccf',   // lit edge of structures
    tealDk: '#165a66',   // structure shadow, grooves
    blue: '#3f6fd2',     // second structure colour
    blueLt: '#a8c6ff',   // fine lines, particles, myelin
    amber: '#ffb54a',    // signals, energy
    amberCore: '#fff1cf',// hot core of a signal
    coral: '#ff6b57',    // the one highlight (alarm, threshold, key emphasis)
    text: '#eef3ff',
    textDim: '#b4c2f0',
  };

  /* ---------- maths ---------- */
  F.clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  F.lerp = (a, b, t) => a + (b - a) * t;
  F.seg = (t, a, b) => (b === a ? (t >= b ? 1 : 0) : F.clamp((t - a) / (b - a)));
  F.mod = (v, m) => ((v % m) + m) % m;
  F.smooth = (p) => p * p * (3 - 2 * p);
  F.ease = {
    out: (p) => 1 - Math.pow(1 - F.clamp(p), 3),
    outQuint: (p) => 1 - Math.pow(1 - F.clamp(p), 5),
    inOut: (p) => { p = F.clamp(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
    in: (p) => { p = F.clamp(p); return p * p * p; },
    /* ease-out with a slight overshoot (s = 1.70158 is the classic; 1.2 is gentle) */
    back: (p, s = 1.25) => { p = F.clamp(p); const c = s + 1; return 1 + c * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
  };
  /* item i of n builds on in a stagger: the items start spread over `spread` of p */
  F.stagger = (p, i, n, spread = 0.5) => {
    const w = Math.max(1e-6, 1 - spread), s = n > 1 ? spread * i / (n - 1) : 0;
    return F.clamp((p - s) / w);
  };
  /* in/out envelope: rises over [a, a+rin], falls over [b-rout, b] */
  F.env = (t, a, b, rin = 0.4, rout = 0.4) => Math.min(F.ease.out(F.seg(t, a, a + rin)), 1 - F.ease.inOut(F.seg(t, b - rout, b)));
  /* a short bump 0 -> 1 -> 0 centred on c with half-width w */
  F.bump = (t, c, w) => { const d = Math.abs(t - c) / w; return d >= 1 ? 0 : 0.5 + 0.5 * Math.cos(Math.PI * d); };
  F.breathe = (t, period = 4, amp = 1, phase = 0) => amp * Math.sin(TAU * t / period + phase);

  /* seeded PRNG (mulberry32): the same seed always gives the same sequence */
  F.rng = (seed) => {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };

  /* ---------- colour ---------- */
  const hexCache = {};
  F.hex = (h) => hexCache[h] || (hexCache[h] = [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]);
  F.rgba = (h, a = 1) => { const c = F.hex(h); return `rgba(${c[0]},${c[1]},${c[2]},${F.clamp(a)})`; };
  F.mix = (h1, h2, t, a = 1) => {
    const A = F.hex(h1), B = F.hex(h2); t = F.clamp(t);
    return `rgba(${Math.round(A[0] + (B[0] - A[0]) * t)},${Math.round(A[1] + (B[1] - A[1]) * t)},${Math.round(A[2] + (B[2] - A[2]) * t)},${F.clamp(a)})`;
  };
  F.mixHex = (h1, h2, t) => {
    const A = F.hex(h1), B = F.hex(h2); t = F.clamp(t);
    const c = (i) => Math.round(A[i] + (B[i] - A[i]) * t).toString(16).padStart(2, '0');
    return '#' + c(0) + c(1) + c(2);
  };

  /* ---------- paths ---------- */
  /* closed or open Catmull-Rom spline through pts, as bezier segments (adds to the current path) */
  F.spline = (ctx, pts, closed = false, move = true) => {
    const n = pts.length; if (n < 2) return;
    const P = (i) => (closed ? pts[F.mod(i, n)] : pts[Math.max(0, Math.min(n - 1, i))]);
    if (move) ctx.moveTo(pts[0][0], pts[0][1]); else ctx.lineTo(pts[0][0], pts[0][1]);
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      ctx.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6,
        p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]);
    }
    if (closed) ctx.closePath();
  };
  /* the same spline sampled as a polyline (k points per segment) */
  F.sample = (pts, closed = false, k = 10) => {
    const n = pts.length, out = [];
    const P = (i) => (closed ? pts[F.mod(i, n)] : pts[Math.max(0, Math.min(n - 1, i))]);
    const last = closed ? n : n - 1;
    for (let i = 0; i < last; i++) {
      const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
      for (let j = 0; j < k; j++) {
        const t = j / k, t2 = t * t, t3 = t2 * t;
        const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
        out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
      }
    }
    out.push(closed ? [pts[0][0], pts[0][1]] : [pts[n - 1][0], pts[n - 1][1]]);
    return out;
  };
  /* polyline with arc-length table */
  F.poly = (pts) => {
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, L, len: L[L.length - 1] };
  };
  /* point (and unit tangent) at fraction u of a polyline's length */
  F.at = (P, u) => {
    const d = F.clamp(u) * P.len, L = P.L, pts = P.pts;
    let lo = 0, hi = L.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] < d) lo = m; else hi = m; }
    const seg = L[hi] - L[lo] || 1, f = (d - L[lo]) / seg;
    const a = pts[lo], b = pts[hi];
    const dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1;
    return [a[0] + dx * f, a[1] + dy * f, dx / dl, dy / dl];
  };
  /* the part of a polyline between fractions u0 and u1, as points */
  F.sub = (P, u0, u1) => {
    u0 = F.clamp(u0); u1 = F.clamp(u1); if (u1 <= u0) return [];
    const out = [F.at(P, u0)];
    const d0 = u0 * P.len, d1 = u1 * P.len;
    for (let i = 0; i < P.pts.length; i++) if (P.L[i] > d0 && P.L[i] < d1) out.push(P.pts[i]);
    out.push(F.at(P, u1));
    return out;
  };
  F.line = (ctx, pts) => { if (!pts.length) return; ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); };
  F.map = (pts, V) => pts.map((p) => [V.ox + p[0] * V.s, V.oy + p[1] * V.s]);
  F.pt = (p, V) => [V.ox + p[0] * V.s, V.oy + p[1] * V.s];
  F.rrect = (ctx, x, y, w, h, r) => { r = Math.min(r, w / 2, h / 2); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  /* a capsule (rounded bar) from a to b with half-width r */
  F.capsule = (ctx, ax, ay, bx, by, r) => {
    const a = Math.atan2(by - ay, bx - ax);
    ctx.arc(ax, ay, r, a + Math.PI / 2, a - Math.PI / 2);
    ctx.arc(bx, by, r, a - Math.PI / 2, a + Math.PI / 2);
    ctx.closePath();
  };

  /* ---------- glow and light ---------- */
  /* a soft radial glow, added with 'lighter' (energy and light only) */
  F.glow = (ctx, x, y, r, color, a = 1) => {
    if (a <= 0.001 || r <= 0.5) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, F.rgba(color, a)); g.addColorStop(0.3, F.rgba(color, a * 0.42)); g.addColorStop(0.65, F.rgba(color, a * 0.1)); g.addColorStop(1, F.rgba(color, 0));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
  };
  /* a glowing stroke along a polyline: wide faint passes under a bright core */
  F.glowStroke = (ctx, pts, color, w, a = 1, core = F.C.amberCore) => {
    if (a <= 0.001 || pts.length < 2) return;
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [k, al] of [[7, 0.05], [4, 0.09], [2.2, 0.2], [1, 0.75]]) {
      ctx.strokeStyle = F.rgba(color, al * a); ctx.lineWidth = w * k; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
    }
    if (core) { ctx.strokeStyle = F.rgba(core, 0.85 * a); ctx.lineWidth = Math.max(1, w * 0.45); ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); }
    ctx.restore();
  };
  /* a travelling spark: bright head with a fading tail along a polyline (u = head position 0..1) */
  F.spark = (ctx, P, u, tail, color, w, a = 1) => {
    if (a <= 0 || u <= 0 || u > 1 + tail) return;
    const n = 6;
    for (let i = 0; i < n; i++) {
      const u1 = u - tail * i / n, u0 = u - tail * (i + 1) / n;
      const pts = F.sub(P, Math.max(0, u0), Math.min(1, u1)); if (pts.length < 2) continue;
      F.glowStroke(ctx, pts, color, w * (1 - i / n * 0.6), a * (1 - i / n), i === 0 ? F.C.amberCore : null);
    }
    if (u <= 1) { const h = F.at(P, u); F.glow(ctx, h[0], h[1], w * 7, color, 0.55 * a); F.glow(ctx, h[0], h[1], w * 2.4, F.C.amberCore, 0.9 * a); }
  };
  /* an expanding ring (a pulse when something fires) */
  F.ring = (ctx, x, y, r0, r1, p, color, w = 3, a = 1) => {
    if (p <= 0 || p >= 1) return;
    const r = F.lerp(r0, r1, F.ease.out(p));
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = F.rgba(color, a * (1 - p)); ctx.lineWidth = w * (1 - 0.6 * p);
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.restore();
  };

  /* ---------- grounds and ambience ---------- */
  /* deep navy ground with a light pool, drifting motes and a vignette.
     o: {top, bottom, lx, ly (light pool centre), pool (alpha), motes: {n, seed, color, alpha}, vignette} */
  F.ground = (ctx, W, H, t, o = {}) => {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, o.top || F.C.navy); g.addColorStop(1, o.bottom || F.C.indigo);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const lx = o.lx !== undefined ? o.lx : W * 0.5, ly = o.ly !== undefined ? o.ly : H * 0.42;
    const r = ctx.createRadialGradient(lx, ly, 0, lx, ly, W * 0.62);
    r.addColorStop(0, F.rgba(F.C.dusk, o.pool !== undefined ? o.pool : 0.5)); r.addColorStop(1, F.rgba(F.C.dusk, 0));
    ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
    F.motes(ctx, W, H, t, o.motes || {});
  };
  F.vignette = (ctx, W, H, a = 0.6) => {
    const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, W * 0.78);
    v.addColorStop(0, 'rgba(3,5,20,0)'); v.addColorStop(1, `rgba(3,5,20,${a})`);
    ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  };
  /* ambient drifting motes (secondary motion so no frame is dead); parallax via o.depth */
  F.motes = (ctx, W, H, t, o = {}) => {
    const n = o.n !== undefined ? o.n : 70, R = F.rng(o.seed || 11), col = o.color || F.C.blueLt, A = o.alpha !== undefined ? o.alpha : 1;
    const dx = o.dx || 0, dy = o.dy || 0;
    for (let i = 0; i < n; i++) {
      const x0 = R() * (W + 40), y0 = R() * (H + 40), sp = 5 + R() * 12, ph = R() * TAU, sz = 0.7 + R() * 2.3, al = 0.07 + R() * 0.2, depth = 0.3 + R() * 0.7;
      const x = F.mod(x0 + Math.sin(t * 0.35 + ph) * 14 + t * sp * 0.35 + dx * depth, W + 40) - 20;
      const y = F.mod(y0 - t * sp * 0.6 + dy * depth, H + 40) - 20;
      const tw = 0.55 + 0.45 * Math.sin(t * 1.3 + ph * 3);
      ctx.fillStyle = F.rgba(col, al * tw * A);
      ctx.beginPath(); ctx.arc(x, y, sz, 0, TAU); ctx.fill();
    }
  };

  /* ---------- text, labels and callouts ---------- */
  F.FAMILY = 'Bahnschrift, "Segoe UI", sans-serif';
  F.font = (px, weight = 600) => `${weight} ${px}px ${F.FAMILY}`;
  F.text = (ctx, s, x, y, o = {}) => {
    ctx.font = F.font(o.size || 40, o.weight || 600);
    ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
    ctx.fillStyle = o.color ? F.rgba(o.color, o.alpha !== undefined ? o.alpha : 1) : F.rgba(F.C.text, o.alpha !== undefined ? o.alpha : 1);
    ctx.fillText(s, x, y);
  };
  /* a label that builds on: rises 14 px and fades in with a slight overshoot */
  F.label = (ctx, s, x, y, p, o = {}) => {
    if (p <= 0) return;
    const e = F.ease.back(p, 1.1), a = F.ease.out(p) * (o.alpha !== undefined ? o.alpha : 1);
    ctx.save();
    if (o.shadow !== false) { ctx.shadowColor = 'rgba(2,4,18,0.65)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2; }
    F.text(ctx, s, x, y + (1 - e) * 14, Object.assign({}, o, { alpha: a }));
    ctx.restore();
  };
  /* a callout: a dot on the exact part, a leader line, an underline and the label (+ an optional second line).
     o: {x, y: the part (screen px); lx, ly: the label's baseline start; side: 'right' (text to the right of lx)
        or 'left'; text; sub; p: build 0..1; out: fade 0..1; color: accent (default amber); size; subSize} */
  F.callout = (ctx, o) => {
    const p = o.p || 0; if (p <= 0) return;
    const fade = 1 - F.ease.inOut(o.out || 0); if (fade <= 0) return;
    const col = o.color || F.C.amber, dir = o.side === 'left' ? -1 : 1;
    const size = o.size || 42, subSize = o.subSize || 36;
    ctx.save();
    ctx.font = F.font(size, 600);
    const tw = Math.max(ctx.measureText(o.text).width, o.sub ? (ctx.font = F.font(subSize, 400), ctx.measureText(o.sub).width) : 0);
    const pd = F.ease.back(F.seg(p, 0, 0.28), 2.2), pl = F.ease.out(F.seg(p, 0.12, 0.55)), pu = F.ease.out(F.seg(p, 0.42, 0.85)), pt = F.seg(p, 0.42, 1);
    const ux = o.lx - dir * 10, uy = o.ly + 14;
    // leader: from the dot to the start of the underline, with a soft elbow
    const ex = ux, ey = uy;
    const L = [[o.x, o.y], [F.lerp(o.x, ex, 0.62), F.lerp(o.y, ey, 0.92)], [ex, ey]];
    const P = F.poly(F.sample(L, false, 8));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (pl > 0) {
      ctx.strokeStyle = F.rgba(col, 0.9 * fade); ctx.lineWidth = 3;
      ctx.beginPath(); F.line(ctx, F.sub(P, 0, pl)); ctx.stroke();
    }
    if (pu > 0) {
      ctx.strokeStyle = F.rgba(col, 0.9 * fade); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex + dir * (tw + 20) * pu, ey); ctx.stroke();
    }
    // the dot on the part, with a ring that breathes
    if (pd > 0) {
      const br = o.t !== undefined ? 0.5 + 0.5 * Math.sin(o.t * 3.2) : 0.5;
      ctx.fillStyle = F.rgba(F.C.ink, 0.55 * fade); ctx.beginPath(); ctx.arc(o.x, o.y, 9.5 * pd, 0, TAU); ctx.fill();
      ctx.fillStyle = F.rgba(col, fade); ctx.beginPath(); ctx.arc(o.x, o.y, 6.5 * pd, 0, TAU); ctx.fill();
      ctx.strokeStyle = F.rgba(col, (0.35 + 0.3 * br) * fade); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(o.x, o.y, (13 + 3 * br) * pd, 0, TAU); ctx.stroke();
    }
    const align = dir > 0 ? 'left' : 'right';
    if (pt > 0) {
      F.label(ctx, o.text, o.lx, o.ly, pt, { size, weight: 600, align, alpha: fade });
      if (o.sub) F.label(ctx, o.sub, o.lx, o.ly + 14 + subSize + 8, o.subP !== undefined ? o.subP : F.seg(p, 0.6, 1), { size: subSize, weight: 400, align, color: F.C.textDim, alpha: fade });
    }
    ctx.restore();
  };
  /* a caption chip (rounded, translucent), e.g. a word that names what lights up */
  F.chip = (ctx, s, x, y, p, o = {}) => {
    if (p <= 0) return;
    const size = o.size || 40, fade = 1 - F.ease.inOut(o.out || 0); if (fade <= 0) return;
    ctx.save(); ctx.font = F.font(size, 600);
    const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45, e = F.ease.back(p, 1.6);
    ctx.translate(x, y); ctx.scale(0.7 + 0.3 * e, 0.7 + 0.3 * e);
    ctx.globalAlpha = F.ease.out(p) * fade;
    ctx.fillStyle = F.rgba(o.bg || F.C.ink, 0.62); ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fill();
    ctx.strokeStyle = F.rgba(o.color || F.C.amber, 0.9); ctx.lineWidth = 2.5; ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.stroke();
    F.text(ctx, s, 0, size * 0.36, { size, weight: 600, align: 'center', color: o.textColor || F.C.text });
    ctx.restore();
  };
  /* an arrow along a polyline drawn up to fraction p, with a head at the tip */
  F.arrow = (ctx, pts, p, o = {}) => {
    if (p <= 0) return;
    const P = F.poly(pts.length > 2 && o.smooth !== false ? F.sample(pts, false, 10) : pts);
    const seg = F.sub(P, 0, p); if (seg.length < 2) return;
    const col = o.color || F.C.amber, w = o.width || 4, a = o.alpha !== undefined ? o.alpha : 1;
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (o.dash) ctx.setLineDash(o.dash);
    ctx.strokeStyle = F.rgba(col, a); ctx.lineWidth = w; ctx.beginPath(); F.line(ctx, seg); ctx.stroke();
    ctx.setLineDash([]);
    const h = F.at(P, p), hs = o.head || w * 3.2;
    ctx.translate(h[0], h[1]); ctx.rotate(Math.atan2(h[3], h[2]));
    ctx.fillStyle = F.rgba(col, a); ctx.beginPath(); ctx.moveTo(hs * 0.6, 0); ctx.lineTo(-hs * 0.7, hs * 0.65); ctx.lineTo(-hs * 0.35, 0); ctx.lineTo(-hs * 0.7, -hs * 0.65); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  /* a number that counts up (ease-out) and is written with thousands separators */
  F.count = (value, p) => Math.round(value * F.ease.outQuint(p)).toLocaleString('en-US');

  /* ---------- views (piece coordinates -> screen) ---------- */
  /* a view maps a piece's own units to screen px: X = ox + u*s, Y = oy + v*s.
     F.view(cx, cy, s, W, H): the piece point (cx, cy) sits at the screen centre, s px per unit */
  F.view = (cx, cy, s, W = 1280, H = 720) => ({ ox: W / 2 - cx * s, oy: H / 2 - cy * s, s, cx, cy });
  /* a smooth zoom between two views: the scale moves geometrically (equal ratios per frame), the centre so the
     zoom reads as flying straight in */
  F.zoomView = (A, B, p, W = 1280, H = 720) => {
    p = F.clamp(p);
    const s = Math.exp(F.lerp(Math.log(A.s), Math.log(B.s), p));
    // B's centre point glides on screen from where A shows it to the centre, in step with p, while the scale changes
    const ox = (B.cx - A.cx) * A.s * (1 - p), oy = (B.cy - A.cy) * A.s * (1 - p);
    return F.view(B.cx - ox / s, B.cy - oy / s, s, W, H);
  };
  F.panView = (A, B, p, W = 1280, H = 720) => F.view(F.lerp(A.cx, B.cx, p), F.lerp(A.cy, B.cy, p), F.lerp(A.s, B.s, p), W, H);

  global.FLAT = F;
})(window);
