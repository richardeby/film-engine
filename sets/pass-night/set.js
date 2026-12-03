/* ============================================================================
   SET: pass-night  -  a narrow trail up a snowy mountain pass at night: rock walls
   on both sides with snow on their ledges, drifts, pines, a lit checkpoint cabin far
   up the trail, the moon low in the notch behind the action. The blizzard is an
   effect the scene adds (FX snow with blizzard > 0); flashlights are FX beams.
   ----------------------------------------------------------------------------
   Built like the beach (sets/shore-dawn): the same sky, cloud decks and glow (the moon
   plays the sun: low, ahead of the camera, a cold rim on everything), far mountains as
   painted silhouette layers with snow on their upper slopes and mist at their feet,
   a flat ground painted as snow in drifts with brush bands, falling away into the dark
   at the camera; the dressing as flat gouache masses with a rim crescent on the moon side.
   Parameters (scene spec: set: { name: 'pass-night', ... }):
     moonS     moon azimuth as x/z slope;  moonElev  its elevation (radians);  shadowElev
     palU      0 clear moonlight .. 1 darker, stormier
     trail     [[x, z], ...] the trodden trail (4 points)
     walls     true: the rock walls along the pass;  pines, cabin, prints, drifts  dressing on/off
     cabin     { x, z, yaw }  the checkpoint hut with its lit window and lamp
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const FIG = SE.FIG;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = SE.Palette([
    { u: 0.0, c: {
      zenith: '#0b0f26', upper: '#1c2452', low: '#34406e', lowSun: '#6c7cae', horizon: '#2e3a62', horizonSun: '#8090c0',
      glow: '#56689c', sun: '#e4eaf6', cloudLit: '#46527c', cloudShade: '#161c38', cloudRim: '#a0b0dc',
      mist: '#3c4670', mistSun: '#7484b0', snowA: '#e4eaf6', snowB: '#b4c0d8', trail: '#8c96ae', rockG: '#40404c',
      amb: '#5464a0', sunG: '#9aaad8', rim: '#b4c8f0', veil: '#141a3c',
      rock: '#24242e', rockLit: '#6c7c9e', cap: '#c4d0ea', pine: '#121a20', pineLit: '#4a5c6c',
      wood: '#262024', woodLit: '#5a4a48', lamp: '#ffb860', fire: '#ff9030', smoke: '#3a4062', smokeSun: '#8494c0' } },
    { u: 1.0, c: {
      zenith: '#080a1c', upper: '#141a40', low: '#262e56', lowSun: '#4c5a88', horizon: '#222a4c', horizonSun: '#5c6a98',
      glow: '#404e80', sun: '#c8d2e8', cloudLit: '#363e64', cloudShade: '#10142c', cloudRim: '#7484b0',
      mist: '#323a60', mistSun: '#5a6890', snowA: '#c8d2e6', snowB: '#9aa6c0', trail: '#7a8498', rockG: '#36363e',
      amb: '#46548a', sunG: '#7a8ab8', rim: '#90a4d4', veil: '#10142e',
      rock: '#1e1e26', rockLit: '#56647e', cap: '#aab6d0', pine: '#0e1418', pineLit: '#3a4a58',
      wood: '#201a1e', woodLit: '#4a3c3a', lamp: '#ffb860', fire: '#ff9030', smoke: '#323858', smokeSun: '#6a7aa4' } },
  ]);
  /* far mountains: [Z, base, amplitude, seed], [s0, s1, feather, freq], colour, haze, snow line (fraction of height) */
  const LAYERS = [
    { L: [260, 10, 40, 4.1], R: [-1.6, 1.6, 0.2, 1 / 180], col: '#1a1e30', haze: 0.25, snow: 0.55 },
    { L: [900, 40, 150, 7.7], R: [-1.6, 1.6, 0.2, 1 / 600], col: '#1e2440', haze: 0.42, snow: 0.45 },
    { L: [2600, 160, 420, 2.3], R: [-1.6, 1.6, 0.2, 1 / 1800], col: '#283050', haze: 0.58, snow: 0.35 },
    { L: [0, 0, 0, 0], R: [0, 0, 0, 1], col: '#000000', haze: 0, snow: 0 },
  ];

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uZenith, uUpper, uLow, uLowSun, uHorizon, uHorizonSun, uGlow;
uniform vec3 uCloudLit, uCloudShade, uCloudRim;
uniform vec4 uCloudA, uCloudB;
uniform vec2 uWind;
uniform vec4 uHill[4]; uniform vec4 uHillR[4]; uniform vec3 uHillCol[4]; uniform float uHillHaze[4]; uniform float uHillSnow[4];
uniform vec3 uMistCol, uMistSun; uniform float uMist;
uniform vec3 uSnowA, uSnowB, uTrailCol, uCapCol, uAmbGround, uSunGround;
uniform vec4 uTrail[3];
uniform float uStars;

/* ---------------- sky (the beach's) ---------------- */
vec3 skyGrad(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5*dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uHorizon, uHorizonSun, pow(az, 12.0));
  vec3 low = mix(uLow, uLowSun, pow(az, 6.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.075, e));
  c = mix(c, uUpper, smoothstep(0.05, 0.40, e));
  c = mix(c, uZenith, smoothstep(0.32, 0.95, e));
  return c;
}
vec3 sunGlow(vec3 d){
  float m = max(dot(d, uSunDir), 0.0);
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
  lit = smoothstep(0.22, 0.78, lit);
  float m = max(dot(d, uSunDir), 0.0);
  float prox = pow(m, 10.0);
  vec3 front = mix(uCloudShade, uCloudLit, lit);
  vec3 back  = mix(uCloudRim * 2.2, uCloudShade * 0.85, smoothstep(0.0, 0.75, dens));
  vec3 col = mix(front, back, prox);
  col += uCloudRim * (1.0 - dens) * 0.9 * pow(m, 4.0) * uSunVis;
  col *= 0.95 + 0.10 * vnoise(qq * vec2(5.0, 15.0));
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
  raySrc = (dot(sunL, vec3(0.3, 0.5, 0.2)) * 0.35 + smoothstep(0.55, 1.0, pow(max(dot(d, uSunDir), 0.0), 60.0)) * 0.8 + pow(max(dot(d, uSunDir), 0.0), 8.0) * 0.25) * vis;
  return c;
}


/* stars: sparse, only where the cloud is thin */
vec3 stars(vec3 d){
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1.0, 1.0));
  vec2 g = vec2(az * cos(el), el) * 150.0;
  vec2 c = floor(g);
  float h = hash12(c * 1.37 + 11.0);
  if (h > uStars) return vec3(0.0);
  vec2 pos = c + vec2(hash12(c + 3.1), hash12(c + 7.7));
  float b = pow(hash12(c + 19.3), 4.0);
  float px = length(g - pos) / 150.0 * uF;
  return vec3(0.8, 0.86, 1.0) * exp(-px * px / 0.8) * (0.05 + 0.9 * b);
}

/* ---------------- far mountains: snow above a ragged snow line ---------------- */
vec4 hills(float s, float sl, float y0){
  vec4 res = vec4(0.0);
  for (int i = 3; i >= 0; i--){
    vec4 L = uHill[i]; vec4 R = uHillR[i];
    if (L.x <= 0.0) continue;
    float Z = L.x;
    float env = smoothstep(R.x, R.x + R.z, s) * (1.0 - smoothstep(R.y - R.z, R.y, s));
    if (env <= 0.0) continue;
    float X = uCam.x + s * Z;
    float r = fbm1(X * R.w + L.w);
    float jag = (vnoise1(X * R.w * 7.0 + L.w) - 0.5) * 0.18 + (vnoise1(X * R.w * 23.0) - 0.5) * 0.06;
    float pk = 1.0 - abs(2.0 * fract(X * R.w * 1.3 + r) - 1.0);           // sharp peaks
    float h = (L.y + L.z * (0.55 * r + 0.45 * pk * pk + jag)) * env;
    float hy = y0 + sl * Z;
    float pxIn = (h - hy) / Z * uF;
    float cov = clamp(pxIn * 0.8 + 0.5, 0.0, 1.0) * step(-0.5, hy);
    if (cov <= 0.0) continue;
    vec3 hz = skyGrad(normalize(vec3(s, 0.004, 1.0)));
    float fh = clamp(hy / max(h, 1e-3), 0.0, 1.0);
    // snow above the snow line, in streaks down the gullies; lit by the sky, the moon side brighter
    float sline = uHillSnow[i] + 0.25 * (vnoise(vec2(X * R.w * 30.0, hy * 0.05)) - 0.5);
    float snow = smoothstep(sline - 0.04, sline + 0.04, fh) * (0.55 + 0.45 * vnoise(vec2(X * R.w * 60.0, 0.0)));
    float side = clamp(0.5 + 6.0 * (fbm1(X * R.w + L.w + 0.01) - r), 0.0, 1.0);
    vec3 sc = mix(uCapCol * 0.35, uCapCol * 0.75, side);
    vec3 c = mix(uHillCol[i], sc, snow);
    c = mix(c, hz, uHillHaze[i]);
    c = mix(c, hz + uGlow * 0.05, 0.55 * pow(1.0 - fh, 2.2));
    vec3 dir = normalize(vec3(s, h / Z, 1.0));
    float prox = pow(max(dot(dir, uSunDir), 0.0), 30.0);
    c += uGlow * exp(-max(pxIn, 0.0) / 1.6) * (0.2 + prox * 1.5) * 0.5 * uSunVis;
    c *= 0.965 + 0.07 * vnoise(vec2(X * R.w * 9.0, hy * 0.08 + float(i) * 7.0));
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}

/* ---------------- the ground: snow in drifts, the trodden trail ---------------- */
float segS(vec2 p, vec4 S){
  vec2 a = S.xy, ab = S.zw - S.xy;
  float u = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  return length(p - (a + ab * u));
}
float trailD(vec2 P){ float b = 1e3; for (int i = 0; i < 3; i++){ vec4 S = uTrail[i]; if (dot(S.zw - S.xy, S.zw - S.xy) < 1e-4) continue; b = min(b, segS(P, S)); } return b; }
float driftH(vec2 P){
  // wind-carved drifts: long ridges across the wind, sharper on the lee side
  float n = fbm3(P * vec2(0.08, 0.05));
  float q = fract(P.x * 0.16 + P.y * 0.05 + n * 2.2);
  float d = q < 0.7 ? q / 0.7 : (1.0 - q) / 0.3;
  return 0.35 * d * d + 0.25 * fbm3(P * 0.22 + 4.0);
}
vec3 groundCol(vec3 dn, float D, vec2 P){
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.5, fz);
  float td = trailD(P);
  float trail = 1.0 - smoothstep(0.55, 1.1, td + (vnoise(P * 1.3) - 0.5) * 0.4);
  // relief: the drifts (flattened on the trail), as a painted bump
  float e = 0.06 + D * 0.004;
  float h0 = driftH(P) * (1.0 - 0.8 * trail);
  float hx = driftH(P + vec2(e, 0.0)) * (1.0 - 0.8 * trail), hz = driftH(P + vec2(0.0, e)) * (1.0 - 0.8 * trail);
  vec3 n = normalize(vec3(h0 - hx, e, h0 - hz));
  float ndl = dot(n, uSunDir);
  float lit = smoothstep(-0.02, 0.06, ndl);
  lit = mix(0.0, 1.0, lit) * (0.8 + 0.2 * smoothstep(0.1, 0.25, ndl));   // two values, like gouache
  vec3 alb = mix(uSnowB, uSnowA, smoothstep(0.3, 0.7, fbm3(P * 0.11)));
  alb = mix(alb, uTrailCol * (0.9 + 0.2 * vnoise(P * 4.0)), trail * 0.75);
  float sunK = clamp(uSunDir.y * 6.0 + 0.3, 0.0, 1.0) * uSunVisG;
  vec3 col = alb * (uAmbGround * (0.45 + 0.35 * n.y) + uSunGround * sunK * lit * 0.9);
  // the sky dome on the snow (it is the brightest thing in a night scene)
  col += alb * (uUpper * 0.35 + uHorizon * 0.12) * (0.8 + 0.2 * n.y);
  // brush: wind streaks along the drifts, trodden marks on the trail
  float streak = vnoise(vec2(P.x * 0.5 + P.y * 0.2, P.y * 4.0)) - 0.5;
  col *= 1.0 + (streak * 0.16 + (vnoise(P * vec2(3.0, 6.0)) - 0.5) * 0.18 * trail) * fade;
  // the moon's glare path on the snow toward it
  vec3 sd = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  float toward = max(dot(normalize(vec3(dn.x, 0.0, dn.z)), sd), 0.0);
  float graze = 1.0 - clamp(-dn.y * 8.0, 0.0, 1.0);
  col += uGlow * pow(toward, 20.0) * graze * 0.35 * uSunVisG;
  // the foreground falls away into the dark
  col *= mix(0.45, 1.0, smoothstep(2.5, 11.0, D));
  col = mix(col, uZenith * 0.4, (1.0 - smoothstep(3.0, 10.0, D)) * 0.3);
  vec3 hzc = skyGrad(normalize(vec3(dn.x, 0.004, dn.z)));
  col = mix(col, hzc, (1.0 - exp(-D / 260.0)) * 0.9);
  vec3 P3 = vec3(P.x, 0.0, P.y);
  if (uWx.x > 0.0) col *= 1.0 - 0.2 * uWx.x;
  if (uWx.y > 0.0) col = mix(col, max(col, alb * (uUpper * 0.4 + uHorizon * 0.2)), uWx.y * 0.5);
  col += alb * fxLight(P3, 1.0) * 1.4;
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  float s = d.x / max(d.z, 0.08), sl = d.y / max(d.z, 0.08);
  vec3 col; raySrc = 0.0; depth = 1e6;
  vec4 hl = d.z > 0.08 ? hills(s, sl, uCam.y) : vec4(0.0);
  if (dc.y >= 0.0){
    col = skyCol(dn, raySrc) + (uStars > 0.0 ? stars(dn) * (1.0 - smoothstep(0.0, 0.1, 0.0)) : vec3(0.0));
  } else {
    float D = uCam.y / (-dc.y);
    vec2 P = vec2(uCam.x + d.x * D, uCam.z + d.z * D);
    depth = D;
    col = groundCol(dn, D, P);
  }
  col = mix(col, hl.rgb, hl.a);
  raySrc *= 1.0 - hl.a;
  {
    float pxB = -dc.y * uF;
    float band = exp(-pow((pxB - 4.0) / (pxB > 4.0 ? 22.0 : 12.0), 2.0));
    float X = uCam.x + atan(d.x, d.z) * 900.0;
    float nn = fbm3(vec2(X * 0.0035 + uTime * 0.03, pxB * 0.045 + 2.0));
    float m = uMist * band * smoothstep(0.30, 0.78, nn) * smoothstep(60.0, 200.0, depth);
    float pr = pow(max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 40.0);
    col = mix(col, mix(uMistCol, uMistSun, pr), clamp(m, 0.0, 0.8));
  }
  return col;
}
`;

  /* ======================================================================
     THE DRESSING
     ==================================================================== */
  const v3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  };
  const rot = (yaw) => { const c = Math.cos(yaw), s = Math.sin(yaw); return (x, y, z) => [x * c + z * s, y, -x * s + z * c]; };
  /* the light kit for one object at (x, z): haze, rim offsets, face colours */
  function lk(cam, st, x, y, z) {
    const hz = st.hazeK(x, z), hc = st.hazeColXZ(x, z), pal = st.pal;
    const k = cam.pxPerMXZ(x, z);
    const Lt = st.lightAt(x, y, z);
    const rw = clamp(0.03 * k, 0.8, 3.2);
    const sh = v3.norm([st.sunDir[0], 0, st.sunDir[2]]);
    const C = (c) => mix(c, hc, hz);
    /* a face colour: shadow value, toward the lit value where the face turns to the low sun, sky on top */
    const face = (dark, lit, n) => {
      const sun = smooth(0.0, 0.55, n[0] * sh[0] + n[2] * sh[2]) * st.sunVis * (1 - Math.max(n[1], 0));
      let c = mix(dark, lit, 0.85 * sun);
      if (n[1] > 0.3) c = mix(mix(c, pal.upper, 0.28 * n[1]), lit, 0.22 * st.sunVis * n[1]);
      if (n[1] < -0.3) c = SE.scale(c, 0.7);
      return C(c);
    };
    return { hz, hc, k, ox: Lt.lx * rw, oy: -Lt.ly * rw, ra: st.rimA * Lt.prox * (1 - hz * 0.6), rim: css(C(pal.rim)), C, face, pal };
  }
  /* a convex solid: verts (world), faces [{v:[i..], n, dark, lit}], the rim crescent on its silhouette,
     then details (clipped to the hull, shifted away from the light like the faces) */
  function solid(ctx, cam, st, L, verts, faces, detail, rimK) {
    const P = verts.map((v) => cam.p(v[0], v[1], v[2]));
    const camP = [cam.x, cam.y, cam.z];
    const vis = [];
    for (const f of faces) {
      const c = f.v.reduce((s, i) => [s[0] + verts[i][0] / f.v.length, s[1] + verts[i][1] / f.v.length, s[2] + verts[i][2] / f.v.length], [0, 0, 0]);
      if (v3.dot(f.n, v3.sub(camP, c)) <= 0) continue;
      vis.push({ f, d: cam.toCam(c[0], c[1], c[2])[2] });
    }
    if (!vis.length) return;
    vis.sort((a, b) => b.d - a.d);
    const hull = FILM.hull(P);
    const hp = (c) => { c.beginPath(); hull.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); };
    ctx.save(); hp(ctx); ctx.clip();
    ctx.fillStyle = css(L.face(vis[0].f.dark, vis[0].f.lit, vis[0].f.n)); hp(ctx); ctx.fill();
    ctx.globalAlpha = L.ra * (rimK === undefined ? 1 : rimK); ctx.fillStyle = L.rim; hp(ctx); ctx.fill(); ctx.globalAlpha = 1;
    ctx.translate(-L.ox, -L.oy);
    for (const it of vis) {
      ctx.fillStyle = css(L.face(it.f.dark, it.f.lit, it.f.n));
      ctx.beginPath(); it.f.v.forEach((i, k) => (k ? ctx.lineTo(P[i][0], P[i][1]) : ctx.moveTo(P[i][0], P[i][1]))); ctx.closePath(); ctx.fill();
    }
    if (detail) detail(ctx, P, vis);
    ctx.restore(); ctx.globalAlpha = 1;
  }
  /* a box: centre of its base (x, z), size (w along x, h, d along z), yaw */
  function boxGeo(x, y0, z, w, h, d, yaw) {
    const R = rot(yaw || 0), V = [];
    for (const a of [-1, 1]) for (const b of [0, 1]) for (const c of [-1, 1]) { const q = R(a * w / 2, b * h, c * d / 2); V.push([x + q[0], y0 + q[1], z + q[2]]); }
    const id = (a, b, c) => ((a > 0) << 2) | (b << 1) | (c > 0);
    const n = (x1, y1, z1) => R(x1, y1, z1);
    return { V, F: [
      { v: [id(1, 0, -1), id(1, 1, -1), id(1, 1, 1), id(1, 0, 1)], n: n(1, 0, 0) },
      { v: [id(-1, 0, -1), id(-1, 0, 1), id(-1, 1, 1), id(-1, 1, -1)], n: n(-1, 0, 0) },
      { v: [id(-1, 1, -1), id(-1, 1, 1), id(1, 1, 1), id(1, 1, -1)], n: n(0, 1, 0) },
      { v: [id(-1, 0, 1), id(1, 0, 1), id(1, 1, 1), id(-1, 1, 1)], n: n(0, 0, 1) },
      { v: [id(-1, 0, -1), id(-1, 1, -1), id(1, 1, -1), id(1, 0, -1)], n: n(0, 0, -1) },
    ], id };
  }
  const withCols = (F, dark, lit) => F.map((f) => Object.assign({ dark, lit }, f));
  /* dry-brush weathering on a vertical face from world point A to B (its foot), height Ht: streaks
     run down from the top in lighter and darker tones, a damp dark band at the foot */
  function weather(ctx, cam, L, A, B, y0, Ht, n, seed, base) {
    const r = SE.rng(seed), k = L.k;
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const u = r(), x = lerp(A[0], B[0], u), z = lerp(A[2], B[2], u);
      const ya = y0 + Ht * lerp(0.55, 0.98, r()), yb = y0 + Ht * lerp(0.05, 0.5, r());
      const p = cam.p(x, ya, z), q = cam.p(x + (r() - 0.5) * 0.06, yb, z);
      const light = r() < 0.45;
      ctx.strokeStyle = css(L.C(light ? mix(base, L.pal.upper, 0.35) : SE.scale(base, 0.62)));
      ctx.globalAlpha = lerp(0.14, 0.3, r()); ctx.lineWidth = Math.max(0.6, lerp(0.04, 0.14, r()) * k);
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    const g0 = cam.p((A[0] + B[0]) / 2, y0, (A[2] + B[2]) / 2), g1 = cam.p((A[0] + B[0]) / 2, y0 + Ht * 0.35, (A[2] + B[2]) / 2);
    const gr = ctx.createLinearGradient(0, g1[1], 0, g0[1]);
    gr.addColorStop(0, css(L.pal.veil, 0)); gr.addColorStop(1, css(L.C(L.pal.veil), 0.4));
    ctx.globalAlpha = 1; ctx.fillStyle = gr; ctx.fillRect(-4000, g1[1], 9000, g0[1] - g1[1] + 2);
    // the top edge catches the sky
    const a = cam.p(A[0], y0 + Ht, A[2]), b = cam.p(B[0], y0 + Ht, B[2]);
    ctx.strokeStyle = css(L.C(mix(base, L.pal.upper, 0.5))); ctx.globalAlpha = 0.45; ctx.lineWidth = Math.max(0.6, 0.03 * k);
    ctx.beginPath(); ctx.moveTo(a[0], a[1] + 0.6); ctx.lineTo(b[0], b[1] + 0.6); ctx.stroke(); ctx.globalAlpha = 1;
  }
  const strokeW = (ctx, P0, P1, w, col, a) => { ctx.strokeStyle = col; ctx.globalAlpha = a; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(P1[0], P1[1]); ctx.stroke(); ctx.globalAlpha = 1; };


  /* ---- a rock wall buttress: a lumpy faceted mass, snow on its top planes and ledges ---- */
  function makeCrag(r, x, z, w, d, h) {
    const pts = [];
    const n = 9;
    for (let i = 0; i < n; i++) { const a = (i + (r() - 0.5) * 0.4) / n * TAU; pts.push([Math.cos(a) * (1 + (r() - 0.5) * 0.5), Math.sin(a) * (1 + (r() - 0.5) * 0.5)]); }
    const ledges = []; for (let i = 0; i < 3; i++) ledges.push({ y: lerp(0.25, 0.8, r()), u0: lerp(-0.5, 0.1, r()), u1: lerp(0.0, 0.5, r()), t: lerp(0.03, 0.07, r()) });
    const jit = []; for (let i = 0; i < n * 5; i++) jit.push((r() - 0.5) * 0.22);
    return { x, z, w, d, h, pts, ledges, jit, seed: Math.floor(r() * 1e6), tone: r(), lean: (r() - 0.5) * 0.35 * w, top: lerp(0.3, 0.6, r()), slope: (r() - 0.5) * 0.9 };
  }
  function cragPts(rk) {
    const all = [];
    let j = 0;
    for (const [u, v] of rk.pts) for (const e of [0, 0.3, 0.6, 0.85, 1.0]) {
      const rr = lerp(1, rk.top, e) * (1 - 0.1 * e * e) * (1 + rk.jit[j] * e), hy = e * rk.h * (1 + rk.slope * u + 0.15 * v + rk.jit[j] * 0.6);
      j++;
      all.push([rk.x + u * rr * rk.w * 0.5 + rk.lean * e, Math.max(hy, 0), rk.z + v * rr * rk.d * 0.5]);
    }
    return all;
  }
  function drawCrag(ctx, cam, st, rk) {
    const L = lk(cam, st, rk.x, rk.h * 0.5, rk.z), pal = st.pal, k = L.k;
    const W3 = cragPts(rk), P = W3.map((q) => cam.p(q[0], q[1], q[2]));
    /* [painter-lab] the outline broken (kit rough: no straight hull edges, so it stops reading low-poly) and the
       face laid in as slanted slabs in three values with fissures (kit rockFace), instead of five random facets */
    const PK = LIB.set('_paint');
    const hull0 = FILM.hull(P), hull = PK.rough(hull0, rk.seed, 0.2, 3), hp = FIG.pathOf([hull]);
    const body = L.C(mix(pal.rock, SE.scale(pal.rock, 0.75), rk.tone));
    Paint.rim(ctx, hp, css(body), L.rim, L.ox, L.oy, L.ra);
    ctx.save(); hp(ctx); ctx.clip(); ctx.translate(-L.ox, -L.oy);
    const rr = SE.rng(rk.seed);
    let bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9;
    for (const q of hull) { bx0 = Math.min(bx0, q[0]); by0 = Math.min(by0, q[1]); bx1 = Math.max(bx1, q[0]); by1 = Math.max(by1, q[1]); }
    const litR = L.C(mix(body, pal.rockLit, 0.38)), midR = L.C(mix(body, pal.rockLit, 0.14)), darkR = L.C(SE.scale(body, 0.62));
    PK.rockFace(ctx, { x0: bx0, y0: by0, x1: bx1, y1: by1, lx: L.ox || 1, cols: [css(darkR), css(midR), css(litR)], n: Math.max(5, Math.min(11, Math.round((bx1 - bx0) / 28))),
      lean: 0.12 * (rr() - 0.3), seed: rk.seed + 3, alpha: 0.85, fissure: css(L.C(SE.scale(body, 0.4))), fw: Math.max(0.8, 0.035 * k) });
    // snow: on the top (a cap that follows the crest), on the ledges, a skirt drifted at the foot
    const cap = L.C(mix(pal.cap, pal.upper, 0.25));
    const topRing = W3.filter((q, i) => i % 5 === 4), mid = W3.filter((q, i) => i % 5 === 3);
    const capPts = topRing.concat(mid.map((q) => [lerp(q[0], rk.x, 0.1), q[1] + rk.h * 0.02, q[2]])).map((q) => cam.p(q[0], q[1] + 0.06, q[2]));
    ctx.fillStyle = css(cap); ctx.beginPath(); PK.rough(FIG.chaikin(FILM.hull(capPts), 1), rk.seed + 9, 0.3, 2).forEach((p, j) => (j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();   // [painter-lab] a broken edge
    for (const lg of rk.ledges) {
      const y = rk.h * lg.y, a = cam.p(rk.x + lg.u0 * rk.w, y, rk.z - rk.d * 0.42), b = cam.p(rk.x + lg.u1 * rk.w, y + 0.05, rk.z - rk.d * 0.42);
      ctx.strokeStyle = css(cap, 0.85); ctx.lineWidth = Math.max(1, lg.t * rk.h * k * 0.6);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, Math.min(a[1], b[1]) - lg.t * rk.h * k * 0.4, b[0], b[1]); ctx.stroke();
    }
    const bl = cam.p(rk.x, 0, rk.z - rk.d * 0.45), bt = cam.p(rk.x, Math.min(1.2, rk.h * 0.2), rk.z - rk.d * 0.45);
    const lg2 = ctx.createLinearGradient(0, bt[1], 0, bl[1]);
    lg2.addColorStop(0, css(cap, 0)); lg2.addColorStop(1, css(L.C(mix(pal.snowB, pal.veil, 0.35)), 0.8));
    ctx.fillStyle = lg2; ctx.fillRect(bl[0] - rk.w * k, bt[1], rk.w * 2 * k, bl[1] - bt[1] + 3);
    ctx.restore();
  }
  function cragShadow(ctx, cam, rk, sd, tanE) {
    const q = [];
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.push(cam.p(rk.x + Math.cos(a) * rk.w * 0.5, 0, rk.z + Math.sin(a) * rk.d * 0.5)); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.push(FIG.shadowPt(cam, rk.x + Math.cos(a) * rk.w * 0.36, rk.h * 0.8, rk.z + Math.sin(a) * rk.d * 0.36, () => 0, sd, tanE)); }
    const h = FILM.hull(q);
    ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  }
  /* ---- a pine: tiers of drooping branches (billboard), snow along the top of each tier, a rim ---- */
  function drawPine(ctx, cam, st, pn, t) {
    cam.cardAt(ctx, pn.x, pn.z, false);
    if (pn.y) ctx.translate(0, pn.y);
    const hz = st.hazeK(pn.x, pn.z), hc = st.hazeColXZ(pn.x, pn.z), pal = st.pal;
    const wnd = st.windAt(pn.x, pn.z, t);
    const body = mix(pal.pine, hc, hz), snow = mix(mix(pal.cap, pal.upper, 0.35), hc, hz * 0.8);
    const H = pn.h, x0 = pn.x;
    ctx.fillStyle = css(body);
    ctx.fillRect(x0 - H * 0.012, 0, H * 0.024, H * 0.3);
    const tiers = pn.tiers;
    for (let i = 0; i < tiers.length; i++) {
      const T = tiers[i], y = H * T.y, w = H * T.w * (1 - T.y * 0.15), sway = wnd * 0.02 * H * T.y + 0.01 * H * Math.sin(t * 1.7 + pn.ph + i);
      const tip = [x0 + sway, y + H * T.dh];
      const pts = [[x0 - w + sway * 0.6, y - H * 0.02], [x0 - w * 0.55 + sway * 0.7, y + H * 0.01], tip, [x0 + w * 0.55 + sway * 0.7, y + H * 0.01], [x0 + w + sway * 0.6, y - H * 0.025], [x0 + w * 0.3, y - H * 0.012], [x0, y - H * 0.008], [x0 - w * 0.35, y - H * 0.015]];
      ctx.fillStyle = css(body); Paint.poly(ctx, pts); ctx.fill();
      // snow lying along the upper side of the tier
      ctx.fillStyle = css(snow); ctx.globalAlpha = 0.85 * pn.snow;
      Paint.poly(ctx, [[x0 - w * 0.8 + sway * 0.6, y - H * 0.005], [x0 - w * 0.45 + sway * 0.7, y + H * 0.018], [tip[0], tip[1] - H * 0.01], [x0 + w * 0.45 + sway * 0.7, y + H * 0.016], [x0 + w * 0.82 + sway * 0.6, y - H * 0.008], [x0 + w * 0.4, y + H * 0.004], [x0 - w * 0.4, y + H * 0.004]]); ctx.fill();
      ctx.globalAlpha = 1;
    }
    // the rim on the moon side of the crown
    ctx.globalAlpha = st.rimA * 0.6 * (1 - hz * 0.7); ctx.strokeStyle = css(pal.rim); ctx.lineWidth = Math.max(0.01, 0.006 * H);
    const sx = Math.sign(st.sunXY[0] - cam.p(pn.x, H * 0.6, pn.z)[0]) || 1;
    ctx.beginPath(); for (let i = 0; i < tiers.length; i++) { const T = tiers[i], y = H * T.y, w = H * T.w * (1 - T.y * 0.15); if (i) ctx.lineTo(x0 + sx * w, y - H * 0.02); else ctx.moveTo(x0 + sx * w, y - H * 0.02); ctx.lineTo(x0 + sx * w * 0.3, y + H * T.dh * 0.7); } ctx.stroke();
    ctx.globalAlpha = 1;
  }
  function makePine(r, x, z, h, y) {
    const tiers = [], n = 7 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) { const u = i / n; tiers.push({ y: lerp(0.18, 0.86, u), w: lerp(0.34, 0.08, u) * lerp(0.85, 1.15, r()), dh: lerp(0.16, 0.14, u) }); }
    return { x, z, h, y: y || 0, tiers, ph: r() * TAU, snow: lerp(0.6, 1.0, r()) };
  }
  /* ---- the checkpoint cabin: log walls, a snow-loaded roof, a lit window, a lamp, smoke ---- */
  function drawCabin(ctx, cam, st, cb, t) {
    const L = lk(cam, st, cb.x, 1.5, cb.z), pal = st.pal, k = L.k;
    const G = boxGeo(cb.x, 0, cb.z, cb.w, cb.h, cb.d, cb.yaw);
    const R = rot(cb.yaw), Wd = (x, y, z) => { const q = R(x, y, z); return [cb.x + q[0], q[1], cb.z + q[2]]; };
    solid(ctx, cam, st, L, G.V, withCols(G.F, pal.wood, pal.woodLit), (c) => {
      for (let i = 1; i < 8; i++) { const y = cb.h * i / 8; strokeW(c, cam.p(...Wd(-cb.w / 2, y, -cb.d / 2)), cam.p(...Wd(cb.w / 2, y, -cb.d / 2)), Math.max(0.5, 0.03 * k), css(L.C(SE.scale(pal.wood, 0.6))), 0.6); }
      const wq = [[-0.15, 0.9], [0.2, 0.9], [0.2, 1.6], [-0.15, 1.6]].map(([u, y]) => cam.p(...Wd(u * cb.w, y, -cb.d / 2)));
      const fl = 0.9 + 0.1 * Math.sin(t * 2.3) * Math.sin(t * 5.1);
      c.fillStyle = css(mix(pal.lamp, [1, 0.95, 0.85], 0.25), fl); c.beginPath(); wq.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill();
      const m0 = cam.p(...Wd(0.025 * cb.w, 0.9, -cb.d / 2)), m1 = cam.p(...Wd(0.025 * cb.w, 1.6, -cb.d / 2));
      strokeW(c, m0, m1, Math.max(0.6, 0.05 * k), css(L.C(pal.wood)), 0.9);
    });
    // the roof: two slopes heavy with snow
    const ov = 0.4, yE = cb.h, yR = cb.h + 1.3, hw = cb.w / 2 + ov, hd = cb.d / 2 + ov;
    const RV = [Wd(-hw, yE, -hd), Wd(hw, yE, -hd), Wd(hw, yR, 0), Wd(-hw, yR, 0), Wd(-hw, yE, hd), Wd(hw, yE, hd)];
    const nf = v3.norm(R(0, hd, -(yR - yE))), nb = v3.norm(R(0, hd, (yR - yE)));
    const capC = mix(pal.cap, pal.upper, 0.2);
    solid(ctx, cam, st, L, RV, [{ v: [0, 1, 2, 3], n: nf, dark: SE.scale(capC, 0.8), lit: capC }, { v: [3, 2, 5, 4], n: nb, dark: SE.scale(capC, 0.8), lit: capC },
      { v: [1, 5, 2], n: R(1, 0, 0), dark: pal.wood, lit: pal.woodLit }, { v: [0, 3, 4], n: R(-1, 0, 0), dark: pal.wood, lit: pal.woodLit }], (c) => {
      const a = cam.p(...Wd(-hw, yE - 0.12, -hd)), b = cam.p(...Wd(hw, yE - 0.12, -hd));
      strokeW(c, a, b, Math.max(1, 0.14 * k), css(L.C(SE.scale(capC, 0.75))), 0.8);
    });
    // the lamp on its pole, and its pool of light on the snow
    const lp = cam.pk(...Wd(cb.w / 2 + 1.2, 2.6, -cb.d / 2 - 0.6));
    strokeW(ctx, cam.p(...Wd(cb.w / 2 + 1.2, 0, -cb.d / 2 - 0.6)), [lp[0], lp[1]], Math.max(0.8, 0.08 * k), css(L.C(pal.wood)), 1);
    const g = ctx.createRadialGradient(lp[0], lp[1], 0, lp[0], lp[1], 0.9 * lp[3] + 6);
    g.addColorStop(0, css(pal.lamp, 0.95)); g.addColorStop(0.2, css(pal.lamp, 0.4)); g.addColorStop(1, css(pal.lamp, 0));
    ctx.fillStyle = g; ctx.fillRect(lp[0] - 2 * lp[3] - 8, lp[1] - 2 * lp[3] - 8, 4 * lp[3] + 16, 4 * lp[3] + 16);
    // a striped barrier pole across the trail beside it
    const b0 = cam.p(...Wd(-cb.w / 2 - 0.4, 1.0, -cb.d / 2 - 1.6)), b1 = cam.p(...Wd(-cb.w / 2 - 4.6, 1.0, -cb.d / 2 - 1.6));
    for (let i = 0; i < 6; i++) { const a = [lerp(b0[0], b1[0], i / 6), lerp(b0[1], b1[1], i / 6)], e = [lerp(b0[0], b1[0], (i + 1) / 6), lerp(b0[1], b1[1], (i + 1) / 6)]; strokeW(ctx, a, e, Math.max(1, 0.08 * k), css(L.C(st.shade(i % 2 ? '#d0ccc4' : '#a83a2c', 1.1))), 1); }
  }

  LIB.registerSet('pass-night', {
    deps: { sets: ['_paint'] },   // [painter-lab] the painter kit
    label: 'Mountain pass at night',
    about: 'A narrow trail between rock walls, snow drifts, pines, a lit checkpoint cabin up the pass, the moon low in the notch; add FX snow (blizzard) and FX beam flashlights.',
    params: { palU: 0.2, moonS: 0.05, moonElev: 0.085, shadowElev: 0.32, stars: 0.12, walls: true, pines: true, cabin: { x: 2.2, z: 46, yaw: -0.25 }, prints: true,
      trail: [[0.2, 0], [0.6, 14], [-0.6, 30], [1.0, 46]], seed: 11 },
    catalog: {
      set: {},
      establish: { x: 0.2, y: 1.8, z: -1.5, yaw: 0.0, F: 860, py: 380 },
      stage: { x: 0.2, z: 8.0, cam: { x: 0.2, y: 1.5, z: 0.8, yaw: 0.0, F: 1100, py: 350 } },
      costumes: ['winter'],
    },
    create(set, spec) {
      const MOON_R = 0.011;
      const TR = set.trail || [];
      const segs = [];
      for (let i = 0; i < 3; i++) { const a = TR[i], b = TR[i + 1]; segs.push(a && b ? a[0] : 0, a && b ? a[1] : 0, a && b ? b[0] : 0, a && b ? b[1] : 0); }
      const CAB = set.cabin ? Object.assign({ w: 4.2, h: 2.4, d: 3.4 }, set.cabin) : null;
      return {
        glsl: WORLD,
        ground: () => 0,
        wind: () => [2.2, 0, 0.3],
        cabin: CAB,
        shadow: {
          elev: set.shadowElev,
          dir: (() => { const l = Math.hypot(set.moonS, 1); return [-set.moonS / l, 0, -1 / l]; })(),
          alpha: (st) => 0.4 * (0.4 + 0.6 * st.sunK), blur: 1.8, contactAlpha: 0.55, contactBlur: 1.4, color: '#0a0e24', taper: true,
        },
        build(W, r) {
          const rr = SE.rng(set.seed || 11), D = W.dress;
          D.crags = []; D.pines = [];
          if (set.walls) {
            for (const side of [-1, 1]) {
              let z = -1;
              while (z < 70) {
                const w = lerp(5, 9, rr()), d = lerp(3.5, 7, rr()), h = lerp(3.2, 7.5, rr()) * (1 + z * 0.015);
                const x = side * (lerp(4.4, 5.8, rr()) + w * 0.42 + z * 0.07);
                D.crags.push(makeCrag(rr, x, z + d * 0.5, w, d, h));
                if (set.pines && rr() < 0.55) D.pines.push(makePine(rr, x + (rr() - 0.5) * w * 0.5, z + d * 0.5 + 0.2, lerp(3, 6, rr()), h * 0.92));
                z += d * lerp(0.55, 0.8, rr());
              }
            }
          }
          if (set.pines) {
            for (let i = 0; i < 26; i++) { const z = lerp(28, 90, rr()), x = (rr() - 0.5) * lerp(8, 26, (z - 28) / 62); if (Math.abs(x - 1) < 2.2 && z < 60) continue; D.pines.push(makePine(rr, x, z, lerp(5, 11, rr()))); }
            for (const e of set.extraPines || []) D.pines.push(makePine(rr, e[0], e[1], e[2]));
          }
          D.boulders = [];
          for (const e of [[-2.7, 6.5, 0.7], [3.0, 9.5, 0.9], [-3.3, 17, 1.2], [3.5, 24, 1.0]]) { const b = makeCrag(rr, e[0], e[1], e[2] * 1.7, e[2] * 1.3, e[2] * 0.75); b.top = 0.25; b.ledges = []; D.boulders.push(b); }
        },
        light(camera, info) {
          const t = info.t, sceneT = info.sceneT, shot = info.shot;
          const pal = info.grade ? info.grade(PAL(set.palU)) : PAL(set.palU);
          const elev = set.moonElev;
          const sunVis = clamp((elev + MOON_R) / (2 * MOON_R), 0, 1);
          const sl = Math.hypot(set.moonS, Math.tan(elev), 1);
          const sunDir = [set.moonS / sl, Math.tan(elev) / sl, 1 / sl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const windAt = (x, z, tt) => 0.6 + 0.2 * Math.sin(tt * 1.3 + x * 0.15 + z * 0.05) + 0.2 * (SE.noise1(tt * 0.9 + x * 0.06 + z * 0.04) - 0.5);
          const sunK = clamp(sunDir[1] * 6 + 0.3, 0, 1) * sunVis;
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev, sunVis, sunK, sunXY, sunDir, windAt, sceneT, shot, filmT: t, rimA: lerp(0.4, 0.9, sunVis), shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.12);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.6 + 0.4 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 8, 0) / 120);
          st.hazeColXZ = (x, z) => {
            const ang = Math.atan2(x - camera.x, z - camera.z) - Math.atan2(set.moonS, 1);
            const az = 0.5 + 0.5 * Math.cos(ang);
            return mix(mix(pal.horizon, pal.horizonSun, Math.pow(az, 12)), pal.low, 0.3);
          };
          st.uniforms = {
            uSunDir: sunDir, uSunRad: MOON_R, uSunCol: lin(pal.sun, 9), uSunVis: behind ? 0 : sunVis, uSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uZenith: lin(pal.zenith), uUpper: lin(pal.upper), uLow: lin(pal.low), uLowSun: lin(pal.lowSun),
            uHorizon: lin(pal.horizon), uHorizonSun: lin(pal.horizonSun, 1.1), uGlow: lin(pal.glow, 1.0),
            uCloudLit: lin(pal.cloudLit), uCloudShade: lin(pal.cloudShade), uCloudRim: lin(pal.cloudRim),
            uCloudA: [2400, 1400, 0.46, 2.2], uCloudB: [1000, 700, 0.6, 7000], uWind: [9.0, 2.0],
            uHill: [].concat(...LAYERS.map((h) => h.L)), uHillR: [].concat(...LAYERS.map((h) => h.R)),
            uHillCol: [].concat(...LAYERS.map((h) => lin(h.col))), uHillHaze: LAYERS.map((h) => h.haze), uHillSnow: LAYERS.map((h) => h.snow),
            uMistCol: lin(pal.mist), uMistSun: lin(pal.mistSun, 1.1), uMist: 0.45,
            uSnowA: lin(pal.snowA), uSnowB: lin(pal.snowB), uTrailCol: lin(pal.trail), uCapCol: lin(pal.cap),
            uAmbGround: lin(pal.amb, 0.9), uSunGround: lin(pal.sunG, 0.7), uTrail: segs, uStars: set.stars,
            uBloomThresh: 1.0, uRayLen: 0.45, uRayDecay: 0.95, uRayCol: lin(pal.glow, 0.15 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.05, uBloomK: 0.34, uSat: 1.0, uVignette: 0.36, uFlare: behind ? 0 : 0.05, uFlareCol: lin('#a8b8e0'),
            uShadowTint: [0.86, 0.9, 1.12], uHighTint: [0.98, 1.0, 1.06],
          };
          return st;
        },
        mid(add, st, cam, W) {
          const T = st.sceneT, D = W.dress;
          for (const pn of D.pines) if (pn.z > 26 && !pn.y) add(pn.x, pn.z, (c) => drawPine(c, cam, st, pn, T), false);
          if (CAB) add(CAB.x, CAB.z, (c) => drawCabin(c, cam, st, CAB, T), false);
        },
        near(add, st, cam, W) {
          const T = st.sceneT, D = W.dress;
          for (const rk of D.crags) add(rk.x, rk.z, (c) => drawCrag(c, cam, st, rk), rk.w + 2, 0.2);
          for (const rk of D.boulders) add(rk.x, rk.z, (c) => drawCrag(c, cam, st, rk), rk.w + 1);
          for (const pn of D.pines) if (pn.z <= 26 || pn.y) add(pn.x, pn.z, (c) => drawPine(c, cam, st, pn, T), 2, -0.3);
        },
        drawGround(ctx, cam, st, W) {
          if (!set.prints) return;
          const T = st.sceneT, pal = st.pal;
          for (const A of W.actors) for (let i = 0; i < 2; i++) for (const s of A.feet[i].steps) {
            if (s.t1 > T) continue;
            const p = s.to, Ls = Math.hypot(s.to.x - s.from.x, s.to.z - s.from.z);
            if (Ls < 0.12) continue;
            const q = cam.toCam(p.x, 0, p.z); if (q[2] < 0.5) continue;
            const c = Math.cos(p.th), sn = Math.sin(p.th), bl = 0.18 * A.B.H, bw = 0.07 * A.B.H;
            const pts = [];
            for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; const u = Math.cos(a) * bl * 0.5 + 0.03, v = Math.sin(a) * bw * (Math.cos(a) > 0 ? 0.52 : 0.42); pts.push(cam.p(p.x + c * u + sn * v, 0, p.z + sn * u - c * v)); }
            ctx.fillStyle = css(mix(pal.veil, pal.snowB, 0.3), 0.32);
            ctx.beginPath(); pts.forEach((s2, k) => (k ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.fill();
          }
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          for (const rk of W.dress.crags.concat(W.dress.boulders)) if (cam.toCam(rk.x, 0, rk.z)[2] > 0.8) cragShadow(ctx, cam, rk, sd, tanE);
        },
      };
    },
  });
})();
