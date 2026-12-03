/* ============================================================================
   SET: battlefield  -  a trampled field late in the day, in smoke and fire.
   ----------------------------------------------------------------------------
   The camera looks along +z across a churned field toward a low sun that hangs
   as a red disc in a pall of smoke. Two hazed ridges close the view (the far
   one with a treeline). The pall is banks of smoke with crisp billowed edges,
   lit on the sun side; dark columns rise from fires on the horizon and lean
   into it. On the field: broken carts (one burning), fallen banners, spears
   and shafts stuck in the earth, smoke rising from the fires near the camera
   as billowed shapes, low drifting banks, earth clods and trampled tufts in
   the foreground.
   The fires are FX fires (effects/fire.js) the set brings itself at set.fires
   (create() returns them as effects; their light reaches this ground through
   fxLight); the set paints the scorch under each, the char on a burning cart
   and the smoke columns above them. [port-back 2: the flames moved here from
   the scene, scenes/h2-battle.js, with the same options]
   Parameters (scene spec: set: { name: 'battlefield', ... }):
     sunS, sunElev     sun azimuth (x/z slope) and elevation (rad)
     pall              smoke coverage (0..1.5), cols: far columns on (true/false)
     fires             [{x, z, s, w, d, fx}] fire places and sizes: the scorch and smoke at
                       x, z, s; the FX fire at [x, 0, z] with size s, w (default s),
                       d (default 0.65 s), seed (list index + 1); fx: {...} overrides any
                       fire option for that one (the first burns on the cart, 0.3 m over)
     flames            true: the set's own FX fires; false: none (the scene adds its own);
                       {...}: options added to every fire (light, wind, intensity ...)
     carts             [{x, z, yaw, kind: 'tipped' | 'wheelless' | 'burnt'}]
     banners           [{x, z, yaw, col, dev}] fallen banners
     shafts            number of spears / shafts stuck in the ground (seeded)
     clods             foreground earth clods and tufts (seeded count)
     mounds            true: dark earth banks at the lower frame corners
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  /* smoke-darkened late afternoon: ochre low sky, a red sun, violet-grey smoke, warm rims */
  const PAL0 = {
    zenith: '#2e2a3a', upper: '#584a58', low: '#a86a4c', lowSun: '#e08c48', horizon: '#a87058', horizonSun: '#e8a058',
    glow: '#ff8a3c', sun: '#ff9a4a', smoke: '#4e4450', smokeDk: '#2a2229', smokeLit: '#b87a5c', smokeRim: '#ffb070',
    mist: '#a07868', mistSun: '#e8a070', amb: '#5e4e5e', sunG: '#ff9450', rim: '#ffb070', veil: '#2e2630',
    earth: '#4e3c2c', mud: '#2e231b', grass: '#5c5836', haze: '#86605a', hill: '#4a3a46', hillFar: '#6a5058',
    smokeSun: '#f0a070', fire: '#ff8a30', wood: '#3a2a20',
  };
  const PALC = {};
  for (const k in PAL0) PALC[k] = SE.hex(PAL0[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uBSunVisG;
uniform vec3 uBZenith, uBUpper, uBLow, uBLowSun, uBHorizon, uBHorizonSun, uBGlow;
uniform vec3 uBSmoke, uBSmokeDk, uBSmokeLit, uBSmokeRim;
uniform vec3 uBEarth, uBMud, uBGrass, uBAmbG, uBSunG, uBHaze, uBHill, uBHillFar;
uniform vec4 uBPall;   // coverage, columns on, drift, unused

vec3 skyGradB(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5*dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uBHorizon, uBHorizonSun, pow(az, 8.0));
  vec3 low = mix(uBLow, uBLowSun, pow(az, 4.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.08, e));
  c = mix(c, uBUpper, smoothstep(0.08, 0.4, e));
  c = mix(c, uBZenith, smoothstep(0.3, 0.9, e));
  return c;
}
float sunDiscB(vec3 d){
  float az = atan(d.x, d.z) - atan(uSunDir.x, uSunDir.z);
  float el = asin(clamp(d.y, -1.0, 1.0)) - asin(clamp(uSunDir.y, -1.0, 1.0));
  float r = length(vec2(az, el)) / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
}
/* one bank of smoke in direction space: billows with crisp edges, lit where they face the sun */
vec4 bankB(vec3 d, vec2 sc, float seed, float e0, float e1, float thr, float darkK){
  float e = d.y;
  if (e < -0.02) return vec4(0.0);
  float az = atan(d.x, d.z);
  vec2 q = vec2(az * sc.x + uTime * uBPall.z + seed, e * sc.y);
  vec2 w = vec2(fbm3(q * 0.7 + 1.3 + seed), fbm3(q * 0.7 + 7.1 - seed)) - 0.5;
  vec2 qq = q + 1.0 * w;
  float n = fbm5(qq);
  float band = smoothstep(e0 - 0.03, e0 + 0.04, e) * (1.0 - smoothstep(e1 - 0.08, e1 + 0.1, e));
  float th = mix(0.95, thr, band * clamp(uBPall.x, 0.0, 1.5));
  float dens = smoothstep(th, th + 0.035, n);
  if (dens <= 0.0) return vec4(0.0);
  vec2 sd = vec2(atan(uSunDir.x, uSunDir.z) - az, uSunDir.y - e) * sc;
  vec2 sdn = sd / (length(sd) + 1e-4);
  float n2 = fbm5(qq + sdn * 0.09);
  float lit = smoothstep(0.25, 0.8, clamp(0.5 + (n - n2) * 8.0, 0.0, 1.0));
  float m = max(dot(d, uSunDir), 0.0);
  vec3 col = mix(uBSmokeDk, uBSmoke, smoothstep(0.0, 0.9, vnoise(qq * 2.0)) * 0.6 + 0.2);
  col = mix(col, uBSmokeLit, lit * (0.12 + 0.88 * pow(m, 4.0)));
  // the silver edge round the billows nearest the sun, and the sun's colour soaking the thin parts
  float edge = 1.0 - smoothstep(th + 0.0, th + 0.06, n);
  col += uBSmokeRim * edge * 1.6 * pow(m, 8.0) * 0.8;
  col *= darkK;
  col *= 0.93 + 0.12 * vnoise(qq * vec2(6.0, 14.0));
  return vec4(col, dens);
}
/* the far columns: dark plumes rising off the horizon and leaning into the pall */
vec4 columnsB(vec3 d){
  if (uBPall.y < 0.5 || d.y < -0.01) return vec4(0.0);
  float az = atan(d.x, d.z), e = max(d.y, 0.0);
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++){
    float fi = float(i);
    float a0 = -0.62 + 0.4 * fi + 0.07 * sin(fi * 2.3);
    float lean = 0.55 + 0.25 * fract(fi * 0.37);
    float cx = a0 + lean * pow(e, 0.9) * 1.6;
    float w = 0.007 + 0.016 * fract(fi * 0.71) + e * 0.55;
    float n = fbm3(vec2((az - cx) * 40.0 + fi * 7.0, e * 26.0 - uTime * 0.35 + fi));
    float dist = abs(az - cx) + (n - 0.5) * w * 1.3;
    float k = (1.0 - smoothstep(w * 0.85, w, dist)) * smoothstep(-0.005, 0.006, e) * (1.0 - smoothstep(0.18, 0.34, e));
    if (k <= 0.0) continue;
    float side = clamp((cx - az) / w * sign(uSunDir.x + 1e-4) * 0.5 + 0.5, 0.0, 1.0);
    vec3 col = mix(uBSmokeDk * 1.1, uBSmoke * 1.1, side * 0.6 + 0.2 * n);
    col += uBSmokeRim * 0.35 * (1.0 - smoothstep(w * 0.55, w, dist)) * smoothstep(w * 0.4, w, dist);
    float a = k * (1.0 - acc.a);
    acc.rgb += col * a; acc.a += a;
  }
  return acc;
}
vec3 skyB(vec3 d, out float raySrc){
  vec3 c = skyGradB(d);
  float m = max(dot(d, uSunDir), 0.0);
  c += uBGlow * (0.18 * pow(m, 6.0) + 0.35 * pow(m, 60.0));
  vec4 hi = bankB(d, vec2(1.6, 5.0), 3.1, 0.1, 0.7, 0.37, 1.0);
  vec4 lo = bankB(d, vec2(2.6, 9.0), 8.7, 0.0, 0.2, 0.36, 0.82);
  vec4 cl = columnsB(d);
  float disc = sunDiscB(d);
  float aSm = 1.0 - (1.0 - hi.a) * (1.0 - lo.a) * (1.0 - cl.a);
  c = mix(c, hi.rgb, hi.a);
  c = mix(c, cl.rgb / max(cl.a, 1e-3), cl.a);
  c = mix(c, lo.rgb, lo.a);
  // the sun: a disc that shows through the smoke, dimmed and reddened where the smoke is thick
  vec3 sc = uSunCol * mix(vec3(1.0), vec3(1.0, 0.55, 0.3), aSm);
  c += sc * disc * uSunVis * (1.0 - 0.72 * aSm);
  raySrc = (disc * (1.0 - aSm * 0.85) * 1.2 + pow(m, 40.0) * 0.5 * (1.0 - aSm * 0.7)) * uSunVis;
  return c;
}
/* a ridge's top elevation (as d.y) at an azimuth */
float ridgeE(float az, float D, float H, float seed, float trees){
  float h = H * (0.5 + 0.7 * fbm3(vec2(az * 4.0 + seed, seed * 0.3)));
  h += trees * (0.35 + 0.65 * smoothstep(0.35, 0.6, vnoise(vec2(az * 9.0 + seed, 1.0)))) * (0.6 + 0.4 * vnoise(vec2(az * 140.0 + seed, 3.0)));
  return (h - uCam.y) / D;
}
vec3 groundB(vec3 P, vec3 dn, float D){
  vec2 p = P.xz;
  float fade = 1.0 - smoothstep(20.0, 120.0, D);
  float n = fbm3(p * vec2(0.16, 0.11));
  float n2 = vnoise(p * vec2(1.3, 0.5));
  vec3 alb = mix(uBMud, uBEarth, smoothstep(0.2, 0.8, n));
  float grassK = smoothstep(0.42, 0.72, fbm3(p * 0.06 + 3.0));
  alb = mix(alb, uBGrass * (0.8 + 0.35 * n2), grassK * 0.7);
  // trampled: dry-brush streaks along the charge (z), churned dark flecks, ruts
  float stv = vnoise(vec2(p.x * 2.1 + 0.12 * p.y, p.y * 0.16));
  alb *= 0.8 + 0.38 * stv * (0.45 + 0.55 * fade);
  float churn = smoothstep(0.7, 0.88, vnoise(p * vec2(3.0, 2.0) + 1.7)) * fade;
  alb = mix(alb, uBMud * 0.55, churn * 0.65);
  float churn2 = smoothstep(0.6, 0.8, vnoise(p * vec2(1.1, 0.7) + 8.3)) * (0.5 + 0.5 * fade);
  alb = mix(alb, uBMud * 0.75, churn2 * 0.4);
  float r1 = exp(-pow((abs(p.x - 2.2 - 0.9 * sin(p.y * 0.05)) - 0.75) / 0.12, 2.0));
  float r2 = exp(-pow((abs(p.x + 6.5 - 1.6 * sin(p.y * 0.04 + 1.0)) - 0.75) / 0.12, 2.0));
  alb *= 1.0 - 0.3 * max(r1, r2) * fade * (0.6 + 0.4 * vnoise(vec2(p.y * 0.6, 4.0)));
  float tuft = smoothstep(0.84, 0.95, vnoise(p * vec2(5.5, 2.2) + 5.0)) * fade;
  alb = mix(alb, uBGrass * 1.35, tuft * 0.45);
  // light: dull smoky ambient, the low sun grazing through the smoke
  vec3 col = alb * (uBAmbG + uBSunG * 0.32 * uBSunVisG);
  // puddles in the ruts and hollows mirror the low sky
  float pd = smoothstep(0.75, 0.79, fbm3(p * vec2(0.95, 0.62) + 11.0)) * (0.3 + 0.7 * fade);
  pd = max(pd, max(r1, r2) * smoothstep(0.55, 0.75, vnoise(vec2(p.y * 0.25, 9.0))) * 0.8 * fade);
  vec3 rd = vec3(dn.x, -dn.y, dn.z);
  float rs;
  vec3 sk = skyGradB(rd) + uBGlow * 0.25 * pow(max(dot(rd, uSunDir), 0.0), 20.0);
  col = mix(col, sk * 0.3, pd * 0.45);
  // the wet sheen under the sun
  float m = max(dot(rd, uSunDir), 0.0);
  col += uBSunG * pow(m, 24.0) * 0.16 * (0.3 + pd) * uBSunVisG;
  // the foreground falls into shade
  col *= mix(0.46, 1.0, smoothstep(2.0, 12.0, D));
  col = mix(col, uBZenith * 0.3, (1.0 - smoothstep(1.5, 7.0, D)) * 0.25);
  col += alb * fxLight(P, 1.0) * 1.7;
  return col;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 ro = uCam;
  float lenD = length(d);
  float tG = d.y < -1e-6 ? ro.y / (-d.y) : 1e9;
  float DG = tG * lenD;
  float az = atan(dn.x, dn.z);
  float px = 1.0 / uF;
  const float D1 = 380.0, D2 = 900.0;
  float e1 = ridgeE(az, D1, 7.0, 1.7, 4.5);
  float e2 = ridgeE(az + 0.3, D2, 26.0, 5.3, 8.0);
  vec3 col;
  if (tG < 1e8 && DG < D1){
    vec3 P = ro + d * tG;
    col = groundB(P, dn, DG);
    depth = tG;
    float hk = 1.0 - exp(-max(DG - 5.0, 0.0) * 0.016);
    vec3 hc = mix(uBHaze, uBHorizonSun * 0.8, 0.25 * pow(max(dot(dn, uSunDir), 0.0), 4.0));
    col = mix(col, hc, hk * 0.75);
  } else {
    col = skyB(dn, raySrc);
    // the far ridge, then the near one, each with a soft edge and a warm rim on top
    float c2 = smoothstep(-0.8 * px, 0.8 * px, e2 - dn.y);
    vec3 h2 = mix(uBHillFar, uBHaze * 1.1, 0.35) * (0.92 + 0.12 * vnoise(vec2(az * 30.0, dn.y * 400.0)));
    h2 += uBGlow * 0.5 * exp(-max(e2 - dn.y, 0.0) / px / 1.4) * pow(max(dot(dn, uSunDir), 0.0), 3.0);
    col = mix(col, h2, c2 * 0.85);
    float c1 = smoothstep(-0.8 * px, 0.8 * px, e1 - dn.y);
    vec3 h1 = mix(uBHill, uBHaze, 0.3) * (0.9 + 0.14 * vnoise(vec2(az * 60.0, dn.y * 600.0)));
    h1 += uBGlow * 0.7 * exp(-max(e1 - dn.y, 0.0) / px / 1.3) * pow(max(dot(dn, uSunDir), 0.0), 3.0);
    col = mix(col, h1, c1);
    if (c1 > 0.5 || c2 > 0.5){ depth = (c1 > 0.5 ? D1 : D2) / lenD; raySrc *= 1.0 - max(c1, c2); }
    // the low smoke drifting across the foot of the ridges
    vec4 lo = bankB(dn, vec2(3.2, 30.0), 2.2, -0.02, 0.03, 0.4, 0.9);
    col = mix(col, lo.rgb, lo.a * 0.85);
  }
  return col;
}
`;

  /* ======================================================================
     DRESSING (canvas, world space)
     ==================================================================== */
  const DEFAULT_FIRES = [{ x: -5.5, z: 24.0, s: 1.6, w: 1.6, d: 1.0, fx: { at: [-5.2, 0, 24.2] } }, { x: 7.8, z: 31.0, s: 2.2, w: 2.0, d: 1.4 }, { x: -13.0, z: 40.0, s: 2.6, w: 2.4, d: 1.6 }, { x: 2.4, z: 46.0, s: 1.8, w: 1.8, d: 1.2 }];
  /* the FX fire for one entry of set.fires (the options h2-battle used to add from the scene) */
  const fireFx = (f, i, extra) => FX.make('fire', Object.assign({ at: [f.x, 0, f.z], size: f.s, w: f.w || f.s, d: f.d || 0.65 * f.s, seed: i + 1, layer: 'near' }, extra && typeof extra === 'object' ? extra : null, f.fx));
  const DEFAULT_CARTS = [{ x: -5.0, z: 24.4, yaw: 0.5, kind: 'burnt' }, { x: 9.5, z: 19.5, yaw: -0.9, kind: 'tipped' }, { x: -10.5, z: 13.0, yaw: 1.9, kind: 'wheelless' }];
  const DEFAULT_BANNERS = [{ x: 3.6, z: 8.6, yaw: 0.7, col: '#8a1e22', dev: '#e0c070' }, { x: -7.8, z: 19.5, yaw: -0.4, col: '#2a3a6a', dev: '#e8dcc0' }];

  /* a helper for world-space painting in a local frame (x across, y up, z along) */
  function frame(cam, ox, oz, yaw, oy) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const W3 = (u, y, v) => [ox + c * u + s * v, (oy || 0) + y, oz - s * u + c * v];
    const P = (u, y, v) => { const w = W3(u, y, v); return cam.pk(w[0], w[1], w[2]); };
    return { W3, P, c, s };
  }

  function drawCart(ctx, cam, k, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const F = frame(cam, k.x, k.z, k.yaw), P = F.P;
    const hz = st.hazeK(k.x, k.z), hc = st.hazeColXZ(k.x, k.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.7), a);
    const Lt = st.lightAt(k.x, 1, k.z), k0 = P(0, 0.8, 0)[3];
    const ox = Lt.lx * Math.max(0.8, 0.018 * k0), oy = -Lt.ly * Math.max(0.8, 0.018 * k0), ra = st.rimA * (1 - hz * 0.6);
    const rimC = C(st.pal.rim);
    const burnt = k.kind === 'burnt';
    const wood = burnt ? '#1e1714' : '#5a4030', woodDk = burnt ? '#120e0c' : '#3a2a20';
    const poly = (pts) => { const q = pts.map((p) => P(p[0], p[1], p[2])); return (cc) => Paint.poly(cc, q); };
    const fill = (pts, col, rk) => Paint.rim(ctx, poly(pts), C(st.shade(col, 1.0)), rimC, ox, oy, ra * (rk === undefined ? 1 : rk));
    // the bed: 2.4 x 1.3, tipped onto one corner (tipped) or sitting on its axle
    const L = 1.25, Wd = 0.68, tilt = k.kind === 'tipped' ? 0.42 : k.kind === 'wheelless' ? 0.22 : 0.08;
    const y0 = k.kind === 'wheelless' ? 0.12 : 0.55;
    const Y = (u, v) => y0 + tilt * (u / Wd) * 0.9 + (k.kind === 'wheelless' ? -0.1 * (v / L) : 0);
    // shafts first (behind), poking up out of the wreck
    ctx.lineCap = 'round';
    for (const sx of [-0.35, 0.35]) {
      const a = P(sx, Y(sx, -L), -L), b = P(sx * 1.4 + (k.kind === 'tipped' ? 0.3 : 0), k.kind === 'tipped' ? 1.6 : 0.1, -L - 1.6);
      ctx.strokeStyle = C(st.shade(woodDk, 0.9)); ctx.lineWidth = Math.max(1, 0.07 * a[3]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    // the far side board, floor and near side board
    fill([[-Wd, Y(-Wd, -L), -L], [Wd, Y(Wd, -L), -L], [Wd, Y(Wd, L), L], [-Wd, Y(-Wd, L), L]], woodDk, 0.4);
    const hb = 0.42;
    for (const side of [-1, 1]) {
      const u = side * Wd;
      const pts = [[u, Y(u, -L), -L], [u, Y(u, L), L], [u, Y(u, L) + hb * (burnt ? 0.5 : 1), L], [u, Y(u, -L) + hb * (burnt ? 0.8 : 1), -L]];
      fill(pts, wood, 0.8);
      // planks: soft dark lines along the board, a broken end
      for (let j = 1; j < 3; j++) {
        const a = P(u, Y(u, -L) + hb * j / 3, -L), b = P(u, Y(u, L) + hb * j / 3 * (burnt ? 0.5 : 1), L);
        ctx.strokeStyle = C(st.shade(woodDk, 0.6), 0.6); ctx.lineWidth = Math.max(0.6, 0.012 * a[3]);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }
    // end boards
    for (const v of [-L, L]) fill([[-Wd, Y(-Wd, v), v], [Wd, Y(Wd, v), v], [Wd, Y(Wd, v) + hb, v], [-Wd, Y(-Wd, v) + hb, v]], wood, 0.7);
    // spilled load: sacks and a barrel beside it
    if (!burnt) {
      for (const sk of [[Wd + 0.4, -0.3], [Wd + 0.75, 0.25], [-Wd - 0.5, 0.7]]) {
        const b = P(sk[0], 0, sk[1]), kk = b[3], hh = 0.38 * kk, ww = 0.26 * kk;
        Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(b[0] - ww, b[1]); cc.quadraticCurveTo(b[0] - ww * 1.15, b[1] - hh * 0.8, b[0] - ww * 0.2, b[1] - hh); cc.quadraticCurveTo(b[0] + ww * 1.2, b[1] - hh * 0.9, b[0] + ww, b[1]); cc.closePath(); }, C(st.shade('#9a8462', 0.95)), rimC, ox, oy, ra * 0.8);
      }
    } else {
      // the char glows along the broken edges where the fire still eats it
      const f = 0.6 + 0.4 * Math.sin(t * 7.0 + k.x) * Math.sin(t * 3.1);
      ctx.strokeStyle = css(mix(SE.hex('#ff7a2a'), SE.hex('#ffd070'), 0.3), 0.5 + 0.3 * f); ctx.lineWidth = Math.max(0.8, 0.02 * k0);
      for (const side of [-1, 1]) {
        const u = side * Wd, a = P(u, Y(u, -L) + hb * 0.8, -L), b = P(u, Y(u, L) + hb * 0.5, L), m = P(u, Y(u, 0) + hb * 0.5, 0);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(m[0], m[1] + 0.05 * k0); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
    }
    // wheels: one on the axle, one fallen flat (tipped) or both gone (wheelless)
    const wheel = (cx, cy, cz, flat, rr) => {
      const n = 20, ring = [], hub = P(cx, cy, cz);
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU;
        ring.push(flat ? P(cx + Math.cos(a) * rr, cy, cz + Math.sin(a) * rr) : P(cx, cy + Math.sin(a) * rr, cz + Math.cos(a) * rr));
      }
      ctx.strokeStyle = C(st.shade(woodDk, 0.9)); ctx.lineWidth = Math.max(1.1, 0.07 * hub[3]); ctx.lineJoin = 'round';
      ctx.beginPath(); ring.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke();
      ctx.globalAlpha = ra * 0.7; ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.6, 0.02 * hub[3]);
      ctx.beginPath(); for (let i = 0; i <= n / 2; i++) { const q = ring[(i + 2) % n]; if (i) ctx.lineTo(q[0] + ox * 0.6, q[1] + oy * 0.6); else ctx.moveTo(q[0] + ox * 0.6, q[1] + oy * 0.6); } ctx.stroke(); ctx.globalAlpha = 1;
      ctx.strokeStyle = C(st.shade(woodDk, 0.8)); ctx.lineWidth = Math.max(0.7, 0.035 * hub[3]);
      for (let i = 0; i < 8; i++) { if (burnt && i % 3 === 0) continue; const q = ring[(i * n / 8) | 0]; ctx.beginPath(); ctx.moveTo(hub[0], hub[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.fillStyle = C(st.shade('#2a2018', 0.9)); ctx.beginPath(); ctx.arc(hub[0], hub[1], Math.max(1, 0.08 * hub[3]), 0, TAU); ctx.fill();
    };
    if (k.kind !== 'wheelless') wheel(-Wd - 0.08, 0.55, 0.1, false, 0.55);
    if (k.kind === 'tipped') wheel(Wd + 1.2, 0.04, -0.9, true, 0.55);
    if (k.kind === 'wheelless') wheel(-Wd - 1.0, 0.04, 1.4, true, 0.55);
    if (k.kind !== 'wheelless') wheel(Wd + 0.08, Y(Wd, 0) - 0.05, 0.1, false, 0.55);
  }

  /* a banner fallen on the ground: the pole lying, the cloth slumped over the earth */
  function drawFallenBanner(ctx, cam, b, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const F = frame(cam, b.x, b.z, b.yaw), P = F.P;
    const hz = st.hazeK(b.x, b.z), hc = st.hazeColXZ(b.x, b.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.7), a);
    const Lt = st.lightAt(b.x, 0.3, b.z), k0 = P(0, 0, 0)[3];
    const ox = Lt.lx * Math.max(0.8, 0.018 * k0), oy = -Lt.ly * Math.max(0.8, 0.018 * k0), ra = st.rimA * (1 - hz * 0.6);
    // the pole along local z, a little off the ground at the crossbar end
    const a = P(0, 0.03, -1.6), e = P(0, 0.12, 1.5);
    ctx.lineCap = 'round'; ctx.strokeStyle = C(st.shade('#3a2a1e', 0.9)); ctx.lineWidth = Math.max(1, 0.05 * k0);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
    // the cloth: hangs from the crossbar at the end and slumps across the earth, rumpled
    const n = 8, top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = lerp(-0.05, 1.0, u);
      const rum = 0.05 * Math.sin(u * 9.0 + b.x) + 0.03 * Math.sin(u * 17.0);
      top.push(P(x, 0.1 + rum * 0.5, 1.45 - 0.05 * u));
      bot.push(P(x + 0.08 * Math.sin(u * 5), 0.02 + rum * 0.3, 0.45 - 0.15 * u + rum));
    }
    const shape = top.concat(bot.reverse());
    const body = mix(st.shade(b.col, 0.95), SE.hex(b.col), 0.25);
    Paint.rim(ctx, (cc) => Paint.poly(cc, shape), C(body), C(st.pal.rim), ox, oy, ra * 0.7);
    // rumples: dark troughs across it
    ctx.strokeStyle = C(st.shade(b.col, 0.5), 0.55); ctx.lineWidth = Math.max(0.6, 0.025 * k0);
    for (const u of [0.25, 0.5, 0.75]) { const p = P(u, 0.08, 1.4), q = P(u + 0.06, 0.03, 0.5); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
    // the device: a pale chevron, half lost in the folds
    const d0 = P(0.2, 0.08, 1.15), d1 = P(0.5, 0.08, 0.8), d2 = P(0.8, 0.07, 1.15);
    ctx.strokeStyle = C(mix(st.shade(b.dev, 1.0), SE.hex(b.dev), 0.25), 0.9); ctx.lineWidth = Math.max(0.8, 0.07 * k0);
    ctx.beginPath(); ctx.moveTo(d0[0], d0[1]); ctx.lineTo(d1[0], d1[1]); ctx.lineTo(d2[0], d2[1]); ctx.stroke();
    void t;
  }

  /* a spear or broken shaft stuck in the earth */
  function drawShaft(ctx, cam, s, st) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(s.x, s.z), hc = st.hazeColXZ(s.x, s.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.7), a);
    const a = cam.pk(s.x, 0, s.z), tip = [s.x + Math.sin(s.yaw) * Math.sin(s.lean) * s.len, Math.cos(s.lean) * s.len, s.z + Math.cos(s.yaw) * Math.sin(s.lean) * s.len];
    const b = cam.pk(tip[0], tip[1], tip[2]);
    ctx.lineCap = 'round'; ctx.strokeStyle = C(st.shade('#4a3424', 0.9)); ctx.lineWidth = Math.max(0.8, 0.035 * a[3]);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    const Lt = st.lightAt(s.x, 1, s.z);
    ctx.strokeStyle = C(st.pal.rim, st.rimA * 0.6); ctx.lineWidth = Math.max(0.5, 0.01 * a[3]);
    ctx.beginPath(); ctx.moveTo(a[0] + Lt.lx, a[1] - Lt.ly); ctx.lineTo(b[0] + Lt.lx, b[1] - Lt.ly); ctx.stroke();
    if (s.head) {
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, w = Math.max(0.8, 0.04 * b[3]), hl = 0.26 * b[3];
      ctx.fillStyle = C(st.shade('#8a8c92', 1.1));
      ctx.beginPath(); ctx.moveTo(b[0] - uy * w, b[1] + ux * w); ctx.lineTo(b[0] + ux * hl, b[1] + uy * hl); ctx.lineTo(b[0] + uy * w, b[1] - ux * w); ctx.closePath(); ctx.fill();
    } else {
      // splintered end
      ctx.strokeStyle = C(st.shade('#7a5a3a', 1.0)); ctx.lineWidth = Math.max(0.6, 0.015 * b[3]);
      ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(b[0] + 0.05 * b[3], b[1] - 0.08 * b[3]); ctx.stroke();
    }
    // the earth heaped at the foot
    ctx.fillStyle = C(st.shade('#2e231c', 0.9), 0.8); ctx.beginPath(); ctx.ellipse(a[0], a[1], 0.12 * a[3] + 1, 0.035 * a[3] + 0.6, 0, 0, TAU); ctx.fill();
  }

  /* foreground: an earth clod (a lumpy mass with a lit top) or a trampled tuft of grass */
  function drawClod(ctx, cam, c, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(c.x, 0, c.z); if (b[2] < 0.4) return;
    const k = b[3], Lt = st.lightAt(c.x, 0.2, c.z);
    const ox = Lt.lx * Math.max(0.8, 0.02 * k), oy = -Lt.ly * Math.max(0.8, 0.02 * k);
    if (c.kind === 'clod') {
      const w = c.s * k, h = c.s * 0.7 * k, pts = [];
      for (let i = 0; i <= 12; i++) { const a = Math.PI + i / 12 * Math.PI; const r = 1 + 0.18 * Math.sin(i * 2.3 + c.ph) + 0.1 * Math.sin(i * 5.1 + c.ph); pts.push([b[0] + Math.cos(a) * w * r, b[1] + Math.sin(a) * h * r * (0.8 + 0.2 * Math.cos(a * 2))]); }
      pts.push([b[0] + w * 0.9, b[1] + h * 0.12]); pts.push([b[0] - w * 0.9, b[1] + h * 0.12]);
      Paint.rim(ctx, (cc) => Paint.poly(cc, pts), css(mix(st.shade('#4a3826', 1.15), st.shade('#6a5438', 1.15), c.tone)), css(st.pal.rim), ox, oy, st.rimA * 0.85);
      ctx.fillStyle = css(st.shade('#6a5a3a', 1.5), 0.35); ctx.beginPath(); ctx.ellipse(b[0] + ox * 0.5, b[1] - h * 0.62, w * 0.45, h * 0.18, 0, 0, TAU); ctx.fill();
    } else {
      // a tuft: blades bent the way the feet went, lit tips
      ctx.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        const u = (i / 8 - 0.5) * c.s * k * 1.4, hh = c.s * k * (0.9 + 0.6 * Math.sin(i * 1.7 + c.ph)), bend = (0.45 + 0.3 * Math.sin(i + c.ph)) * hh * c.dir;
        const sw = 0.04 * hh * Math.sin(t * 1.6 + i + c.ph);
        ctx.strokeStyle = css(mix(st.shade('#5a5a34', 1.0), st.shade('#8a7a44', 1.0), (i % 3) / 2)); ctx.lineWidth = Math.max(0.7, 0.012 * k);
        ctx.beginPath(); ctx.moveTo(b[0] + u, b[1]); ctx.quadraticCurveTo(b[0] + u + bend * 0.3, b[1] - hh * 0.7, b[0] + u + bend + sw, b[1] - hh * 0.75); ctx.stroke();
        ctx.strokeStyle = css(st.pal.rim, st.rimA * 0.55); ctx.lineWidth = Math.max(0.5, 0.006 * k);
        ctx.beginPath(); ctx.moveTo(b[0] + u + bend * 0.6 + ox * 0.5, b[1] - hh * 0.6 + oy * 0.5); ctx.lineTo(b[0] + u + bend + sw + ox * 0.5, b[1] - hh * 0.75 + oy * 0.5); ctx.stroke();
      }
    }
  }

  /* an earth bank at a lower corner of the frame: a big dark mass with a rim along its broken top */
  function drawMound(ctx, cam, m, st) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const pts = [], n = 30;
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = m.x + (u - 0.5) * m.w, h = m.h * Math.pow(Math.sin(u * Math.PI), 0.7) * (0.82 + 0.12 * Math.sin(u * 7 + m.ph) + 0.05 * Math.sin(u * 17 + m.ph * 2));
      pts.push(cam.pk(x, h, m.z + 0.3 * Math.sin(u * 5 + m.ph)));
    }
    if (pts.some((q) => q[2] < 0.3)) return;
    const a = cam.pk(m.x - m.w / 2, 0, m.z), b = cam.pk(m.x + m.w / 2, 0, m.z);
    const poly = pts.map((q) => [q[0], q[1]]).concat([[b[0], b[1] + 400], [a[0], a[1] + 400]]);
    const Lt = st.lightAt(m.x, m.h, m.z), k = a[3];
    Paint.rim(ctx, (cc) => Paint.poly(cc, poly), css(st.shade('#3a2c22', 0.78)), css(st.pal.rim), Lt.lx * Math.max(1, 0.008 * k), -Lt.ly * Math.max(1, 0.008 * k), st.rimA * 0.55);
    // clods and grass along the crest
    ctx.lineCap = 'round';
    for (let i = 1; i < n; i += 2) {
      const q = pts[i];
      ctx.strokeStyle = css(st.shade('#5a5434', 0.9)); ctx.lineWidth = Math.max(0.8, 0.012 * k);
      ctx.beginPath(); ctx.moveTo(q[0], q[1] + 2); ctx.lineTo(q[0] + 0.05 * k * Math.sin(i), q[1] - 0.09 * k); ctx.stroke();
    }
  }

  /* smoke rising from a near fire: billows that grow and lean with the wind, two-tone with a lit edge */
  function drawColumn(ctx, cam, f, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(f.x, f.z), hc = st.hazeColXZ(f.x, f.z);
    const n = 26, per = 0.36, rise = 0.95 * Math.sqrt(f.s);
    const Lt = st.lightAt(f.x, 6, f.z);
    const lobes = [];
    const s0 = (t + f.ph) / per, j0 = Math.floor(s0);
    for (let j = j0 - n + 1; j <= j0; j++) {
      // each puff is a pure function of its birth slot j and t: no state, no pops
      const a = (s0 - j) * per, nz = SE.noise1(j * 1.7 + f.ph), nz2 = SE.noise1(j * 2.9 + 4.1);
      const y = f.s * 0.5 + rise * a + 0.05 * a * a;
      const r = (0.22 + 0.2 * a) * f.s * 0.62 * (0.6 + 0.8 * nz);
      const dx = 0.1 * a * a + 0.3 * a + (nz2 - 0.5) * (0.4 + 0.35 * a);
      if (a > n * per * 0.9) continue;
      const grow = smooth(0, 0.5, a) * (1 - 0.3 * smooth(n * per * 0.55, n * per * 0.9, a));
      const c = cam.pk(f.x + dx, y, f.z + 0.08 * a); if (c[2] < 0.5) continue;
      lobes.push({ x: c[0], y: c[1], R: r * c[3] * grow, a });
    }
    if (!lobes.length) return;
    const path = (cc, sx, sy, k) => { cc.beginPath(); for (const l of lobes) { if (l.R < 0.5) continue; cc.moveTo(l.x + sx + l.R * k, l.y + sy); cc.arc(l.x + sx, l.y + sy, l.R * k, 0, TAU); } };
    const R0 = lobes.reduce((m, l) => Math.max(m, l.R), 1);
    const off = Math.max(1, R0 * 0.1);
    // one mass: the lit edge toward the sun, the dark body, the fire's glow soaking its foot
    ctx.fillStyle = css(mix(mix(SE.hex(PAL0.smokeLit), SE.hex(PAL0.smokeRim), 0.25), hc, hz * 0.45));
    path(ctx, Lt.lx * off, -Lt.ly * off, 1); ctx.fill();
    ctx.fillStyle = css(mix(mix(SE.hex(PAL0.smoke), SE.hex(PAL0.smokeDk), 0.45), hc, hz * 0.5));
    path(ctx, 0, 0, 1); ctx.fill();
    // inner shade lobes: darker cores make the billows read as round forms
    ctx.globalAlpha = 0.45; ctx.fillStyle = css(mix(SE.hex(PAL0.smokeDk), hc, hz * 0.5));
    path(ctx, -Lt.lx * off * 1.5, Lt.ly * off * 1.5, 0.62); ctx.fill();
    const low = lobes.filter((l) => l.a < 1.6);
    ctx.globalAlpha = 0.55; ctx.fillStyle = css(mix(SE.hex('#b0582e'), hc, hz * 0.3));
    ctx.beginPath(); for (const l of low) { const k = 1 - l.a / 1.6; if (l.R * k < 0.5) continue; ctx.moveTo(l.x + l.R * 0.8 * k, l.y + l.R * 0.25); ctx.ellipse(l.x, l.y + l.R * 0.25, l.R * 0.8 * k, l.R * 0.55 * k, 0, 0, TAU); } ctx.fill();
    ctx.globalAlpha = 1;
  }

  /* low banks of smoke drifting over the field at middle distance: long lobed masses */
  function drawBank(ctx, cam, b, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(b.x, b.z), hc = st.hazeColXZ(b.x, b.z);
    const x0 = b.x + 0.25 * t;
    const Lt = st.lightAt(b.x, 1, b.z);
    const lobes = [];
    for (let i = 0; i < b.n; i++) { const u = (i + 0.5) / b.n; lobes.push({ x: x0 + (u - 0.5) * b.w, y: b.h * (0.25 + 0.4 * Math.sin(u * Math.PI)) * (0.7 + 0.5 * SE.noise1(i * 3.1 + b.ph)), r: b.h * (0.8 + 0.45 * SE.noise1(i * 1.3 + b.ph)) * (0.6 + 0.4 * Math.sin(u * Math.PI)) }); }
    const shape = (cc, sx, sy) => { cc.beginPath(); for (const l of lobes) { const c = cam.pk(l.x, l.y, b.z); const R = l.r * c[3]; cc.moveTo(c[0] + sx + R, c[1] + sy); cc.arc(c[0] + sx, c[1] + sy, R, 0, TAU); } };
    const c0 = cam.pk(b.x, 0, b.z); if (c0[2] < 1) return;
    const off = 0.08 * b.h * c0[3];
    ctx.globalAlpha = b.a;
    ctx.fillStyle = css(mix(SE.hex(PAL0.smokeLit), hc, hz * 0.4)); shape(ctx, Lt.lx * off, -Lt.ly * off); ctx.fill();
    ctx.fillStyle = css(mix(mix(SE.hex(PAL0.smoke), SE.hex(PAL0.haze), 0.35), hc, hz * 0.5)); shape(ctx, 0, 0); ctx.fill();
    ctx.globalAlpha = 1;
  }

  LIB.registerSet('battlefield', {
    label: 'Battlefield in smoke and fire',
    about: 'A trampled field late in the day: a red sun as a disc through a pall of smoke, columns rising off burning ground, broken carts, fallen banners, spears in the earth.',
    params: { sunS: -0.06, sunElev: 0.1, pall: 1.0, cols: true, fires: DEFAULT_FIRES, flames: true, carts: DEFAULT_CARTS, banners: DEFAULT_BANNERS, shafts: 16, clods: 22, mounds: true, banks: true },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.7, z: -2.0, yaw: 0.0, F: 820, py: 410 },
      stage: { x: 0.6, z: 9.5, cam: { x: 0.2, y: 1.5, z: 3.0, yaw: 0.0, F: 1050, py: 380 } },
      costumes: ['mail-surcoat', 'plate-armour'],
    },
    create(set, spec) {
      const SUN_R = 0.022;
      const sl = Math.hypot(set.sunS, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunS / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      return {
        glsl: WORLD,
        ground: () => 0,
        wind: () => [0.9, 0, 0.2],
        fires: set.fires,
        /* the flames: one FX fire per entry of set.fires, so the set is whole by itself (and its catalog
           views burn). They join the scene's effects after the scene's own. */
        effects: set.flames === false || !window.FX ? [] : (set.fires || []).map((f, i) => fireFx(f, i, set.flames)),
        shadow: {
          elev: Math.max(set.sunElev, 0.2) + 0.12, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.24, blur: 2.0, contactAlpha: 0.62, contactBlur: 1.3, taper: true,
        },
        build(W, r) {
          W.dress.carts = (set.carts || []).slice();
          W.dress.fbanners = (set.banners || []).slice();
          W.dress.fires = (set.fires || []).map((f, i) => Object.assign({ ph: i * 1.37 }, f));
          const rr = SE.rng(9100);
          W.dress.shafts = [];
          for (let i = 0; i < (set.shafts || 0); i++) {
            const x = lerp(-14, 14, rr()), z = lerp(6, 34, rr());
            W.dress.shafts.push({ x, z, yaw: lerp(-1.2, 1.2, rr()), lean: lerp(0.25, 0.75, rr()), len: rr() < 0.5 ? lerp(1.6, 2.4, rr()) : lerp(0.5, 1.1, rr()), head: rr() < 0.45 });
          }
          W.dress.clods = [];
          for (let i = 0; i < (set.clods || 0); i++) {
            const x = lerp(-6.5, 6.5, rr()), z = lerp(1.6, 7.5, rr());
            W.dress.clods.push({ x, z, s: lerp(0.08, 0.2, rr()), kind: rr() < 0.55 ? 'clod' : 'tuft', tone: rr(), ph: rr() * 10, dir: rr() < 0.7 ? -1 : 1 });
          }
          W.dress.mounds = set.mounds ? [{ x: -3.6, z: 4.4, w: 3.8, h: 0.6, ph: 1.2 }, { x: 5.6, z: 4.6, w: 3.0, h: 0.42, ph: 3.4 }] : [];
          W.dress.banks = set.banks ? [{ x: -16, z: 52, w: 26, h: 2.2, n: 12, a: 0.6, ph: 1 }, { x: 14, z: 64, w: 30, h: 2.8, n: 13, a: 0.55, ph: 4 }, { x: -2, z: 80, w: 40, h: 3.4, n: 15, a: 0.5, ph: 7 }] : [];
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const sunVis = clamp((set.sunElev + SUN_R) / (2 * SUN_R), 0, 1);
          const sunK = clamp(sunDir[1] * 9 + 0.25, 0, 1) * sunVis * 0.7;
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const windAt = (x, z, tt) => 0.45 + 0.12 * Math.sin(tt * 0.9 + x * 0.15 + z * 0.05) + 0.15 * (SE.noise1(tt * 0.55 + x * 0.06) - 0.5);
          const st = { pal, elev: set.sunElev, sunVis, sunK, sunXY, sunDir, windAt, sceneT, shot: info.shot, filmT: info.t, rimA: 0.68, shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.10);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 5, 0) * 0.016);
          st.hazeColXZ = () => SE.mix(pal.haze, pal.smoke, 0.2);
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 2.6), uSunVis: behind ? 0 : sunVis, uBSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uBZenith: lin(pal.zenith), uBUpper: lin(pal.upper), uBLow: lin(pal.low), uBLowSun: lin(pal.lowSun),
            uBHorizon: lin(pal.horizon), uBHorizonSun: lin(pal.horizonSun, 1.05), uBGlow: lin(pal.glow, 1.0),
            uBSmoke: lin(pal.smoke), uBSmokeDk: lin(pal.smokeDk), uBSmokeLit: lin(pal.smokeLit), uBSmokeRim: lin(pal.smokeRim),
            uBEarth: lin(pal.earth), uBMud: lin(pal.mud), uBGrass: lin(pal.grass), uBAmbG: lin(pal.amb, 1.2), uBSunG: lin(pal.sunG, 1.0),
            uBHaze: lin(pal.haze), uBHill: lin(pal.hill), uBHillFar: lin(pal.hillFar),
            uBPall: [set.pall, set.cols ? 1 : 0, 0.006, 0],
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: lin(pal.glow, 0.26 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.3, uSat: 1.0, uVignette: 0.4, uFlare: 0, uFlareCol: lin('#ffb070'),
            uShadowTint: [0.88, 0.86, 1.08], uHighTint: [1.06, 0.98, 0.88],
          };
          return st;
        },
        /* smoke columns over the near fires and the low banks: far things, painted before the figures */
        mid(add, st, cam, W) {
          const t = st.sceneT;
          for (const b of W.dress.banks) add(b.x, b.z, (c) => drawBank(c, cam, b, st, t), false);
          for (const f of W.dress.fires) add(f.x, f.z + 0.6, (c) => drawColumn(c, cam, f, st, t), false);
        },
        near(add, st, cam, W) {
          const t = st.sceneT;
          for (const k of W.dress.carts) add(k.x, k.z, (c) => drawCart(c, cam, k, st, t), 3.5, 0.2);
          for (const b of W.dress.fbanners) add(b.x, b.z, (c) => drawFallenBanner(c, cam, b, st, t), 2.5, 0.5);
          for (const s of W.dress.shafts) add(s.x, s.z, (c) => drawShaft(c, cam, s, st), 2.5, 0);
          for (const c0 of W.dress.clods) add(c0.x, c0.z, (c) => drawClod(c, cam, c0, st, t), 0.6, 0);
          for (const m of W.dress.mounds) add(m.x, m.z, (c) => drawMound(c, cam, m, st), 3, -0.5);
        },
        /* scorched earth round each fire, shade under the carts */
        drawGround(ctx, cam, st, W) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          const ring = (x, z, rx, rz, col, a, ph) => {
            const pts = [];
            for (let i = 0; i < 18; i++) {
              const an = i / 18 * TAU, rr = 1 + 0.22 * Math.sin(an * 3 + ph) + 0.12 * Math.sin(an * 7 + ph * 2);
              const q = cam.toCam(x + Math.cos(an) * rx * rr, 0, z + Math.sin(an) * rz * rr); if (q[2] < 0.5) return;
              pts.push(cam.p(x + Math.cos(an) * rx * rr, 0, z + Math.sin(an) * rz * rr));
            }
            ctx.fillStyle = css(col, a); Paint.poly(ctx, pts); ctx.fill();
          };
          for (const f of W.dress.fires) { ring(f.x, f.z, f.s * 1.9, f.s * 1.5, SE.hex('#16100e'), 0.55, f.ph); ring(f.x, f.z, f.s * 1.1, f.s * 0.9, SE.hex('#0e0a08'), 0.6, f.ph + 2); }
          for (const k of W.dress.carts) ring(k.x, k.z, 1.6, 1.6, st.pal.veil, 0.4, k.x);
        },
      };
    },
  });
})();
