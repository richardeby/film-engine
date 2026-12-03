/* ============================================================================
   SET: desert-dusk  -  a desert outpost at dusk: sand and rock, a compound wall
   of blast barriers with sandbags, a watchtower (its searchlight is an effect the
   scene adds), tents and prefab huts, a radio mast, fuel drums, scrub, blowing
   sand, and the sun going down behind a ridge.
   ----------------------------------------------------------------------------
   Built the way the beach (sets/shore-dawn) is built: the same sky, cloud decks
   and sun glow; far land as painted silhouette layers with rimmed crests and dust
   pooled at their feet; a flat ground painted in bands and dry-brush strokes that
   falls away into the cool dusk at the camera; the dressing as flat gouache faces
   with a rim crescent on the sun side and a few brush strokes (like the stilt houses).
   Parameters (scene spec: set: { name: 'desert-dusk', ... }):
     palU      moment in the dusk palette: 0 the sun on the ridge .. 1 the sun gone
     sunS      sun azimuth as x/z slope (negative = left of +z)
     sunElev   sun elevation (radians); shadowElev  elevation used for cast shadows
     ridgeAtSun  height (m) of the far ridge where the sun sets (hides the disc's lower half)
     wallZ     z of the compound's front wall;  gateX0, gateX1  the gate opening
     tower, mast, tents, huts, drums, rocks, scrub, sand, prints   switch dressing on/off
     track     [[x, z], ...] the dirt track (tyre ruts) to the gate (4 points)
     cover     [[x0, z0, x1, z1, h], ...] extra sandbag walls (low cover) for the action
     scrubAvoid(x, z)  keep scrub out of a lane
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const FIG = SE.FIG;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  /* -------- light: the dusk palette (0 = the sun on the ridge, 1 = the sun gone) -------- */
  const PAL = SE.Palette([
    { u: 0.0, c: {
      zenith: '#222a5c', upper: '#4c4c8c', low: '#c27c80', lowSun: '#f49c5a', horizon: '#dc9a80', horizonSun: '#ffbe6c',
      glow: '#ff8e44', sun: '#ff681c', cloudLit: '#e88a78', cloudShade: '#5c4674', cloudRim: '#ffc88c',
      mist: '#c09090', mistSun: '#ffbc86', sandA: '#c2a892', sandB: '#907a72', rockG: '#6e5652', track: '#80685e',
      amb: '#665a86', sunG: '#ff8848', rim: '#ffb46e', veil: '#363064',
      mud: '#463838', mudLit: '#a8704e', bag: '#4e4440', bagLit: '#b88a5e', canvas: '#3e4036', canvasLit: '#9a8a5c',
      metal: '#34343e', metalLit: '#8a7064', wood: '#2c2428', woodLit: '#8a5a3e', rock: '#4a3a3a', rockLit: '#b0785a',
      scrub: '#2c2a2a', scrubLit: '#9a7446', smoke: '#6a5a72', smokeSun: '#f4b07c', fire: '#ff9030', lamp: '#ffc070' } },
    { u: 1.0, c: {
      zenith: '#181c46', upper: '#383874', low: '#a26a7c', lowSun: '#e0805a', horizon: '#c07c7c', horizonSun: '#f2a062',
      glow: '#f8783a', sun: '#ff5418', cloudLit: '#c86a74', cloudShade: '#46385e', cloudRim: '#ffaa78',
      mist: '#a07888', mistSun: '#f4a074', sandA: '#b48c74', sandB: '#86645a', rockG: '#64484a', track: '#705050',
      amb: '#544a76', sunG: '#f06a40', rim: '#ff9c64', veil: '#2a2654',
      mud: '#3a3036', mudLit: '#8a5a48', bag: '#403a3c', bagLit: '#9a7050', canvas: '#343630', canvasLit: '#7a6c50',
      metal: '#2a2a34', metalLit: '#6e5a56', wood: '#241e24', woodLit: '#6e4834', rock: '#3c3036', rockLit: '#8e5e4e',
      scrub: '#242226', scrubLit: '#7a5a3e', smoke: '#56485e', smokeSun: '#e0946a', fire: '#ff9030', lamp: '#ffc070' } },
  ]);
  /* far land: [Z (m), base height, amplitude, seed], [s0, s1, feather, freq], colour, haze, shape (0 rolling,
     1 mesa, 2 dunes) */
  const LAYERS = [
    { L: [140, 1.5, 7.5, 2.7], R: [0.22, 1.6, 0.18, 1 / 90], col: '#7a5450', haze: 0.30, shape: 2 },
    { L: [420, 4, 26, 6.1], R: [-1.6, -0.18, 0.2, 1 / 260], col: '#5e4250', haze: 0.42, shape: 1 },
    { L: [1500, 22, 46, 9.7], R: [-1.6, 1.6, 0.2, 1 / 900], col: '#4a3a58', haze: 0.5, shape: 1 },
    { L: [6500, 90, 330, 3.3], R: [-1.6, 1.6, 0.2, 1 / 3800], col: '#6c6494', haze: 0.72, shape: 0 },
  ];

  /* ---------------- the world shader ---------------- */
  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uZenith, uUpper, uLow, uLowSun, uHorizon, uHorizonSun, uGlow;
uniform vec3 uCloudLit, uCloudShade, uCloudRim;
uniform vec4 uCloudA, uCloudB;
uniform vec2 uWind;
uniform vec4 uHill[4]; uniform vec4 uHillR[4]; uniform vec3 uHillCol[4]; uniform float uHillHaze[4];
uniform float uHillShape[4]; uniform float uHillSun[4];
uniform vec3 uMistCol, uMistSun; uniform float uMist;
uniform vec3 uSandA, uSandB, uRockG, uTrackCol, uAmbGround, uSunGround;
uniform vec4 uTrack[3];
uniform float uDustHaze;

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

/* ---------------- far land: dunes, mesas, the ridge the sun goes down behind ---------------- */
vec4 hills(float s, float sl, float y0){
  vec4 res = vec4(0.0);
  float sunS = uSunDir.x / max(uSunDir.z, 0.05);
  for (int i = 3; i >= 0; i--){
    vec4 L = uHill[i]; vec4 R = uHillR[i];
    if (L.x <= 0.0) continue;
    float Z = L.x;
    float env = smoothstep(R.x, R.x + R.z, s) * (1.0 - smoothstep(R.y - R.z, R.y, s));
    if (env <= 0.0) continue;
    float X = uCam.x + s * Z;
    float r = fbm1(X * R.w + L.w);
    float shp = uHillShape[i];
    float h;
    if (shp > 1.5) {            // dunes: long backs, a sharp crest, then the slip face
      float q = fract(X * R.w * 2.2 + r * 1.4);
      float du = q < 0.74 ? q / 0.74 : (1.0 - q) / 0.26;
      h = L.y + L.z * (0.6 * du * du * (3.0 - 2.0 * du) + 0.4 * r);
    } else if (shp > 0.5) {     // mesas and buttes: flat tops, steep broken cliffs
      float m = smoothstep(0.43, 0.49, r) * 0.65 + smoothstep(0.58, 0.62, r) * 0.35;
      h = L.y + L.z * (m * 0.82 + r * 0.18) + (vnoise1(X * R.w * 46.0) - 0.5) * L.z * 0.05;
    } else {
      h = L.y + L.z * (r + (vnoise1(X * R.w * 26.0 + L.w) - 0.5) * 0.04);
    }
    if (uHillSun[i] > 0.0) h = mix(h, uHillSun[i], exp(-pow((s - sunS) / 0.08, 2.0)));
    h *= env;
    float hy = y0 + sl * Z;
    float pxIn = (h - hy) / Z * uF;
    float cov = clamp(pxIn * 0.8 + 0.5, 0.0, 1.0) * step(-0.5, hy);
    if (cov <= 0.0) continue;
    vec3 hz = skyGrad(normalize(vec3(s, 0.004, 1.0)));
    float fh = clamp(hy / max(h, 1e-3), 0.0, 1.0);
    vec3 c = mix(uHillCol[i], hz, uHillHaze[i]);
    c = mix(c, hz + uGlow*0.08, 0.6 * pow(1.0 - fh, 2.0));          // dust pooled at the foot
    vec3 dir = normalize(vec3(s, h / Z, 1.0));
    float prox = pow(max(dot(dir, uSunDir), 0.0), 40.0);
    c += uGlow * exp(-max(pxIn, 0.0) / 1.6) * (0.15 + prox * 1.6) * 0.5 * uSunVis;   // crests catch the sun
    c *= 0.965 + 0.07 * vnoise(vec2(X * R.w * 9.0, hy * 0.08 + float(i) * 7.0));
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}

/* ---------------- the ground: sand and gravel, painted ---------------- */
float segS(vec2 p, vec4 S){
  vec2 a = S.xy, ab = S.zw - S.xy;
  float u = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-4), 0.0, 1.0);
  vec2 dd = p - (a + ab * u);
  return length(dd) * (ab.x * dd.y - ab.y * dd.x >= 0.0 ? 1.0 : -1.0);
}
float trackS(vec2 P){
  float best = 1e3;
  for (int i = 0; i < 3; i++){ vec4 S = uTrack[i]; if (dot(S.zw - S.xy, S.zw - S.xy) < 1e-4) continue; float s = segS(P, S); if (abs(s) < abs(best)) best = s; }
  return best;
}
vec3 groundCol(vec3 dn, float D, vec2 P){
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.5, fz);
  float n = fbm3(P * vec2(0.07, 0.12));
  float n2 = vnoise(P * vec2(1.6, 3.6));
  vec3 alb = mix(uSandB, uSandA, smoothstep(0.25, 0.75, n)) * (0.93 + 0.14 * n2);
  float gravel = smoothstep(0.56, 0.68, fbm3(P * 0.11 + 11.0));
  alb = mix(alb, uRockG * (0.8 + 0.4 * vnoise(P * 5.0 + 2.0)), gravel * 0.7);
  float ts = trackS(P);
  float onTrack = exp(-pow(ts / 1.9, 2.0));
  float ruts = exp(-pow((abs(ts) - 0.76) / 0.15, 2.0));
  alb = mix(alb, uTrackCol, onTrack * 0.5);
  float sunK = clamp(uSunDir.y * 9.0 + 0.25, 0.0, 1.0) * uSunVisG;
  vec3 col = alb * (uAmbGround * 0.66 + uSunGround * sunK * 0.36);
  // painted sand: wind ripples, dry-brush streaks, pebbles (the beach's bands)
  float band = sin(P.x * 2.6 + P.y * 1.1 + fbm3(P * vec2(0.35, 0.5)) * 9.0);
  float streak = vnoise(vec2(P.x * 0.55 + P.y * 0.25, P.y * 5.0)) - 0.5;
  col *= 1.0 + (band * 0.09 * (1.0 - onTrack * 0.8) + streak * 0.24) * fade;
  float peb = smoothstep(0.84, 0.93, vnoise(P * 8.0 + 3.0)) * fade * (0.35 + gravel);
  col = mix(col, col * 0.5, peb * 0.6);
  col *= 1.0 - ruts * 0.32 * (0.4 + 0.6 * fade);
  // the low sun on the sand: a warm glare path on the ground toward it
  vec3 sd = normalize(vec3(uSunDir.x, 0.0, uSunDir.z));
  vec3 dh = normalize(vec3(dn.x, 0.0, dn.z));
  float toward = max(dot(dh, sd), 0.0);
  float graze = 1.0 - clamp(-dn.y * 9.0, 0.0, 1.0);
  col += uGlow * alb * pow(toward, 30.0) * graze * 0.7 * uSunVisG;
  col += uGlow * 0.06 * pow(toward, 5.0) * graze * uSunVisG;
  // the foreground falls away into the cool dusk (the sky behind the camera is already night-blue)
  col *= mix(0.42, 1.0, smoothstep(3.0, 12.0, D));
  col = mix(col, uZenith * 0.35, (1.0 - smoothstep(3.0, 10.0, D)) * 0.30);
  // dust in the air: the floor melts into the horizon colour with distance
  vec3 hz = skyGrad(normalize(vec3(dn.x, 0.004, dn.z))) + sunGlow(normalize(vec3(dn.x, uSunDir.y, dn.z))) * 0.3;
  col = mix(col, hz * 0.94, (1.0 - exp(-D / uDustHaze)) * 0.94);
  // weather and effect light (fires, flashes, the searchlight's pool)
  vec3 P3 = vec3(P.x, 0.0, P.y);
  if (uWx.x > 0.0) col *= 1.0 - 0.35 * uWx.x;
  if (uWx.y > 0.0){
    float sn = smoothstep(0.62, 0.48, fbm3(P * vec2(0.45, 0.8) + 7.0) + (1.0 - uWx.y) * 0.55 - 0.25) * clamp(uWx.y * 1.6, 0.0, 1.0);
    col = mix(col, (uUpper * 0.30 + uHorizon * 0.18) * 1.5, sn);
  }
  col += alb * fxLight(P3, 1.0) * 1.6;
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  float s = d.x / max(d.z, 0.08), sl = d.y / max(d.z, 0.08);
  vec3 col; raySrc = 0.0; depth = 1e6;
  vec4 hl = d.z > 0.08 ? hills(s, sl, uCam.y) : vec4(0.0);
  if (dc.y >= 0.0){
    col = skyCol(dn, raySrc);
  } else {
    float D = uCam.y / (-dc.y);
    vec2 P = vec2(uCam.x + d.x * D, uCam.z + d.z * D);
    depth = D;
    col = groundCol(dn, D, P);
  }
  col = mix(col, hl.rgb, hl.a);
  raySrc *= 1.0 - hl.a;
  // dust banks hugging the horizon (the beach's mist band, warm)
  {
    float pxB = -dc.y * uF;
    float band = exp(-pow((pxB - 3.0) / (pxB > 3.0 ? 16.0 : 12.0), 2.0));
    float X = uCam.x + atan(d.x, d.z) * 900.0;
    float n = fbm3(vec2(X * 0.0035 + uTime * 0.02, pxB * 0.045 + 2.0));
    float m = uMist * band * smoothstep(0.30, 0.78, n) * smoothstep(60.0, 200.0, depth);
    float pr = pow(max(dot(normalize(vec3(d.x, 0.0, d.z)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 40.0);
    vec3 mc = mix(uMistCol, uMistSun, pr);
    col = mix(col, mc, clamp(m, 0.0, 0.8));
  }
  return col;
}
`;

  /* ======================================================================
     THE DRESSING: projected solids painted as flat gouache faces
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

  /* ---- blast barriers (wire-mesh boxes filled with sand), a run from (x0, z0) to (x1, z1) ---- */
  function drawBarrier(ctx, cam, st, b) {
    const mx = (b.x0 + b.x1) / 2, mz = (b.z0 + b.z1) / 2;
    const L = lk(cam, st, mx, b.h * 0.6, mz), pal = st.pal;
    const len = Math.hypot(b.x1 - b.x0, b.z1 - b.z0), yaw = Math.atan2(b.z0 - b.z1, b.x1 - b.x0);
    const G = boxGeo(mx, 0, mz, len, b.h, b.d, yaw);
    const dark = mix(pal.mud, pal.bag, 0.35), lit = mix(pal.mudLit, pal.bagLit, 0.4);
    const R = rot(yaw), at = (u, y, c) => { const q = R((u - 0.5) * len, y, c * b.d / 2); return cam.p(mx + q[0], q[1], mz + q[2]); };
    solid(ctx, cam, st, L, G.V, withCols(G.F, dark, lit), (c, P) => {
      const k = L.k, n = Math.round(len / 1.05);
      c.lineCap = 'round';
      // each cell a slightly different tone (fill settled differently)
      const rc = SE.rng(b.seed * 13 + 1);
      for (let i = 0; i < n; i++) {
        const q = [at(i / n, 0, -1), at((i + 1) / n, 0, -1), at((i + 1) / n, b.h, -1), at(i / n, b.h, -1)];
        c.fillStyle = css(L.C(rc() < 0.5 ? SE.scale(dark, lerp(0.82, 0.95, rc())) : mix(dark, lit, lerp(0.04, 0.14, rc()))));
        c.beginPath(); q.forEach((p, m) => (m ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.fill();
      }
      // the cells: frame posts (dark seam, a lit edge beside it), the mesh in faint courses, sagging liner
      for (let i = 1; i < n; i++) {
        const u = i / n, a = at(u, 0.02, -1), t = at(u, b.h - 0.02, -1);
        strokeW(c, a, t, Math.max(0.7, 0.05 * k), css(L.C(SE.scale(dark, 0.6))), 0.8);
        strokeW(c, [a[0] + 1.2, a[1]], [t[0] + 1.2, t[1]], Math.max(0.5, 0.02 * k), css(L.C(mix(dark, pal.upper, 0.35))), 0.5);
      }
      for (const y of [0.33, 0.66]) strokeW(c, at(0, b.h * y, -1), at(1, b.h * y, -1), Math.max(0.5, 0.015 * k), css(L.C(SE.scale(dark, 0.75))), 0.35);
      // dry-brush: streaks of sand spilled down the liner, darker damp at the foot
      const r = SE.rng(b.seed);
      for (let i = 0; i < Math.round(len * 1.4); i++) {
        const u = r(), y = lerp(0.25, 0.95, r()) * b.h, a = at(u, y, -1), e = at(u + (r() - 0.5) * 0.02, y - lerp(0.2, 0.5, r()) * b.h, -1);
        strokeW(c, a, e, Math.max(0.6, lerp(0.03, 0.08, r()) * k), css(L.C(r() < 0.5 ? mix(dark, lit, 0.25) : SE.scale(dark, 0.8))), 0.28);
      }
      const g0 = at(0.5, 0, -1), g1 = at(0.5, b.h * 0.3, -1);
      const gr = c.createLinearGradient(0, g1[1], 0, g0[1]);
      gr.addColorStop(0, css(pal.veil, 0)); gr.addColorStop(1, css(L.C(pal.veil), 0.45));
      c.fillStyle = gr; c.fillRect(-4000, g1[1], 9000, g0[1] - g1[1] + 3);
    });
  }
  /* ---- sandbags: a wall of courses from (x0, z0) to (x1, z1), height h; a lumpy top ---- */
  function drawBags(ctx, cam, st, s) {
    const mx = (s.x0 + s.x1) / 2, mz = (s.z0 + s.z1) / 2, y0 = s.y || 0;
    const L = lk(cam, st, mx, y0 + s.h * 0.5, mz), pal = st.pal;
    const len = Math.hypot(s.x1 - s.x0, s.z1 - s.z0), yaw = Math.atan2(s.z0 - s.z1, s.x1 - s.x0), d = s.d || 0.55;
    const R = rot(yaw), W = (u, y, c) => { const q = R((u - 0.5) * len, y, c * d / 2); return [mx + q[0], y0 + q[1], mz + q[2]]; };
    const pw = (u, y, c) => { const w = W(u, y, c); return cam.p(w[0], w[1], w[2]); };
    const nb = Math.max(1, Math.round(len / 0.6)), courses = Math.max(1, Math.round(s.h / 0.15));
    // the silhouette: the base, then a bump per bag along the top (front and back edges)
    const back = R(0, 0, -1), front = v3.dot([back[0], 0, back[2]], [cam.x - mx, 0, cam.z - mz]) > 0 ? -1 : 1;   // the side facing the camera
    const top = [];
    for (let i = 0; i <= nb * 2; i++) { const u = i / (nb * 2), bump = (i % 2 ? 0.06 : 0.0) + 0.015 * Math.sin(i * 2.7 + s.seed); top.push(pw(u, s.h + bump - 0.04, front)); }
    const topB = [];
    for (let i = nb * 2; i >= 0; i--) { const u = i / (nb * 2), bump = (i % 2 ? 0.06 : 0.0); topB.push(pw(u, s.h + bump - 0.04, -front)); }
    const base = [pw(1, 0, front), pw(0, 0, front)];
    const all = top.concat(topB, base, [pw(0, 0, -front), pw(1, 0, -front)]);
    const hull = FILM.hull(all);
    // a lumpy silhouette: the hull's top replaced by the bag bumps (the polygon of the front face plus top)
    const poly = [pw(0, 0, front)].concat(top, [pw(1, 0, front)]);
    const visTop = cam.y > y0 + s.h;
    const shape = visTop ? FIG.chaikin(hull, 1) : FIG.chaikin(poly, 1);
    const sp = (c) => { c.beginPath(); shape.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); };
    const nF = R(0, 0, front), dark = pal.bag, lit = pal.bagLit;
    const faceC = L.face(dark, lit, nF);
    // the gaps between the bags are the darkest value; each bag is a pillow painted over them
    Paint.rim(ctx, sp, css(SE.scale(faceC, 0.55)), L.rim, L.ox, L.oy, L.ra);
    ctx.save(); sp(ctx); ctx.clip(); ctx.translate(-L.ox, -L.oy);
    const k = L.k;
    if (visTop) {   // the top course seen from above: sky light
      ctx.fillStyle = css(L.face(dark, lit, [0, 1, 0]), 0.9);
      ctx.beginPath(); top.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); topB.forEach((q) => ctx.lineTo(q[0], q[1])); ctx.closePath(); ctx.fill();
    }
    ctx.lineCap = 'round';
    const rb = SE.rng(s.seed * 31 + 7), ch = s.h / courses, du = 1 / nb;
    for (let j = 0; j < courses; j++) {
      const y0b = j * ch, y1b = (j + 1) * ch + (j === courses - 1 ? 0.03 : 0.0);
      for (let i = -1; i < nb; i++) {
        let u0 = (i + (j % 2) * 0.5) * du, u1 = u0 + du;
        if (u1 <= 0 || u0 >= 1) continue;
        u0 = Math.max(u0, 0) + 0.035 * du; u1 = Math.min(u1, 1) - 0.035 * du;
        const sag = (rb() - 0.5) * 0.02, tone = 0.84 + 0.16 * rb(), um = (u0 + u1) / 2;
        // an eight-point pillow: bulging top and sides, a flatter, squashed bottom
        const pts = [pw(u0, y0b + 0.012, front), pw(um, y0b + 0.004, front), pw(u1, y0b + 0.012, front), pw(u1 + 0.02 * du, (y0b + y1b) / 2, front),
          pw(u1, y1b - 0.008 + sag, front), pw(um, y1b + 0.014 + sag, front), pw(u0, y1b - 0.008 + sag, front), pw(u0 - 0.02 * du, (y0b + y1b) / 2, front)];
        const pil = FIG.chaikin(pts, 2);
        ctx.fillStyle = css(SE.scale(faceC, tone));
        ctx.beginPath(); pil.forEach((q, n) => (n ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill();
        // sky light on its rounded top, a crease across the middle where it was tied
        const t0 = pw(u0 + 0.12 * du, y1b - 0.02 + sag, front), t1 = pw(u1 - 0.12 * du, y1b - 0.02 + sag, front), tm = pw(um, y1b + 0.004 + sag, front);
        ctx.strokeStyle = css(L.C(mix(mix(dark, lit, 0.3), pal.upper, 0.3))); ctx.globalAlpha = 0.28; ctx.lineWidth = Math.max(0.5, 0.016 * k);
        ctx.beginPath(); ctx.moveTo(t0[0], t0[1]); ctx.quadraticCurveTo(tm[0], tm[1], t1[0], t1[1]); ctx.stroke();
        if (rb() < 0.5) { const c0 = pw(um + (rb() - 0.5) * 0.3 * du, y0b + ch * 0.25, front), c1 = pw(um + (rb() - 0.5) * 0.3 * du, y1b - ch * 0.2, front); ctx.strokeStyle = css(SE.scale(faceC, 0.7)); ctx.globalAlpha = 0.35; ctx.lineWidth = Math.max(0.5, 0.012 * k); ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.lineTo(c1[0], c1[1]); ctx.stroke(); }
        ctx.globalAlpha = 1;
      }
    }
    const g0 = pw(0.5, 0, front), g1 = pw(0.5, Math.min(0.3, s.h * 0.4), front);
    const gr = ctx.createLinearGradient(0, g1[1], 0, g0[1]);
    gr.addColorStop(0, css(pal.veil, 0)); gr.addColorStop(1, css(L.C(pal.veil), 0.5));
    ctx.fillStyle = gr; ctx.fillRect(-4000, g1[1], 9000, g0[1] - g1[1] + 3);
    ctx.restore();
  }
  /* ---- the watchtower: four splayed legs, bracing, a ladder, a planked cabin with sandbags, a tin roof ---- */
  function drawTower(ctx, cam, st, T) {
    const L = lk(cam, st, T.x, 5, T.z), pal = st.pal, k = L.k;
    const hb = T.base / 2, ht = T.top / 2, yP = T.floor;
    const leg = (sx, sz, y) => { const f = y / yP; const hw = lerp(hb, ht, f); return [T.x + sx * hw, y, T.z + sz * hw]; };
    const legCol = css(L.C(pal.wood)), rimC = L.rim;
    ctx.lineCap = 'round';
    const line = (a, b, w, col, al) => { const A = cam.p(a[0], a[1], a[2]), B = cam.p(b[0], b[1], b[2]); strokeW(ctx, A, B, Math.max(0.8, w * k), col, al === undefined ? 1 : al); };
    // legs (the far pair first), bracing between them, the ladder up the front
    const order = [[-1, 1], [1, 1], [-1, -1], [1, -1]];
    for (const [sx, sz] of order) {
      line(leg(sx, sz, 0), leg(sx, sz, yP), 0.16, legCol);
      // the sun side of each leg: a rim line
      const a = cam.p(...leg(sx, sz, 0)), b = cam.p(...leg(sx, sz, yP));
      strokeW(ctx, [a[0] + L.ox * 0.8, a[1]], [b[0] + L.ox * 0.8, b[1]], Math.max(0.5, 0.035 * k), rimC, L.ra * 0.7);
    }
    for (const [y0, y1] of [[0.3, 2.3], [2.3, 4.3], [4.3, yP]]) {
      for (const [a, b] of [[[-1, -1], [1, -1]], [[-1, 1], [1, 1]], [[-1, -1], [-1, 1]], [[1, -1], [1, 1]]]) {
        line(leg(a[0], a[1], y0), leg(b[0], b[1], y1), 0.06, legCol, 0.9);
        line(leg(b[0], b[1], y0), leg(a[0], a[1], y1), 0.06, legCol, 0.9);
      }
      for (const [a, b] of [[[-1, -1], [1, -1]], [[-1, -1], [-1, 1]], [[1, -1], [1, 1]]]) line(leg(a[0], a[1], y1), leg(b[0], b[1], y1), 0.08, legCol);
    }
    const lx = T.x + 0.35, lz = T.z - hb - 0.3;
    for (const dx of [-0.25, 0.25]) line([lx + dx, 0, lz], [lx + dx * 0.8, yP, T.z - ht - 0.05], 0.05, legCol);
    for (let y = 0.35; y < yP; y += 0.38) { const f = y / yP; line([lx - 0.25 + 0.05 * f, y, lerp(lz, T.z - ht - 0.05, f)], [lx + 0.25 - 0.05 * f, y, lerp(lz, T.z - ht - 0.05, f)], 0.035, legCol, 0.8); }
    // the cabin: a floor slab, plank walls with a sandbag course, corner posts, the roof
    const cw = T.top + 0.5;
    const G = boxGeo(T.x, yP - 0.2, T.z, cw, 0.2, cw, 0);
    solid(ctx, cam, st, L, G.V, withCols(G.F, pal.wood, pal.woodLit));
    const W = boxGeo(T.x, yP, T.z, cw - 0.1, 1.15, cw - 0.1, 0);
    solid(ctx, cam, st, L, W.V, withCols(W.F, pal.wood, pal.woodLit), (c, P) => {
      // planks, then the sandbag course along the top of the front wall
      for (let i = 1; i < 6; i++) {
        const u = i / 6, a = cam.p(T.x - (cw - 0.1) / 2 + u * (cw - 0.1), yP + 0.02, T.z - (cw - 0.1) / 2), b = cam.p(T.x - (cw - 0.1) / 2 + u * (cw - 0.1), yP + 1.13, T.z - (cw - 0.1) / 2);
        strokeW(c, a, b, Math.max(0.6, 0.03 * k), css(L.C(SE.scale(pal.wood, 0.6))), 0.7);
      }
      const y = yP + 0.75;
      strokeW(c, cam.p(T.x - cw / 2, y, T.z - cw / 2), cam.p(T.x + cw / 2, y, T.z - cw / 2), Math.max(0.8, 0.05 * k), css(L.C(mix(pal.wood, pal.woodLit, 0.25))), 0.6);
    });
    drawBags(ctx, cam, st, { x0: T.x - cw / 2 + 0.05, z0: T.z - cw / 2 - 0.12, x1: T.x + cw / 2 - 0.05, z1: T.z - cw / 2 - 0.12, h: 0.45, y: yP + 0.72, d: 0.3, seed: 3 });
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) line([T.x + sx * (cw / 2 - 0.06), yP + 1.1, T.z + sz * (cw / 2 - 0.06)], [T.x + sx * (cw / 2 - 0.06), T.roof, T.z + sz * (cw / 2 - 0.06)], 0.08, legCol);
    // the roof: a shallow pyramid of corrugated tin, overhanging
    const ov = 0.45, rw2 = cw / 2 + ov, yE = T.roof - 0.05, yR = T.roof + 0.55;
    const RV = [[T.x - rw2, yE, T.z - rw2], [T.x + rw2, yE, T.z - rw2], [T.x + rw2, yE, T.z + rw2], [T.x - rw2, yE, T.z + rw2], [T.x, yR, T.z]];
    const rn = (a, b) => v3.norm([a, 0.8, b]);
    solid(ctx, cam, st, L, RV, [
      { v: [0, 1, 4], n: rn(0, -1), dark: pal.metal, lit: pal.metalLit }, { v: [1, 2, 4], n: rn(1, 0), dark: pal.metal, lit: pal.metalLit },
      { v: [2, 3, 4], n: rn(0, 1), dark: pal.metal, lit: pal.metalLit }, { v: [3, 0, 4], n: rn(-1, 0), dark: pal.metal, lit: pal.metalLit },
      { v: [0, 1, 2, 3], n: [0, -1, 0], dark: SE.scale(pal.metal, 0.6), lit: pal.metal },
    ], (c) => {
      for (let i = 1; i < 9; i++) { const u = i / 9; const a = cam.p(lerp(T.x - rw2, T.x + rw2, u), yE, T.z - rw2), b = cam.p(lerp(T.x - rw2 * 0.15, T.x + rw2 * 0.15, u), yR - 0.08, lerp(T.z - rw2, T.z, 0.85)); strokeW(c, a, b, Math.max(0.5, 0.02 * k), css(L.C(mix(pal.metal, pal.upper, 0.3))), 0.4); }
    });
    // the searchlight housing on the front rail (its beam is an effect the scene adds: T.lamp)
    const lp = cam.p(T.lamp[0], T.lamp[1], T.lamp[2]);
    ctx.fillStyle = css(L.C(SE.scale(pal.metal, 0.8))); ctx.beginPath(); ctx.ellipse(lp[0], lp[1], 0.22 * k, 0.17 * k, 0, 0, TAU); ctx.fill();
  }
  /* ---- the radio mast: a lattice tapering up, guy wires, a red light that blinks ---- */
  function drawMast(ctx, cam, st, M, t) {
    const L = lk(cam, st, M.x, M.h * 0.5, M.z), pal = st.pal, k = L.k;
    const col = css(L.C(pal.metal)), rimC = L.rim;
    ctx.lineCap = 'round';
    const leg = (i, y) => { const a = i / 3 * TAU + 0.4, r = lerp(0.42, 0.14, y / M.h); return [M.x + Math.cos(a) * r, y, M.z + Math.sin(a) * r]; };
    const P = (w) => cam.p(w[0], w[1], w[2]);
    // guy wires (thin, catching the light)
    for (const [gy, gr] of [[M.h * 0.5, 9], [M.h * 0.92, 13]]) for (let i = 0; i < 3; i++) {
      const a = i / 3 * TAU + 0.9, top = P([M.x, gy, M.z]), g = P([M.x + Math.cos(a) * gr, 0, M.z + Math.sin(a) * gr]);
      strokeW(ctx, top, g, 0.7, css(L.C(mix(pal.metal, pal.rim, 0.3))), 0.5);
    }
    for (let i = 0; i < 3; i++) strokeW(ctx, P(leg(i, 0)), P(leg(i, M.h)), Math.max(0.8, 0.07 * k), col, 1);
    for (let y = 0; y < M.h - 0.6; y += 1.2) for (let i = 0; i < 3; i++) strokeW(ctx, P(leg(i, y)), P(leg((i + 1) % 3, y + 1.2)), Math.max(0.5, 0.035 * k), col, 0.8);
    // the sun side catches a rim
    const a = P(leg(0, 0)), b = P(leg(0, M.h));
    strokeW(ctx, [a[0] + L.ox * 0.6, a[1]], [b[0] + L.ox * 0.6, b[1]], 0.8, rimC, L.ra * 0.6);
    // the antenna whips and dishes
    strokeW(ctx, P([M.x, M.h, M.z]), P([M.x, M.h + 3.2, M.z]), Math.max(0.6, 0.03 * k), col, 1);
    const d1 = P([M.x + 0.4, M.h * 0.7, M.z - 0.3]);
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(d1[0], d1[1], 0.5 * k, 0.55 * k, 0, 0, TAU); ctx.fill();
    // the red warning light (blinks once a second)
    const on = 0.5 + 0.5 * Math.cos(t * TAU * 0.8), lt = P([M.x, M.h + 3.25, M.z]);
    const g = ctx.createRadialGradient(lt[0], lt[1], 0, lt[0], lt[1], 7 + 0.4 * k);
    g.addColorStop(0, `rgba(255,80,50,${(0.95 * on).toFixed(3)})`); g.addColorStop(0.25, `rgba(255,60,40,${(0.35 * on).toFixed(3)})`); g.addColorStop(1, 'rgba(255,60,40,0)');
    ctx.fillStyle = g; ctx.fillRect(lt[0] - 40, lt[1] - 40, 80, 80);
  }
  /* ---- a ridge tent (vertical side walls, a pitched sagging roof, guy ropes, a lit doorway) ---- */
  function drawTent(ctx, cam, st, tn, t) {
    const L = lk(cam, st, tn.x, 1.5, tn.z), pal = st.pal, k = L.k;
    const R = rot(tn.yaw), W = (x, y, z) => { const q = R(x, y, z); return [tn.x + q[0], q[1], tn.z + q[2]]; };
    const hl = tn.l / 2, hw = tn.w / 2, yW = tn.wall, yR = tn.ridge;
    const V = [W(-hl, 0, -hw), W(hl, 0, -hw), W(hl, yW, -hw), W(-hl, yW, -hw), W(-hl, 0, hw), W(hl, 0, hw), W(hl, yW, hw), W(-hl, yW, hw), W(-hl, yR, 0), W(hl, yR, 0)];
    const rf = (s) => v3.norm(R(0, hw, s * (yR - yW)));
    const F = [
      { v: [0, 1, 2, 3], n: R(0, 0, -1) }, { v: [5, 4, 7, 6], n: R(0, 0, 1) },
      { v: [3, 2, 9, 8], n: rf(-1) }, { v: [6, 7, 8, 9], n: rf(1) },
      { v: [1, 5, 6, 9, 2], n: R(1, 0, 0) }, { v: [4, 0, 3, 8, 7], n: R(-1, 0, 0) },
    ].map((f) => Object.assign({ dark: pal.canvas, lit: pal.canvasLit }, f));
    solid(ctx, cam, st, L, V, F, (c, P) => {
      c.lineCap = 'round';
      const fs = v3.dot(R(0, 0, -1), [cam.x - tn.x, 0, cam.z - tn.z]) > 0 ? -1 : 1;
      weather(c, cam, L, W(-hl, 0, fs * hw), W(hl, 0, fs * hw), 0, yW, 22, Math.round(tn.x * 13 + 1), pal.canvas);
      // the roof sags between the poles: soft darker curves; seams down the walls
      for (let i = 1; i < 4; i++) {
        const u = i / 4 - 0.5, a = cam.p(...W(u * tn.l, yR - 0.02, 0)), b = cam.p(...W(u * tn.l, yW + 0.02, -hw)), m = cam.p(...W((u + 0.06) * tn.l, (yR + yW) / 2 - 0.08, -hw / 2));
        c.strokeStyle = css(L.C(SE.scale(pal.canvas, 0.65))); c.globalAlpha = 0.55; c.lineWidth = Math.max(0.6, 0.04 * k);
        c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0], m[1], b[0], b[1]); c.stroke();
        const w0 = cam.p(...W(u * tn.l, yW, -hw)), w1 = cam.p(...W(u * tn.l, 0, -hw));
        strokeW(c, w0, w1, Math.max(0.5, 0.03 * k), css(L.C(SE.scale(pal.canvas, 0.7))), 0.45);
      }
      c.globalAlpha = 1;
      // the doorway on the end facing the camera, warm light inside when lit
      const end = v3.dot(R(1, 0, 0), [cam.x - tn.x, 0, cam.z - tn.z]) > 0 ? 1 : -1;
      const dq = [W(end * hl, 0.02, -0.5), W(end * hl, 0.02, 0.5), W(end * hl, 1.7, 0.35), W(end * hl, 1.7, -0.35)].map((q) => cam.p(q[0], q[1], q[2]));
      c.fillStyle = css(L.C(tn.lit ? mix(pal.lamp, pal.fire, 0.3) : SE.scale(pal.canvas, 0.4)), tn.lit ? 0.85 + 0.1 * Math.sin(t * 5.3 + tn.x) : 0.9);
      c.beginPath(); dq.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill();
    });
    // guy ropes and stakes (thin lines catching a little light)
    ctx.lineCap = 'round';
    for (const s of [-1, 1]) for (const u of [-0.42, 0, 0.42]) {
      const a = cam.p(...W(u * tn.l, yW, s * hw)), g = cam.p(...W(u * tn.l, 0, s * (hw + 1.3)));
      strokeW(ctx, a, g, 0.7, css(L.C(mix(pal.canvasLit, pal.rim, 0.2))), 0.45);
    }
    if (tn.lit) {   // the doorway's glow spills on the sand
      const end = v3.dot(R(1, 0, 0), [cam.x - tn.x, 0, cam.z - tn.z]) > 0 ? 1 : -1;
      const gp = cam.pk(...W(end * (hl + 0.9), 0, 0));
      ctx.save(); ctx.translate(gp[0], gp[1]); ctx.scale(1, clamp(cam.y / gp[2], 0.08, 0.5));
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.6 * gp[3]);
      g.addColorStop(0, css(pal.lamp, 0.22)); g.addColorStop(1, css(pal.lamp, 0));
      ctx.fillStyle = g; ctx.fillRect(-2 * gp[3], -2 * gp[3], 4 * gp[3], 4 * gp[3]); ctx.restore();
    }
  }
  /* ---- a prefab hut (corrugated box, a lit window, an air-con unit, a dish) ---- */
  function drawHut(ctx, cam, st, h, t) {
    const L = lk(cam, st, h.x, 1.3, h.z), pal = st.pal, k = L.k;
    const G = boxGeo(h.x, 0.15, h.z, h.w, h.h, h.d, h.yaw);
    const R = rot(h.yaw), W = (x, y, z) => { const q = R(x, y, z); return [h.x + q[0], q[1], h.z + q[2]]; };
    solid(ctx, cam, st, L, G.V, withCols(G.F, pal.metal, pal.metalLit), (c, P, vis) => {
      c.lineCap = 'round';
      const front = v3.dot(R(0, 0, -1), [cam.x - h.x, 0, cam.z - h.z]) > 0 ? -1 : 1;
      weather(c, cam, L, W(-h.w / 2, 0, front * h.d / 2), W(h.w / 2, 0, front * h.d / 2), 0.15, h.h, 26, Math.round(h.x * 17 + 3), pal.metal);
      const sideX = v3.dot(R(1, 0, 0), [cam.x - h.x, 0, cam.z - h.z]) > 0 ? 1 : -1;
      weather(c, cam, L, W(sideX * h.w / 2, 0, -h.d / 2), W(sideX * h.w / 2, 0, h.d / 2), 0.15, h.h, 10, Math.round(h.x * 7 + 5), pal.metal);
      const n = Math.round(h.w / 0.22);
      for (let i = 1; i < n; i++) { const u = i / n - 0.5, a = cam.p(...W(u * h.w, 0.2, front * h.d / 2)), b = cam.p(...W(u * h.w, 0.15 + h.h - 0.05, front * h.d / 2)); strokeW(c, a, b, Math.max(0.5, 0.025 * k), css(L.C(i % 2 ? SE.scale(pal.metal, 0.7) : mix(pal.metal, pal.upper, 0.25))), 0.45); }
      // the window: warm lamplight, with a dark cross bar
      const wq = [[-0.25, 1.0], [0.05, 1.0], [0.05, 1.75], [-0.25, 1.75]].map(([u, y]) => cam.p(...W(u * h.w + h.win, y, front * h.d / 2)));
      const fl = 0.9 + 0.1 * Math.sin(t * 3.1 + h.x);
      c.fillStyle = css(h.lit ? mix(pal.lamp, [1, 0.95, 0.8], 0.2) : SE.scale(pal.metal, 0.5), h.lit ? fl : 1);
      c.beginPath(); wq.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill();
      const m0 = cam.p(...W((-0.1) * h.w + h.win, 1.0, front * h.d / 2)), m1 = cam.p(...W((-0.1) * h.w + h.win, 1.75, front * h.d / 2));
      strokeW(c, m0, m1, Math.max(0.6, 0.05 * k), css(L.C(SE.scale(pal.metal, 0.6))), 0.9);
      const dq = [[0.22, 0.2], [0.36, 0.2], [0.36, 2.15], [0.22, 2.15]].map(([u, y]) => cam.p(...W(u * h.w, y, front * h.d / 2)));
      c.fillStyle = css(L.C(SE.scale(pal.metal, 0.55))); c.beginPath(); dq.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fill();
    });
    const ac = W(-h.w * 0.3, 0, h.d * 0.1), A = boxGeo(ac[0], 0.15 + h.h, ac[2], 0.9, 0.5, 0.7, h.yaw);
    solid(ctx, cam, st, L, A.V, withCols(A.F, pal.metal, pal.metalLit));
    if (h.lit) {   // the window's light on the sand in front
      const front = v3.dot(R(0, 0, -1), [cam.x - h.x, 0, cam.z - h.z]) > 0 ? -1 : 1;
      const gp = cam.pk(...W(h.win - 0.1 * h.w, 0, front * (h.d / 2 + 1.2)));
      ctx.save(); ctx.translate(gp[0], gp[1]); ctx.scale(1, clamp(cam.y / gp[2], 0.08, 0.5));
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.5 * gp[3]);
      g.addColorStop(0, css(pal.lamp, 0.2)); g.addColorStop(1, css(pal.lamp, 0));
      ctx.fillStyle = g; ctx.fillRect(-2 * gp[3], -2 * gp[3], 4 * gp[3], 4 * gp[3]); ctx.restore();
    }
  }
  /* ---- gate posts and a striped drop bar ---- */
  function drawGatePost(ctx, cam, st, g) {
    const L = lk(cam, st, g.x, 1.5, g.z), pal = st.pal;
    const G = boxGeo(g.x, 0, g.z, 0.8, g.h, 0.8, 0);
    solid(ctx, cam, st, L, G.V, withCols(G.F, mix(pal.mud, pal.metal, 0.3), mix(pal.mudLit, pal.metalLit, 0.3)), (c) => {
      for (const y of [0.6, 1.2, 1.8, 2.4]) if (y < g.h) strokeW(c, cam.p(g.x - 0.4, y, g.z - 0.4), cam.p(g.x + 0.4, y, g.z - 0.4), Math.max(0.5, 0.02 * L.k), css(L.C(SE.scale(pal.mud, 0.7))), 0.4);
    });
  }
  function drawBar(ctx, cam, st, b) {
    const L = lk(cam, st, (b.x0 + b.x1) / 2, b.y, b.z), k = L.k, n = 8;
    ctx.lineCap = 'butt';
    for (let i = 0; i < n; i++) {
      const a = cam.p(lerp(b.x0, b.x1, i / n), b.y, b.z), e = cam.p(lerp(b.x0, b.x1, (i + 1) / n), b.y, b.z);
      strokeW(ctx, a, e, Math.max(1.2, 0.09 * k), css(L.C(st.shade(i % 2 ? '#c8c0b4' : '#a83a2c', 0.95))), 1);
    }
    const a = cam.p(b.x0, b.y + 0.045, b.z), e = cam.p(b.x1, b.y + 0.045, b.z);
    strokeW(ctx, a, e, Math.max(0.6, 0.025 * k), L.rim, L.ra * 0.8);
  }
  /* ---- fuel drums: upright cylinders with hoops and a sky-lit top; some lying down ---- */
  function drawDrum(ctx, cam, st, d) {
    const L = lk(cam, st, d.x, 0.45, d.z), pal = st.pal;
    const R = 0.29, Hh = 0.88;
    const c0 = cam.pk(d.x, 0, d.z), c1 = cam.pk(d.x, Hh, d.z), k = c0[3];
    const rx = R * k, ry0 = R * k * clamp((cam.y) / c0[2], 0.04, 1), ry1 = R * c1[3] * clamp((cam.y - Hh) / c1[2], -1, 1);
    const path = (c) => { c.beginPath(); c.ellipse(c0[0], c0[1], rx, ry0, 0, 0, Math.PI); c.lineTo(c1[0] - rx, c1[1]); c.ellipse(c1[0], c1[1], rx, Math.abs(ry1), 0, Math.PI, 0, ry1 < 0); c.closePath(); };
    const body = L.C(mix(st.shade(d.col, 0.85), pal.veil, 0.15));
    Paint.rim(ctx, path, css(body), L.rim, L.ox, L.oy, L.ra * 0.9);
    ctx.save(); path(ctx); ctx.clip(); ctx.translate(-L.ox, -L.oy);
    const g = ctx.createLinearGradient(c0[0] - rx, 0, c0[0] + rx, 0);
    g.addColorStop(0, css(pal.veil, 0.3)); g.addColorStop(0.5, css(pal.upper, 0.12)); g.addColorStop(1, css(pal.veil, 0.35));
    ctx.fillStyle = g; ctx.fillRect(c0[0] - rx - 2, c1[1] - 40, rx * 2 + 4, c0[1] - c1[1] + 80);
    ctx.strokeStyle = css(SE.scale(body, 0.55), 0.8); ctx.lineWidth = Math.max(0.8, 0.025 * k);
    for (const u of [0.33, 0.66]) { const y = c0[1] + (c1[1] - c0[1]) * u; ctx.beginPath(); ctx.ellipse(c0[0], y, rx, Math.abs(lerp(ry0, ry1, u)), 0, 0, Math.PI); ctx.stroke(); }
    if (ry1 > 0) { ctx.fillStyle = css(L.C(mix(st.shade(d.col, 1.0), pal.upper, 0.4))); ctx.beginPath(); ctx.ellipse(c1[0], c1[1], rx, ry1, 0, 0, TAU); ctx.fill(); }
    ctx.restore();
  }
  /* ---- rocks: faceted sandstone, sky-lit top planes, a rim, a dark foot ---- */
  function makeRock(r, x, z, s) {
    const pts = [];
    const n = 7 + Math.floor(r() * 3);
    for (let i = 0; i < n; i++) { const a = (i + (r() - 0.5) * 0.5) / n * TAU; pts.push([Math.cos(a) * (1 + (r() - 0.5) * 0.5), Math.sin(a) * (1 + (r() - 0.5) * 0.5)]); }
    return { x, z, w: s * lerp(1.0, 1.7, r()), d: s * lerp(0.8, 1.3, r()), h: s * lerp(0.5, 1.0, r()), pts, seed: Math.floor(r() * 1e6), tone: r(), flat: lerp(0.35, 0.8, r()) };
  }
  function rockPts(cam, rk) {
    const all = [];
    for (const [u, v] of rk.pts) for (const e of [0, 0.4, 0.75, 1.0]) {
      const rr = Math.pow(Math.cos(e * Math.PI / 2), 0.6), hy = Math.pow(Math.sin(e * Math.PI / 2), rk.flat) * rk.h * (1 + 0.2 * u * v);
      all.push(cam.p(rk.x + u * rr * rk.w * 0.5, hy - 0.03, rk.z + v * rr * rk.d * 0.5));
    }
    return all;
  }
  function drawRock(ctx, cam, st, rk) {
    const L = lk(cam, st, rk.x, rk.h, rk.z), pal = st.pal, k = L.k;
    const hull = FIG.chaikin(FILM.hull(rockPts(cam, rk)), 1);
    const hp = FIG.pathOf([hull]);
    const body = L.C(mix(mix(pal.rock, pal.rockLit, 0.12), SE.scale(pal.rock, 0.8), rk.tone));
    Paint.rim(ctx, hp, css(body), L.rim, L.ox, L.oy, L.ra);
    ctx.save(); hp(ctx); ctx.clip(); ctx.translate(-L.ox, -L.oy);
    const rr = SE.rng(rk.seed);
    // two or three facets: a sky-lit top plane, a plane turned to the sun, cracks
    const top = cam.p(rk.x, rk.h, rk.z);
    ctx.fillStyle = css(L.C(mix(body, pal.upper, 0.2)), 0.7);
    ctx.beginPath();
    const tp = []; for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + rr(); tp.push(cam.p(rk.x + Math.cos(a) * rk.w * lerp(0.2, 0.42, rr()), rk.h * lerp(0.78, 0.98, rr()), rk.z + Math.sin(a) * rk.d * 0.3)); }
    FIG.chaikin(FILM.hull(tp), 1).forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill();
    const sx = st.sunXY[0] > top[0] ? 1 : -1;
    ctx.fillStyle = css(L.C(mix(body, pal.rockLit, 0.6 * st.sunVis)), 0.8);
    ctx.beginPath();
    const fp = [cam.p(rk.x + sx * rk.w * 0.08, rk.h * 0.95, rk.z - rk.d * 0.2), cam.p(rk.x + sx * rk.w * 0.5, rk.h * 0.35, rk.z), cam.p(rk.x + sx * rk.w * 0.46, 0.05, rk.z - rk.d * 0.1), cam.p(rk.x + sx * rk.w * 0.22, rk.h * 0.4, rk.z - rk.d * 0.45)];
    fp.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = css(L.C(SE.scale(body, 0.6)), 0.6); ctx.lineWidth = Math.max(0.6, 0.025 * k); ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const a = cam.p(rk.x + (rr() - 0.5) * rk.w * 0.7, rk.h * lerp(0.5, 0.95, rr()), rk.z - rk.d * 0.35);
      const b = cam.p(rk.x + (rr() - 0.5) * rk.w * 0.8, rk.h * lerp(0.0, 0.4, rr()), rk.z - rk.d * 0.45);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + (rr() - 0.5) * 0.15 * k, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke();
    }
    // strata: sandstone layers as faint horizontal strokes
    for (let i = 0; i < 3; i++) { const y = rk.h * (0.25 + i * 0.22); const a = cam.p(rk.x - rk.w * 0.6, y, rk.z - rk.d * 0.4), b = cam.p(rk.x + rk.w * 0.6, y + 0.03, rk.z - rk.d * 0.4); strokeW(ctx, a, b, Math.max(0.5, 0.02 * k), css(L.C(mix(body, pal.rockLit, 0.3))), 0.25); }
    const bl = cam.p(rk.x, 0, rk.z - rk.d * 0.45), bt = cam.p(rk.x, rk.h * 0.35, rk.z - rk.d * 0.45);
    const lg = ctx.createLinearGradient(0, bt[1], 0, bl[1]);
    lg.addColorStop(0, css(pal.veil, 0)); lg.addColorStop(1, css(L.C(pal.veil), 0.5));
    ctx.fillStyle = lg; ctx.fillRect(bl[0] - rk.w * k, bt[1], rk.w * 2 * k, bl[1] - bt[1] + 4);
    ctx.restore();
  }
  function rockShadow(ctx, cam, rk, sd, tanE) {
    const q = [];
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.push(cam.p(rk.x + Math.cos(a) * rk.w * 0.5, 0, rk.z + Math.sin(a) * rk.d * 0.5)); }
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; q.push(FIG.shadowPt(cam, rk.x + Math.cos(a) * rk.w * 0.36, rk.h * 0.85, rk.z + Math.sin(a) * rk.d * 0.36, () => 0, sd, tanE)); }
    const h = FILM.hull(q);
    ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  }
  /* ---- desert scrub: a dome of dry twigs (billboard), tips catching the sun ---- */
  function drawScrub(ctx, cam, st, sc, t) {
    cam.cardAt(ctx, sc.x, sc.z, false);
    const hz = st.hazeK(sc.x, sc.z), hc = st.hazeColXZ(sc.x, sc.z), pal = st.pal;
    const wnd = st.windAt(sc.x, sc.z, t);
    ctx.fillStyle = css(mix(pal.scrub, hc, hz));
    for (const b of sc.tw) {
      const sway = (wnd * 0.08 + 0.015 * Math.sin(t * 2.4 + b.ph)) * b.h;
      Paint.taper(ctx, Paint.qpts(sc.x + b.dx, 0, sc.x + b.dx + b.lean * 0.4 + sway * 0.3, b.h * 0.55, sc.x + b.dx + b.lean + sway, b.h, 4), b.w, b.w * 0.15);
    }
    // a few darker leaf clumps inside the dome
    for (const cl of sc.cl) { ctx.beginPath(); ctx.ellipse(sc.x + cl[0], cl[1], cl[2], cl[2] * 0.6, 0, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = st.rimA * 0.7 * (1 - hz * 0.6); ctx.fillStyle = css(mix(pal.scrubLit, pal.rim, 0.4));
    for (const b of sc.tw) {
      const sway = (wnd * 0.08 + 0.015 * Math.sin(t * 2.4 + b.ph)) * b.h;
      Paint.taper(ctx, Paint.qpts(sc.x + b.dx + b.lean * 0.5, b.h * 0.65, sc.x + b.dx + b.lean * 0.8 + sway * 0.6, b.h * 0.85, sc.x + b.dx + b.lean + sway, b.h, 3), b.w * 0.4, b.w * 0.1);
    }
    ctx.globalAlpha = 1;
  }
  /* ---- blowing sand: low sheets of sand streaming along the ground with the wind ---- */
  function drawSandStreams(ctx, cam, st, streams, t, d0, d1) {
    const pal = st.pal;
    ctx.lineCap = 'round';
    for (const s of streams) {
      const span = s.span, x = ((s.x0 + s.v * t) % span + span) % span - span / 2 + s.xc;
      const z = s.z;
      const dq = cam.toCam(x, 0, z)[2]; if (dq < d0 || dq >= d1 || dq < 4) continue;
      const hz = st.hazeK(x, z), hc = st.hazeColXZ(x, z), k = cam.pxPerMXZ(x, z);
      const body = mix(mix(pal.sandA || [0.8, 0.66, 0.5], pal.mist, 0.45), hc, hz * 0.7);
      const glow = mix(pal.rim, pal.glow, 0.3);
      // a few thin wisps along the wind, lifted at the leading end, rippling as they go
      for (let j = 0; j < 4; j++) {
        const ox = (j - 1.5) * s.len * 0.28 + Math.sin(j * 2.1 + s.ph) * 0.3, oz = Math.sin(j * 1.7 + s.ph) * 0.3;
        const Lw = s.len * (0.3 + 0.18 * Math.sin(j * 3.1 + s.ph)), lift = s.h * (0.35 + 0.65 * ((j * 0.37 + s.ph) % 1));
        const pts = [];
        for (let i = 0; i <= 6; i++) { const u = i / 6, xx = x + ox + (u - 0.5) * Lw, yy = 0.02 + lift * u * u + 0.02 * Math.sin(u * 6 + t * 4 + j); pts.push(cam.p(xx, yy, z + oz)); }
        ctx.globalAlpha = s.a * (1 - hz * 0.5); ctx.fillStyle = css(mix(body, glow, 0.15 * st.sunVis));
        Paint.taper(ctx, pts, 0.3, Math.max(0.8, 0.07 * k * (0.5 + lift)));
      }
      ctx.globalAlpha = 1;
    }
  }

  LIB.registerSet('desert-dusk', {
    label: 'Desert outpost at dusk',
    about: 'Sand and rock, blast-barrier walls with sandbags, a watchtower, tents and huts, a radio mast, fuel drums, scrub, blowing sand; the sun going down behind a ridge.',
    params: {
      palU: 0.25, sunS: -0.06, sunElev: 0.034, shadowElev: 0.30, ridgeAtSun: 50,
      wallZ: 22, gateX0: 1.4, gateX1: 7.2, wallX0: -27, wallX1: 30,
      tower: { x: -8.6, z: 25.2 }, mast: { x: 15.5, z: 36, h: 15 },
      tents: true, huts: true, drums: true, rocks: true, scrub: true, sand: true, prints: true,
      track: [[30, 15.6], [20, 16.8], [11.5, 17.7], [4.8, 18.7]], post: [10.8, 13.6, 0.1],
      cover: [[-5.6, 11.4, -1.3, 11.4, 1.0]],
      scrubN: 46, dustHaze: 520, seed: 7,
    },
    catalog: {
      set: {},
      establish: { x: 0.6, y: 1.9, z: -2.0, yaw: 0.02, F: 880, py: 380 },
      stage: { x: -0.5, z: 8.6, cam: { x: -0.4, y: 1.5, z: 1.2, yaw: 0.0, F: 1100, py: 350 } },
      costumes: ['tactical'],
    },
    create(set, spec) {
      const SUN_R = 0.0135;
      const TR = set.track || [];
      const segs = [];
      for (let i = 0; i < 3; i++) { const a = TR[i], b = TR[i + 1]; segs.push(a && b ? a[0] : 0, a && b ? a[1] : 0, a && b ? b[0] : 0, a && b ? b[1] : 0); }
      const tw = set.tower, ms = set.mast;
      const TOWER = tw ? { x: tw.x, z: tw.z, base: 3.0, top: 2.2, floor: 6.0, roof: 8.6 } : null;
      if (TOWER) TOWER.lamp = [TOWER.x + 0.6, TOWER.floor + 1.45, TOWER.z - (TOWER.top + 0.5) / 2 - 0.15];
      const inst = {
        glsl: WORLD,
        ground: () => 0,
        wind: () => [1.4, 0, 0.2],
        tower: TOWER,
        /* long, faint shadows toward the camera (the low sun is ahead) */
        shadow: {
          elev: set.shadowElev,
          dir: (() => { const l = Math.hypot(set.sunS, 1); return [-set.sunS / l, 0, -1 / l]; })(),
          alpha: (st) => 0.34 * (0.45 + 0.55 * st.sunK), blur: 1.6, contactAlpha: 0.6, contactBlur: 1.2, taper: true,
        },
        build(W, r) {
          const rr = SE.rng(set.seed || 7);
          const D = W.dress;
          // the compound's front wall: barrier runs with the gate gap, sandbags on top near the tower
          D.barriers = []; D.bags = []; D.posts = []; D.bars = [];
          const wz = (x) => set.wallZ + 0.03 * x;
          const runs = [[set.wallX0, set.gateX0], [set.gateX1, set.wallX1]];
          for (const [a, b] of runs) {
            const n = Math.max(1, Math.round((b - a) / 4.2));
            for (let i = 0; i < n; i++) { const x0 = lerp(a, b, i / n), x1 = lerp(a, b, (i + 1) / n); D.barriers.push({ x0, z0: wz(x0), x1, z1: wz(x1), h: 1.45, d: 1.05, seed: 100 + D.barriers.length }); }
          }
          for (const [x0, x1] of [[set.wallX0 + 6, set.gateX0 - 0.1], [set.gateX1 + 0.1, set.gateX1 + 6.5]]) {
            const n = Math.max(1, Math.round((x1 - x0) / 3.4));
            for (let i = 0; i < n; i++) { const a = lerp(x0, x1, i / n), b = lerp(x0, x1, (i + 1) / n); D.bags.push({ x0: a, z0: wz(a) - 0.12, x1: b, z1: wz(b) - 0.12, h: 0.34, y: 1.45, d: 0.6, seed: 200 + D.bags.length }); }
          }
          D.posts.push({ x: set.gateX0 - 0.2, z: wz(set.gateX0) - 0.1, h: 2.5 }, { x: set.gateX1 + 0.2, z: wz(set.gateX1) - 0.1, h: 2.5 });
          D.bars.push({ x0: set.gateX0 + 0.2, x1: set.gateX1 - 0.6, y: 1.05, z: wz((set.gateX0 + set.gateX1) / 2) - 0.6 });
          // sandbag positions outside the wall: a guard post by the gate, low cover for the action
          const U = (x, z, w, d, h, yaw, seed) => {   // a U of sandbags open toward the wall
            const c = Math.cos(yaw), s = Math.sin(yaw), P = (u, v) => [x + u * c + v * s, z - u * s + v * c];
            const a = P(-w / 2, d / 2), b = P(w / 2, d / 2), e = P(-w / 2, -d / 2), f = P(w / 2, -d / 2);
            D.bags.push({ x0: e[0], z0: e[1], x1: f[0], z1: f[1], h, seed });
            D.bags.push({ x0: a[0], z0: a[1], x1: e[0], z1: e[1], h, seed: seed + 1 });
            D.bags.push({ x0: f[0], z0: f[1], x1: b[0], z1: b[1], h, seed: seed + 2 });
          };
          if (set.post) U(set.post[0], set.post[1], 2.6, 1.8, 1.15, set.post[2] || 0, 300);
          for (const c of set.cover || []) D.bags.push({ x0: c[0], z0: c[1], x1: c[2], z1: c[3], h: c[4] || 1.0, seed: 400 + D.bags.length });
          // inside the compound
          D.tents = set.tents ? [
            { x: -2.6, z: 31.5, l: 6.2, w: 4.8, wall: 1.35, ridge: 3.7, yaw: 0.05, lit: true },
            { x: 5.2, z: 35.0, l: 6.0, w: 4.6, wall: 1.3, ridge: 3.6, yaw: -0.18, lit: false },
            { x: -16.5, z: 33.0, l: 6.4, w: 4.8, wall: 1.35, ridge: 3.75, yaw: 0.12, lit: false },
          ] : [];
          D.huts = set.huts ? [
            { x: 10.5, z: 28.8, w: 6.0, h: 2.55, d: 2.5, yaw: -0.06, win: -0.8, lit: true },
            { x: 21.5, z: 30.5, w: 6.0, h: 2.55, d: 2.5, yaw: 0.1, win: 0.6, lit: false },
          ] : [];
          D.drums = [];
          if (set.drums) {
            const cols = ['#5a6a58', '#4a5a6a', '#7a4a32', '#5a6a58', '#6a5a3a', '#4a5a6a', '#5a6a58'];
            [[8.9, 19.6], [9.5, 19.75], [9.2, 20.2], [8.5, 20.15], [9.85, 20.3], [-2.9, 20.3], [-3.5, 20.5]].forEach((p, i) => D.drums.push({ x: p[0], z: p[1], col: cols[i % cols.length] }));
          }
          D.rocks = [];
          if (set.rocks) {
            for (const e of [[-8.2, 6.6, 1.25], [7.6, 7.2, 0.85], [-12.5, 15.5, 1.0], [17.5, 16.5, 1.4], [-20, 13, 0.8], [3.3, 13.8, 0.35], [-4.5, 16.2, 0.4], [24, 21, 1.6], [-26, 20, 1.3]]) D.rocks.push(makeRock(rr, e[0], e[1], e[2]));
            for (const e of set.extraRocks || []) D.rocks.push(makeRock(rr, e[0], e[1], e[2]));
          }
          D.scrub = [];
          if (set.scrub) {
            for (let i = 0; i < (set.scrubN || 40); i++) {
              const x = lerp(-24, 26, rr()), z = lerp(3.5, 20.5, Math.pow(rr(), 0.8));
              if (set.scrubAvoid && set.scrubAvoid(x, z)) continue;
              let near = false; for (let q = 0; q + 1 < TR.length; q++) { const a = TR[q], b = TR[q + 1], abx = b[0] - a[0], abz = b[1] - a[1], u = clamp(((x - a[0]) * abx + (z - a[1]) * abz) / (abx * abx + abz * abz), 0, 1); if (Math.hypot(x - a[0] - abx * u, z - a[1] - abz * u) < 2.0) near = true; }
              if (set.post && Math.hypot(x - set.post[0], z - set.post[1]) < 2.2) near = true;
              if (near) continue;
              const s = lerp(0.25, 0.75, Math.pow(rr(), 1.5)), tw2 = [], cl = [];
              const nb = 9 + Math.floor(rr() * 8);
              for (let j = 0; j < nb; j++) { const a = (j / (nb - 1) - 0.5) * 2.4; tw2.push({ dx: (rr() - 0.5) * 0.25 * s, h: s * lerp(0.6, 1.0, rr()) * Math.cos(a * 0.55), lean: Math.sin(a) * s * 0.9, ph: rr() * TAU, w: lerp(0.012, 0.022, rr()) }); }
              for (let j = 0; j < 3; j++) cl.push([(rr() - 0.5) * s * 0.9, s * lerp(0.35, 0.65, rr()), s * lerp(0.12, 0.22, rr())]);
              D.scrub.push({ x, z, tw: tw2, cl });
            }
          }
          D.streams = [];
          if (set.sand) for (let i = 0; i < 40; i++) D.streams.push({ x0: rr() * 60, xc: lerp(-6, 6, rr()), span: 60, z: lerp(5, 30, Math.pow(rr(), 1.2)), v: lerp(2.5, 4.5, rr()), len: lerp(2.5, 6, rr()), h: lerp(0.08, 0.3, rr()), a: lerp(0.06, 0.13, rr()), ph: rr() * TAU });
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
          const windAt = (x, z, tt) => 0.42 + 0.12 * Math.sin(tt * 1.1 + x * 0.15 + z * 0.05) + 0.16 * (SE.noise1(tt * 0.7 + x * 0.06 + z * 0.04) - 0.5);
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
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 12, 0) / 230);
          st.hazeColXZ = (x, z) => {
            const ang = Math.atan2(x - camera.x, z - camera.z) - Math.atan2(set.sunS, 1);
            const az = 0.5 + 0.5 * Math.cos(ang);
            return mix(mix(pal.horizon, pal.horizonSun, Math.pow(az, 12)), pal.low, 0.25);
          };
          const ridge = set.ridgeAtSun || 0;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 24), uSunVis: behind ? 0 : sunVis, uSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uZenith: lin(pal.zenith), uUpper: lin(pal.upper), uLow: lin(pal.low), uLowSun: lin(pal.lowSun),
            uHorizon: lin(pal.horizon), uHorizonSun: lin(pal.horizonSun, 1.12), uGlow: lin(pal.glow, 1.2),
            uCloudLit: lin(pal.cloudLit), uCloudShade: lin(pal.cloudShade), uCloudRim: lin(pal.cloudRim),
            uCloudA: [2800, 1700, 0.56, 3.2], uCloudB: [1300, 820, 0.74, 9000], uWind: [5.0, 1.0],
            uHill: [].concat(...LAYERS.map((h) => h.L)), uHillR: [].concat(...LAYERS.map((h) => h.R)),
            uHillCol: [].concat(...LAYERS.map((h) => lin(mix(SE.hex(h.col), pal.veil, 0.15)))), uHillHaze: LAYERS.map((h) => h.haze),
            uHillShape: LAYERS.map((h) => h.shape), uHillSun: [0, 0, ridge, 0],
            uMistCol: lin(pal.mist), uMistSun: lin(pal.mistSun, 1.2), uMist: 0.5,
            uSandA: lin(pal.sandA), uSandB: lin(pal.sandB), uRockG: lin(pal.rockG), uTrackCol: lin(pal.track),
            uAmbGround: lin(pal.amb, 1.35), uSunGround: lin(pal.sunG, 0.55),
            uTrack: segs, uDustHaze: set.dustHaze || 520,
            uBloomThresh: 1.1, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: lin(pal.glow, 0.2 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.30, uSat: 1.04, uVignette: 0.32, uFlare: behind ? 0 : 0.10, uFlareCol: lin('#ffb070'),
            uShadowTint: [0.86, 0.88, 1.10], uHighTint: [1.05, 1.0, 0.90],
          };
          return st;
        },
        /* the compound beyond the wall: drawn on the mid layer (behind everything on the near layer) */
        mid(add, st, cam, W) {
          const T = st.sceneT, D = W.dress;
          if (ms) add(ms.x, ms.z, (c) => drawMast(c, cam, st, ms, T), false);
          for (const tn of D.tents) add(tn.x, tn.z, (c) => drawTent(c, cam, st, tn, T), false);
          for (const h of D.huts) add(h.x, h.z, (c) => drawHut(c, cam, st, h, T), false);
          if (TOWER) add(TOWER.x, TOWER.z + 0.5, (c) => drawTower(c, cam, st, TOWER), false);
        },
        /* the wall, sandbags, drums, rocks, scrub and blowing sand: depth-sorted with the figures */
        near(add, st, cam, W) {
          const T = st.sceneT, D = W.dress;
          for (const b of D.barriers) add((b.x0 + b.x1) / 2, (b.z0 + b.z1) / 2, (c) => drawBarrier(c, cam, st, b), Math.hypot(b.x1 - b.x0, b.z1 - b.z0) / 2 + 2, 0.3);
          for (const s of D.bags) add((s.x0 + s.x1) / 2, (s.z0 + s.z1) / 2, (c) => drawBags(c, cam, st, s), Math.hypot(s.x1 - s.x0, s.z1 - s.z0) / 2 + 2, s.y ? -0.2 : 0);
          for (const g of D.posts) add(g.x, g.z, (c) => drawGatePost(c, cam, st, g), 2, -0.35);
          for (const b of D.bars) add((b.x0 + b.x1) / 2, b.z, (c) => drawBar(c, cam, st, b), 4);
          for (const d of D.drums) add(d.x, d.z, (c) => drawDrum(c, cam, st, d), 1);
          for (const rk of D.rocks) add(rk.x, rk.z, (c) => drawRock(c, cam, st, rk), rk.w + 1);
          for (const sc of D.scrub) add(sc.x, sc.z, (c) => drawScrub(c, cam, st, sc, T), 1);
          if (D.streams.length) {
            // blowing sand in depth slabs, so figures stand in it
            const slabs = [0, 5, 8, 11, 15, 22, 40];
            for (let i = 0; i < slabs.length - 1; i++) { const d0 = slabs[i], d1 = slabs[i + 1]; add.at((d0 + d1) / 2, (c) => drawSandStreams(c, cam, st, D.streams, T, d0, d1)); }
          }
        },
        /* footprints pressed into the sand wherever a foot has landed */
        drawGround(ctx, cam, st, W) {
          if (!set.prints) return;
          const T = st.sceneT, pal = st.pal;
          for (const A of W.actors) for (let i = 0; i < 2; i++) for (const s of A.feet[i].steps) {
            if (s.t1 > T) continue;
            const p = s.to, L = Math.hypot(s.to.x - s.from.x, s.to.z - s.from.z);
            if (L < 0.12) continue;
            const q = cam.toCam(p.x, 0, p.z); if (q[2] < 0.5) continue;
            const c = Math.cos(p.th), sn = Math.sin(p.th), bl = 0.16 * A.B.H, bw = 0.06 * A.B.H;
            const pts = [];
            for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; const u = Math.cos(a) * bl * 0.5 + 0.03, v = Math.sin(a) * bw * (Math.cos(a) > 0 ? 0.52 : 0.42); pts.push(cam.p(p.x + c * u + sn * v, 0, p.z + sn * u - c * v)); }
            ctx.fillStyle = css(pal.veil, 0.22);
            ctx.beginPath(); pts.forEach((s2, k) => (k ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.fill();
            const kk = cam.pxPerMXZ(p.x, p.z);
            ctx.strokeStyle = css(pal.rim, 0.18); ctx.lineWidth = Math.max(0.5, 0.012 * kk);
            ctx.beginPath(); for (let k = 3; k <= 9; k++) { const s2 = pts[k]; if (k === 3) ctx.moveTo(s2[0], s2[1] + 0.6); else ctx.lineTo(s2[0], s2[1] + 0.6); } ctx.stroke();
          }
        },
        /* cast shadows of the dressing (long, toward the camera) */
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          const D = W.dress;
          const g = (x, y, z) => FIG.shadowPt(cam, x, y, z, () => 0, sd, tanE);
          const quad = (pts) => { const h = FILM.hull(pts); ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); };
          for (const b of D.barriers) if (cam.toCam((b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2)[2] > 1) quad([cam.p(b.x0, 0, b.z0 - 0.5), cam.p(b.x1, 0, b.z1 - 0.5), g(b.x0, b.h, b.z0 - 0.5), g(b.x1, b.h, b.z1 - 0.5)]);
          for (const s of D.bags) if (!s.y && cam.toCam((s.x0 + s.x1) / 2, 0, (s.z0 + s.z1) / 2)[2] > 1) quad([cam.p(s.x0, 0, s.z0), cam.p(s.x1, 0, s.z1), g(s.x0, s.h, s.z0), g(s.x1, s.h, s.z1)]);
          for (const d of D.drums) if (cam.toCam(d.x, 0, d.z)[2] > 1) quad([cam.p(d.x - 0.29, 0, d.z), cam.p(d.x + 0.29, 0, d.z), g(d.x - 0.22, 0.85, d.z), g(d.x + 0.22, 0.85, d.z)]);
          for (const rk of D.rocks) if (cam.toCam(rk.x, 0, rk.z)[2] > 0.5) rockShadow(ctx, cam, rk, sd, tanE);
          for (const gp of D.posts) quad([cam.p(gp.x - 0.4, 0, gp.z), cam.p(gp.x + 0.4, 0, gp.z), g(gp.x - 0.4, gp.h, gp.z), g(gp.x + 0.4, gp.h, gp.z)]);
        },
      };
      return inst;
    },
  });
})();
