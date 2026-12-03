/* ============================================================================
   SET: jungle-river  -  a muddy jungle river at dawn: the far bank a wall of layered
   jungle in silhouette with a gap where the low sun comes through the mist, the
   near bank of mud and roots, big leaves and fronds in front, hanging vines, a
   wooden jetty, a wrecked boat, light shafts through the canopy.
   ----------------------------------------------------------------------------
   The world (sky, clouds, the far jungle as silhouette layers, the water with its
   reflections and glitter, the painted mud) IS the beach's shader: this set hands
   sets/shore-dawn's world() a river-shaped land hook (deps: shore-dawn; port-back 2: was
   legacyWorld(), whose ground went dark from a reverse angle), so the
   river shares the beach's water, mist and grade exactly. The dressing is new: cards
   of leaves, palms and broadleaf crowns painted like the beach's reeds and houses.
   Parameters (scene spec: set: { name: 'jungle-river', ... }):
     palU      0 first light .. 1 later, brighter
     sunS, sunElev, shadowElev   the low sun in the gap of the far canopy
     zNear     the near bank's water line (z);  zFar  the far bank's water line
     jetty, wreck, vines, shafts, fronds   dressing on/off
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = SE.Palette([
    { u: 0.0, c: {
      zenith: '#26344e', upper: '#4c6070', low: '#a09880', lowSun: '#e8b070', horizon: '#b8ac8c', horizonSun: '#ffd28c',
      glow: '#ffb460', sun: '#ff9a40', cloudLit: '#c8a888', cloudShade: '#4e5a60', cloudRim: '#ffd8a0',
      mist: '#a8a890', mistSun: '#ffd8a4', waterDeep: '#2a2418', waterShallow: '#4a3c28', sandWet: '#2e261e',
      amb: '#5a6a68', sunG: '#ffa858', rim: '#ffc47a', veil: '#22302e',
      leaf: '#16201a', leafLit: '#6a7a3a', trunk: '#1e1c1a', trunkLit: '#7a5a3a', wood: '#2a2420', woodLit: '#8a6440',
      reed: '#202618', reedLit: '#8a8040', smoke: '#5a6460', smokeSun: '#f0c890', fire: '#ff9030' } },
    { u: 1.0, c: {
      zenith: '#34486a', upper: '#607884', low: '#b8b094', lowSun: '#f4c27e', horizon: '#ccc09c', horizonSun: '#ffe0a0',
      glow: '#ffc470', sun: '#ffb050', cloudLit: '#d8bc98', cloudShade: '#5c6870', cloudRim: '#ffe4b0',
      mist: '#bcbca4', mistSun: '#ffe4b4', waterDeep: '#30281c', waterShallow: '#54442e', sandWet: '#342a20',
      amb: '#687a78', sunG: '#ffb868', rim: '#ffd08a', veil: '#283634',
      leaf: '#1a241c', leafLit: '#7a8a44', trunk: '#22201c', trunkLit: '#8a6a44', wood: '#302824', woodLit: '#9a7048',
      reed: '#242a1a', reedLit: '#9a9048', smoke: '#66706a', smokeSun: '#f4d4a0', fire: '#ff9030' } },
  ]);
  /* the far jungle: two walls either side of the sun's gap, a lower mistier jungle behind, far hills */
  const HILLS = (sunS) => [
    [40, 7, 16, 1.3, -1.6, sunS - 0.02, 0.14, 1 / 34, 0.30],
    [48, 6, 14, 5.1, sunS + 0.03, 1.6, 0.14, 1 / 40, 0.36],
    [170, 3, 9, 9.7, -1.6, 1.6, 0.2, 1 / 120, 0.6],
    [1500, 30, 110, 3.3, -1.6, 1.6, 0.2, 1 / 1400, 0.78],
  ];
  const HILL_COL = ['#24302a', '#28342c', '#4a5a52', '#7a8a86'];

  function hook(s) {
    return `
float shoreZ(float x){ return ${s.zNear.toFixed(3)} + 0.35*sin(0.21*x + 0.7) + 0.2*sin(0.53*x + 2.1); }
float headX(float z){ return 1e4; }
float farZ(float x){ return ${s.zFar.toFixed(3)} + 1.2*sin(0.09*x + 1.3) + 0.6*sin(0.27*x); }
float landSDF(vec2 P){
  float lap = 0.05*sin(uTime*0.9 + P.x*0.37) + 0.03*sin(uTime*0.6 - P.x*0.8 + 1.0);
  return max(shoreZ(P.x) - P.y + lap, P.y - farZ(P.x) + lap);
}
vec3 landAlbedo(vec2 P, float sdf){
  float n = fbm3(P*vec2(0.45, 0.8));
  vec3 mud = mix(vec3(0.16, 0.11, 0.07), vec3(0.27, 0.19, 0.12), n);
  vec3 loam = mix(vec3(0.05, 0.06, 0.03), vec3(0.11, 0.11, 0.05), n);
  float roots = smoothstep(0.62, 0.7, vnoise(P*vec2(1.3, 3.0) + 5.0));
  return mix(mix(mud, loam, smoothstep(1.2, 4.5, sdf)), vec3(0.06, 0.05, 0.04), roots * 0.6);
}`;
  }

  const PKIT = () => LIB.set('_paint');   // [painter-lab] the painter kit
  /* ---- foliage cards ---- */
  /* a big leaf (banana / elephant ear): a blade with a midrib, drooping; in screen-card units (metres) */
  function leafBlade(ctx, x, y, ang, L, W, droop, col, rib, rimC, ra, lx) {
    const c = Math.cos(ang), s = Math.sin(ang), pts = [], n = 9;
    const P = (u, v) => { const d = droop * u * u * L; return [x + c * u * L - s * v - 0 * d, y + s * u * L + c * v - d]; };
    for (let i = 0; i <= n; i++) { const u = i / n; pts.push(P(u, W * Math.sin(Math.PI * Math.pow(u, 0.8)) * 0.5)); }
    for (let i = n; i >= 0; i--) { const u = i / n; pts.push(P(u, -W * Math.sin(Math.PI * Math.pow(u, 0.8)) * 0.45)); }
    ctx.fillStyle = col; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    // the edge toward the light
    if (ra > 0.01) {
      ctx.globalAlpha = ra; ctx.strokeStyle = rimC; ctx.lineWidth = W * 0.04;
      ctx.beginPath(); const half = lx * s > 0 ? pts.slice(0, n + 1) : pts.slice(n + 1); half.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (rib) { ctx.strokeStyle = rib; ctx.lineWidth = W * 0.05; ctx.beginPath(); for (let i = 0; i <= n; i++) { const p = P(i / n, 0); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
  }
  /* a palm: a curved trunk and a crown of drooping fronds (billboard) */
  function drawPalm(ctx, cam, st, pm, t, mirror) {
    cam.cardAt(ctx, pm.x, pm.z, mirror);
    const hz = st.hazeK(pm.x, pm.z), hc = st.hazeColXZ(pm.x, pm.z), pal = st.pal;
    const body = css(mix(pal.leaf, hc, hz)), trunk = css(mix(pal.trunk, hc, hz));
    const wnd = st.windAt(pm.x, pm.z, t), H = pm.h, bend = pm.bend * H;
    ctx.fillStyle = trunk;
    const tp = Paint.qpts(pm.x, -0.3, pm.x + bend * 0.2, H * 0.5, pm.x + bend, H, 8);
    Paint.taper(ctx, tp, H * 0.035, H * 0.022);
    const top = tp[tp.length - 1];
    const lx = Math.sign(st.sunXY[0] - cam.p(pm.x, H, pm.z)[0]) || 1;
    for (const f of pm.fronds) {
      const a = f.a + 0.04 * Math.sin(t * 1.3 + f.ph) * (0.5 + wnd);
      const L = H * f.l, c = Math.cos(a), s = Math.sin(a);
      const pts = [];
      for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([top[0] + c * u * L, top[1] + s * u * L - f.droop * u * u * L]); }
      ctx.strokeStyle = body; ctx.lineWidth = H * 0.012; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      // leaflets hanging off the rachis
      ctx.fillStyle = body;
      for (let i = 1; i < 8; i++) { const p = pts[i], w = H * 0.06 * Math.sin(Math.PI * i / 8); Paint.taper(ctx, [[p[0], p[1]], [p[0] + c * w * 0.3, p[1] - w * 0.9]], H * 0.012, H * 0.002); Paint.taper(ctx, [[p[0], p[1]], [p[0] - c * w * 0.2, p[1] - w * 0.8]], H * 0.012, H * 0.002); }
      ctx.globalAlpha = st.rimA * 0.55 * (1 - hz * 0.7) * (c * lx > 0 ? 1 : 0.35); ctx.strokeStyle = css(pal.rim); ctx.lineWidth = H * 0.005;
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1] + H * 0.006) : ctx.moveTo(p[0], p[1] + H * 0.006))); ctx.stroke(); ctx.globalAlpha = 1;
    }
  }
  /* a broadleaf tree: a trunk and a crown of lumpy masses, the edge toward the light rimmed (billboard) */
  function drawCrown(ctx, cam, st, tr, t, mirror) {
    cam.cardAt(ctx, tr.x, tr.z, mirror);
    const hz = st.hazeK(tr.x, tr.z), hc = st.hazeColXZ(tr.x, tr.z), pal = st.pal;
    const body = mix(pal.leaf, hc, hz), H = tr.h;
    ctx.fillStyle = css(mix(pal.trunk, hc, hz));
    Paint.taper(ctx, Paint.qpts(tr.x, -0.3, tr.x + tr.lean * 0.3, H * 0.5, tr.x + tr.lean, H * 0.75, 6), H * 0.05, H * 0.025);
    /* [painter-lab] each lump is a painted foliage mass (kit: dark core, a mid value, flecks breaking the
       outline, a rim toward the low sun) instead of one smooth blob */
    const Lt = st.lightAt(tr.x, H * 0.7, tr.z);
    for (const b of tr.blobs) {
      const x = tr.x + tr.lean + b[0] * H, y = H * b[1], r = H * b[2];
      PKIT().foliage(ctx, { cx: x, cy: y, rx: r * 1.1, ry: r * 0.8, seed: Math.floor(b[3] * 977) + 1, clumps: 6, lobes: 13, flecks: 7,
        dark: css(body), mid: css(mix(mix(pal.leaf, pal.leafLit, 0.14), hc, hz)), rim: css(mix(pal.leafLit, pal.rim, 0.55)),
        rimA: st.rimA * 0.7 * (1 - hz * 0.7) * Lt.prox, lx: Lt.lx, ly: -Lt.ly });
    }
  }
  /* [painter-lab] a dense bank: undergrowth masses filling the gaps between the trunks (mid layer, mirrored) */
  function drawBush(ctx, cam, st, bu, mirror) {
    cam.cardAt(ctx, bu.x, bu.z, mirror);
    const hz = st.hazeK(bu.x, bu.z), hc = st.hazeColXZ(bu.x, bu.z), pal = st.pal;
    const Lt = st.lightAt(bu.x, bu.y, bu.z);
    PKIT().foliage(ctx, { cx: bu.x, cy: bu.y, rx: bu.r * 1.3, ry: bu.r, seed: bu.s, clumps: 5, lobes: 12, flecks: 6,
      dark: css(mix(SE.scale(pal.leaf, 0.9), hc, hz)), mid: css(mix(mix(pal.leaf, pal.leafLit, 0.1), hc, hz)), rim: css(mix(pal.leafLit, pal.rim, 0.5)),
      rimA: st.rimA * 0.55 * (1 - hz * 0.7) * Lt.prox, lx: Lt.lx, ly: -Lt.ly });
  }
  /* [painter-lab] the canopy overhead: trunks on the near bank and leaf masses hanging into the top of the frame
     (near layer), so the river is seen from under the jungle, not from an open bank */
  function drawCanopy(ctx, cam, st, cn) {
    cam.cardAt(ctx, cn.x, cn.z, false);
    const pal = st.pal, Lt = st.lightAt(cn.x, cn.y, cn.z), sg = Math.sign(Lt.lx || 1);
    if (cn.trunk) {
      ctx.fillStyle = css(SE.scale(pal.trunk, 0.8));
      Paint.taper(ctx, Paint.qpts(cn.x, -0.3, cn.x + cn.lean * 0.4, cn.y * 0.5, cn.x + cn.lean, cn.y + 4, 8), cn.w, cn.w * 0.6);
      ctx.strokeStyle = css(pal.rim); ctx.globalAlpha = st.rimA * 0.35; ctx.lineWidth = cn.w * 0.12;
      ctx.beginPath(); ctx.moveTo(cn.x + cn.w * 0.8 * sg, -0.3); ctx.quadraticCurveTo(cn.x + cn.lean * 0.4 + cn.w * 0.7 * sg, cn.y * 0.5, cn.x + cn.lean + cn.w * 0.5 * sg, cn.y + 4); ctx.stroke();
      ctx.globalAlpha = 1;
      for (const br of cn.branches || []) { ctx.strokeStyle = css(SE.scale(pal.trunk, 0.8)); ctx.lineWidth = cn.w * 0.45; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cn.x + cn.lean * (br[1] / (cn.y + 4)), br[1]); ctx.quadraticCurveTo(br[0] * 0.6 + cn.x * 0.4, br[1] + 0.8, br[0], br[2]); ctx.stroke(); }
    }
    for (const m of cn.masses) {
      PKIT().foliage(ctx, { cx: m[0], cy: m[1], rx: m[2] * 1.25, ry: m[2] * 0.8, seed: m[3], clumps: 7, lobes: 14, flecks: 9,
        dark: css(SE.scale(pal.leaf, 0.75)), mid: css(mix(pal.leaf, pal.leafLit, 0.08)), rim: css(mix(pal.leafLit, pal.rim, 0.6)),
        rimA: st.rimA * 0.45, lx: Lt.lx, ly: -Lt.ly });
    }
  }
  /* near fronds and big leaves at the bank (billboards), a rim on the sun side */
  function drawFrond(ctx, cam, st, fr, t) {
    cam.cardAt(ctx, fr.x, fr.z, false);
    const pal = st.pal, wnd = st.windAt(fr.x, fr.z, t);
    const lx = Math.sign(st.sunXY[0] - cam.p(fr.x, 0.5, fr.z)[0]) || 1;
    for (const b of fr.blades) {
      const a = b.a + 0.05 * Math.sin(t * 1.6 + b.ph) * (0.5 + wnd);
      leafBlade(ctx, fr.x + b.dx, b.y, a, b.L, b.W, b.droop, css(mix(pal.leaf, pal.veil, 0.15 + b.tone * 0.2)), css(mix(pal.leaf, pal.leafLit, 0.25), 0.7), css(mix(pal.rim, pal.leafLit, 0.3)), st.rimA * 0.55, lx);
    }
  }
  /* the jetty: posts in the water, a plank deck, a rail; drawn on the mid layer so it mirrors */
  function drawJetty(ctx, cam, st, J, mirror) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const pal = st.pal, hz = st.hazeK(J.x, J.z1), hc = st.hazeColXZ(J.x, J.z1), C = (c) => css(mix(c, hc, hz));
    const P = (x, y, z) => cam.p(x, y, z, mirror);
    const k = cam.pxPerMXZ(J.x, (J.z0 + J.z1) / 2);
    const quad = (a, b, c, d) => { ctx.beginPath(); [a, b, c, d].forEach((q, i) => { const p = P(q[0], q[1], q[2]); if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill(); };
    // posts (some leaning), the deck as planks across, the rail
    ctx.fillStyle = C(pal.wood);
    for (let i = 0; i <= J.n; i++) {
      const z = lerp(J.z0, J.z1, i / J.n), lean = 0.06 * Math.sin(i * 2.3);
      const foot = z < J.zw ? 0 : -0.6;
      for (const sx of [-1, 1]) { const x = J.x + sx * J.w / 2; quad([x - 0.08, foot, z], [x + 0.08, foot, z], [x + 0.07 + lean, J.y + 0.05, z], [x - 0.07 + lean, J.y + 0.05, z]); }
    }
    const nP = Math.round((J.z1 - J.z0) / 0.32);
    for (let i = 0; i < nP; i++) {
      if (i === 7 || i === 8 || i === 15) continue;   // missing planks
      const z = lerp(J.z0, J.z1, (i + 0.1) / nP), z2 = lerp(J.z0, J.z1, (i + 0.86) / nP), sag = 0.03 * Math.sin(i * 1.7);
      ctx.fillStyle = C(i % 3 ? pal.wood : mix(pal.wood, pal.woodLit, 0.25));
      quad([J.x - J.w / 2 - 0.05, J.y + sag, z], [J.x + J.w / 2 + 0.05, J.y - sag, z], [J.x + J.w / 2 + 0.05, J.y - sag, z2], [J.x - J.w / 2 - 0.05, J.y + sag, z2]);
    }
    // the deck edge facing the camera catches the sky; the far edges catch the rim
    ctx.strokeStyle = C(mix(pal.wood, pal.upper, 0.35)); ctx.lineWidth = Math.max(0.6, 0.04 * k); ctx.globalAlpha = 0.6;
    let a = P(J.x - J.w / 2, J.y, J.z0), b = P(J.x + J.w / 2, J.y, J.z0); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.strokeStyle = C(pal.rim); ctx.globalAlpha = st.rimA * 0.6; ctx.lineWidth = Math.max(0.6, 0.025 * k);
    a = P(J.x - J.w / 2, J.y + 0.02, J.z0); b = P(J.x - J.w / 2, J.y + 0.02, J.z1); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  /* a wrecked boat: a half-sunk wooden hull, tilted, ribs showing (mid layer, mirrored) */
  function drawWreck(ctx, cam, st, B, t, mirror) {
    cam.cardAt(ctx, B.x, B.z, mirror);
    const pal = st.pal, hz = st.hazeK(B.x, B.z), hc = st.hazeColXZ(B.x, B.z);
    const bob = 0.01 * Math.sin(t * 0.9);
    ctx.translate(B.x, bob - 0.35); ctx.rotate(B.tilt);
    const L = B.len, Hh = B.h;
    const hull = (c) => { c.beginPath(); c.moveTo(-L / 2, Hh * 0.9); c.quadraticCurveTo(-L * 0.42, -Hh * 0.2, -L * 0.15, -Hh * 0.3); c.lineTo(L * 0.3, -Hh * 0.3); c.quadraticCurveTo(L * 0.48, -Hh * 0.1, L / 2, Hh * 1.1); c.lineTo(L * 0.2, Hh * 0.55); c.lineTo(-L * 0.25, Hh * 0.6); c.closePath(); };
    const Lt = st.lightAt(B.x, 0.3, B.z);
    Paint.rim(ctx, hull, css(mix(SE.scale(pal.wood, 0.8), hc, hz)), css(pal.rim), Lt.lx * 0.03, Lt.ly * 0.03, st.rimA * Lt.prox * (1 - hz * 0.5));
    // broken ribs sticking up from the hull
    ctx.strokeStyle = css(mix(pal.wood, hc, hz)); ctx.lineWidth = 0.05; ctx.lineCap = 'round';
    for (const u of [-0.25, -0.08, 0.08, 0.24]) { ctx.beginPath(); ctx.moveTo(u * L, Hh * 0.55); ctx.lineTo(u * L + 0.06, Hh * (1.3 + 0.4 * Math.sin(u * 20))); ctx.stroke(); }
  }
  /* hanging vines in the out-of-focus foreground (blurred by the core's fg pass) */
  function drawVines(ctx, cam, st, vines, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const pal = st.pal;
    ctx.lineCap = 'round';
    for (const v of vines) {
      const sway = Math.sin(t * 0.7 + v.ph) * 6, x0 = v.x * cam.W, len = v.len * cam.H;
      ctx.strokeStyle = css(SE.scale(pal.leaf, 0.7)); ctx.lineWidth = v.w;
      ctx.beginPath(); ctx.moveTo(x0, -10); ctx.quadraticCurveTo(x0 + v.curl * 40 + sway * 0.5, len * 0.5, x0 + v.curl * 18 + sway, len); ctx.stroke();
      ctx.fillStyle = css(SE.scale(pal.leaf, 0.75));
      for (let i = 0; i < v.leaves; i++) {
        const u = (i + 0.5) / v.leaves, y = len * u, x = x0 + v.curl * 40 * (1 - Math.pow(1 - u, 2)) * 0.9 + sway * u;
        const s = (i % 2 ? 1 : -1);
        ctx.beginPath(); ctx.ellipse(x + s * 9, y + 4, 11 * v.lk, 5 * v.lk, s * 0.6, 0, TAU); ctx.fill();
      }
    }
  }
  /* light shafts: painted beams from the gap in the canopy slanting down through the mist.
     [painter-lab] drawn with the kit's shaftC: shapes broken into streaks, strong enough to read against the
     dark bank (they were a 2.5-5% wash) */
  function drawShafts(ctx, cam, st, shafts, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const pal = st.pal, rgbOf = (c) => c.map((v) => Math.round(clamp(v, 0, 1) * 255)).join(',');
    const rgb = rgbOf(mix(pal.mistSun, pal.glow, 0.25));
    for (const sh of shafts) {
      const top = cam.p(sh.x, sh.y, sh.z), bot = cam.p(sh.x + sh.dx, 0.2, sh.z + sh.dz);
      if (top[2] < 0.5 || bot[2] < 0.5) continue;
      const w0 = sh.w0 * cam.pxPerMXZ(sh.x, sh.z), w1 = sh.w1 * cam.pxPerMXZ(sh.x + sh.dx, sh.z + sh.dz);
      const a = sh.a * 5.0 * (0.8 + 0.2 * Math.sin(t * 0.4 + sh.ph)) * st.sunVis;
      PKIT().shaftC(ctx, { x0: top[0], y0: top[1], x1: bot[0], y1: bot[1], w0: w0 * 2, w1: w1 * 2, rgb, alpha: a, streaks: 3, seed: Math.floor(sh.ph * 1000) + 1 });
    }
  }

  LIB.registerSet('jungle-river', {
    label: 'Jungle river at dawn',
    about: 'A muddy river at dawn: the far bank a layered jungle wall with a gap for the low sun, mist on the water, fronds and big leaves, vines, a jetty, a wrecked boat, light shafts. Water and sky are the beach\'s shader.',
    deps: { sets: ['shore-dawn', '_paint'] },   // [painter-lab] the painter kit
    params: { palU: 0.3, sunS: -0.06, sunElev: 0.05, shadowElev: 0.36, zNear: 8.5, zFar: 30, jetty: true, wreck: true, vines: true, shafts: true, fronds: true, seed: 5 },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.7, z: -1.0, yaw: 0.0, F: 880, py: 330 },
      stage: { x: -1.0, z: 5.6, cam: { x: -0.8, y: 1.35, z: -1.6, yaw: 0.0, F: 1100, py: 320 } },
      costumes: ['tactical'],
    },
    create(set, spec) {
      const SUN_R = 0.0135;
      const H4 = HILLS(set.sunS);
      return {
        /* [port-back 2] the beach's non-legacy world (was legacyWorld): the mud is lit by uSunVisG (supplied in
           light() below), so it keeps its light from a reverse angle; facing the sun nothing changes */
        glsl: LIB.set('shore-dawn').world(hook(set)),
        ground: () => 0,
        wind: () => [0.3, 0, 0.05],
        shadow: {
          elev: set.shadowElev,
          dir: (() => { const l = Math.hypot(set.sunS, 1); return [-set.sunS / l, 0, -1 / l]; })(),
          alpha: (st) => 0.32 * (0.5 + 0.5 * st.sunK), blur: 2.0, contactAlpha: 0.6, contactBlur: 1.3, taper: true,
        },
        build(W, r) {
          const rr = SE.rng(set.seed || 5), D = W.dress;
          const farZ = (x) => set.zFar + 1.2 * Math.sin(0.09 * x + 1.3) + 0.6 * Math.sin(0.27 * x);
          // the far bank: palms and broadleaf crowns standing at the water, in front of the jungle wall
          D.palms = []; D.crowns = [];
          for (let i = 0; i < 26; i++) {
            const x = lerp(-34, 30, rr());
            if (Math.abs(Math.atan2(x, farZ(x)) - Math.atan(set.sunS)) < 0.05) continue;
            const z = farZ(x) + lerp(0.5, 5, rr());
            if (rr() < 0.4) { const fr = []; const n = 7 + Math.floor(rr() * 4); for (let j = 0; j < n; j++) fr.push({ a: lerp(-0.4, Math.PI + 0.4, j / (n - 1)) + (rr() - 0.5) * 0.3, l: lerp(0.28, 0.4, rr()), droop: lerp(0.5, 0.9, rr()), ph: rr() * TAU }); D.palms.push({ x, z, h: lerp(9, 16, rr()), bend: (rr() - 0.5) * 0.3, fronds: fr }); }
            else { const bl = []; const n = 4 + Math.floor(rr() * 4); for (let j = 0; j < n; j++) bl.push([(rr() - 0.5) * 0.5, lerp(0.6, 1.0, rr()), lerp(0.14, 0.26, rr()), rr() * 50]); D.crowns.push({ x, z, h: lerp(10, 20, rr()), lean: (rr() - 0.5) * 2, blobs: bl }); }
          }
          // the near bank: fronds and big leaves, two trees framing the left
          D.fronds = [];
          if (set.fronds) {
            for (const e of set.frondSpots || [[-7.5, 3.2, 1.6], [-5.2, 5.6, 1.0], [6.5, 3.4, 1.5], [4.2, 6.5, 0.9], [-9.5, 6.5, 1.3], [9.5, 6.8, 1.2], [-2.8, 7.4, 0.6], [1.8, 7.6, 0.55], [-4.6, 1.2, 1.4], [3.8, 1.0, 1.6], [-11, 4.5, 1.8], [11, 4.2, 1.8]]) {
              const blades = []; const n = 6 + Math.floor(rr() * 5);
              for (let j = 0; j < n; j++) blades.push({ dx: (rr() - 0.5) * 0.4 * e[2], y: lerp(0.1, 0.5, rr()) * e[2], a: lerp(0.35, Math.PI - 0.35, j / (n - 1)) + (rr() - 0.5) * 0.25, L: lerp(0.7, 1.3, rr()) * e[2], W: lerp(0.18, 0.34, rr()) * e[2], droop: lerp(0.2, 0.6, rr()), ph: rr() * TAU, tone: rr() });
              D.fronds.push({ x: e[0], z: e[1], blades });
            }
          }
          D.jetty = set.jetty ? { x: 3.2, z0: set.zNear - 1.5, z1: set.zNear + 6.5, zw: set.zNear + 0.6, w: 1.6, y: 0.55, n: 6 } : null;
          D.wreck = set.wreck ? { x: -6.5, z: 19, len: 5.5, h: 0.7, tilt: -0.12 } : null;
          D.vines = [];
          if (set.vines) for (let i = 0; i < 7; i++) D.vines.push({ x: i < 4 ? lerp(0.0, 0.22, rr()) : lerp(0.8, 1.0, rr()), len: lerp(0.25, 0.65, rr()), w: lerp(3, 7, rr()), curl: (rr() - 0.5) * 2, leaves: 5 + Math.floor(rr() * 6), lk: lerp(0.8, 1.4, rr()), ph: rr() * TAU });
          D.shafts = [];
          if (set.shafts) for (let i = 0; i < 8; i++) D.shafts.push({ x: lerp(-9, 7, rr()) + set.sunS * 40, y: lerp(11, 17, rr()), z: set.zFar + 6, dx: lerp(-1, 2, rr()), dz: -lerp(12, 20, rr()), w0: lerp(0.15, 0.4, rr()), w1: lerp(0.6, 1.4, rr()), a: lerp(0.025, 0.05, rr()), ph: rr() * TAU });
          /* [painter-lab] density: a second row of trees and undergrowth along the far bank (the sun's gap kept), and
             the canopy over the near bank. Own rng, so the dressing above is unchanged. dense: false / canopy: false
             turn them off; canopy: [...] replaces the canopy list. */
          const r2 = SE.rng((set.seed || 5) + 101);
          D.bushes = [];
          if (set.dense !== false) {
            for (let i = 0; i < 22; i++) {
              const x = lerp(-34, 30, r2());
              const z = farZ(x) + lerp(1.5, 7, r2());
              const bl = []; const n = 4 + Math.floor(r2() * 4); for (let j = 0; j < n; j++) bl.push([(r2() - 0.5) * 0.6, lerp(0.55, 1.0, r2()), lerp(0.12, 0.22, r2()), r2() * 50]);
              const h = lerp(8, 15, r2()), lean = (r2() - 0.5) * 2;
              if (Math.abs(Math.atan2(x, farZ(x)) - Math.atan(set.sunS)) < 0.05) continue;
              D.crowns.push({ x, z, h, lean, blobs: bl });
            }
            for (let i = 0; i < 34; i++) {
              const x = lerp(-36, 32, r2()), z = farZ(x) + lerp(0.2, 2.5, r2()), y = lerp(0.8, 3.2, r2()), r = lerp(1.2, 2.6, r2()), s = Math.floor(r2() * 1e6) + 1;
              if (Math.abs(Math.atan2(x, farZ(x)) - Math.atan(set.sunS)) < 0.03) continue;
              D.bushes.push({ x, z, y, r, s });
            }
          }
          D.canopy = set.canopy === false ? [] : (set.canopy || [
            { x: -9.2, z: 6.2, y: 3.6, w: 0.32, lean: 0.6, trunk: true, branches: [[-5.5, 3.2, 4.2], [-11, 3.0, 4.6]], masses: [[-6.2, 4.3, 1.6, 11], [-4.4, 4.9, 1.3, 12], [-8.4, 4.8, 1.9, 13], [-10.6, 3.8, 1.5, 14], [-7.4, 3.5, 1.0, 15]] },
            { x: 8.6, z: 7.4, y: 3.8, w: 0.36, lean: -0.5, trunk: true, branches: [[5.0, 3.4, 4.6], [10.5, 3.2, 4.2]], masses: [[5.6, 4.6, 1.5, 21], [7.6, 5.0, 1.8, 22], [3.9, 5.3, 1.1, 23], [9.8, 4.1, 1.5, 24], [6.6, 3.7, 1.0, 25]] },
            { x: -1.5, z: 9.0, y: 6.2, w: 0.2, lean: 0, trunk: false, masses: [[-2.8, 6.3, 1.4, 31], [-0.6, 6.7, 1.2, 32], [1.6, 6.4, 1.3, 33]] },
          ]);
        },
        light(camera, info) {
          const t = info.t, sceneT = info.sceneT, shot = info.shot;
          const pal = info.grade ? info.grade(PAL(set.palU)) : PAL(set.palU);
          const elev = set.sunElev;
          const sunVis = clamp((elev + SUN_R) / (2 * SUN_R), 0, 1);
          const sl = Math.hypot(set.sunS, Math.tan(elev), 1);
          const sunDir = [set.sunS / sl, Math.tan(elev) / sl, 1 / sl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const windAt = (x, z, tt) => 0.2 + 0.08 * Math.sin(tt * 0.8 + x * 0.15 + z * 0.05) + 0.1 * (SE.noise1(tt * 0.5 + x * 0.06 + z * 0.04) - 0.5);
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
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 10, 0) / 150);
          st.hazeColXZ = (x, z) => {
            const ang = Math.atan2(x - camera.x, z - camera.z) - Math.atan2(set.sunS, 1);
            const az = 0.5 + 0.5 * Math.cos(ang);
            return mix(mix(pal.mist, pal.mistSun, Math.pow(az, 10)), pal.horizon, 0.3);
          };
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 20), uSunVis: behind ? 0 : sunVis, uSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uZenith: lin(pal.zenith), uUpper: lin(pal.upper), uLow: lin(pal.low), uLowSun: lin(pal.lowSun),
            uHorizon: lin(pal.horizon), uHorizonSun: lin(pal.horizonSun, 1.1), uGlow: lin(pal.glow, 1.1),
            uCloudLit: lin(pal.cloudLit), uCloudShade: lin(pal.cloudShade), uCloudRim: lin(pal.cloudRim),
            uCloudA: [2600, 1500, 0.62, 2.4], uCloudB: [1100, 760, 0.78, 9500], uWind: [3.0, 0.8],
            uHill: [].concat(...H4.map((h) => h.slice(0, 4))), uHillR: [].concat(...H4.map((h) => h.slice(4, 8))),
            uHillCol: [].concat(...HILL_COL.map((c) => lin(mix(SE.hex(c), pal.veil, 0.1)))), uHillHaze: H4.map((h) => h[8]),
            uMistCol: lin(pal.mist), uMistSun: lin(pal.mistSun, 1.2), uMist: 0.75,
            uWaterDeep: lin(pal.waterDeep), uWaterShallow: lin(pal.waterShallow),
            uSandWet: lin(pal.sandWet), uAmbGround: lin(pal.amb, 1.2), uSunGround: lin(pal.sunG, 0.4),
            uGust: [0, 0], uRough: 0.014,
            uRings: [-3.0, 16.0, 1.2, 0.8, 6.0, 22.0, 3.4, 0.7, -9.0, 26.0, 0.4, 0.9, 2.0, 12.0, 4.0, 0.6],
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: lin(pal.glow, 0.16 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.26, uSat: 1.04, uVignette: 0.34, uFlare: behind ? 0 : 0.08, uFlareCol: lin('#ffc880'),
            uShadowTint: [0.88, 0.94, 1.04], uHighTint: [1.05, 1.0, 0.88],
          };
          return st;
        },
        mid(add, st, cam, W) {
          const T = st.sceneT, D = W.dress;
          for (const tr of D.crowns) add(tr.x, tr.z, (c, m) => drawCrown(c, cam, st, tr, T, m));
          for (const pm of D.palms) add(pm.x, pm.z, (c, m) => drawPalm(c, cam, st, pm, T, m));
          for (const bu of D.bushes || []) add(bu.x, bu.z, (c, m) => drawBush(c, cam, st, bu, m));
          // [painter-lab] the shafts in front of the bank's trees, so they read against the dark foliage
          if (D.shafts.length) add(0, set.zFar - 3, (c, m) => { if (!m) drawShafts(c, cam, st, D.shafts, T); }, false);
          if (D.wreck) add(D.wreck.x, D.wreck.z, (c, m) => drawWreck(c, cam, st, D.wreck, T, m));
          if (D.jetty) add(D.jetty.x, (D.jetty.z0 + D.jetty.z1) / 2, (c, m) => drawJetty(c, cam, st, D.jetty, m));
        },
        near(add, st, cam, W) {
          for (const fr of W.dress.fronds) add(fr.x, fr.z, (c) => drawFrond(c, cam, st, fr, st.sceneT), 2);
          for (const cn of W.dress.canopy || []) add(cn.x, cn.z, (c) => drawCanopy(c, cam, st, cn), 14);
        },
        drawFg(ctx, cam, st, W) { if (W.dress.vines.length) drawVines(ctx, cam, st, W.dress.vines, st.sceneT); },
      };
    },
  });
})();
