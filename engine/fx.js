/* ============================================================================
   FX: painterly effects for the coded-film engine (ported from effects-lab into engine-v3;
   the core hooks live in film.js, shaders.js and style-engine.js, marked "effects")
   ----------------------------------------------------------------------------
   An effect is made with FX.make(kind, params) and listed in a film spec's
   `effects: [...]`. Each module in effects/<kind>.js calls FX.define(kind, factory).

   Params every effect understands:
     at         [x, y, z] in world metres, or (t, W) => [x, y, z] (follow an actor or a prop)
     start      scene time (s) when it begins;  dur: how long it lasts (s)
     intensity  0..1 (a few go above 1)
     light      { color, k, r } the light it gives off (r = radius in metres where it is half
                strength); false = no light. Each module has a sensible default.
     seed       variation (same seed = same effect)

   An effect object may implement (all driven by scene time, so frames are deterministic):
     lights(t, C, out)     push point lights { p:[x,y,z], c:[r,g,b] linear x intensity, r }
                           or far lights { far:true, sx, sy (screen), c } (lightning)
     gradePal(pal, t, C)   change the palette before anything is lit (night, overcast, dust)
     grade(t, C)           change shader uniforms (C.U) and the light bundle (C.st)
     items(t, C, out)      push drawables { x, z (depth anchor) or d, layer 'near'|'mid',
                           draw(ctx, mirror), emit(ctx, mirror), reflect }
                           draw() paints into the gouache layer (depth sorted with figures),
                           emit() paints additive light (glows, flash cores) that blooms.
   C, the frame context = { t (scene time), W (world), cam, st (light bundle), U (uniforms), set, fi }
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp, smooth, css } = SE;
  const TAU = Math.PI * 2;
  const FX = { kinds: {} };

  FX.define = (kind, factory) => { FX.kinds[kind] = factory; };
  FX.make = (kind, o) => {
    const f = FX.kinds[kind]; if (!f) throw new Error('FX: unknown effect ' + kind);
    o = Object.assign({ start: 0, dur: 1e9, intensity: 1, seed: 1 }, o || {});
    const e = f(o) || {}; e.kind = kind; e.o = o; return e;
  };
  FX.pos = (o, t, W) => (typeof o.at === 'function' ? o.at(t, W) : o.at);
  FX.lin = (c, k) => { const l = SE.toLin(typeof c === 'string' ? SE.hex(c) : c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };
  FX.rgb = (c) => (typeof c === 'string' ? SE.hex(c) : c);
  /* attack / hold / release envelope over age a */
  FX.env = (a, t0, t1, t2, t3) => smooth(t0, t1, a) * (1 - smooth(t2, t3, a));
  FX.hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return s - Math.floor(s); };
  FX.hash2 = (a, b) => FX.hash(a * 17.31 + b * 113.7);
  /* light from a params block: { color, k, r } merged over a default */
  FX.light = (o, def) => (o.light === false ? null : Object.assign({}, def, o.light || {}));
  /* the screen direction toward the sun (unit, y down) from a screen point */
  FX.sunDir = (st, sx, sy) => { const dx = st.sunXY[0] - sx, dy = st.sunXY[1] - sy, l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };

  /* ---------------- per frame ---------------- */
  FX.gradePal = function (list, pal, t, C) { for (const e of list) if (e.gradePal) pal = e.gradePal(pal, t, C) || pal; return pal; };
  FX.frame = function (list, C) {
    const lights = [];
    for (const e of list) if (e.lights) e.lights(C.t, C, lights);
    for (const e of list) if (e.grade) e.grade(C.t, C);
    // the 8 strongest point lights go to the ground / water shader
    const score = (L) => Math.max(L.c[0], L.c[1], L.c[2]) * L.r * L.r / Math.max(1, C.cam.depthXZ(L.p[0], L.p[2]));
    const top = lights.filter((L) => !L.far && Math.max(L.c[0], L.c[1], L.c[2]) > 1e-3).sort((a, b) => score(b) - score(a)).slice(0, 8);
    const Lf = new Array(32).fill(0), Cf = new Array(24).fill(0);
    top.forEach((L, i) => { Lf[i * 4] = L.p[0]; Lf[i * 4 + 1] = L.p[1]; Lf[i * 4 + 2] = L.p[2]; Lf[i * 4 + 3] = L.r; Cf[i * 3] = L.c[0]; Cf[i * 3 + 1] = L.c[1]; Cf[i * 3 + 2] = L.c[2]; });
    C.U.uFxL = Lf; C.U.uFxC = Cf;
    C.st.fxLights = lights;
  };
  FX.items = function (list, C) {
    const out = [];
    for (const e of list) if (e.items) e.items(C.t, C, out);
    for (const it of out) if (it.d === undefined) it.d = C.cam.depthXZ(it.x, it.z);
    return out;
  };

  /* ---------------- effect light on figures and props ---------------- */
  FX.lightAt = function (lights, p) {
    const c = [0, 0, 0]; let best = null, bk = 0;
    for (const L of lights || []) {
      let f = 1;
      if (!L.far) { const dx = L.p[0] - p[0], dy = L.p[1] - p[1], dz = L.p[2] - p[2]; f = 1 / (1 + (dx * dx + dy * dy + dz * dz) / (L.r * L.r)); f *= f; }
      const k = f * Math.max(L.c[0], L.c[1], L.c[2]);
      c[0] += L.c[0] * f; c[1] += L.c[1] * f; c[2] += L.c[2] * f;
      if (k > bk) { bk = k; best = L; }
    }
    return { c, best, k: Math.max(c[0], c[1], c[2]) };
  };
  /* screen box of a figure (with room for hair, cloth and a carried rifle) */
  FX.figBox = function (cam, S, B) {
    const pts = [S.head, S.legs[0].g.toe, S.legs[1].g.toe, S.legs[0].g.heel, S.legs[1].g.heel, S.arms[0].hand, S.arms[1].hand, S.pel, S.chest].map((p) => cam.pk(p[0], p[1], p[2]));
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const q of pts) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]); }
    const pad = 0.42 * B.H * pts[8][3] + 6;
    return [x0 - pad, y0 - pad, x1 + pad, y1 + pad];
  };
  /* Paint a subject (fn draws it) lit by effect light: a wash across it, brightest on the side
     that faces the light, and a rim on the silhouette edge toward the light. Front light washes
     more; back light (the light behind the subject) rims more. */
  FX.litDraw = function (ctx, L, fn, box, li, cam, at3, opts) {
    opts = opts || {};
    const W = cam.W, H = cam.H;
    const x0 = Math.max(0, Math.floor(box[0])), y0 = Math.max(0, Math.floor(box[1])), x1 = Math.min(W, Math.ceil(box[2])), y1 = Math.min(H, Math.ceil(box[3]));
    if (x1 - x0 < 2 || y1 - y0 < 2 || !li.best) { fn(ctx); return; }
    const w = x1 - x0, h = y1 - y0;
    const A = L.fxA.ctx, Bc = L.fxB.ctx;
    for (const c of [A, Bc]) { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none'; c.clearRect(x0, y0, w, h); }
    A.save(); fn(A); A.restore();
    A.setTransform(1, 0, 0, 1, 0, 0);
    const k = li.k, cn = li.c.map((v) => v / Math.max(k, 1e-6));
    const colS = SE.toSRGB(cn);
    const rimS = SE.mix(colS, [1, 0.97, 0.9], 0.35);
    const sp = cam.pk(at3[0], at3[1], at3[2]);
    let ux, uy, front;
    if (li.best.far) { const dx = li.best.sx - sp[0], dy = li.best.sy - sp[1], l = Math.hypot(dx, dy) || 1; ux = dx / l; uy = dy / l; front = li.best.front || 0; }
    else {
      const q = cam.toCam(li.best.p[0], li.best.p[1], li.best.p[2]), s = cam.toCam(at3[0], at3[1], at3[2]);
      let dx, dy;
      if (q[2] > 0.3) { const lp = cam.p(li.best.p[0], li.best.p[1], li.best.p[2]); dx = lp[0] - sp[0]; dy = lp[1] - sp[1]; }
      else { dx = q[0] - s[0]; dy = -(q[1] - s[1]); }
      if (Math.hypot(dx, dy) < 1e-3) { dx = 0; dy = -1; }
      const l = Math.hypot(dx, dy); ux = dx / l; uy = dy / l;
      // + when the light is on the camera's side of the subject (front light), - behind it
      const lx = li.best.p[0] - at3[0], lz = li.best.p[2] - at3[2], cx = cam.x - at3[0], cz = cam.z - at3[2];
      front = (lx * cx + lz * cz) / ((Math.hypot(lx, lz) || 1) * (Math.hypot(cx, cz) || 1));
    }
    const fk = (front + 1) / 2;
    const strength = 1 - Math.exp(-k * (opts.gain || 0.9));
    // 1) the wash
    const ext = Math.max(w, h) * 0.55;
    const aN = clamp(strength * lerp(0.3, 0.62, fk) * (opts.wash === undefined ? 1 : opts.wash), 0, 0.62), aF = aN * lerp(0.05, 0.45, fk);
    const g = Bc.createLinearGradient(sp[0] + ux * ext, sp[1] + uy * ext, sp[0] - ux * ext, sp[1] - uy * ext);
    g.addColorStop(0, css(colS, aN)); g.addColorStop(1, css(colS, aF));
    Bc.drawImage(A.canvas, x0, y0, w, h, x0, y0, w, h);
    Bc.globalCompositeOperation = 'source-in'; Bc.fillStyle = g; Bc.fillRect(x0, y0, w, h);
    // colour-dodge: light added in proportion to the paint underneath (darks stay dark, colours warm up)
    A.globalCompositeOperation = 'color-dodge'; A.drawImage(Bc.canvas, x0, y0, w, h, x0, y0, w, h);
    // 2) the rim
    A.globalCompositeOperation = 'source-over';
    Bc.globalCompositeOperation = 'source-over'; Bc.clearRect(x0, y0, w, h);
    Bc.drawImage(A.canvas, x0, y0, w, h, x0, y0, w, h);
    Bc.globalCompositeOperation = 'source-in'; Bc.fillStyle = css(rimS); Bc.fillRect(x0, y0, w, h);
    const rw = clamp(opts.rimW || 2.5, 1, 7);
    Bc.globalCompositeOperation = 'destination-out';
    Bc.drawImage(A.canvas, x0, y0, w, h, x0 - ux * rw, y0 - uy * rw, w, h);
    A.globalCompositeOperation = 'source-atop'; A.globalAlpha = clamp(strength * lerp(1.15, 0.6, fk), 0, 1);
    A.drawImage(Bc.canvas, x0, y0, w, h, x0, y0, w, h);
    A.globalAlpha = 1; A.globalCompositeOperation = 'source-over';
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(A.canvas, x0, y0, w, h, x0, y0, w, h); ctx.restore();
  };

  /* ---------------- the painter's kit ---------------- */
  const P = {};
  /* a lumpy closed outline (screen px): radii rx, ry, roughness 0..0.5; ph animates the lumps */
  P.blob = function (cx, cy, rx, ry, rough, seed, ph, n, rot) {
    n = n || 20; const pts = [];
    const c = Math.cos(rot || 0), s = Math.sin(rot || 0);
    for (let i = 0; i < n; i++) {
      const a = i / n * TAU, ca = Math.cos(a), sa = Math.sin(a);
      const n1 = SE.noise2(ca * 1.25 + seed * 7.13 + ph, sa * 1.25 + seed * 3.31 - ph * 0.7) - 0.5;
      const n2 = SE.noise2(ca * 2.9 + seed * 1.91 - ph * 1.3, sa * 2.9 + seed * 5.71 + ph * 0.9) - 0.5;
      const k = 1 + rough * (n1 * 1.8 + n2 * 0.9);
      const x = ca * rx * k, y = sa * ry * k;
      pts.push([cx + x * c - y * s, cy + x * s + y * c]);
    }
    return pts;
  };
  /* rounded path through a closed point list (quadratic through mid points) */
  P.path = function (ctx, pts, dx, dy) {
    dx = dx || 0; dy = dy || 0; const n = pts.length;
    const mx = (i) => (pts[i % n][0] + pts[(i + 1) % n][0]) / 2 + dx, my = (i) => (pts[i % n][1] + pts[(i + 1) % n][1]) / 2 + dy;
    ctx.moveTo(mx(n - 1), my(n - 1));
    for (let i = 0; i < n; i++) ctx.quadraticCurveTo(pts[i][0] + dx, pts[i][1] + dy, mx(i), my(i));
    ctx.closePath();
  };
  P.poly = function (ctx, pts) { ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); };
  /* a flat gouache mass: body colour, plus a lit crescent on the side toward (lx, ly), w px wide */
  P.mass = function (ctx, pts, body, lit, lx, ly, w, a, litA, soft) {
    if (a <= 0.003) return;
    ctx.save();
    if (soft > 0.3) ctx.filter = 'blur(' + soft.toFixed(1) + 'px)';
    ctx.globalAlpha = clamp(a, 0, 1);
    ctx.fillStyle = body; ctx.beginPath(); P.path(ctx, pts); ctx.fill();
    if (lit && w > 0.2) {
      ctx.beginPath(); P.path(ctx, pts); ctx.clip();
      ctx.globalAlpha = clamp(a * (litA === undefined ? 1 : litA), 0, 1);
      ctx.fillStyle = lit; ctx.beginPath(); ctx.rect(-4000, -4000, 9000, 9000); P.path(ctx, pts, -lx * w, -ly * w); ctx.fill('evenodd');
    }
    ctx.restore();
  };
  /* a puff: blob + mass in one call. o = {body, lit, lx, ly, litW (fraction of r), a, rough, seed, ph, sq, rot, n} */
  P.puff = function (ctx, x, y, r, o) {
    if (r < 0.4 || o.a <= 0.003) return;
    const pts = P.blob(x, y, r, r * (o.sq || 1), o.rough === undefined ? 0.28 : o.rough, o.seed || 0, o.ph || 0, o.n || (r > 30 ? 24 : 16), o.rot || 0);
    P.mass(ctx, pts, o.body, o.lit, o.lx || 0, o.ly || -1, r * (o.litW === undefined ? 0.3 : o.litW), o.a, o.litA, o.soft ? Math.min(o.soft * r, 12) : 0);
    return pts;
  };
  /* a flame tongue standing on (x, y): half width w, height h, tip bent sideways by bend px */
  P.tongue = function (x, y, w, h, bend, seed, ph, n) {
    n = n || 9; const Lp = [], Rp = [];
    for (let i = 0; i <= n; i++) {
      const s = i / n;
      const prof = Math.pow(Math.sin(Math.PI * Math.min(1, 0.2 + s * 0.8)), 0.75) * (1 - s * 0.3);
      const wob = SE.noise2(s * 2.2 + seed * 3.7, ph - s * 1.6) - 0.5;
      const cx = x + bend * s * s + wob * w * 1.3 * s;
      const cy = y - h * s;
      const ww = w * prof * (1 + wob * 0.5);
      Lp.push([cx - ww, cy]); Rp.push([cx + ww, cy]);
    }
    return Lp.concat(Rp.reverse());
  };
  /* soft additive glow (for the emit layer) */
  P.glow = function (ctx, x, y, r, rgb, a, core) {
    if (a <= 0.002 || r < 0.5) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, css(rgb, a)); g.addColorStop(core || 0.16, css(rgb, a * 0.55)); g.addColorStop(0.45, css(rgb, a * 0.16)); g.addColorStop(1, css(rgb, 0));
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
  };
  /* elliptical glow (flattened on the ground, stretched along a beam) */
  P.glowE = function (ctx, x, y, rx, ry, rot, rgb, a) {
    if (a <= 0.002 || rx < 0.5 || ry < 0.2) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.scale(1, ry / rx);
    P.glow(ctx, 0, 0, rx, rgb, a); ctx.restore();
  };
  /* tapered stroke between two points */
  P.streak = function (ctx, x0, y0, x1, y1, w0, w1) {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    ctx.beginPath();
    ctx.moveTo(x0 + nx * w0 / 2, y0 + ny * w0 / 2); ctx.lineTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
    ctx.arc(x1, y1, Math.max(w1 / 2, 0.01), Math.atan2(ny, nx), Math.atan2(ny, nx) + Math.PI, true);
    ctx.lineTo(x0 - nx * w0 / 2, y0 - ny * w0 / 2);
    ctx.arc(x0, y0, Math.max(w0 / 2, 0.01), Math.atan2(-ny, -nx), Math.atan2(-ny, -nx) + Math.PI, true);
    ctx.closePath(); ctx.fill();
  };
  /* a jagged bolt (midpoint displacement) from a to b; returns the main path and branches */
  P.bolt = function (seed, a, b, gens, spread, branchP) {
    const r = SE.rng(seed);
    let pts = [a, b];
    for (let g = 0; g < gens; g++) {
      const out = [pts[0]];
      for (let i = 0; i < pts.length - 1; i++) {
        const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy);
        const off = (r() - 0.5) * l * spread;
        out.push([(p[0] + q[0]) / 2 - dy / l * off, (p[1] + q[1]) / 2 + dx / l * off]); out.push(q);
      }
      pts = out;
    }
    const branches = [];
    for (let i = 2; i < pts.length - 3; i++) if (r() < (branchP || 0.08)) {
      const p = pts[i], q = pts[Math.min(i + 3, pts.length - 1)];
      const ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + (r() < 0.5 ? -1 : 1) * (0.4 + r() * 0.6);
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]) * (0.12 + r() * 0.22) * (1 - i / pts.length);
      const sub = P.bolt(seed * 7 + i, p, [p[0] + Math.cos(ang) * L, p[1] + Math.sin(ang) * L], Math.max(2, gens - 2), spread * 1.1, 0).main;
      branches.push(sub);
    }
    return { main: pts, branches };
  };
  /* a disc on the ground at (x, z), radius r m -> screen ellipse [sx, sy, rx, ry, k] */
  P.groundEllipse = function (cam, x, z, r, y) {
    const q = cam.pk(x, y || 0, z), d = q[2];
    return [q[0], q[1], r * q[3], r * q[3] * clamp((cam.y - (y || 0)) / d, 0.04, 1), q[3]];
  };
  /* palette helpers */
  P.mixc = (a, b, t) => SE.mix(FX.rgb(a), FX.rgb(b), clamp(t, 0, 1));
  FX.P = P;

  /* ---------------- grades (palette transforms) ---------------- */
  const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  /* every palette colour moved toward a tinted, darker version of itself */
  FX.gradeEach = function (pal, fnLin, keep) {
    const out = {};
    for (const n in pal) {
      if (keep && keep.indexOf(n) >= 0) { out[n] = pal[n]; continue; }
      out[n] = SE.toSRGB(fnLin(SE.toLin(pal[n]), n));
    }
    return out;
  };
  /* night: k 0..1. Colours go dark blue; the sun's colours fade; rims turn to cool moonlight */
  FX.night = function (pal, k) {
    if (k <= 0) return pal;
    const out = FX.gradeEach(pal, (c, n) => {
      const l = lum(c), tgt = [l * 0.16, l * 0.22, l * 0.42];
      const kk = (n === 'fire') ? 0 : k;
      return [lerp(c[0], tgt[0], kk), lerp(c[1], tgt[1], kk), lerp(c[2], tgt[2], kk)];
    });
    if (pal.rim) out.rim = SE.mix(pal.rim, [0.55, 0.66, 0.86], k);
    if (pal.glow) out.glow = SE.mix(pal.glow, [0.10, 0.13, 0.22], k);
    return out;
  };
  /* overcast / rain: desaturate toward a cool grey, a little darker */
  FX.overcast = function (pal, k, dark, tint) {
    if (k <= 0) return pal;
    tint = tint || [0.62, 0.66, 0.76]; dark = dark === undefined ? 0.6 : dark;
    const out = FX.gradeEach(pal, (c, n) => {
      if (n === 'fire') return c;
      const l = lum(c), g = [l * tint[0] * 1.35 * dark, l * tint[1] * 1.35 * dark, l * tint[2] * 1.35 * dark];
      return [lerp(c[0], g[0], k), lerp(c[1], g[1], k), lerp(c[2], g[2], k)];
    });
    return out;
  };
  /* the grade's uniforms: hide the sun and its glow, more cloud cover, rougher water */
  FX.dimSun = function (U, st, k) {
    if (k <= 0) return;
    const k2 = (1 - k) * (1 - k);     // the disc goes faster than the light (no pale 'moon' left at night)
    const sc = (a, f) => (Array.isArray(a) ? a.map((v) => v * f) : a);
    // engine-v3: uSunVisG is the sun on the ground (it stays on when the sun is behind the camera);
    // it dims with the disc, as uSunVis did for the ground in the lab. Sets without a field skip it.
    if (U.uSunVis !== undefined) U.uSunVis *= k2;
    if (U.uSunVisG !== undefined) U.uSunVisG *= k2;
    U.uSunCol = sc(U.uSunCol, k2);
    if (U.uFlare !== undefined) U.uFlare *= 1 - k;
    U.uRayCol = sc(U.uRayCol, 1 - k);
    U.uGlow = sc(U.uGlow, 1 - 0.85 * k);
    st.rimA *= 1 - 0.6 * k;
    st.sunVis *= 1 - k; st.sunK *= 1 - k;
  };

  SE.FX = FX;
  window.FX = FX;
})(window.SE);
