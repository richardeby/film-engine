/* ============================================================================
   SET: space-battle  -  a fleet action above a planet, seen from the dorsal hull of
   a capital ship. [places2-lab]
   ----------------------------------------------------------------------------
   The foreground is the hull-orbit layout (a curved run of hull plates, handrails,
   the planet's curve below, the hard sun just above its limb), its plates painted
   with the painter kit (pkGridK, pkPasses, pkGrime streaks, pkStepsC). Above the
   crest the battle is painted on canvas, far away and clipped to the sky over the
   hull: capital ships in silhouette with lit edges, lit ports and engine glows;
   beams between them with a hit flash; point-defence tracers; flak bursts (a flash,
   then a dark puff); fighters streaking past on long trails; a burning wreck
   drifting and turning, venting fire and debris; loose debris glinting. The glows go
   into the emit layer (they bloom). Everything is a pure function of the scene time.
   The battle painter is exported as LIB.set('space-battle').paint(ctx, cam, st, t, o)
   with .emit(...) beside it, so another space set can show the battle in its sky.
   Parameters (scene spec: set: { name: 'space-battle', ... }):
     R, zc, x0, x1     the hull (as hull-orbit)
     sunX, sunElev     the sun;  planetDown, planetR  the planet
     rails, anchor     as hull-orbit
     battle            { ships, fighters, beams, flak, wreck, debris, seed } counts and switches
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    rim: '#ffe2b8', upper: '#4a5a80', veil: '#0a0d1a', amb: '#56628a', low: '#2a3450', sunG: '#ffe8c8', horizon: '#20283c', horizonSun: '#ffd6a0',
    sun: '#fff3de', glow: '#ffd6a0', skyTop: '#020309', smokeSun: '#c8b8a8', smoke: '#3a3a44',
    plateA: '#a09e98', plateB: '#7e8088', plateC: '#b8b0a0', seam: '#34363e', key: '#fff0dc', fill: '#4a6aa8', rail: '#b0a898', shadow: '#05060c',
    plSea: '#163e78', plLand: '#4a6a3a', plLand2: '#8a7450', plCloud: '#e4eaf0', plAtm: '#78b8ff', plNight: '#060a18', plHaze: '#8ab0e0',
    mist: '#30384c',
    shipDk: '#1e222c', shipMid: '#4a505e', shipLit: '#c8c2b4', port: '#ffd890', engine: '#9ad0ff', beamA: '#ff6a4a', beamB: '#7ae0ff',
    tracer: '#ffd070', flak: '#ffb060', fire: '#ff7a2a', fireHot: '#ffe0a0',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uSkyTop, uGlowM;
uniform vec3 uPlC;
uniform vec3 uPlSea, uPlLand, uPlLand2, uPlCloud, uPlAtm, uPlNight, uPlHaze;
uniform vec3 uPlateA, uPlateB, uPlateC, uSeam, uKey, uFill, uRimG;
uniform vec4 uHull;
float planesB(float x, float n, float soft){ float s = x * n; float i = floor(s); float f = s - i; return (i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n; }
vec3 starsB(vec3 d){
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1.0, 1.0));
  const float GS = 64.0;
  vec2 g = vec2(az * cos(el), el) * GS;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++){
    vec2 c = base + vec2(float(i), float(j));
    if (hash12(c * 1.37 + 11.0) > 0.06) continue;
    vec2 pos = c + 0.15 + 0.7 * vec2(hash12(c + 3.1), hash12(c + 7.7));
    float b = hash12(c + 19.3);
    float px = length(g - pos) / GS * uF;
    float rad = 0.8 + 1.3 * b * b;
    acc += mix(vec3(0.78, 0.84, 1.0), vec3(1.0, 0.88, 0.72), hash12(c + 5.5)) * (1.0 - smoothstep(rad * 0.5, rad, px)) * (0.05 + 0.6 * b * b * b);
  }
  return acc;
}
vec4 planetB(vec3 d, out float air){
  air = 0.0;
  float b = dot(d, uPlC), c = dot(uPlC, uPlC) - 1.0;
  float disc = b * b - c;
  float limbAng = asin(1.0 / length(uPlC));
  float ang = acos(clamp(b / length(uPlC), -1.0, 1.0));
  float pxIn = (limbAng - ang) * uF;
  float cov = clamp(pxIn + 0.5, 0.0, 1.0);
  air = exp(-max(-pxIn, 0.0) / (uF * 0.012)) * (1.0 - cov);
  if (disc <= 0.0 && cov <= 0.0) return vec4(0.0);
  float t = b - sqrt(max(disc, 0.0));
  vec3 S = normalize(d * t - uPlC);
  float ndl = dot(S, uSunDir);
  vec3 sN = vec3(S.x * 0.94 + S.z * 0.34, S.y, -S.x * 0.34 + S.z * 0.94);
  float lon = atan(sN.z, sN.x), lat = asin(clamp(sN.y, -1.0, 1.0));
  float land = smoothstep(0.54, 0.6, fbm3(vec2(lon * 2.2, lat * 3.4) + 5.0) + 0.04 * (vnoise(vec2(lon * 16.0, lat * 22.0)) - 0.5));
  float dry = smoothstep(0.52, 0.6, fbm3(vec2(lon * 3.4, lat * 4.0) + 2.0));
  float cn = fbm3(vec2(lon * 3.0 + 1.2 * sin(lat * 5.0), lat * 9.0) + 3.0) + 0.06 * (vnoise(vec2(lon * 26.0, lat * 50.0)) - 0.5);
  float cl = smoothstep(0.53, 0.58, cn);
  float cn2 = fbm3(vec2((lon - 0.05) * 3.0 + 1.2 * sin(lat * 5.0), (lat + 0.02) * 9.0) + 3.0);
  float cloudLit = smoothstep(-0.01, 0.02, cn - cn2);
  vec3 alb = mix(uPlSea, mix(uPlLand, uPlLand2, dry), land * 0.85);
  alb = mix(alb, uPlCloud * mix(0.62, 1.1, cloudLit), cl * 0.9);
  float day = smoothstep(-0.03, 0.1, ndl), hlf = smoothstep(-0.18, -0.06, ndl) * (1.0 - day);
  vec3 col = alb * 1.6 * (0.55 + 0.45 * planesB(clamp(ndl * 2.5, 0.0, 1.0), 3.0, 0.2)) * day + alb * 0.45 * hlf + (uPlNight + alb * 0.03) * (1.0 - day - hlf);
  // city lights on the night side, and the fires of the battle's wrecks fallen into the air: warm flecks
  float city = smoothstep(0.82, 0.9, vnoise(vec2(lon * 90.0, lat * 120.0))) * land * (1.0 - day);
  col += vec3(1.0, 0.7, 0.35) * city * 0.25;
  float rim = 1.0 - clamp(pxIn / (uF * 0.05), 0.0, 1.0);
  col = mix(col, uPlHaze * (0.25 + 1.1 * day), planesB(rim * rim, 3.0, 0.2) * 0.75);
  col += uPlAtm * smoothstep(0.86, 0.94, rim) * (0.3 + 1.2 * smoothstep(-0.3, 0.3, ndl)) * 0.8;
  return vec4(col, cov);
}
vec3 spaceB(vec3 d, out float raySrc){
  float m = max(dot(d, uSunDir), 0.0);
  vec3 c = uSkyTop + starsB(d) * (1.0 - smoothstep(0.0, 0.9, pow(m, 30.0)));
  float air;
  vec4 pl = planetB(d, air);
  c = mix(c, pl.rgb, pl.a);
  c += uPlAtm * air * 0.55 * (0.4 + 1.6 * pow(m, 4.0));
  float ang = acos(clamp(dot(d, uSunDir), -1.0, 1.0)) / uSunRad;
  float sd = (1.0 - smoothstep(1.0 - 1.2 / (uF * uSunRad), 1.0 + 1.2 / (uF * uSunRad), ang)) * (1.0 - pl.a);
  c += uGlowM * (pow(m, 900.0) * 1.2 + pow(m, 120.0) * 0.05) * uSunVis + uSunCol * sd;
  raySrc = sd * 0.6 + smoothstep(0.55, 1.0, pow(m, 60.0)) * 0.8 * (1.0 - pl.a);
  return c;
}
float hullHitB(vec3 ro, vec3 rd){
  float R = uHull.x;
  vec2 o = vec2(ro.y + R, ro.z - uHull.y), d = rd.yz;
  float a = dot(d, d), b = 2.0 * dot(o, d), c = dot(o, o) - R * R;
  float disc = b * b - 4.0 * a * c;
  if (disc < 0.0 || a < 1e-8) return -1.0;
  float t = (-b - sqrt(disc)) / (2.0 * a);
  if (t <= 0.0) return -1.0;
  float x = ro.x + rd.x * t;
  if (x < uHull.z || x > uHull.w) return -1.0;
  return t;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float t = hullHitB(uCam, dn);
  if (t < 0.0) return spaceB(dn, raySrc);
  vec3 P = uCam + dn * t;
  depth = t;
  float R = uHull.x;
  vec3 n = normalize(vec3(0.0, P.y + R, P.z - uHull.y));
  float th = atan(P.z - uHull.y, P.y + R);
  float u = th * R;                                          // arc length round the hull from the crest (m)
  float fade = 1.0 - smoothstep(6.0, 30.0, t);
  vec2 q = vec2(P.x, u);
  vec2 aa = vec2(t / uF * 1.2);
  // plates: a hint of the grid (kit), per-plate tone, brush passes laid along the hull, streaks of soot and wear
  vec2 id;
  float j = pkGridK(q, vec2(1.8, 1.2), 0.5, 0.025, aa, 3.0, 0.28, id);
  float h = hash12(id + 5.0);
  vec3 alb = h < 0.18 ? uPlateC : mix(uPlateA, uPlateB, step(0.55, h) * 0.8);
  alb *= 0.9 + 0.16 * hash12(id + 9.0);
  alb = pkPasses(alb, q * vec2(0.35, 1.6), 0.12, 2.0);
  alb = mix(alb, uSeam, j * 0.55);
  float soot = pkGrime(vec2(P.x * 0.6, 4.0 - abs(u)), 0.0, 0.5, 7.0);
  alb *= 1.0 - 0.35 * soot * (0.4 + 0.6 * fade);
  // scorch from the battle: blistered dark patches
  float sc = smoothstep(0.66, 0.8, fbm3(q * vec2(0.18, 0.3) + 4.0));
  alb = mix(alb, uSeam * 0.6, sc * 0.6);
  // the key: the low hard sun as value planes, then stepped with a brushed edge
  float ndl = dot(n, uSunDir);
  vec3 L = uKey * smoothstep(-0.03, 0.05, ndl) * (0.55 + 0.45 * clamp(ndl * 3.0, 0.0, 1.0)) * 0.78 * uSunVisG + uFill * (0.3 + 0.2 * max(n.y, 0.0) + 0.5 * max(n.z, 0.0));
  L = pkStepsC(L, 5.0, (pkStroke(q, vec2(2.6, 0.22), 4.0) - 0.5) * 0.3, 0.2, 0.7);
  vec3 col = alb * L;
  // plate edges facing the sun catch it in broken strokes
  float fu = fract(u / 1.2);
  float edge = (1.0 - smoothstep(0.0, max(0.012, t / uF * 1.8), (1.0 - fu) * 1.2)) * smoothstep(0.4, 0.6, vnoise(vec2(P.x * 1.3, floor(u / 1.2))));
  col += uRimG * edge * smoothstep(0.0, 0.15, ndl) * 0.8 * uSunVisG;
  vec3 r = reflect(dn, n);
  float g = pow(max(dot(r, uSunDir), 0.0), 18.0);
  col += uGlowM * planesB(g * (0.7 + 0.6 * pkStroke(q, vec2(3.0, 0.3), 9.0)), 3.0, 0.15) * 0.35 * uSunVisG;
  col *= mix(0.55, 1.0, smoothstep(2.5, 7.0, t));
  col += alb * fxLight(P, 1.0) * 1.6 + fxGlint(P, r, 60.0) * 0.4;
  return col;
}
`;

  /* ======================================================================
     THE BATTLE (canvas): far things, placed in world space, drawn with their screen scale
     ==================================================================== */
  const rngOf = (s) => SE.rng(s >>> 0);
  // ship profiles: side views, x along the hull (-0.5 stern .. 0.5 bow), y up, in hull lengths
  const PROFILES = {
    battleship: [[-0.5, -0.03], [-0.5, 0.05], [-0.44, 0.07], [-0.3, 0.07], [-0.26, 0.12], [-0.12, 0.12], [-0.1, 0.17], [-0.05, 0.19], [-0.02, 0.17], [0.0, 0.12], [0.18, 0.1], [0.3, 0.07], [0.5, 0.0], [0.34, -0.06], [-0.2, -0.08], [-0.46, -0.07]],
    carrier: [[-0.5, -0.06], [-0.5, 0.06], [-0.4, 0.08], [0.1, 0.08], [0.14, 0.13], [0.2, 0.13], [0.23, 0.08], [0.46, 0.06], [0.5, 0.02], [0.5, -0.04], [0.4, -0.08], [-0.35, -0.09]],
    frigate: [[-0.5, -0.05], [-0.5, 0.06], [-0.3, 0.09], [-0.1, 0.1], [0.0, 0.16], [0.08, 0.15], [0.12, 0.09], [0.5, 0.01], [0.4, -0.06], [-0.3, -0.08]],
  };
  /* the default fleet: two lines closing, one ship already broken */
  function fleet(o) {
    return [
      // [kind, az (rad, from +z toward +x), el (rad), dist (m), length (m), screen heading (rad), speed (lengths/s), side]
      { kind: 'battleship', az: -0.36, el: 0.13, d: 2600, L: 820, head: 0.06, v: 0.004, side: 0 },
      { kind: 'carrier', az: -0.42, el: 0.5, d: 1300, L: 1500, head: -0.1, v: 0.002, side: 0 },
      { kind: 'carrier', az: 0.3, el: 0.2, d: 4200, L: 1100, head: -0.05, v: -0.003, side: 1 },
      { kind: 'frigate', az: -0.05, el: 0.27, d: 3000, L: 320, head: 0.12, v: 0.01, side: 0 },
      { kind: 'frigate', az: 0.55, el: 0.08, d: 3400, L: 300, head: -0.1, v: -0.012, side: 1 },
      { kind: 'battleship', az: 0.12, el: 0.05, d: 6500, L: 900, head: -0.03, v: -0.002, side: 1 },
      { kind: 'frigate', az: -0.7, el: 0.3, d: 3800, L: 280, head: 0.2, v: 0.012, side: 0 },
    ].slice(0, o.ships === undefined ? 7 : o.ships);
  }
  function dirOf(az, el) { return [Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)]; }
  /* a ship's screen frame now: centre [x, y], px per metre, unit along (screen), unit up (screen) */
  function shipFrame(cam, s, t, origin) {
    const d = dirOf(s.az, s.el), c = [origin[0] + d[0] * s.d, origin[1] + d[1] * s.d, origin[2] + d[2] * s.d];
    const p = cam.pk(c[0], c[1], c[2]);
    const k = p[3], sg = s.v >= 0 ? 1 : -1, ca = Math.cos(s.head), sa = Math.sin(s.head);
    const ax = ca * sg, ay = sa * sg;
    const shift = Math.abs(s.v) * s.L * t * k;          // it moves toward its bow
    return { x: p[0] + ax * shift, y: p[1] + ay * shift, k, ax, ay, ca, sa, sg, d: p[2], back: p[2] <= 0.05 };
  }
  function shipPts(s, F, L) {
    return PROFILES[s.kind].map(([u, v]) => [F.x + F.ax * u * L + F.sa * v * L, F.y + F.ay * u * L - F.ca * v * L]);
  }
  function paintShip(ctx, s, F, st, t, hazeK) {
    const L = s.L * F.k;
    if (L < 3) return;
    const PKs = LIB.sets._paint;
    const pts0 = shipPts(s, F, L);
    const pts = PKs ? PKs.rough(pts0, Math.round(s.az * 977 + s.d) + 1, 0.035, 2) : pts0;
    const dx = st.sunXY[0] - F.x, dy = st.sunXY[1] - F.y, dl = Math.hypot(dx, dy) || 1;
    const ox = dx / dl * Math.max(1, L * 0.012), oy = dy / dl * Math.max(1, L * 0.012);
    const fog = (c) => mix(c, SE.hex('#1a2238'), hazeK);
    const path = (cc) => Paint.poly(cc, pts);
    Paint.rim(ctx, path, css(fog(SE.hex(PAL.shipDk))), css(mix(SE.hex(PAL.shipLit), SE.hex(PAL.rim), 0.5)), ox * 1.4, oy * 1.4, 0.95 * (1 - hazeK * 0.6));
    ctx.save(); path(ctx); ctx.clip();
    // the upper hull a value lighter (one plane), panel bands along the hull, a few breaks across
    const R = rngOf(Math.round(s.az * 1000 + s.d));
    ctx.fillStyle = css(fog(SE.hex(PAL.shipMid)), 0.32);
    ctx.beginPath();
    pts.forEach((p, i) => { const q = [p[0] + ox * 2.2, p[1] + oy * 2.2]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); });
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = css(fog(SE.hex(PAL.shipDk)));
    ctx.beginPath(); pts.forEach((p, i) => { const q = [p[0] - ox * 0.5, p[1] - oy * 0.5 + L * 0.03]; i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill();
    ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const u0 = -0.45 + 0.85 * R(), w = 0.08 + 0.2 * R(), v = -0.04 + 0.12 * R();
      const a = [F.x + F.ax * u0 * L, F.y + F.ay * u0 * L - v * L], b = [F.x + F.ax * (u0 + w) * L, F.y + F.ay * (u0 + w) * L - v * L];
      ctx.strokeStyle = css(fog(R() < 0.5 ? SE.hex(PAL.shipMid) : SE.hex('#14161c')), 0.5); ctx.lineWidth = Math.max(0.6, L * 0.006);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    ctx.restore();
    // ports: a row of small warm lights along the hull
    const nP = Math.min(40, Math.round(L / 6));
    ctx.fillStyle = css(mix(SE.hex(PAL.port), SE.hex('#1a2238'), hazeK * 0.5), 0.85);
    for (let i = 0; i < nP; i++) {
      if (R() < 0.45) continue;
      const u = -0.4 + 0.75 * (i / nP), v = 0.01 + 0.02 * Math.floor(R() * 3);
      const x = F.x + F.ax * u * L, y = F.y + F.ay * u * L - v * L, r = Math.max(0.5, L * 0.0035);
      ctx.fillRect(x - r, y - r * 0.6, r * 2, r * 1.2);
    }
    void t;
  }
  /* the battle's state at time t: everything derived from seeds and t */
  function battleState(cam, st, t, o, origin) {
    const ships = fleet(o).map((s) => Object.assign({}, s, { F: shipFrame(cam, s, t, origin) }));
    return { ships };
  }
  /* paint the far battle (body colours). o: { ships, fighters, beams, flak, wreck, debris, seed, clip(ctx) } */
  function paint(ctx, cam, st, t, o) {
    o = o || {};
    const origin = o.origin || [0, 0, 0];
    const B = battleState(cam, st, t, o, origin);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (o.clip) o.clip(ctx);
    // far to near
    const order = B.ships.slice().sort((a, b) => b.d - a.d);
    for (const s of order) { if (s.F.back) continue; paintShip(ctx, s, s.F, st, t, clamp((s.d - 2500) / 6000, 0, 0.55)); }
    // the burning wreck: a broken frigate's bow section turning slowly, fire along the break, venting debris
    if (o.wreck !== false) {
      const w = { kind: 'frigate', az: 0.2 + 0.006 * t, el: 0.16 - 0.004 * t, d: 1500, L: 190, head: 0.5 + 0.1 * t, v: 0 };
      const F = shipFrame(cam, w, t, origin);
      if (!F.back) {
        const L = w.L * F.k;
        const pr = PROFILES.frigate.filter((p) => p[0] > -0.05).concat([[-0.02, 0.06], [-0.08, 0.02], [-0.03, -0.01], [-0.1, -0.05]]);
        const ca = Math.cos(w.head), sa = Math.sin(w.head);
        const pts = pr.map(([u, v]) => [F.x + (ca * u - sa * v) * L, F.y - (sa * u + ca * v) * L]);
        const dx = st.sunXY[0] - F.x, dy = st.sunXY[1] - F.y, dl = Math.hypot(dx, dy) || 1;
        Paint.rim(ctx, (cc) => Paint.poly(cc, pts), css(SE.hex('#1c1e24')), css(SE.hex(PAL.shipLit)), dx / dl * Math.max(1, L * 0.015), dy / dl * Math.max(1, L * 0.015), 0.85);
        // char and glowing breaks along the torn end
        const br = [F.x + (ca * -0.06) * L, F.y - (sa * -0.06) * L];
        ctx.fillStyle = css(SE.hex(PAL.fire), 0.85);
        for (let i = 0; i < 6; i++) {
          const fl = 0.6 + 0.4 * Math.sin(t * 9 + i * 2.1) * Math.sin(t * 4.3 + i);
          const u = -0.08 + 0.05 * Math.sin(i * 1.7), v = -0.04 + 0.025 * i;
          const x = F.x + (ca * u - sa * v) * L, y = F.y - (sa * u + ca * v) * L;
          ctx.beginPath(); ctx.ellipse(x, y, L * 0.018 * fl + 0.6, L * 0.012 * fl + 0.5, w.head, 0, TAU); ctx.fill();
        }
        // venting debris trail behind it (drifting away from the break)
        const R = rngOf(77);
        for (let i = 0; i < 40; i++) {
          const a = ((t * 0.35 + R()) % 1), dirx = -ca * (0.6 + 0.4 * R()) + (R() - 0.5) * 0.5, diry = sa * (0.6 + 0.4 * R()) + (R() - 0.5) * 0.5;
          const x = br[0] + dirx * a * L * 1.2, y = br[1] + diry * a * L * 1.2, r = Math.max(0.8, L * (0.008 + 0.03 * a));
          ctx.fillStyle = a < 0.2 ? css(SE.hex(PAL.fire), 0.8 * (1 - a * 4)) : css(mix(SE.hex('#3a3a44'), SE.hex('#5a4a44'), R()), 0.6 * (1 - a));
          ctx.beginPath(); ctx.ellipse(x, y, r * 1.6, r, a * 9 + i, 0, TAU); ctx.fill();
        }
        B.wreck = { F, br, L };
      }
    }
    // flak: dark puffs that grow and fade where bursts went off (the flashes are in emit)
    const nF = o.flak === undefined ? 26 : o.flak;
    const RF = rngOf((o.seed || 5) * 131 + 7);
    B.flak = [];
    for (let i = 0; i < nF; i++) {
      const s = B.ships[Math.floor(RF() * B.ships.length)] || null;
      const per = 1.6 + 1.4 * RF(), ph = RF() * per, life = (t + ph) % per, cyc = Math.floor((t + ph) / per);
      const R2 = rngOf(i * 977 + cyc * 13 + 3);
      if (!s || s.F.back) continue;
      const L = s.L * s.F.k;
      const x = s.F.x + (R2() - 0.5) * L * 1.4, y = s.F.y - (R2() - 0.3) * L * 0.5;
      const r = Math.max(1.5, L * 0.025) * (0.6 + 0.8 * R2());
      B.flak.push({ x, y, r, life });
      const g = smooth(0.0, 0.5, life), a = 1 - smooth(0.4, per, life);
      if (a <= 0.01) continue;
      ctx.fillStyle = css(SE.hex('#4a4650'), 0.75 * a);
      ctx.beginPath();
      for (let k = 0; k < 5; k++) { const aa = k / 5 * TAU + i; ctx.moveTo(x + Math.cos(aa) * r * 0.5 * g + r * g * 0.6, y + Math.sin(aa) * r * 0.5 * g); ctx.arc(x + Math.cos(aa) * r * 0.5 * g, y + Math.sin(aa) * r * 0.5 * g, r * g * 0.6, 0, TAU); }
      ctx.fill();
      ctx.fillStyle = css(SE.hex(PAL.smokeSun), 0.35 * a);
      ctx.beginPath(); ctx.arc(x + 0.25 * r * g, y - 0.25 * r * g, r * g * 0.45, 0, TAU); ctx.fill();
    }
    // debris: dark slivers turning, a glint when their face catches the sun
    const nD = o.debris === undefined ? 40 : o.debris;
    const RD = rngOf(911);
    for (let i = 0; i < nD; i++) {
      const az = -0.9 + 1.8 * RD(), el = 0.02 + 0.4 * RD(), d = 600 + 2400 * RD();
      const dd = dirOf(az + 0.004 * t * (RD() - 0.5), el + 0.003 * t * (RD() - 0.5));
      const p = cam.pk(origin[0] + dd[0] * d, origin[1] + dd[1] * d, origin[2] + dd[2] * d); if (p[2] < 1) continue;
      const sz = Math.max(0.8, (3 + 12 * RD()) * p[3]), rot = RD() * TAU + t * (RD() - 0.5) * 2.0;
      ctx.fillStyle = css(SE.hex('#262830'));
      ctx.beginPath(); ctx.moveTo(p[0] + Math.cos(rot) * sz, p[1] + Math.sin(rot) * sz); ctx.lineTo(p[0] + Math.cos(rot + 2.4) * sz * 0.5, p[1] + Math.sin(rot + 2.4) * sz * 0.5); ctx.lineTo(p[0] + Math.cos(rot + 3.6) * sz * 0.7, p[1] + Math.sin(rot + 3.6) * sz * 0.7); ctx.closePath(); ctx.fill();
      const gl = Math.pow(Math.max(0, Math.sin(rot * 2.0 + i)), 12);
      if (gl > 0.2) { ctx.fillStyle = css(SE.hex(PAL.rim), gl); ctx.fillRect(p[0] - 0.8, p[1] - 0.8, 1.6, 1.6); }
    }
    ctx.restore();
    return B;
  }
  /* the glows (emit layer, additive, HDR): engines, beams with their hit flashes, tracers, flak flashes, fighters and
     their trails, the wreck's fire. Same arguments as paint. */
  function emit(ctx, cam, st, t, o) {
    o = o || {};
    const origin = o.origin || [0, 0, 0];
    const B = battleState(cam, st, t, o, origin);
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (o.clip) o.clip(ctx);
    ctx.globalCompositeOperation = 'lighter';
    const glow = (x, y, r, rgb, a) => { if (r <= 0.2 || a <= 0.01) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, css(rgb, a)); g.addColorStop(0.25, css(rgb, a * 0.5)); g.addColorStop(1, css(rgb, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
    const line = (a, b, w, rgb, al) => { ctx.strokeStyle = css(rgb, al); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); };
    ctx.lineCap = 'round';
    // engines at the sterns
    for (const s of B.ships) {
      if (s.F.back) continue;
      const L = s.L * s.F.k, sg = s.v >= 0 ? 1 : -1;
      for (const v of [0.0, 0.035]) {
        const x = s.F.x - s.F.ax * 0.5 * L * sg * sg, y = s.F.y - s.F.ay * 0.5 * L - v * L;
        glow(x, y, Math.max(2, L * 0.04), SE.hex(PAL.engine), 0.7);
      }
    }
    // beams: a capital ship's gun to a target ship, on for a window, a flash where it lands
    const nB = o.beams === undefined ? 4 : o.beams;
    const RB = rngOf(313);
    for (let i = 0; i < nB; i++) {
      const per = 2.2 + 1.5 * RB(), ph = RB() * per, on = 0.55 + 0.4 * RB();
      const a0 = B.ships[i % B.ships.length], b0 = B.ships.find((s, j) => s.side !== a0.side && (j + i) % 2 === 0) || B.ships.find((s) => s.side !== a0.side);
      const u0 = RB() - 0.5, u1 = RB() - 0.5;
      const life = (t + ph) % per;
      if (!b0 || a0.F.back || b0.F.back || life > on) continue;
      const La = a0.L * a0.F.k, Lb = b0.L * b0.F.k;
      const A = [a0.F.x + a0.F.ax * u0 * La * 0.6, a0.F.y + a0.F.ay * u0 * La * 0.6 - 0.08 * La];
      const Bp = [b0.F.x + b0.F.ax * u1 * Lb * 0.6, b0.F.y + b0.F.ay * u1 * Lb * 0.6 - 0.02 * Lb];
      const k = smooth(0, 0.06, life) * (1 - smooth(on - 0.15, on, life));
      const col = SE.hex(a0.side === 0 ? PAL.beamA : PAL.beamB);
      const brush = (w, rgb, al, sd, gap) => {
        const n = 14, dx = Bp[0] - A[0], dy = Bp[1] - A[1], ll = Math.hypot(dx, dy) || 1, nx = -dy / ll, ny = dx / ll;
        const Rb = rngOf(sd + i * 31);
        ctx.strokeStyle = css(rgb, al); ctx.lineWidth = w;
        ctx.beginPath();
        for (let j = 0; j <= n; j++) {
          const u = j / n, off = (Rb() - 0.5) * w * 0.9, px = A[0] + dx * u + nx * off, py = A[1] + dy * u + ny * off;
          if (j === 0 || (gap && Rb() < gap)) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      };
      brush(8, col, 0.22 * k, 1, 0); brush(3.2, col, 0.55 * k, 2, 0); brush(1.4, SE.hex('#fff6e8'), 0.95 * k, 3, 0.12);
      glow(Bp[0], Bp[1], 10 + 14 * k, SE.hex('#ffe0b0'), 0.9 * k);
      glow(A[0], A[1], 6, col, 0.8 * k);
    }
    // point-defence tracers: streams of dashes from the ships outward
    const RT = rngOf(4242);
    for (let i = 0; i < (o.tracers === undefined ? 8 : o.tracers); i++) {
      const s = B.ships[Math.floor(RT() * B.ships.length)];
      const ang = RT() * TAU, rate = 6 + 4 * RT(), sp = 0.9 + 0.6 * RT();
      if (!s || s.F.back) continue;
      const L = s.L * s.F.k, ox = s.F.x + (RT() - 0.5) * L * 0.6, oy = s.F.y - L * 0.06;
      const len = L * (1.2 + RT());
      for (let k = 0; k < 6; k++) {
        const u = ((t * sp + k / rate * 1.6 + RT()) % 1);
        const x = ox + Math.cos(ang) * u * len, y = oy - Math.abs(Math.sin(ang)) * u * len;
        const dl = Math.max(2, L * 0.03);
        line([x, y], [x - Math.cos(ang) * dl, y + Math.abs(Math.sin(ang)) * dl], 1.4, SE.hex(PAL.tracer), 0.8 * (1 - u));
      }
    }
    // flak flashes (the puffs are painted in paint())
    const nF = o.flak === undefined ? 26 : o.flak;
    const RF = rngOf((o.seed || 5) * 131 + 7);
    for (let i = 0; i < nF; i++) {
      const s = B.ships[Math.floor(RF() * B.ships.length)] || null;
      const per = 1.6 + 1.4 * RF(), ph = RF() * per, life = (t + ph) % per, cyc = Math.floor((t + ph) / per);
      const R2 = rngOf(i * 977 + cyc * 13 + 3);
      if (!s || s.F.back) continue;
      const L = s.L * s.F.k;
      const x = s.F.x + (R2() - 0.5) * L * 1.4, y = s.F.y - (R2() - 0.3) * L * 0.5;
      const r = Math.max(1.5, L * 0.025) * (0.6 + 0.8 * R2());
      const f = 1 - smooth(0.0, 0.18, life);
      if (f > 0.01) glow(x, y, r * (1.5 + 1.5 * f), SE.hex(PAL.flak), 0.95 * f);
    }
    // fighters: arrowheads on long curved runs, trails behind
    const nFi = o.fighters === undefined ? 7 : o.fighters;
    const RFi = rngOf(1717);
    for (let i = 0; i < nFi; i++) {
      const per = 2.4 + 2.0 * RFi(), ph = RFi() * per, u = ((t + ph) % per) / per;
      const az0 = -1.0 + 2.0 * RFi(), el0 = 0.05 + 0.35 * RFi(), daz = (RFi() < 0.5 ? -1 : 1) * (0.6 + 0.8 * RFi()), del = (RFi() - 0.5) * 0.3, d = 220 + 500 * RFi();
      const col = SE.hex(RFi() < 0.5 ? PAL.engine : PAL.flak);
      const pos = (uu) => { const dd = dirOf(az0 + daz * uu, el0 + del * uu + 0.06 * Math.sin(uu * 3.0)); return cam.pk(origin[0] + dd[0] * d, origin[1] + dd[1] * d, origin[2] + dd[2] * d); };
      const head = pos(u); if (head[2] < 1) continue;
      const pts = []; for (let k = 0; k <= 10; k++) { const q = pos(Math.max(0, u - k * 0.012)); if (q[2] > 1) pts.push(q); }
      for (let k = 1; k < pts.length; k++) line(pts[k - 1], pts[k], Math.max(0.8, 2.2 * (1 - k / pts.length)), col, 0.65 * (1 - k / pts.length));
      glow(head[0], head[1], 4.5, col, 0.9);
      const fire = (Math.floor((t + ph) * 5) % 4 === 0) ? 1 : 0;
      if (fire && pts.length > 1) { const dx = head[0] - pts[1][0], dy = head[1] - pts[1][1], l = Math.hypot(dx, dy) || 1; line(head, [head[0] + dx / l * 40, head[1] + dy / l * 40], 1.2, SE.hex(PAL.tracer), 0.8); }
    }
    // the wreck's fire
    if (o.wreck !== false) {
      const w = { kind: 'frigate', az: 0.2 + 0.006 * t, el: 0.16 - 0.004 * t, d: 1500, L: 190, head: 0.5 + 0.1 * t, v: 0 };
      const F = shipFrame(cam, w, t, origin);
      if (!F.back) {
        const L = w.L * F.k, ca = Math.cos(w.head), sa = Math.sin(w.head);
        for (let i = 0; i < 4; i++) {
          const u = -0.08, v = -0.04 + 0.03 * i, fl = 0.6 + 0.4 * Math.sin(t * 11 + i * 1.3);
          glow(F.x + (ca * u - sa * v) * L, F.y - (sa * u + ca * v) * L, L * 0.09 * fl + 3, SE.hex(PAL.fire), 0.7);
        }
      }
    }
    ctx.restore();
  }

  /* the hull's silhouette on screen: the sky above it is where the battle is painted */
  function hullClip(cam, R, zc) {
    const a = -R - cam.y, b = zc - cam.z;
    const hits = (e) => { const f = a * Math.cos(e) - b * Math.sin(e); return Math.abs(f) <= R; };
    let lo = -1.4, hi = 0.6;
    if (!hits(lo)) return null;
    for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (hits(m)) lo = m; else hi = m; }
    const te = Math.tan(lo), c = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
    const yAt = (sx) => { const xc = (sx - cam.px) / cam.F, dz = -s * xc + c; return cam.py - cam.F * dz * te; };
    return (ctx) => { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(cam.W, 0); ctx.lineTo(cam.W, yAt(cam.W) - 2); ctx.lineTo(0, yAt(0) - 2); ctx.closePath(); ctx.clip(); };
  }

  /* handrails (as hull-orbit) */
  function drawRail(ctx, cam, st, rail, xa, xb, ground) {
    const k = cam.pxPerMXZ((xa + xb) / 2, rail.z);
    const y = (x) => ground(x, rail.z) + rail.h;
    const a = cam.p(xa, y(xa), rail.z), b = cam.p(xb, y(xb), rail.z);
    const w = Math.max(1.2, 0.045 * k);
    const Lt = st.lightAt((xa + xb) / 2, y(xa), rail.z);
    const pal = st.pal;
    const post = (x) => {
      const g = cam.p(x, ground(x, rail.z), rail.z), tp = cam.p(x, y(x), rail.z);
      const pw = Math.max(1, 0.035 * k);
      Paint.rim(ctx, (c) => { c.beginPath(); c.moveTo(g[0] - pw, g[1]); c.lineTo(tp[0] - pw * 0.8, tp[1]); c.lineTo(tp[0] + pw * 0.8, tp[1]); c.lineTo(g[0] + pw, g[1]); c.closePath(); },
        css(st.shade(pal.rail, 0.85)), css(pal.rim), Lt.lx * 1.2, -Lt.ly * 1.2, st.rimA * 0.8);
    };
    post(xa);
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
    const path = (c) => { c.beginPath(); c.moveTo(a[0] + nx * w / 2, a[1] + ny * w / 2); c.lineTo(b[0] + nx * w / 2, b[1] + ny * w / 2); c.lineTo(b[0] - nx * w / 2, b[1] - ny * w / 2); c.lineTo(a[0] - nx * w / 2, a[1] - ny * w / 2); c.closePath(); };
    Paint.rim(ctx, path, css(st.shade(pal.rail, 0.95)), css(pal.rim), Lt.lx * Math.max(0.8, w * 0.35), -Lt.ly * Math.max(0.8, w * 0.35), st.rimA);
  }

  LIB.registerSet('space-battle', {
    label: 'Space battle above a planet',
    about: 'A fleet action seen from the dorsal hull of a capital ship: capital ships in silhouette with lit edges, beams, tracers, flak, fighters streaking past, a burning wreck and debris, the planet below and the sun on its limb.',
    deps: { sets: ['_paint'] },
    params: { R: 10, zc: 9, x0: -40, x1: 40, sunX: -0.42, sunElev: 0.2, planetDown: 1.02, planetR: 1.15, rails: null, anchor: [-3.2, 8.4], battle: {} },
    paint, emit, hullClip,
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.6, z: 3.0, yaw: 0.0, F: 760, py: 430 },
      stage: { x: 0.0, z: 9.0, cam: { x: -0.3, y: 1.1, z: 4.4, yaw: 0.0, F: 1000, py: 380 } },
      costumes: ['space-suit'],
    },
    create(set) {
      const PK = LIB.set('_paint');
      const R = set.R, zc = set.zc;
      const ground = (x, z) => { const dz = z - zc; return Math.abs(dz) < R ? Math.sqrt(R * R - dz * dz) - R : -R; };
      const sl = Math.hypot(set.sunX, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunX / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const dist = 1 / Math.sin(set.planetR);
      const cd = [0, -Math.sin(set.planetDown), Math.cos(set.planetDown)];
      const plC = [cd[0] * dist, cd[1] * dist, cd[2] * dist];
      const SUN_R = 0.012;
      const rails = set.rails || [{ z: zc - 0.85, x0: -6, x1: 6, h: 0.26 }, { z: zc + 0.95, x0: -6, x1: 6, h: 0.26 }];
      const bo = set.battle || {};
      return {
        glsl: PK.glsl + WORLD,
        ground, gravity: 0,
        wind: () => [0, 0, 0],
        gait: { lope: 0, cadence: 0.75, bob: 0.5, lift: 0.9, kick: 0.25 },
        shadow: {
          elev: set.sunElev, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.82, blur: 0.7, contactAlpha: 0.7, contactBlur: 0.9, color: PAL.shadow, taper: true,
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : Object.assign({}, PALC);
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0] || 1) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.sunElev, sunVis: 1, sunK: 1, sunXY, sunDir, windAt: () => 0, sceneT, shot: info.shot, filmT: info.t, rimA: 1.0, shaderTime: sceneT, gravity: 0 };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.08);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.7 + 0.3 * Math.exp(-l / 700) };
          };
          st.hazeK = () => 0;
          st.hazeColXZ = () => pal.horizon;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 40), uSunVis: behind ? 0 : 1, uSunVisG: 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSkyTop: lin(pal.skyTop), uGlowM: lin(pal.glow, 1.5),
            uPlC: plC, uPlSea: lin(pal.plSea), uPlLand: lin(pal.plLand), uPlLand2: lin(pal.plLand2), uPlCloud: lin(pal.plCloud), uPlAtm: lin(pal.plAtm), uPlNight: lin(pal.plNight), uPlHaze: lin(pal.plHaze),
            uPlateA: lin(pal.plateA), uPlateB: lin(pal.plateB), uPlateC: lin(pal.plateC), uSeam: lin(pal.seam), uKey: lin(pal.key), uFill: lin(pal.fill, 0.62), uRimG: lin(pal.rim, 0.5),
            uHull: [R, zc, set.x0, set.x1],
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: behind ? [0, 0, 0] : lin(pal.glow, 0.12),
            uExposure: 1.0, uBloomK: 0.36, uSat: 1.0, uVignette: 0.36, uFlare: behind ? 0 : 0.04, uFlareCol: lin('#ffd2a0'),
            uShadowTint: [0.84, 0.9, 1.14], uHighTint: [1.06, 1.0, 0.9],
          };
          return st;
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          for (const rl of rails) {
            for (let x = rl.x0; x < rl.x1 - 1e-6; x += 1.2) {
              const xb = Math.min(x + 1.2, rl.x1);
              if (cam.toCam(x, 0, rl.z)[2] < 0.3) continue;
              const q = [cam.p(x, ground(x, rl.z), rl.z), cam.p(xb, ground(xb, rl.z), rl.z), FIG.shadowPt(cam, xb, ground(xb, rl.z) + rl.h, rl.z, ground, sd, tanE), FIG.shadowPt(cam, x, ground(x, rl.z) + rl.h, rl.z, ground, sd, tanE)];
              ctx.fillStyle = '#000'; ctx.globalAlpha = 0.5; ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
            }
          }
        },
        near(add, st, cam, W) {
          const t = st.sceneT;
          // the battle: one item far beyond everything (drawn first), its glows into the emit layer
          const clip = hullClip(cam, R, zc);
          const o = Object.assign({ clip, origin: [0, 0, 0] }, bo);
          const fx = cam.x + Math.sin(cam.yaw) * 3000, fz = cam.z + Math.cos(cam.yaw) * 3000;
          add(fx, fz, (c) => paint(c, cam, st, t, o), 1e5, 0, (c) => emit(c, cam, st, t, o));
          for (const rl of rails) {
            for (let x = rl.x0; x < rl.x1 - 1e-6; x += 1.2) {
              const xb = Math.min(x + 1.2, rl.x1);
              add((x + xb) / 2, rl.z, (c) => drawRail(c, cam, st, rl, x, xb, ground), 1.5);
            }
          }
          if (set.anchor) {
            const [ax, az] = set.anchor;
            add(ax, az, (c) => {
              const g = ground(ax, az), k = cam.pxPerMXZ(ax, az);
              const p = cam.p(ax, g + 0.05, az), Lt = st.lightAt(ax, g, az);
              Paint.rim(c, (cc) => { cc.beginPath(); cc.ellipse(p[0], p[1] + 0.02 * k, 0.12 * k, 0.035 * k, 0, 0, TAU); }, css(st.shade(st.pal.rail, 0.8)), css(st.pal.rim), Lt.lx, -Lt.ly, st.rimA * 0.6);
            }, 1);
          }
        },
        railPt: (i, x) => { const rl = rails[i]; return [x, ground(x, rl.z) + rl.h, rl.z]; },
      };
    },
  });
})();
