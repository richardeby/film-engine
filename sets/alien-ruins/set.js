/* ============================================================================
   SET: alien-ruins  -  a rust plain on another world: a teal and violet sky
   with a ringed giant planet and two small moons, a low pink sun behind the
   action, flat-topped mesas, stone spires, lantern plants, and the ruins of an
   old gate with standing stones and fallen blocks carved with glyph bands.
   ----------------------------------------------------------------------------
   World shader: the sky gradient and the sun's glow (as the beach builds its
   dawn), two thin painted cloud decks, the ringed planet (banded, lit from the
   sun with a half-tone terminator; the rings cross in front of it and throw a
   shadow band on it), two moons with phases, three layers of mesas with lit
   rims and haze at their feet, and the sand plain in painted dune bands with
   dry-brush streaks. Palette through info.grade; effect light pools on the
   sand (SET_FX_GROUND).
   2D: faceted stone spires, the gate (two pillars and a lintel), standing stones
   and fallen blocks with carved glyph bands (planes lit from the sun and the
   sky, rim on the silhouette, long soft shadows), and lantern plants (tall
   stalks with glowing pods) that sway.
   Parameters (scene spec: set: { name: 'alien-ruins', ... }):
     sunAz, sunElev    the sun (x/z slope, elevation)                -0.12, 0.07
     planetAz, planetEl, planetR, ringTilt   the ringed planet         0.36, 0.22, 0.15, 0.38
     gate      {x, z, yaw, w, h}  the ruined gate (null: none)         {x: 0.6, z: 14, yaw: 0.12, w: 4.2, h: 4.6}
     stones    [[x, z, h, yaw, lean], ...] standing stones
     blocks    [[x, z, s, yaw, tilt], ...] fallen blocks
     spires    number of spires (seeded); spireSeed
     plants    number of lantern plants; plantSeed; keep a lane clear with clearZ0/clearZ1, clearX0/clearX1
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const FIG = SE.FIG;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    zenith: '#1e2a52', upper: '#3a4a7a', low: '#6a6aa0', lowSun: '#e88a8a', horizon: '#b08aa8', horizonSun: '#ffb48a',
    glow: '#ff9a70', sun: '#fff0d8', cloudLit: '#d88a98', cloudShade: '#4a4070', rim: '#ffbe94', veil: '#2e2850', amb: '#5a5482',
    sandA: '#8a5446', sandB: '#6a3c3c', sandDark: '#3a2434', key: '#ffc8a0',
    mesaA: '#4a3a64', mesaB: '#5e4c78', mesaC: '#78689a',
    plA: '#e8cfa0', plB: '#c08a5a', plC: '#8aa8a8', plNight: '#1a1830', ring: '#d8c8a8',
    moonA: '#c8c0d8', moonB: '#e0b0a0',
    stone: '#8a7a70', stoneDark: '#4a3c40', stoneLit: '#d8ae92', glyph: '#2a2028', spire: '#8a4a3c', spireLit: '#e08a64',
    stalk: '#3a2a3a', pod: '#8ff0e0', podCore: '#e8fff8', frond: '#4a3050',
    mist: '#a88aa8', mistSun: '#ffb898', smoke: '#6a5a72', smokeSun: '#f0a888',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uZenith, uUpper, uLow, uLowSun, uHorizon, uHorizonSun, uGlow, uCloudLit, uCloudShade, uCloudRim;
uniform vec3 uSandA, uSandB, uSandDark, uKey, uAmbG, uMesaA, uMesaB, uMesaC;
uniform vec3 uPlC; uniform vec3 uRingN; uniform vec3 uPlA, uPlB, uPlC2, uPlNight, uRing;
uniform vec4 uMoon1, uMoon2;    // direction xyz, angular radius
uniform vec3 uMoonA, uMoonB;
float planes(float x, float n, float soft){ float s = x * n; float i = floor(s); float f = s - i; return (i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n; }

vec3 skyGrad(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0)), sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5 * dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uHorizon, uHorizonSun, pow(az, 10.0));
  vec3 low = mix(uLow, uLowSun, pow(az, 5.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.08, e));
  c = mix(c, uUpper, smoothstep(0.06, 0.42, e));
  c = mix(c, uZenith, smoothstep(0.35, 0.95, e));
  return c;
}
vec3 sunGlow(vec3 d){
  float m = max(dot(d, uSunDir), 0.0);
  float flat_ = exp(-abs(d.y - uSunDir.y) * 34.0) * pow(m, 16.0);
  return uGlow * (0.2 * pow(m, 6.0) + 0.5 * pow(m, 60.0) + 1.4 * pow(m, 700.0) + 0.5 * flat_);
}
/* the ringed planet: sphere radius 1 at uPlC (planet radii), rings in the plane normal to uRingN */
vec4 giant(vec3 d){
  float b = dot(d, uPlC), c = dot(uPlC, uPlC) - 1.0, disc = b * b - c;
  float limbAng = asin(1.0 / length(uPlC)), ang = acos(clamp(b / length(uPlC), -1.0, 1.0));
  float cov = clamp((limbAng - ang) * uF + 0.5, 0.0, 1.0);
  vec4 res = vec4(0.0);
  float tP = 1e9;
  if (cov > 0.0){
    tP = b - sqrt(max(disc, 0.0));
    vec3 S = normalize(d * tP - uPlC);
    float lat = dot(S, uRingN);
    // bands: latitude stripes, wavy, with a storm
    float bandN = lat * 9.0 + 0.35 * sin(atan(S.x, S.z) * 3.0 + lat * 6.0) + 0.6 * (fbm3(vec2(atan(S.x, S.z) * 2.0, lat * 18.0)) - 0.5);
    float bb = fract(bandN * 0.5);
    vec3 alb = mix(uPlA, uPlB, smoothstep(0.42, 0.5, bb) * (1.0 - smoothstep(0.85, 0.93, bb)));
    alb = mix(alb, uPlC2, smoothstep(0.62, 0.66, fract(bandN * 0.23 + 0.3)) * 0.6);
    vec3 pd = normalize(uPlC), sT = uSunDir - pd * dot(uSunDir, pd);
    float ndl = dot(S, normalize(normalize(sT + vec3(1e-5)) * 0.85 - pd * 0.55));   // lit gibbous toward the sun (reads at phone size)
    // the rings' shadow across the disc
    float tr = -dot(S, uRingN) / max(abs(dot(uSunDir, uRingN)), 1e-3) * sign(dot(uSunDir, uRingN));
    vec3 Q = S + uSunDir * max(tr, 0.0);
    float rq = length(Q - uRingN * dot(Q, uRingN));
    float rs = tr > 0.0 ? smoothstep(1.32, 1.36, rq) * (1.0 - smoothstep(2.15, 2.2, rq)) : 0.0;
    float day = smoothstep(0.0, 0.06, ndl), hlf = smoothstep(-0.14, -0.06, ndl) * (1.0 - day);
    vec3 col = alb * 1.25 * (0.75 + 0.25 * planes(clamp(ndl * 2.0, 0.0, 1.0), 3.0, 0.2)) * day * (1.0 - 0.6 * rs) + alb * 0.42 * hlf + uPlNight * (1.0 - day - hlf);
    col = mix(col, skyGrad(d) * 1.1, 0.22);              // seen through the air
    res = vec4(col, cov);
  }
  // the rings: an annulus in the equatorial plane, banded, in front of the planet or beside it
  float dn = dot(d, uRingN);
  if (abs(dn) > 1e-4){
    float t = dot(uPlC, uRingN) / dn;
    if (t > 0.0){
      vec3 Q = d * t - uPlC;
      float r = length(Q);
      float a = smoothstep(1.32, 1.36, r) * (1.0 - smoothstep(2.15, 2.2, r));
      a *= 0.55 + 0.45 * smoothstep(0.3, 0.5, fract(r * 3.1)) - 0.35 * (1.0 - smoothstep(1.7, 1.72, r)) * smoothstep(1.62, 1.64, r);
      float behind = t > tP ? 1.0 - cov : 1.0;           // the planet hides the far side of the rings
      // the planet's shadow on the rings (the side away from the sun)
      float sh = smoothstep(0.0, 0.2, dot(normalize(Q), uSunDir) + 0.6);
      vec3 rc = uRing * (0.45 + 0.75 * sh);
      rc = mix(rc, skyGrad(d) * 1.1, 0.25);
      res.rgb = mix(res.rgb, rc, a * behind * 0.85);
      res.a = max(res.a, a * behind * 0.85);
    }
  }
  return res;
}
vec4 moon(vec3 d, vec4 M, vec3 alb){
  float c = dot(d, M.xyz);
  if (c < 0.0) return vec4(0.0);
  float ang = acos(clamp(c, -1.0, 1.0));
  float cov = clamp((M.w - ang) * uF + 0.5, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec3 U = normalize(cross(vec3(0.0, 1.0, 0.0), M.xyz)), Vv = cross(M.xyz, U);
  vec2 q = vec2(dot(d, U), dot(d, Vv)) / sin(M.w);
  vec3 N = normalize(q.x * U + q.y * Vv - sqrt(max(1.0 - dot(q, q), 0.0)) * M.xyz);
  float ndl = dot(N, normalize(uSunDir - M.xyz * 0.6));
  vec3 col = alb * (0.08 + 1.1 * smoothstep(-0.05, 0.05, ndl)) * (0.92 + 0.12 * vnoise(q * 4.0));
  return vec4(mix(col, skyGrad(d), 0.3), cov);
}
vec4 clouds(vec3 d, float H, float scale, float cov0, float seed){
  if (d.y < 0.004) return vec4(0.0);
  float t = H / d.y;
  vec2 q = (d.xz * t + uCam.xz) / scale; q.x *= 0.25;
  q += vec2(uTime * 0.004, 0.0) + seed;
  float n = fbm5(q + 0.8 * (vec2(fbm3(q * 0.6 + 1.7), fbm3(q * 0.6 + 9.2)) - 0.5));
  float dens = smoothstep(cov0, cov0 + 0.06, n);
  if (dens <= 0.0) return vec4(0.0);
  float n2 = fbm5(q + 0.8 * (vec2(fbm3(q * 0.6 + 1.7), fbm3(q * 0.6 + 9.2)) - 0.5) + normalize(uSunDir.xz) * 0.08);
  float lit = smoothstep(0.3, 0.7, clamp(0.5 + (n - n2) * 7.0, 0.0, 1.0));
  float m = pow(max(dot(d, uSunDir), 0.0), 8.0);
  vec3 col = mix(mix(uCloudShade, uCloudLit, lit), uCloudRim * 1.6, m * (1.0 - dens) * 0.8);
  float haze = 1.0 - exp(-t / 20000.0);
  col = mix(col, skyGrad(d), haze * 0.8);
  return vec4(col, dens * smoothstep(0.004, 0.04, d.y) * (1.0 - smoothstep(0.5, 0.95, haze)));
}
vec3 skyCol(vec3 d, out float raySrc){
  vec3 c = skyGrad(d) + sunGlow(d) * 0.7;
  vec4 m1 = moon(d, uMoon1, uMoonA), m2 = moon(d, uMoon2, uMoonB);
  c = mix(c, m1.rgb, m1.a); c = mix(c, m2.rgb, m2.a);
  vec4 g = giant(d);
  c = mix(c, g.rgb, g.a);
  float m = max(dot(d, uSunDir), 0.0);
  float ang = acos(clamp(dot(d, uSunDir), -1.0, 1.0)) / uSunRad;
  float sd = 1.0 - smoothstep(1.0 - 1.2 / (uF * uSunRad), 1.0 + 1.2 / (uF * uSunRad), ang);
  c += uSunCol * sd * (1.0 - g.a);
  vec4 ca = clouds(d, 3000.0, 1700.0, 0.56, 3.7), cb = clouds(d, 1200.0, 800.0, 0.66, 11.3);
  c = mix(c, ca.rgb, ca.a); c = mix(c, cb.rgb, cb.a);
  raySrc = (sd * 0.4 + smoothstep(0.55, 1.0, pow(m, 60.0)) * 0.8 + pow(m, 8.0) * 0.2) * (1.0 - ca.a) * (1.0 - cb.a) * (1.0 - g.a);
  return c;
}
/* mesas: flat-topped silhouettes in three layers, lit rims, haze pooled at their feet */
vec4 mesas(vec3 d){
  float az = atan(d.x, d.z), el = d.y / max(length(d.xz), 1e-4);
  vec4 res = vec4(0.0);
  float prox = pow(max(dot(normalize(vec3(d.x, 0.0, d.z) + vec3(1e-5)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 8.0);
  for (int i = 2; i >= 0; i--){
    float Z = i == 0 ? 600.0 : i == 1 ? 1800.0 : 5200.0;
    float H = i == 0 ? 26.0 : i == 1 ? 90.0 : 260.0;
    float fr = i == 0 ? 0.006 : i == 1 ? 0.0022 : 0.0008;
    float X = az * Z;
    float n = fbm1(X * fr + float(i) * 7.0);
    float h = H * (0.15 + 0.95 * smoothstep(0.42, 0.52, n) + 0.08 * (vnoise1(X * fr * 9.0) - 0.5));   // flat tops, steep sides
    float px = ((h - uCam.y) / Z - el) * uF;
    float cov = clamp(px + 0.5, 0.0, 1.0);
    if (cov <= 0.0) continue;
    vec3 c = i == 0 ? uMesaA : i == 1 ? uMesaB : uMesaC;
    vec3 hz = skyGrad(normalize(vec3(d.x, 0.004, d.z)));
    c = mix(c, hz, (i == 0 ? 0.18 : i == 1 ? 0.38 : 0.6));
    // the lit rim along the top, and a lit face plane just under it toward the sun
    c += uGlow * exp(-max(px, 0.0) / 1.4) * (0.12 + 0.9 * prox) * 0.6;
    c *= 0.96 + 0.08 * vnoise(vec2(X * fr * 12.0, px * 0.1));
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}
/* the plain: painted dune bands, dry-brush streaks, darker rock patches */
vec3 sandCol(vec3 dn, float D, vec2 P){
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.05, 0.4, fz);
  float n = fbm3(P * vec2(0.08, 0.16));
  vec3 alb = mix(uSandB, uSandA, smoothstep(0.42, 0.5, n));
  alb = mix(alb, uSandDark, smoothstep(0.62, 0.66, fbm3(P * vec2(0.05, 0.11) + 9.0)) * 0.7);
  float band = sin(P.y * 1.7 + 2.0 * sin(P.x * 0.21) + fbm3(P * vec2(0.3, 0.2)) * 6.0);
  float streak = vnoise(vec2(P.x * 0.45 + P.y * 0.2, P.y * 3.0)) - 0.5;
  alb *= 1.0 + (planes(band * 0.5 + 0.5, 3.0, 0.2) - 0.5) * 0.16 + streak * 0.22 * fade;
  // dune faces toward the sun take the key; the troughs stay in the sky light
  float k = planes(clamp(0.6 + band * 0.25 + streak * 0.15, 0.0, 1.0), 3.0, 0.15);
  vec3 col = alb * (uAmbG + uKey * 0.55 * k * uSunVisG);
  // the glare path toward the low sun
  float m = pow(max(dot(normalize(reflect(dn, vec3(0.0, 1.0, 0.0))), uSunDir), 0.0), 24.0);
  col += uGlow * m * 0.12 * uSunVisG * (0.6 + 0.8 * max(streak + 0.2, 0.0));
  col *= mix(0.45, 1.0, smoothstep(3.0, 11.0, D));
  col += alb * fxLight(vec3(P.x, 0.0, P.y), 1.0) * 1.6;
  return col;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 col;
  if (dc.y >= 0.0) col = skyCol(dn, raySrc);
  else {
    float D = uCam.y / (-dc.y);
    vec2 P = vec2(uCam.x + d.x * D, uCam.z + d.z * D);
    depth = D;
    col = sandCol(dn, D, P);
    // aerial perspective: the plain fades into the horizon colour
    col = mix(col, skyGrad(normalize(vec3(d.x, 0.002, d.z))) * 0.9, smoothstep(40.0, 900.0, D) * 0.75);
  }
  vec4 ms = mesas(d);
  if (dc.y < 0.0) ms.a *= smoothstep(500.0, 620.0, uCam.y / (-dc.y));
  col = mix(col, ms.rgb, ms.a);
  raySrc *= 1.0 - ms.a;
  return col;
}
`;

  /* ---------------- 2D: stone (faceted spires, blocks with glyph bands), lantern plants ---------------- */
  const V3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  };
  /* a convex solid as faces (lists of world points), painted plane by plane, rim on its silhouette */
  function paintSolid(ctx, cam, st, faces, mid, base, o) {
    o = o || {};
    const pr = (p) => cam.p(p[0], p[1], p[2]);
    const all = []; for (const f of faces) for (const p of f) all.push(pr(p));
    const hull = FILM.hull(all);
    const hp = (c) => { c.beginPath(); hull.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
    const k = cam.pxPerMXZ(mid[0], mid[2]);
    const Lt = st.lightAt(mid[0], mid[1], mid[2]);
    const rw = clamp(0.025 * k, 0.8, 3.0), ox = Lt.lx * rw, oy = -Lt.ly * rw;
    const pal = st.pal, shadeC = st.shade(base, 0.92);
    const litC = mix(mix(base, o.lit || pal.stoneLit, 0.5), pal.rim, 0.25);
    const hz = st.hazeK(mid[0], mid[2]), hc = st.hazeColXZ(mid[0], mid[2]);
    const H = (c) => mix(c, hc, hz * 0.85);
    ctx.save(); hp(ctx); ctx.clip();
    ctx.fillStyle = css(H(shadeC)); hp(ctx); ctx.fill();
    ctx.globalAlpha = st.rimA * Lt.prox * (1 - hz * 0.6); ctx.fillStyle = css(pal.rim); hp(ctx); ctx.fill(); ctx.globalAlpha = 1;
    ctx.translate(-ox, -oy);
    const camP = [cam.x, cam.y, cam.z], list = [];
    for (const f of faces) {
      const nrm = V3.norm(V3.cross(V3.sub(f[1], f[0]), V3.sub(f[f.length - 1], f[0])));
      const cen = f.reduce((a, p) => [a[0] + p[0] / f.length, a[1] + p[1] / f.length, a[2] + p[2] / f.length], [0, 0, 0]);
      const nn = V3.dot(nrm, V3.sub(cen, mid)) < 0 ? [-nrm[0], -nrm[1], -nrm[2]] : nrm;
      if (V3.dot(nn, V3.sub(camP, cen)) <= 0) continue;
      list.push({ f, n: nn, d: cam.toCam(cen[0], cen[1], cen[2])[2] });
    }
    list.sort((a, b) => b.d - a.d);
    const rr = SE.rng(o.seed || 7);
    for (const it of list) {
      const lit = Math.max(0, V3.dot(it.n, st.sunDir)), sky = Math.max(0, it.n[1]);
      let c = mix(shadeC, pal.upper, 0.3 * sky);
      c = mix(c, litC, smooth(0.04, 0.12, lit) * (0.5 + 0.5 * smooth(0.25, 0.4, lit)));
      c = SE.scale(c, 0.92 + 0.16 * rr());
      ctx.fillStyle = css(H(c));
      ctx.beginPath(); it.f.forEach((p, i) => { const q = pr(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill();
      if (o.glyphs && it.f.length === 4 && Math.abs(it.n[1]) < 0.3 && k > 14) glyphBand(ctx, cam, it.f, rr, H, pal, k);
    }
    // dry-brush across the big faces
    if (k * (o.size || 1) > 30) {
      ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const f = list.length ? list[Math.floor(rr() * list.length)].f : null; if (!f) break;
        const a = pr(f[0]), b = pr(f[2]);
        const x = lerp(a[0], b[0], rr()), y = lerp(a[1], b[1], rr()), L = (0.1 + 0.2 * rr()) * k * (o.size || 1);
        ctx.strokeStyle = css(H(rr() < 0.5 ? SE.scale(shadeC, 0.78) : mix(shadeC, pal.upper, 0.4)), 0.3); ctx.lineWidth = Math.max(0.7, 0.02 * k);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (rr() - 0.5) * L * 0.3, y + L); ctx.stroke();
      }
    }
    ctx.restore();
    return hull;
  }
  /* carved glyph bands across a vertical face: a row of small marks in the shade of the stone */
  function glyphBand(ctx, cam, f, rr, H, pal, k) {
    // f = [b0, b1, t1, t0] (bottom edge, then top): a band at 55-70% of the height
    const at = (u, v) => { const b = [lerp(f[0][0], f[1][0], u), lerp(f[0][1], f[1][1], u), lerp(f[0][2], f[1][2], u)], t = [lerp(f[3][0], f[2][0], u), lerp(f[3][1], f[2][1], u), lerp(f[3][2], f[2][2], u)]; return cam.p(lerp(b[0], t[0], v), lerp(b[1], t[1], v), lerp(b[2], t[2], v)); };
    ctx.strokeStyle = css(H(pal.glyph), 0.55); ctx.lineWidth = Math.max(0.7, 0.018 * k); ctx.lineCap = 'round';
    for (const v0 of [0.58, 0.72]) {
      const n = 5;
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n, w = 0.32 / n;
        const kind = Math.floor(rr() * 4);
        const p0 = at(u - w, v0), p1 = at(u + w, v0), p2 = at(u - w, v0 + 0.08), p3 = at(u + w, v0 + 0.08), pc = at(u, v0 + 0.04);
        ctx.beginPath();
        if (kind === 0) { ctx.moveTo(p0[0], p0[1]); ctx.lineTo(pc[0], pc[1]); ctx.lineTo(p1[0], p1[1]); }
        else if (kind === 1) { ctx.moveTo(p2[0], p2[1]); ctx.lineTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p3[0], p3[1]); }
        else if (kind === 2) { ctx.arc(pc[0], pc[1], Math.max(0.8, Math.abs(p1[0] - p0[0]) * 0.45), 0, TAU); }
        else { ctx.moveTo(pc[0], p2[1]); ctx.lineTo(pc[0], p0[1]); ctx.moveTo(p0[0], pc[1]); ctx.lineTo(p1[0], pc[1]); }
        ctx.stroke();
      }
      const a = at(0.04, v0 - 0.03), b = at(0.96, v0 - 0.03);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
  }
  /* an oriented block: centre (x, z), size (w, h, d), yaw, lean (rad, about its local z), y0 */
  function blockFaces(b) {
    const c = Math.cos(b.yaw), s = Math.sin(b.yaw), cl = Math.cos(b.lean || 0), sl = Math.sin(b.lean || 0);
    const P = (u, v, w) => { const x = u * cl - v * sl, y = u * sl + v * cl; return [b.x + x * c + w * s, (b.y0 || 0) + y, b.z - x * s + w * c]; };
    const W = b.w / 2, D = b.d / 2, Ht = b.h;
    const tp = b.taper || 1;
    const v = [P(-W, 0, -D), P(W, 0, -D), P(W, 0, D), P(-W, 0, D), P(-W * tp, Ht, -D * tp), P(W * tp, Ht, -D * tp), P(W * tp, Ht, D * tp), P(-W * tp, Ht, D * tp)];
    return { faces: [[v[0], v[1], v[5], v[4]], [v[1], v[2], v[6], v[5]], [v[2], v[3], v[7], v[6]], [v[3], v[0], v[4], v[7]], [v[4], v[5], v[6], v[7]], [v[0], v[3], v[2], v[1]]], top: [v[4], v[5], v[6], v[7]], mid: P(0, Ht * 0.5, 0), verts: v };
  }
  function makeSpire(r, x, z, s) {
    // a wind-cut hoodoo: a wide lumpy foot, a narrowing column that wanders, a waist, a cap that overhangs
    const n = 7, h = s * lerp(3.4, 6.8, r()), w = s * lerp(0.6, 1.0, r());
    const levels = [[0, 1.0], [0.28, 0.72 + 0.25 * r()], [0.55, 0.55 + 0.25 * r()], [0.78, 0.42], [0.86, 1.15 + 0.4 * r()], [1.0, 0.8 + 0.3 * r()]];
    const rot = r() * TAU;
    let ox = 0, oz = 0;
    const rings = [];
    for (const [lv, rk] of levels) {
      ox += (r() - 0.5) * w * 0.3; oz += (r() - 0.5) * w * 0.2;
      const ring = [];
      for (let i = 0; i < n; i++) {
        const a = rot + (i + (r() - 0.5) * 0.5) / n * TAU, rad = w * 0.5 * rk * (1 + (r() - 0.5) * 0.5);
        ring.push([x + ox + Math.cos(a) * rad, lv * h * (lv > 0 && lv < 1 ? 1 + (r() - 0.5) * 0.08 : 1), z + oz + Math.sin(a) * rad * 0.85]);
      }
      rings.push(ring);
    }
    const faces = [];
    for (let l = 0; l < rings.length - 1; l++) for (let i = 0; i < n; i++) { const j = (i + 1) % n; faces.push([rings[l][i], rings[l][j], rings[l + 1][j], rings[l + 1][i]]); }
    faces.push(rings[rings.length - 1].slice());
    return { kind: 'spire', x, z, h, w, faces, mid: [x + ox * 0.5, h * 0.45, z + oz * 0.5], seed: Math.floor(r() * 1e6), r: w * 1.2 };
  }
  function drawPlant(ctx, cam, st, p, t) {
    const pal = st.pal;
    const k = cam.pxPerMXZ(p.x, p.z);
    if (k < 4) return;
    const Lt = st.lightAt(p.x, p.h * 0.6, p.z);
    const hz = st.hazeK(p.x, p.z), hc = st.hazeColXZ(p.x, p.z);
    for (const s of p.stalks) {
      const sway = 0.03 * Math.sin(t * 1.3 + s.ph) * s.h + 0.015 * Math.sin(t * 2.7 + s.ph * 2) * s.h;
      const base = [p.x + s.dx, 0, p.z + s.dz], tip = [base[0] + s.lean * s.h + sway, s.h, base[2]], mid = [base[0] + s.lean * s.h * 0.3 + sway * 0.3, s.h * 0.55, base[2]];
      const pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; const q = [(1 - u) * (1 - u) * base[0] + 2 * u * (1 - u) * mid[0] + u * u * tip[0], (1 - u) * (1 - u) * base[1] + 2 * u * (1 - u) * mid[1] + u * u * tip[1], base[2]]; pts.push(cam.p(q[0], q[1], q[2])); }
      ctx.fillStyle = css(mix(st.shade(pal.stalk, 0.9), hc, hz)); Paint.taper(ctx, pts, Math.max(1, 0.05 * k * s.w), Math.max(0.6, 0.012 * k * s.w));
      ctx.globalAlpha = st.rimA * 0.7 * (1 - hz * 0.6); ctx.fillStyle = css(pal.rim); Paint.taper(ctx, pts.slice(3).map((q) => [q[0] + Lt.lx * 0.8, q[1] - Lt.ly * 0.8]), Math.max(0.6, 0.015 * k * s.w), 0.5); ctx.globalAlpha = 1;
      // the pod: a glowing bulb at the tip, a soft halo round it
      const q = cam.p(tip[0], tip[1], tip[2]), R = Math.max(1.2, 0.09 * k * s.pod);
      const pulse = 0.85 + 0.15 * Math.sin(t * 1.7 + s.ph * 3);
      const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R * 3.2);
      g.addColorStop(0, css(pal.pod, 0.42 * pulse * (1 - hz * 0.5))); g.addColorStop(1, css(pal.pod, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], R * 3.2, 0, TAU); ctx.fill();
      ctx.fillStyle = css(mix(pal.pod, hc, hz * 0.5)); ctx.beginPath(); ctx.ellipse(q[0], q[1], R, R * 1.25, s.lean, 0, TAU); ctx.fill();
      ctx.fillStyle = css(pal.podCore, 0.9 * pulse); ctx.beginPath(); ctx.ellipse(q[0] - R * 0.2, q[1] - R * 0.3, R * 0.4, R * 0.5, 0, 0, TAU); ctx.fill();
    }
    // low fronds at the foot
    ctx.fillStyle = css(mix(st.shade(pal.frond, 1.0), hc, hz));
    for (const f of p.fronds) {
      const a = cam.p(p.x + f.dx, 0, p.z + f.dz), b = cam.p(p.x + f.dx + Math.cos(f.a) * f.l, f.l * 0.45, p.z + f.dz + Math.sin(f.a) * f.l * 0.3);
      const c = cam.p(p.x + f.dx + Math.cos(f.a) * f.l * 0.5, f.l * 0.5, p.z + f.dz);
      Paint.taper(ctx, Paint.qpts(a[0], a[1], c[0], c[1], b[0], b[1], 5), Math.max(1, 0.06 * k), 0.5);
    }
  }
  /* the pods' light, drawn into the additive emit layer when the core offers it (it blooms) */
  function podGlow(ctx, cam, st, p, t) {
    const k = cam.pxPerMXZ(p.x, p.z);
    if (k < 4) return;
    const hz = st.hazeK(p.x, p.z);
    for (const s of p.stalks) {
      const sway = 0.03 * Math.sin(t * 1.3 + s.ph) * s.h + 0.015 * Math.sin(t * 2.7 + s.ph * 2) * s.h;
      const q = cam.p(p.x + s.dx + s.lean * s.h + sway, s.h, p.z + s.dz), R = Math.max(1.2, 0.09 * k * s.pod);
      const pulse = 0.85 + 0.15 * Math.sin(t * 1.7 + s.ph * 3);
      const g = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], R * 2.2);
      g.addColorStop(0, css(st.pal.pod, 0.55 * pulse * (1 - hz * 0.6))); g.addColorStop(0.35, css(st.pal.pod, 0.22 * pulse * (1 - hz * 0.6))); g.addColorStop(1, css(st.pal.pod, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(q[0], q[1], R * 2.2, 0, TAU); ctx.fill();
    }
  }
  function shadowOf(ctx, cam, pts3, ground, sd, tanE) {
    const q = [];
    for (const p of pts3) { q.push(cam.p(p[0], ground(p[0], p[2]), p[2])); q.push(FIG.shadowPt(cam, p[0], p[1], p[2], ground, sd, tanE)); }
    const h = FILM.hull(q);
    ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  }

  LIB.registerSet('alien-ruins', {
    label: 'Alien ruins',
    about: 'A rust plain under a teal and violet sky with a ringed planet and two moons: stone spires, lantern plants, mesas, and the ruins of an old gate with standing stones and carved glyph bands.',
    params: { sunAz: -0.12, sunElev: 0.07, planetAz: 0.36, planetEl: 0.22, planetR: 0.15, ringTilt: 0.38, gate: { x: 0.8, z: 15, yaw: 0.1, w: 4.4, h: 4.8 },
      stones: [[-4.2, 13.2, 3.4, 0.3, 0.05], [5.6, 17.5, 2.7, -0.2, -0.12], [-7.5, 19, 3.8, 0.5, 0.0]], blocks: [[2.9, 11.2, 0.9, 0.6, 0.2], [-1.9, 12.6, 0.7, -0.4, 0.5], [3.8, 13.6, 0.6, 1.1, 0.0]],
      spires: 9, spireSeed: 4, plants: 16, plantSeed: 3, clearZ0: 6.5, clearZ1: 12.5, clearX0: -6, clearX1: 6 },
    catalog: {
      set: {},
      establish: { x: -1.0, y: 1.5, z: 1.0, yaw: 0.08, F: 820, py: 410 },
      stage: { x: -0.5, z: 8.6, cam: { x: -0.6, y: 1.4, z: 1.8, yaw: 0.04, F: 1050, py: 360 } },
      costumes: ['space-suit'],
    },
    create(set, spec) {
      const ground = () => 0;
      const sl = Math.hypot(set.sunAz, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunAz / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const dir = (az, el) => { const c = Math.cos(el); return [Math.sin(az) * c, Math.sin(el), Math.cos(az) * c]; };
      const pd = dir(set.planetAz, set.planetEl), dist = 1 / Math.sin(set.planetR);
      const plC = pd.map((v) => v * dist);
      // the ring plane: tilted about the view direction to the planet
      const rt = set.ringTilt, side = V3.norm(V3.cross([0, 1, 0], pd));
      const up = V3.cross(pd, side);
      const ringN = V3.norm([up[0] * Math.cos(rt) + side[0] * Math.sin(rt) + pd[0] * 0.28, up[1] * Math.cos(rt) + side[1] * Math.sin(rt) + pd[1] * 0.28, up[2] * Math.cos(rt) + side[2] * Math.sin(rt) + pd[2] * 0.28]);
      const SUN_R = 0.016;
      const inst = {
        glsl: WORLD,
        ground, gravity: 3.7,
        wind: () => [0.4, 0, 0.1],
        gait: { lope: 0.25, cadence: 0.92, bob: 1.15, lift: 1.08 },
        shadow: {
          elev: Math.max(set.sunElev, 0.22), dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.42, blur: 1.4, contactAlpha: 0.6, contactBlur: 1.1, color: '#140c1c', taper: true,
        },
        build(W, r) {
          const rr = SE.rng(set.spireSeed || 4);
          W.dress.solids = [];
          if (set.gate) {
            const g = set.gate, c = Math.cos(g.yaw), s = Math.sin(g.yaw);
            const at = (u) => [g.x + u * c, g.z - u * s];
            const pw = 0.95, ph = g.h, lh = 0.85;
            const p1 = at(-g.w / 2 + pw / 2), p2 = at(g.w / 2 - pw / 2);
            W.dress.solids.push({ kind: 'block', b: { x: p1[0], z: p1[1], w: pw, d: pw * 0.9, h: ph, yaw: g.yaw, lean: 0.015, taper: 0.9 }, glyphs: true });
            W.dress.solids.push({ kind: 'block', b: { x: p2[0], z: p2[1], w: pw, d: pw * 0.9, h: ph * 0.78, yaw: g.yaw, lean: -0.02, taper: 0.9 }, glyphs: true });   // the broken pillar
            W.dress.solids.push({ kind: 'block', b: { x: at(-0.35)[0], z: at(-0.35)[1], w: g.w * 0.72, d: pw * 0.95, h: lh, y0: ph, yaw: g.yaw, lean: -0.05 }, glyphs: true });   // the lintel, slipped
            const p3 = at(g.w * 0.62);
            W.dress.solids.push({ kind: 'block', b: { x: p3[0] + 0.3, z: p3[1] - 0.8, w: 1.9, d: 0.9, h: 0.75, yaw: g.yaw + 0.5, lean: 0.12 } });   // the fallen top of the broken pillar
          }
          for (const st0 of set.stones || []) W.dress.solids.push({ kind: 'block', b: { x: st0[0], z: st0[1], w: 0.85, d: 0.5, h: st0[2], yaw: st0[3], lean: st0[4], taper: 0.82 }, glyphs: true });
          for (const bk of set.blocks || []) W.dress.solids.push({ kind: 'block', b: { x: bk[0], z: bk[1], w: bk[2] * 1.5, d: bk[2], h: bk[2] * 0.8, yaw: bk[3], lean: bk[4] } });
          for (const sl0 of W.dress.solids) { const f = blockFaces(sl0.b); sl0.faces = f.faces; sl0.mid = f.mid; sl0.verts = f.verts; sl0.x = sl0.b.x; sl0.z = sl0.b.z; sl0.r = Math.max(sl0.b.w, sl0.b.h) * 0.7; sl0.seed = Math.floor(sl0.b.x * 131 + sl0.b.z * 17) + 3; }
          for (let i = 0; i < (set.spires || 0); i++) {
            const far = rr(); const x = (rr() < 0.5 ? -1 : 1) * lerp(11, 42, rr()), z = lerp(22, 80, far);
            W.dress.solids.push(makeSpire(rr, x, z, lerp(0.8, 2.2, rr()) * (1 + far)));
          }
          const pr = SE.rng(set.plantSeed || 3);
          W.dress.plants = [];
          for (let i = 0; i < (set.plants || 0); i++) {
            const x = lerp(-14, 14, pr()), z = lerp(3.5, 26, Math.pow(pr(), 1.3));
            if (z > set.clearZ0 && z < set.clearZ1 && x > set.clearX0 && x < set.clearX1) continue;
            const stalks = [], ns = 2 + Math.floor(pr() * 4);
            for (let j = 0; j < ns; j++) stalks.push({ dx: (pr() - 0.5) * 0.5, dz: (pr() - 0.5) * 0.3, h: lerp(0.6, 1.9, pr()), lean: (pr() - 0.5) * 0.4, w: lerp(0.7, 1.2, pr()), pod: lerp(0.6, 1.2, pr()), ph: pr() * TAU });
            const fronds = []; for (let j = 0; j < 5; j++) fronds.push({ dx: (pr() - 0.5) * 0.3, dz: (pr() - 0.5) * 0.2, a: (j / 5) * Math.PI + (pr() - 0.5) * 0.3, l: lerp(0.3, 0.6, pr()) });
            W.dress.plants.push({ x, z, h: Math.max(...stalks.map((s) => s.h)), stalks, fronds });
          }
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : Object.assign({}, PALC);
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0] || 1) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.sunElev, sunVis: 1, sunK: 1, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 1.0, shaderTime: sceneT, gravity: 3.7 };
          st.windAt = (x, z, tt) => 0.3 + 0.1 * Math.sin(tt * 0.8 + x * 0.2) + 0.12 * (SE.noise1(tt * 0.5 + x * 0.05 + z * 0.03) - 0.5);
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.6 + 0.4 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 14, 0) / 90);
          st.hazeColXZ = (x, z) => {
            const ang = Math.atan2(x - camera.x, z - camera.z) - Math.atan2(set.sunAz, 1);
            const az = 0.5 + 0.5 * Math.cos(ang);
            return mix(mix(pal.horizon, pal.horizonSun, Math.pow(az, 10)), pal.low, 0.3);
          };
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 22), uSunVis: behind ? 0 : 1, uSunVisG: 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uZenith: lin(pal.zenith), uUpper: lin(pal.upper), uLow: lin(pal.low), uLowSun: lin(pal.lowSun), uHorizon: lin(pal.horizon), uHorizonSun: lin(pal.horizonSun, 1.1), uGlow: lin(pal.glow, 1.15),
            uCloudLit: lin(pal.cloudLit), uCloudShade: lin(pal.cloudShade), uCloudRim: lin(pal.rim),
            uSandA: lin(pal.sandA), uSandB: lin(pal.sandB), uSandDark: lin(pal.sandDark), uKey: lin(pal.key), uAmbG: lin(pal.amb, 1.2),
            uMesaA: lin(pal.mesaA), uMesaB: lin(pal.mesaB), uMesaC: lin(pal.mesaC),
            uPlC: plC, uRingN: ringN, uPlA: lin(pal.plA), uPlB: lin(pal.plB), uPlC2: lin(pal.plC), uPlNight: lin(pal.plNight), uRing: lin(pal.ring),
            uMoon1: dir(-0.5, 0.42).concat([0.026]), uMoon2: dir(-0.28, 0.55).concat([0.014]), uMoonA: lin(pal.moonA), uMoonB: lin(pal.moonB),
            uBloomThresh: 1.1, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: behind ? [0, 0, 0] : lin(pal.glow, 0.18),
            uExposure: 1.0, uBloomK: 0.3, uSat: 1.04, uVignette: 0.32, uFlare: behind ? 0 : 0.08, uFlareCol: lin('#ffb090'),
            uShadowTint: [0.88, 0.86, 1.1], uHighTint: [1.05, 1.0, 0.92],
          };
          return st;
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          for (const s of W.dress.solids) {
            if (cam.toCam(s.x, 0, s.z)[2] < 0.4) continue;
            if (s.kind === 'spire') shadowOf(ctx, cam, [].concat(...s.faces), ground, sd, tanE);
            else shadowOf(ctx, cam, s.verts, ground, sd, tanE);
          }
          for (const p of W.dress.plants) {
            if (cam.toCam(p.x, 0, p.z)[2] < 0.4) continue;
            for (const s of p.stalks) { const a = FIG.shadowPt(cam, p.x + s.dx, 0, p.z + s.dz, ground, sd, tanE), b = FIG.shadowPt(cam, p.x + s.dx + s.lean * s.h, s.h, p.z + s.dz, ground, sd, tanE); ctx.strokeStyle = '#000'; ctx.lineWidth = Math.max(1, 0.05 * cam.pxPerMXZ(p.x, p.z)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
          }
        },
        near(add, st, cam, W) {
          for (const s of W.dress.solids) add(s.x, s.z, (c) => paintSolid(c, cam, st, s.faces, s.mid, s.kind === 'spire' ? st.pal.spire : mix(st.pal.stone, st.pal.stoneDark, 0.25), { glyphs: s.glyphs, seed: s.seed, size: s.r, lit: s.kind === 'spire' ? st.pal.spireLit : null }), s.r + 2);
          for (const p of W.dress.plants) add(p.x, p.z, (c) => drawPlant(c, cam, st, p, st.sceneT), 1.5, 0, (c) => podGlow(c, cam, st, p, st.sceneT));
        },
      };
      return inst;
    },
  });
})();
