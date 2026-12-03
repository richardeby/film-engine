/* ============================================================================
   SET: shore-dawn  -  a beach at dawn.
   ----------------------------------------------------------------------------
   Ported unchanged from engine v2 (film.js + shaders.js): the same sky, clouds,
   far hills, sea, wet and dry sand, stilt houses, reeds, boats, posts, birds and
   grass tufts, and the same dawn palette and grade, so the v2 tests render the
   same pixels. Parameters (scene spec: set: { name: 'shore-dawn', ... }):
     z0        shoreline z (metres from the origin; the sea is beyond it)
     headX     x of the grassy headland on the right
     palU      moment in the dawn palette, 0 (earliest) .. 1 (latest)
     sunS      sun azimuth as x/z slope (negative = left of +z)
     sunElev   sun elevation (radians); shadowElev  elevation used for cast shadows
     houses, reeds, birds, posts, boats, tufts   switch dressing on/off
     tuftN, tuftX0, tuftX1, tuftZ0, tuftZ1, tuftAvoid(x, z)   grass tufts in the foreground
     rings(sceneT) -> 16 floats   ripple rings on the water (also accepted at spec.rings)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;

  /* -------- light: the dawn palette, sampled at one moment -------- */
  const PAL = SE.Palette([
    { u: 0.0, c: {
      zenith: '#1c244c', upper: '#463f7c', low: '#a8708a', lowSun: '#e8925e', horizon: '#cf9088', horizonSun: '#ffb070',
      glow: '#ff8a48', sun: '#ff5a1e', cloudLit: '#cf6f86', cloudShade: '#5a4470', cloudRim: '#ffbd84',
      mist: '#bb93aa', mistSun: '#ffbb8a', waterDeep: '#172040', waterShallow: '#463e4c', sandWet: '#3a3244',
      amb: '#5e587c', sunG: '#ff7a40', rim: '#ffae6a', veil: '#34305e',
      wood: '#2a2230', woodLit: '#7a4c3c', thatch: '#382a2a', thatchLit: '#9c6a46', wall: '#352c38', wallLit: '#6e4c40',
      reed: '#26222c', reedLit: '#8a6040', smoke: '#5e5672', smokeSun: '#f0a878', fire: '#ff8a30' } },
    { u: 0.5, c: {
      zenith: '#24305c', upper: '#56528c', low: '#bc8290', lowSun: '#f4a46a', horizon: '#dda292', horizonSun: '#ffc27e',
      glow: '#ff9a52', sun: '#ff7a2c', cloudLit: '#de8590', cloudShade: '#644e7a', cloudRim: '#ffca90',
      mist: '#c8a2b2', mistSun: '#ffc898', waterDeep: '#1c2a4c', waterShallow: '#504654', sandWet: '#40384a',
      amb: '#6a6488', sunG: '#ff8a4c', rim: '#ffbc78', veil: '#3a3866',
      wood: '#2e2634', woodLit: '#8a5a42', thatch: '#3e2e2c', thatchLit: '#b07a50', wall: '#3a3040', wallLit: '#7a5646',
      reed: '#2a2630', reedLit: '#9a7046', smoke: '#665e7a', smokeSun: '#f4b484', fire: '#ff9234' } },
    { u: 1.0, c: {
      zenith: '#2e3e70', upper: '#66689e', low: '#cc9696', lowSun: '#f9b47a', horizon: '#e8b49e', horizonSun: '#ffd090',
      glow: '#ffa85e', sun: '#ff9a40', cloudLit: '#eaa096', cloudShade: '#6e5a86', cloudRim: '#ffd6a0',
      mist: '#d4b2ba', mistSun: '#ffd6a8', waterDeep: '#22325a', waterShallow: '#5a5058', sandWet: '#483e50',
      amb: '#787096', sunG: '#ff9a58', rim: '#ffcc8a', veil: '#42406e',
      wood: '#342a38', woodLit: '#9a6648', thatch: '#44322e', thatchLit: '#c48a58', wall: '#40343f', wallLit: '#8a604c',
      reed: '#2e2a32', reedLit: '#aa804c', smoke: '#706884', smokeSun: '#f8c294', fire: '#ff9a38' } },
  ]);
  const HILL_COL = ['#4a4670', '#524c7a', '#6a6494', '#807aa8'].map((h) => SE.toLin(SE.hex(h)));
  const HILLS = [
    [1900, 6, 34, 1.3, 0.10, 0.78, 0.10, 1 / 320, 0.42],
    [2600, 12, 70, 5.1, -0.95, -0.27, 0.14, 1 / 420, 0.48],
    [7200, 50, 240, 9.7, -1.0, -0.33, 0.18, 1 / 1500, 0.62],
    [15000, 160, 560, 3.3, 0.06, 1.0, 0.22, 1 / 3200, 0.72],
  ];
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  /* -------- the shore: a beach with the water behind; same functions in JS and GLSL -------- */
  function shoreHook(s) {
    return `
float shoreZ(float x){ return ${s.z0.toFixed(3)} + 0.55*sin(0.23*x + 0.9) + 0.30*sin(0.61*x + 2.3); }
float headX(float z){ return ${s.headX.toFixed(3)} + 0.20*(z - 12.0) + 0.7*sin(z*0.08 + 1.0); }
float landSDF(vec2 P){
  float lap = 0.07*sin(uTime*1.15 + P.x*0.37) + 0.04*sin(uTime*0.71 - P.x*0.9 + 1.0);
  float a = shoreZ(P.x) - P.y + lap;
  float b = (P.x - headX(P.y))*0.98 + lap;
  b = min(b, (150.0 - P.y)*0.35);
  return max(a, b);
}
vec3 landAlbedo(vec2 P, float sdf){
  float n = fbm3(P*vec2(0.35, 0.9));
  float n2 = vnoise(P*vec2(2.0, 5.0));
  vec3 sand = mix(vec3(0.40, 0.32, 0.29), vec3(0.54, 0.44, 0.38), n)*(0.93 + 0.14*n2);
  float grass = smoothstep(2.0, 5.5, P.x - headX(P.y))*step(15.0, P.y);
  vec3 gr = mix(vec3(0.10, 0.12, 0.08), vec3(0.19, 0.20, 0.12), n);
  return mix(sand, gr, grass);
}`;
  }
  const shoreZOf = (s) => (x) => s.z0 + 0.55 * Math.sin(0.23 * x + 0.9) + 0.30 * Math.sin(0.61 * x + 2.3);
  const headXOf = (s) => (z) => s.headX + 0.20 * (z - 12.0) + 0.7 * Math.sin(z * 0.08 + 1.0);

  /* ======================================================================
     SET DRESSING (ported from the original beach film; billboards use cardAt so
     they hold up when the camera turns)
     ==================================================================== */
  function makeReeds(r, n, area, opts) {
    const out = [], clumps = [];
    const nc = opts.clumps || Math.max(3, Math.round(n / 9));
    for (let i = 0; i < nc; i++) {
      let x, z;
      for (let tries = 0; tries < 30; tries++) { x = lerp(area.x0, area.x1, r()); z = lerp(area.z0, area.z1, Math.pow(r(), area.zPow || 1)); if (!area.accept || area.accept(x, z, r)) break; }
      clumps.push([x, z, lerp(0.25, 0.9, r()), lerp(0.7, 1.15, r())]);
    }
    for (let i = 0; i < n; i++) {
      const c = clumps[Math.floor(r() * nc)];
      const ang = r() * TAU, rad = c[2] * Math.sqrt(r());
      const x = c[0] + Math.cos(ang) * rad, z = c[1] + Math.sin(ang) * rad * 0.8;
      const h = lerp(opts.h0, opts.h1, Math.pow(r(), 0.8)) * c[3] * (1 - 0.35 * rad / c[2]);
      out.push({ x, z, h, lean: (r() - 0.5) * opts.lean * h, ph: r() * TAU, flex: lerp(0.6, 1.2, r()), tone: r(), plume: r() < opts.plume, leaf: r() < opts.leaf ? (r() - 0.5) : null, w: opts.w * lerp(0.8, 1.25, r()) });
    }
    return out;
  }
  function drawReed(ctx, cam, rd, t, st, mirror, colBase, colLit) {
    cam.cardAt(ctx, rd.x, rd.z, mirror);
    const wnd = st.windAt(rd.x, rd.z, t);
    const bend = rd.lean - wnd * rd.flex * rd.h * 0.16 + 0.025 * rd.h * Math.sin(t * 2.1 + rd.ph) * (0.4 + wnd);
    const x = rd.x, h = rd.h, tipX = x + bend, tipY = h - Math.abs(bend) * 0.25;
    const pts = Paint.qpts(x, -0.05, x + bend * 0.25, h * 0.55, tipX, tipY, 6);
    const hz = st.hazeK(rd.x, rd.z);
    const base = mix(colBase, st.hazeColXZ(rd.x, rd.z), hz * 0.9);
    ctx.fillStyle = css(mix(base, colLit, rd.tone * 0.25));
    Paint.taper(ctx, pts, rd.w, rd.w * 0.22);
    if (rd.leaf !== null) {
      const ly = h * (0.35 + Math.abs(rd.leaf) * 0.3), lx = x + bend * 0.1, s = rd.leaf > 0 ? 1 : -1;
      Paint.taper(ctx, Paint.qpts(lx, ly, lx + s * h * 0.16 + bend * 0.3, ly + h * 0.13, lx + s * h * 0.30 + bend * 0.6, ly - h * 0.02, 5), rd.w * 1.15, rd.w * 0.08);
    }
    const ra = st.rimA * 0.9;
    if (rd.plume) {
      const ang = Math.atan2(tipY - pts[4][1], tipX - pts[4][0]) + Math.PI * 0.62 + wnd * 0.5, L = h * 0.075;
      ctx.fillStyle = css(mix(mix(colBase, colLit, 0.55), st.hazeColXZ(rd.x, rd.z), hz * 0.6));
      ctx.beginPath(); ctx.ellipse(tipX + Math.cos(ang) * L * 0.5, tipY + Math.sin(ang) * L * 0.5, L * 0.6, L * 0.2, ang, 0, TAU); ctx.fill();
      ctx.globalAlpha = ra * 0.65; ctx.fillStyle = css(st.pal.rim);
      ctx.beginPath(); ctx.ellipse(tipX + Math.cos(ang) * L * 0.42, tipY + Math.sin(ang) * L * 0.42 + L * 0.06, L * 0.45, L * 0.07, ang, 0, TAU); ctx.fill();
      ctx.globalAlpha = 1;
    } else { ctx.globalAlpha = ra * 0.55; ctx.fillStyle = css(st.pal.rim); Paint.taper(ctx, pts.slice(3), rd.w * 0.35, rd.w * 0.12); ctx.globalAlpha = 1; }
  }
  function buildHouse(spec, seed) {
    const r = SE.rng(seed), strokes = [], walls = [];
    for (let i = 0; i < 90; i++) strokes.push({ z: r(), a: r() * 0.25, b: 0.7 + r() * 0.32, tone: r(), w: 0.6 + r() * 0.9 });
    for (let i = 0; i < 18; i++) walls.push({ u: (i + 0.25 + r() * 0.5) / 18, tone: r() });
    return Object.assign({ strokes, walls, glowPh: r() * 10 }, spec);
  }
  function drawHouse(ctx, cam, h, t, st, mirror) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const P = (x, y, z) => cam.p(x, y, z, mirror);
    const poly = (pts) => { Paint.poly(ctx, pts.map((q) => P(q[0], q[1], q[2]))); };
    const hz = st.hazeK(h.x, h.z), hc = st.hazeColXZ(h.x, h.z);
    const C = (c, a) => css(mix(c, hc, hz), a);
    const pal = st.pal, sv = st.sunVis;
    const x0 = h.x - h.w / 2, x1 = h.x + h.w / 2, z0 = h.z, z1 = h.z + h.d;
    const yb = h.ys, yw = yb + h.hw, yr = yw + h.hr;
    const ov = 0.5, ovf = 0.4, ed = 0.38;
    const kpx = cam.pxPerMXZ(h.x, z0);
    if (yb > 0.25) {
      ctx.fillStyle = C(pal.wood);
      for (const sz of [z1 - 0.25, z0 + 0.25]) for (const sx of [x0 + 0.18, h.x, x1 - 0.18]) { poly([[sx - 0.07, -0.25, sz], [sx + 0.07, -0.25, sz], [sx + 0.06, yb, sz], [sx - 0.06, yb, sz]]); ctx.fill(); }
    }
    ctx.fillStyle = C(mix(pal.wood, pal.woodLit, 0.15 * sv));
    poly([[x0 - 0.3, yb - 0.2, z0 - 0.12], [x1 + 0.3, yb - 0.2, z0 - 0.12], [x1 + 0.3, yb + 0.02, z0 - 0.12], [x0 - 0.3, yb + 0.02, z0 - 0.12]]); ctx.fill();
    ctx.fillStyle = C(mix(pal.wall, pal.wallLit, 0.42 * sv));
    poly([[x0, yb, z0], [x0, yw, z0], [x0, yw, z1], [x0, yb, z1]]); ctx.fill();
    ctx.fillStyle = C(pal.wall);
    poly([[x0, yb, z0], [x1, yb, z0], [x1, yw, z0], [h.x, yr, z0], [x0, yw, z0]]); ctx.fill();
    ctx.lineWidth = Math.max(0.6, 0.035 * kpx);
    for (const wl of h.walls) {
      const x = lerp(x0, x1, wl.u), top = yw + h.hr * (1 - Math.abs(x - h.x) / (h.w / 2));
      ctx.strokeStyle = C(mix(pal.wall, wl.tone > 0.5 ? pal.wallLit : pal.wood, 0.35), 0.55);
      const p0 = P(x, yb, z0), p1 = P(x, top - 0.05, z0); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    }
    const dw = 0.42, dh = 1.45;
    ctx.fillStyle = C('#1a1420');
    poly([[h.x - dw, yb + 0.02, z0], [h.x + dw, yb + 0.02, z0], [h.x + dw, yb + dh, z0], [h.x - dw, yb + dh, z0]]); ctx.fill();
    if (h.glow) {
      const fl = 0.85 + 0.15 * Math.sin(t * 7.1 + h.glowPh) * Math.sin(t * 3.3 + h.glowPh * 2);
      const c = P(h.x, yb + 0.5, z0), rr = 0.9 * kpx;
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], rr);
      g.addColorStop(0, C(pal.fire, 0.75 * fl)); g.addColorStop(0.5, C(pal.fire, 0.28 * fl)); g.addColorStop(1, C(pal.fire, 0));
      ctx.save(); poly([[h.x - dw, yb + 0.02, z0], [h.x + dw, yb + 0.02, z0], [h.x + dw, yb + dh, z0], [h.x - dw, yb + dh, z0]]); ctx.clip();
      ctx.fillStyle = g; ctx.fillRect(c[0] - rr, c[1] - rr, rr * 2, rr * 2); ctx.restore();
    }
    const eL = [x0 - ov, yw - ed], eR = [x1 + ov, yw - ed], rg = [h.x, yr + 0.12];
    ctx.fillStyle = C(mix(pal.thatch, pal.thatchLit, 0.38 * sv));
    poly([[eL[0], eL[1], z0 - ovf], [rg[0], rg[1], z0 - ovf], [rg[0], rg[1], z1 + ovf], [eL[0], eL[1], z1 + ovf]]); ctx.fill();
    for (const s of h.strokes) {
      const zz = lerp(z0 - ovf, z1 + ovf, s.z);
      const pa = P(lerp(rg[0], eL[0], s.a), lerp(rg[1], eL[1], s.a), zz), pb = P(lerp(rg[0], eL[0], s.b), lerp(rg[1], eL[1], s.b), zz + 0.05);
      ctx.strokeStyle = C(mix(pal.thatch, pal.thatchLit, s.tone * (0.3 + 0.6 * sv)), 0.6);
      ctx.lineWidth = Math.max(0.5, 0.03 * cam.pxPerMXZ(h.x, zz) * s.w);
      ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
    }
    const th = 0.24;
    ctx.fillStyle = C(mix(pal.thatch, pal.wood, 0.3));
    poly([[eL[0], eL[1], z0 - ovf], [rg[0], rg[1], z0 - ovf], [eR[0], eR[1], z0 - ovf], [eR[0], eR[1] - th, z0 - ovf], [rg[0], rg[1] - th * 1.3, z0 - ovf], [eL[0], eL[1] - th, z0 - ovf]]); ctx.fill();
    const ra = st.rimA * (1 - hz * 0.5);
    ctx.strokeStyle = C(pal.rim, ra); ctx.lineWidth = Math.max(0.8, 0.05 * kpx);
    let p0 = P(rg[0], rg[1], z0 - ovf), p1 = P(rg[0], rg[1], z1 + ovf);
    ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
    p0 = P(eL[0], eL[1], z1 + ovf); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p0[0], p0[1]); ctx.stroke();
  }
  function canoePath(c, len, hgt, up) {
    c.beginPath(); c.moveTo(-len / 2, hgt * (1.0 + up));
    c.quadraticCurveTo(-len * 0.44, -hgt * 0.1, -len * 0.22, -hgt * 0.25); c.lineTo(len * 0.25, -hgt * 0.25);
    c.quadraticCurveTo(len * 0.46, -hgt * 0.1, len / 2, hgt * (0.9 + up * 0.6)); c.quadraticCurveTo(len * 0.35, hgt * 0.72, 0, hgt * 0.75);
    c.quadraticCurveTo(-len * 0.35, hgt * 0.72, -len / 2, hgt * (1.0 + up)); c.closePath();
  }
  function drawBoat(ctx, cam, b, t, st, mirror) {
    cam.cardAt(ctx, b.x, b.z, mirror);
    const bob = 0.025 * Math.sin(t * 1.25 + b.ph) + 0.012 * Math.sin(t * 2.3 + b.ph * 2), roll = 0.018 * Math.sin(t * 1.05 + b.ph);
    ctx.translate(b.x, bob); ctx.rotate(roll);
    const hz = st.hazeK(b.x, b.z), hc = st.hazeColXZ(b.x, b.z), Lt = st.lightAt(b.x, 0.3, b.z);
    const ox = Lt.lx * 0.03, oy = Lt.ly * 0.03, ra = st.rimA * Lt.prox * (1 - hz * 0.6);
    ctx.fillStyle = css(mix(SE.scale(st.pal.wood, 0.6), hc, hz));
    ctx.beginPath(); ctx.ellipse(0, b.h * 0.7, b.len * 0.4, b.h * 0.18, 0, 0, TAU); ctx.fill();
    Paint.rim(ctx, (c) => canoePath(c, b.len, b.h, 0.4), css(mix(st.pal.wood, hc, hz)), css(mix(st.pal.rim, hc, hz * 0.5)), ox, oy, ra);
  }
  function drawPost(ctx, cam, p, t, st, mirror) {
    cam.cardAt(ctx, p.x, p.z, mirror);
    const hz = st.hazeK(p.x, p.z), hc = st.hazeColXZ(p.x, p.z), Lt = st.lightAt(p.x, p.h * 0.6, p.z);
    Paint.rim(ctx, (c) => { c.beginPath(); c.moveTo(p.x - p.w, -0.2); c.lineTo(p.x - p.w * 0.8 + p.tilt, p.h); c.lineTo(p.x + p.w * 0.7 + p.tilt, p.h + 0.03); c.lineTo(p.x + p.w, -0.2); c.closePath(); },
      css(mix(st.pal.wood, hc, hz)), css(st.pal.rim), Lt.lx * 0.022, Lt.ly * 0.022, st.rimA * Lt.prox * (1 - hz * 0.5));
  }
  function birdAt(ctx, x, y, span, flap, col) {
    const s = span / 2, tipY = flap * s * 0.55, midY = flap * s * 0.2;
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-s + x, y + tipY);
    ctx.quadraticCurveTo(x - s * 0.45, y + midY + s * 0.10, x - s * 0.07, y); ctx.lineTo(x + s * 0.07, y);
    ctx.quadraticCurveTo(x + s * 0.45, y + midY + s * 0.10, x + s, y + tipY); ctx.quadraticCurveTo(x + s * 0.45, y + midY - s * 0.02, x, y - s * 0.11);
    ctx.quadraticCurveTo(x - s * 0.45, y + midY - s * 0.02, x - s, y + tipY); ctx.fill();
  }
  function drawFlock(ctx, cam, fl, t, st, mirror, dur) {
    const xc = lerp(fl.x0, fl.x1, t / dur);
    cam.cardAt(ctx, xc, fl.z, mirror);
    const hz = st.hazeK(xc, fl.z);
    for (const b of fl.birds) {
      const x = lerp(fl.x0, fl.x1, t / dur) + b.dx + 0.6 * Math.sin(t * 0.4 + b.ph), y = fl.y + b.dy + 0.4 * Math.sin(t * 0.6 + b.ph * 2);
      const glide = smooth(0.25, 0.6, SE.noise1(t * 0.35 + b.ph * 3));
      const flap = Math.sin(t * TAU * fl.hz + b.ph) * (1 - glide * 0.85) + glide * 0.15;
      birdAt(ctx, x, y, fl.span * b.s, flap, css(mix(SE.scale(st.pal.veil, 0.75), st.hazeColXZ(x, fl.z), hz * 0.55)));
    }
  }
  /* beach grass tuft (billboard) */
  function drawTuft(ctx, cam, tf, t, st) {
    cam.cardAt(ctx, tf.x, tf.z, false);
    if (tf.y) ctx.translate(0, tf.y);
    const wnd = st.windAt(tf.x, tf.z, t);
    ctx.fillStyle = css(mix(st.shade('#5a5a3a'), st.pal.reed, 0.4));
    for (const b of tf.blades) { const bend = b.lean - wnd * 0.12 * b.h + 0.02 * Math.sin(t * 2.6 + b.ph) * b.h; Paint.taper(ctx, Paint.qpts(tf.x + b.dx, 0, tf.x + b.dx + bend * 0.3, b.h * 0.5, tf.x + b.dx + bend, b.h, 4), 0.022, 0.004); }
    ctx.globalAlpha = st.rimA * 0.6; ctx.fillStyle = css(st.pal.rim);
    for (const b of tf.blades) { const bend = b.lean - wnd * 0.12 * b.h + 0.02 * Math.sin(t * 2.6 + b.ph) * b.h; Paint.taper(ctx, Paint.qpts(tf.x + b.dx + bend * 0.5, b.h * 0.6, tf.x + b.dx + bend * 0.75, b.h * 0.8, tf.x + b.dx + bend, b.h, 3), 0.008, 0.002); }
    ctx.globalAlpha = 1;
  }

  /* -------- the world shader: sky, cloud decks, far hills, sea, sand (moved from engine/shaders.js) -------- */
  /* legacy = the original beach film (not in this repo), which supplies only uSunVis (its ground keeps using it) */
  const WORLD = (hook, legacy) => `
#define SET_FX_GROUND 1
uniform float uSunVisG;   // the sun on the ground: unlike uSunVis (disc, glare) it stays on when the sun is behind the camera
uniform vec3 uZenith, uUpper, uLow, uLowSun, uHorizon, uHorizonSun, uGlow;
uniform vec3 uCloudLit, uCloudShade, uCloudRim;
uniform vec4 uCloudA, uCloudB;
uniform vec2 uWind;
uniform vec4 uHill[4]; uniform vec4 uHillR[4]; uniform vec3 uHillCol[4]; uniform float uHillHaze[4];
uniform vec3 uMistCol, uMistSun; uniform float uMist;
uniform vec3 uWaterDeep, uWaterShallow;
uniform vec3 uSandWet, uAmbGround, uSunGround;
uniform vec2 uGust;
uniform vec4 uRings[4];
uniform float uRough;

${hook}

/* ---------------- sky ---------------- */
vec3 skyGrad(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5*dot(dh, sh), 0.0, 1.0);   // pow(<0) is NaN: looking straight away from the sun blacked out a column (bloom spread it)
  vec3 hor = mix(uHorizon, uHorizonSun, pow(az, 12.0));
  vec3 low = mix(uLow, uLowSun, pow(az, 6.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.075, e));
  c = mix(c, uUpper, smoothstep(0.05, 0.40, e));
  c = mix(c, uZenith, smoothstep(0.32, 0.95, e));
  return c;
}
vec3 sunGlow(vec3 d){
  float m = max(dot(d, uSunDir), 0.0);
  // horizontally stretched glow hugging the horizon
  float flat_ = exp(-abs(d.y - uSunDir.y)*38.0) * pow(m, 18.0);
  return uGlow * (0.22*pow(m, 6.0) + 0.55*pow(m, 60.0) + 1.5*pow(m, 700.0) + 0.55*flat_);
}
float sunDisc(vec3 d){
  float az = atan(d.x, d.z) - atan(uSunDir.x, uSunDir.z);
  float el = (asin(clamp(d.y, -1.0, 1.0)) - asin(clamp(uSunDir.y, -1.0, 1.0))) / 0.88;
  float r = length(vec2(az, el)) / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return (1.0 - smoothstep(1.0 - aa, 1.0 + aa, r)) * (1.0 - 0.28*r*r);
}
/* a perspective cloud deck at height P.x, feature size P.y, coverage P.z, stretch P.w */
vec4 cloudDeck(vec3 d, vec4 P, float seed, float bandDist, float bandGain, float stretch){
  if (d.y < 0.003) return vec4(0.0);
  float t = P.x / d.y;
  vec2 pl = d.xz * t + uCam.xz;
  vec2 q = pl / P.y; q.x /= stretch;
  q += uWind * uTime / P.y + seed;
  vec2 w = vec2(fbm3(q*0.55 + 1.7), fbm3(q*0.55 + 9.2)) - 0.5;
  vec2 qq = q + 1.1*w;
  float n = fbm5(qq);
  float cov = P.z;
  if (bandDist > 0.0) cov -= bandGain * exp(-pow((t - bandDist)/(0.42*bandDist), 2.0));
  float dens = smoothstep(cov, cov + 0.10, n);
  if (dens <= 0.0) return vec4(0.0);
  vec2 sd = normalize(uSunDir.xz); sd.x /= stretch;
  float n2 = fbm5(qq + normalize(sd) * 0.10);
  float lit = clamp(0.52 + (n - n2) * 7.5, 0.0, 1.0);
  lit = smoothstep(0.22, 0.78, lit);                  // gouache: two tones with a soft seam
  float m = max(dot(d, uSunDir), 0.0);
  float prox = pow(m, 10.0);
  vec3 front = mix(uCloudShade, uCloudLit, lit);
  vec3 back  = mix(uCloudRim * 2.2, uCloudShade * 0.85, smoothstep(0.0, 0.75, dens));
  vec3 col = mix(front, back, prox);
  col += uCloudRim * (1.0 - dens) * 0.9 * pow(m, 4.0) * uSunVis;   // silver lining on thin edges
  col *= 0.95 + 0.10 * vnoise(qq * vec2(5.0, 15.0));                // brush streaks
  float haze = 1.0 - exp(-t / 26000.0);
  col = mix(col, skyGrad(d) + sunGlow(d)*0.6, haze * 0.8);
  float a = dens * (1.0 - smoothstep(0.5, 0.95, haze)) * smoothstep(0.006, 0.045, d.y);
  return vec4(col, a);
}
vec3 skyCol(vec3 d, out float raySrc){
  vec3 c = skyGrad(d) + sunGlow(d) * 0.75;
  vec3 sunL = uSunCol * sunDisc(d) + sunGlow(d) * 0.25;
  float vis = 1.0;
  vec4 a = cloudDeck(d, uCloudA, 3.7, 0.0, 0.0, uCloudA.w);
  vec4 b = cloudDeck(d, uCloudB, 11.3, uCloudB.w, 0.22, 1.7);
  c += sunL;
  c = mix(c, a.rgb, a.a); vis *= 1.0 - a.a;
  c = mix(c, b.rgb, b.a); vis *= 1.0 - b.a;
  // light-shaft source: the bright sky around the sun, gated by the clouds
  raySrc = (dot(sunL, vec3(0.3, 0.5, 0.2)) * 0.35 + smoothstep(0.55, 1.0, pow(max(dot(d, uSunDir), 0.0), 60.0)) * 0.8 + pow(max(dot(d, uSunDir), 0.0), 8.0) * 0.25) * vis;
  return c;
}
vec3 skyColR(vec3 d){ float r; return skyCol(d, r); }

/* ---------------- far land layers ---------------- */
/* ray starts at height y0, depth d0 (along z), slopes s (x/z) and sl (y/z) */
vec4 hills(float s, float sl, float y0, float d0, float mirrorK){
  vec4 res = vec4(0.0);
  for (int i = 3; i >= 0; i--){
    vec4 L = uHill[i]; vec4 R = uHillR[i];
    if (L.x <= 0.0) continue;
    float Z = L.x;
    float env = smoothstep(R.x, R.x + R.z, s) * (1.0 - smoothstep(R.y - R.z, R.y, s));
    if (env <= 0.0) continue;
    float X = uCam.x + s * Z;
    float ridge = fbm1(X * R.w + L.w);
    float trees = (vnoise1(X * R.w * 26.0 + L.w) - 0.5) * 0.06 + (vnoise1(X * R.w * 70.0 + 3.0) - 0.5) * 0.03;
    float h = env * (L.y + L.z * (ridge + trees * step(Z, 9000.0)));
    float hy = y0 + sl * (Z - d0);                    // ray height at the layer
    if (hy <= 0.0 && mirrorK > 0.5) continue;
    float pxIn = (h - hy) / (Z - d0) * uF;            // pixels inside the ridge line
    float cov = clamp(pxIn * 0.8 + 0.5, 0.0, 1.0) * step(-0.5, hy) ;
    if (cov <= 0.0) continue;
    vec3 hz = skyGrad(normalize(vec3(s, 0.004, 1.0)));
    float fh = clamp(hy / max(h, 1e-3), 0.0, 1.0);
    vec3 c = mix(uHillCol[i], hz, uHillHaze[i]);
    c = mix(c, hz + uGlow*0.06, 0.55 * pow(1.0 - fh, 2.2));        // mist pooled at the base
    vec3 dir = normalize(vec3(s, h / Z, 1.0));
    float prox = pow(max(dot(dir, uSunDir), 0.0), 40.0);
    c += uGlow * exp(-max(pxIn, 0.0) / 1.6) * (0.15 + prox) * 0.5 * uSunVis;   // ridge rim light
    c *= 0.965 + 0.07 * vnoise(vec2(X * R.w * 9.0, hy * 0.08 + float(i) * 7.0));
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}

/* ---------------- water ---------------- */
float gLod(vec2 k, float fx, float fz){ return 1.0 - smoothstep(0.3, 1.1, abs(k.x)*fx + abs(k.y)*fz); }
void wave(inout vec2 g, inout float v, vec2 P, vec2 k, float A, float ph, float fx, float fz){
  float w = sqrt(9.81 * length(k));
  float l = gLod(k, fx, fz);
  vec2 sl = A * k * cos(dot(k, P) - w * uTime + ph);
  g += sl * l;
  v += dot(A*k, A*k) * 0.5 * (1.0 - l);
}
vec3 waterCol(vec3 d, vec3 dn, float D, vec2 P, float sdf, out float rays){
  rays = 0.0;
  float fx = D / uF, fz = D * D / (uF * uCam.y);
  vec2 g = vec2(0.0); float var = uRough * uRough;
  wave(g, var, P, vec2(0.05, 0.31), 0.030, 0.0, fx, fz);
  wave(g, var, P, vec2(-0.11, 0.47), 0.016, 1.3, fx, fz);
  wave(g, var, P, vec2(0.17, 0.83), 0.007, 2.1, fx, fz);
  wave(g, var, P, vec2(-0.31, 1.35), 0.0035, 4.2, fx, fz);
  wave(g, var, P, vec2(0.52, 2.20), 0.0016, 0.7, fx, fz);
  wave(g, var, P, vec2(-0.9, 3.4), 0.0008, 5.1, fx, fz);
  // cat's-paw patches of wind ripples + a travelling gust
  float cpatch = smoothstep(0.52, 0.86, fbm3(P * vec2(0.010, 0.026) + vec2(uTime * 0.035, uTime * 0.008) + 4.0));
  float gust = uGust.y * exp(-pow((P.x - uGust.x) / 14.0, 2.0)) * smoothstep(16.0, 40.0, P.y) * (1.0 - smoothstep(160.0, 320.0, P.y));
  float pw = clamp(cpatch * 0.8 + gust, 0.0, 1.4);
  vec3 rn = vnoised(P * vec2(1.9, 2.6) + vec2(0.0, uTime * 0.55)) * 0.5 + vnoised(P * vec2(3.7, 4.6) - vec2(uTime * 0.4, 0.0)) * 0.25;
  float rl = gLod(vec2(11.0, 15.0), fx, fz);
  g += rn.yz * 0.030 * pw * rl;
  var += (0.0016 * pw) * (1.0 - rl * 0.6);
  // ripple rings (fish, insects)
  for (int i = 0; i < 4; i++){
    vec4 R = uRings[i];
    float age = uTime - R.z;
    if (R.w <= 0.0 || age <= 0.0 || age > 7.0) continue;
    vec2 dv = P - R.xy; float r = length(dv) + 1e-4;
    float rad = 0.30 * age + 0.05; float wdt = 0.22 + 0.10 * age;
    float env = R.w * exp(-age * 0.45) * exp(-pow((r - rad) / wdt, 2.0));
    float k = 13.0;
    float dh = env * k * cos(k * (r - rad));
    g += dh * dv / r * gLod(vec2(k), fx, fz) * 0.01;
  }
  vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
  vec3 v = dn;
  vec3 r = reflect(v, n);
  r.y = max(r.y, 0.0015);
  float sigma = sqrt(var);
  // Fresnel (Schlick, slightly boosted for the painted look)
  float cosv = clamp(dot(-v, n), 0.0, 1.0);
  float fres = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
  // reflected sky + hills, two taps spread by roughness (vertical smear)
  float sp = sigma * 1.6;
  vec3 r1 = normalize(r + vec3(0.0, sp, 0.0)), r2 = normalize(vec3(r.x, max(r.y - sp*0.6, 0.0012), r.z));
  vec3 refl = (skyColR(r1) + skyColR(r2)) * 0.5;
  vec4 hl = r.z > 0.08 ? hills(r.x / r.z, r.y / r.z, 0.0, P.y - uCam.z, 1.0) : vec4(0.0);
  refl = mix(refl, hl.rgb, hl.a);
  // mirrored cards
  vec2 L0 = dirToUV(r);
  float blurPx = sigma * uF * 1.4;
  float lod = clamp(log2(max(blurPx * 0.5, 1.0)), 0.0, 5.0);
  vec2 dy = vec2(0.0, blurPx / uRes.y);
  vec4 m0 = textureLod(uRefl, L0, lod), m1 = textureLod(uRefl, L0 + dy, lod), m2 = textureLod(uRefl, L0 - dy*0.5, lod);
  vec4 mc = (m0 * 0.5 + m1 * 0.3 + m2 * 0.2);
  if (mc.a > 1e-4) refl = refl * (1.0 - mc.a) + s2l(mc.rgb / mc.a) * mc.a;
  // body colour: shallow sand bottom near shore, deep further out
  float depth = clamp(-sdf * 0.07, 0.0, 6.0);
  vec3 body = mix(uWaterShallow, uWaterDeep, smoothstep(0.0, 1.2, depth));
  vec3 col = mix(body * (1.0 - fres), refl * 0.88, fres);
  // sun glitter: Beckmann-like lobe on the resolved normal
  vec3 hv = normalize(uSunDir - v);
  vec2 hs = vec2(hv.x / hv.y - n.x / n.y, hv.z / hv.y - n.z / n.y);
  float s2 = var + pow(uSunRad * 0.5, 2.0);
  float Dm = exp(-dot(hs, hs) / (2.0 * s2)) / (6.2832 * s2);
  float spec = Dm * fres / (4.0 * max(cosv, 0.03));
  // sparkles that live in the column
  float sparkle = smoothstep(0.78, 0.98, vnoise(P * vec2(3.0, 1.2) + vec2(uTime * 0.9, -uTime * 0.6))) * rl;
  col += uSunCol * spec * (0.0016 + sparkle * 0.006) * uSunVis;
  // waterline glint
  col += uGlow * 0.12 * exp(-abs(sdf) * 9.0) * uSunVis;
  // effect lights: a little diffuse light on the water and their glints in it
  vec3 P3w = vec3(P.x, 0.0, P.y);
  col += body * fxLight(P3w, 1.0) * 0.5 + fxGlint(P3w, r, 90.0) * 0.9 * fres;
  rays = 0.0;
  return col;
}

/* ---------------- ground ---------------- */
vec3 groundCol(vec3 dn, float D, vec2 P, float sdf){
  vec3 alb = landAlbedo(P, sdf);
  // snow cover (effects): patchy at first, then a full blanket (drifts follow a low-frequency noise)
  float snowK = 0.0;
  if (uWx.y > 0.0){
    float drift = fbm3(P * vec2(0.45, 0.8) + 7.0);
    float sn = smoothstep(0.62, 0.48, drift + (1.0 - uWx.y) * 0.55 - 0.25);
    snowK = sn * clamp(uWx.y * 1.6, 0.0, 1.0);
    alb = mix(alb, vec3(1.25, 1.30, 1.48) * (0.92 + 0.12 * vnoise(P * 3.0)), snowK);
  }
  float sunK = clamp(uSunDir.y * 9.0 + 0.25, 0.0, 1.0) * ${legacy ? 'uSunVis' : 'uSunVisG'};
  // ambient sky + low sun; sand near the water picks up the bright sky and the glow
  float nearW = 1.0 - smoothstep(0.0, 7.0, sdf);
  vec3 col = alb * (uAmbGround * (0.55 + 0.5 * nearW) + uSunGround * sunK * (0.5 + 0.8 * nearW));
  // painted sand: ripple bands parallel to the shore, dry-brush streaks, pebbles
  float fz = D * D / (uF * uCam.y);
  float fade = 1.0 - smoothstep(0.08, 0.5, fz);
  vec3 rn = vnoised(P * vec2(1.3, 4.5));
  float band = sin(P.y * 5.5 + fbm3(P * vec2(0.6, 0.3)) * 9.0);
  float streak = vnoise(vec2(P.x * 0.8 + P.y * 0.3, P.y * 6.0)) - 0.5;
  col *= 1.0 + (band * 0.07 + streak * 0.20) * fade;
  float peb = smoothstep(0.84, 0.93, vnoise(P * 8.0 + 3.0)) * fade;
  col = mix(col, col * 0.5, peb * 0.6);
  // the foreground falls away into cool dusk (the sky behind the camera is still night-blue)
  col *= mix(0.40, 1.0, smoothstep(3.5, 11.5, D));
  col = mix(col, uZenith * 0.35, (1.0 - smoothstep(3.0, 9.5, D)) * 0.30);
  // wet band near the water: darker, glossy, mirror of the sky and the cards
  float wet = 1.0 - smoothstep(0.0, 2.2, sdf);
  // rain (effects): the whole beach darkens and turns glossy, with puddled patches that mirror more
  float rainWet = uWx.x * (0.55 + 0.45 * smoothstep(0.35, 0.65, fbm3(P * vec2(0.5, 1.1) + 3.0)));
  wet = max(wet, rainWet);
  vec3 P3 = vec3(P.x, 0.0, P.y);
  if (wet > 0.0){
    col = mix(col, uSandWet * (uAmbGround + uSunGround * sunK * 0.6), wet * 0.85);
    vec3 r = reflect(dn, normalize(vec3(rn.y * 0.02, 1.0, rn.z * 0.02)));
    r.y = max(r.y, 0.002);
    vec3 refl = skyColR(r);
    vec2 L0 = dirToUV(r);
    vec4 mc = textureLod(uRefl, L0, 2.5);
    if (mc.a > 1e-4) refl = refl * (1.0 - mc.a) + s2l(mc.rgb / mc.a) * mc.a;
    float cosv = clamp(-dn.y, 0.0, 1.0);
    float fres = 0.05 + 0.95 * pow(1.0 - cosv, 5.0);
    col = mix(col, refl, fres * wet * 0.85);
    col += fxGlint(P3, r, 40.0) * wet * 1.2;
  }
  // snow lit by the whole sky dome, not just the low ambient (it is the brightest thing in a winter dusk)
  col += snowK * (uUpper * 0.30 + uHorizon * 0.18) * (0.85 + 0.3 * vnoise(P * 0.8));
  // effect light (fire, flashes): a warm pool on the sand
  col += alb * fxLight(P3, 1.0) * 1.6;
  return col;
}


/* the set entry point (called by the core for every pixel) */
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  float s = d.x / max(d.z, 0.08), sl = d.y / max(d.z, 0.08);
  vec3 col; raySrc = 0.0; depth = 1e6;
  vec4 hl = d.z > 0.08 ? hills(s, sl, uCam.y, 0.0, 0.0) : vec4(0.0);
  if (dc.y >= 0.0){
    col = skyCol(dn, raySrc);
  } else {
    float D = uCam.y / (-dc.y);
    vec2 P = vec2(uCam.x + d.x * D, uCam.z + d.z * D);
    float sdf = landSDF(P);
    depth = D;
    // anti-aliased land/water edge (sdf in metres -> pixels)
    float pxPerM = uF * uCam.y / (D * D);
    float land = clamp(sdf * pxPerM * 1.0 + 0.5, 0.0, 1.0);
    float r0;
    vec3 wc = land < 1.0 ? waterCol(d, dn, D, P, sdf, r0) : vec3(0.0);
    vec3 gc = land > 0.0 ? groundCol(dn, D, P, sdf) : vec3(0.0);
    col = mix(wc, gc, land);
  }
  col = mix(col, hl.rgb, hl.a);
  raySrc *= 1.0 - hl.a;
  // low mist banks hugging the horizon (only over far water / sky / hills)
  {
    float pxB = -dc.y * uF;
    float band = exp(-pow((pxB - 4.0) / (pxB > 4.0 ? 20.0 : 11.0), 2.0));
    float X = uCam.x + atan(d.x, d.z) * 900.0;
    float n = fbm3(vec2(X * 0.0035 + uTime * 0.010, pxB * 0.045 + 2.0));
    float m = uMist * band * smoothstep(0.30, 0.78, n) * smoothstep(90.0, 260.0, depth);
    float pr = pow(max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 60.0);
    vec3 mc = mix(uMistCol, uMistSun, pr);
    col = mix(col, mc, clamp(m, 0.0, 0.8));
  }
  return col;
}
`;

  LIB.registerSet('shore-dawn', {
    label: 'Shore at dawn',
    about: 'The beach: sea and sky at dawn, stilt houses on the headland, reeds, boats, posts, birds, grass tufts.',
    params: { z0: 15.0, headX: 9.5, palU: 0.62, sunS: -0.155, sunElev: 0.028, shadowElev: 0.36, houses: true, reeds: true, birds: true, posts: true, boats: true, tufts: true },
    /* the original beach film (not in this repo) supplies its own land hook */
    legacyWorld: (hook) => WORLD(hook, true),
    /* [port-back 2] the beach's world shader for another set's land hook (sets/jungle-river uses it). Unlike
       legacyWorld its ground is lit by uSunVisG, which the set must supply and which stays on when the sun is
       behind the camera, so a reverse angle keeps its ground light. */
    world: (hook) => WORLD(hook, false),
    /* what the catalog shows: a wide establishing frame and a stage for 2-3 figures */
    catalog: {
      set: { z0: 15.0, palU: 0.62, tuftZ0: 3, tuftZ1: 11, tuftN: 30 },
      establish: { x: 0.0, y: 2.2, z: -4.0, yaw: 0.0, F: 900, py: 300 },
      stage: { x: -0.5, z: 9.0, cam: { x: -0.5, y: 1.5, z: 1.0, yaw: 0.0, F: 1150, py: 330 } },
      costumes: ['long-robe', 'work-vest', 'shawl-robe'],
    },
    create(set, spec) {
      const SUN_R = 0.0135;
      const headX = headXOf(set), shoreZ = shoreZOf(set);
      return {
        glsl: WORLD(shoreHook(set)),
        wind: () => [0.7, 0, 0.1],
        /* cast shadows fall away from the low sun, soft and faint; contact shadows under feet */
        shadow: {
          elev: set.shadowElev,
          dir: (() => { const sdl = Math.hypot(set.sunS, 1); return [-set.sunS / sdl, 0, -1 / sdl]; })(),
          alpha: (st) => 0.30 * (0.5 + 0.5 * st.sunK), blur: 1.6, contactAlpha: 0.55, contactBlur: 1.2,
        },
        build(W, r) {
          const headX = headXOf(set);
          W.dress.houses = [];
          if (set.houses) {
            const stilt = [[23, 3.8, 2.0, 2.1, 1.3, 4.0, true], [32, 4.4, 2.2, 2.4, 1.2, 4.5, false], [44, 3.6, 1.9, 2.0, 1.4, 4.0, true], [56, 4.2, 2.1, 2.3, 1.2, 4.2, false], [70, 3.8, 2.0, 2.1, 1.3, 4.0, false], [86, 4.0, 2.0, 2.2, 1.2, 4.0, true], [104, 3.6, 1.9, 2.0, 1.3, 4.0, false]];
            stilt.forEach((s, i) => W.dress.houses.push(buildHouse({ z: s[0] + set.z0 - 12.3, x: headX(s[0]) - s[1] / 2 - 0.4, w: s[1], hw: s[2], hr: s[3], ys: s[4], d: s[5], glow: s[6] }, 900 + i)));
            [[30, 4.0], [47, 3.8], [63, 4.2], [80, 3.6]].forEach((s, i) => W.dress.houses.push(buildHouse({ z: s[0] + set.z0 - 12.3, x: headX(s[0]) + s[1] / 2 + 2.6, w: s[1], hw: 2.0, hr: 2.3, ys: 0.45, d: 4.2, glow: i === 1 }, 950 + i)));
          }
          W.dress.reeds = set.reeds ? makeReeds(r, 220, { x0: -30, x1: -8, z0: set.z0 + 1.0, z1: set.z0 + 22, zPow: 1.6, accept: (x, z, rr) => rr() < 0.4 + 0.6 * smooth(-8, -12, x) }, { h0: 1.3, h1: 2.8, lean: 0.12, plume: 0.5, leaf: 0.3, w: 0.02, clumps: 22 })
            .concat(makeReeds(r, 90, { x0: 0, x1: 1, z0: set.z0 + 1.2, z1: set.z0 + 50, zPow: 1.4 }, { h0: 1.0, h1: 2.1, lean: 0.15, plume: 0.45, leaf: 0.3, w: 0.02, clumps: 12 }).map((rd) => Object.assign(rd, { x: headX(rd.z) - 0.6 + rd.x * 1.4 }))) : [];
          W.dress.posts = set.posts ? [{ x: -4.6, z: set.z0 + 2.3, h: 1.3, w: 0.07, tilt: 0.05 }, { x: 1.3, z: set.z0 + 2.1, h: 1.6, w: 0.08, tilt: -0.04 }, { x: 4.9, z: set.z0 + 5.9, h: 1.1, w: 0.07, tilt: 0.06 }] : [];
          W.dress.boats = set.boats ? [{ x: 3.4, z: set.z0 + 3.5, len: 2.5, h: 0.34, ph: 0.7 }, { x: headX(27) - 3.0, z: 27 + set.z0 - 12.3, len: 3.4, h: 0.34, ph: 2.1 }, { x: -12.0, z: 40, len: 3.6, h: 0.34, ph: 5.2 }] : [];
          W.dress.flocks = set.birds ? [
            { z: 180, y: 40, x0: 58, x1: -40, hz: 2.3, span: 1.9, birds: Array.from({ length: 9 }, (_, i) => ({ dx: i * 2.6 + (r() - 0.5) * 1.5, dy: -Math.abs(i - 3) * 1.2 + (r() - 0.5) * 1.5, ph: r() * TAU, s: lerp(0.85, 1.15, r()) })) },
            { z: 62, y: 9.5, x0: -30, x1: 6, hz: 1.7, span: 1.25, birds: [{ dx: 0, dy: 0, ph: 0.4, s: 1 }, { dx: -3.2, dy: 1.0, ph: 2.0, s: 0.92 }] }] : [];
          W.dress.tufts = [];
          if (set.tufts) {
            for (let i = 0; i < (set.tuftN || 40); i++) {
              const x = lerp(set.tuftX0 || -16, set.tuftX1 || 16, r()), z = lerp(set.tuftZ0 || 3, set.tuftZ1 || (set.z0 - 2.5), r());
              if (set.tuftAvoid && set.tuftAvoid(x, z)) continue;
              const blades = []; const nb = 5 + Math.floor(r() * 6);
              for (let j = 0; j < nb; j++) blades.push({ dx: (r() - 0.5) * 0.3, h: lerp(0.2, 0.6, r()), lean: (r() - 0.5) * 0.3, ph: r() * TAU });
              W.dress.tufts.push({ x, z, blades });
            }
          }
        },
        light(camera, info) {
          const t = info.t, sceneT = info.sceneT, shot = info.shot;
          /* info.grade: the scene's set.palFn and the effects' night / weather grades (identity without them) */
          const pal = info.grade ? info.grade(PAL(set.palU)) : PAL(set.palU);
          const elev = set.sunElev;
          const sunVis = clamp((elev + SUN_R) / (2 * SUN_R), 0, 1);
          const sl = Math.hypot(set.sunS, Math.tan(elev), 1);
          const sunDir = [set.sunS / sl, Math.tan(elev) / sl, 1 / sl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const windAt = (x, z, tt) => 0.32 + 0.10 * Math.sin(tt * 0.9 + x * 0.15 + z * 0.05) + 0.14 * (SE.noise1(tt * 0.55 + x * 0.06 + z * 0.04) - 0.5);
          const sunK = clamp(sunDir[1] * 9 + 0.25, 0, 1) * sunVis;
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev, sunVis, sunK, sunXY, sunDir, windAt, sceneT, shot, filmT: t, rimA: lerp(0.45, 1.0, sunVis), shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.10);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.6 + 0.4 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 12, 0) / 240);
          st.hazeColXZ = (x, z) => {
            const ang = Math.atan2(x - camera.x, z - camera.z) - Math.atan2(set.sunS, 1);
            const az = 0.5 + 0.5 * Math.cos(ang);
            return mix(mix(pal.horizon, pal.horizonSun, Math.pow(az, 12)), pal.low, 0.25);
          };
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 24), uSunVis: behind ? 0 : sunVis, uSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uZenith: lin(pal.zenith), uUpper: lin(pal.upper), uLow: lin(pal.low), uLowSun: lin(pal.lowSun),
            uHorizon: lin(pal.horizon), uHorizonSun: lin(pal.horizonSun, 1.12), uGlow: lin(pal.glow, 1.2),
            uCloudLit: lin(pal.cloudLit), uCloudShade: lin(pal.cloudShade), uCloudRim: lin(pal.cloudRim),
            uCloudA: [2600, 1500, 0.50, 2.4], uCloudB: [1100, 760, 0.70, 9500], uWind: [6.0, 1.5],
            uHill: [].concat(...HILLS.map((h) => h.slice(0, 4))), uHillR: [].concat(...HILLS.map((h) => h.slice(4, 8))),
            uHillCol: [].concat(...HILL_COL), uHillHaze: HILLS.map((h) => h[8]),
            uMistCol: lin(pal.mist), uMistSun: lin(pal.mistSun, 1.2), uMist: 0.55,
            uWaterDeep: lin(pal.waterDeep), uWaterShallow: lin(pal.waterShallow),
            uSandWet: lin(pal.sandWet), uAmbGround: lin(pal.amb, 1.35), uSunGround: lin(pal.sunG, 0.55),
            uGust: [0, 0], uRough: 0.010,
            uRings: ((set.rings || spec.rings) ? (set.rings || spec.rings)(sceneT) : [-6.0, 30.0, 2.4, 1.0, 4.6, 19.0, 8.6, 0.9, -1.8, 44.0, 13.2, 1.2, 9.0, 70.0, 5.0, 1.0]),
            uBloomThresh: 1.1, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: lin(pal.glow, 0.2 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.30, uSat: 1.04, uVignette: 0.32, uFlare: behind ? 0 : 0.10, uFlareCol: lin('#ffb070'),
            uShadowTint: [0.86, 0.88, 1.10], uHighTint: [1.05, 1.0, 0.90],
          };
          return st;
        },
        /* things standing in or over the water: drawn on the mid layer and mirrored in the sea */
        mid(add, st, cam, W) {
          const sceneT = st.sceneT;
          for (const fl of W.dress.flocks) add(lerp(fl.x0, fl.x1, sceneT / spec.duration), fl.z, (c, m) => drawFlock(c, cam, fl, sceneT, st, m, spec.duration));
          for (const h of W.dress.houses) add(h.x, h.z + h.d * 0.5, (c, m) => drawHouse(c, cam, h, sceneT, st, m));
          for (const b of W.dress.boats) add(b.x, b.z, (c, m) => drawBoat(c, cam, b, sceneT, st, m));
          for (const p of W.dress.posts) add(p.x, p.z, (c, m) => drawPost(c, cam, p, sceneT, st, m));
          for (const rd of W.dress.reeds) add(rd.x, rd.z, (c, m) => drawReed(c, cam, rd, sceneT, st, m, st.pal.reed, st.pal.reedLit));
        },
        /* things on the sand, depth-sorted with the figures */
        near(add, st, cam, W) {
          for (const tf of W.dress.tufts) add(tf.x, tf.z, (c) => drawTuft(c, cam, tf, st.sceneT, st), 1);
        },
      };
    },
  });
})();
