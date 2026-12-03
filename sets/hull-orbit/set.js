/* ============================================================================
   SET: hull-orbit  -  the top of a big ship's hull in orbit: a curved run of
   hull plates (a cylinder lying across the view), handrails on posts, a
   tether anchor, and beyond the hull's crest the curve of a planet below, its
   lit limb, and the hard sun just above it (backlight).
   ----------------------------------------------------------------------------
   World shader: the hull is ray-traced (cylinder, axis along x); plates laid in
   painted values (per-plate tone, seams, a few rivets, dry-brush along the
   plates), the sun's glare path across the metal in bands, plate edges that
   catch the sun; the planet is a ray-traced sphere painted in flat shapes (sea,
   land, cloud bands foreshortened toward the limb), a half-tone terminator,
   air glow along the limb; black space with a few stars. Palette through
   info.grade; effect light pools on the hull (SET_FX_GROUND).
   2D: handrails and posts (rim-lit), the tether anchor; no gravity (gravity 0;
   the scene moves people with keys: push-offs and drifts).
   Parameters (scene spec: set: { name: 'hull-orbit', ... }):
     R, zc        hull radius and the z of its crest (m)               10, 9
     x0, x1       hull ends (m)                                         -40, 40
     rails        [{z, x0, x1, h}] handrails (h above the hull)        two rails either side of the crest
     sunX, sunElev   the sun (x/z slope, elevation)                    -0.1, 0.11
     planetDown   how far the planet's centre sits below the view (rad) 1.05
     planetR      its angular radius (rad)                              1.2
     battle       [places2-lab] the space battle in the sky: true or its options (sets/space-battle); off by default.
                  The scene must name uses: { sets: ['space-battle'] }.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const FIG = SE.FIG;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    rim: '#ffe2b8', upper: '#4a5a80', veil: '#0a0d1a', amb: '#56628a',
    sun: '#fff3de', glow: '#ffd6a0', skyTop: '#020309',
    plateA: '#a6a49c', plateB: '#86868a', plateC: '#c4bca8', seam: '#3a3c44', key: '#fff0dc', fill: '#4a6aa8', rail: '#b0a898', shadow: '#05060c',
    plSea: '#163e78', plLand: '#4a6a3a', plLand2: '#8a7450', plCloud: '#e4eaf0', plAtm: '#78b8ff', plNight: '#060a18', plHaze: '#8ab0e0',
    horizon: '#20283c', mist: '#30384c',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uSkyTop, uGlowM;
uniform vec3 uPlC;            // planet centre in planet radii from the camera
uniform vec3 uPlSea, uPlLand, uPlLand2, uPlCloud, uPlAtm, uPlNight, uPlHaze;
uniform vec3 uPlateA, uPlateB, uPlateC, uSeam, uKey, uFill, uRimG;
uniform vec4 uHull;           // R, zc, x0, x1
float planes(float x, float n, float soft){ float s = x * n; float i = floor(s); float f = s - i; return (i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n; }

vec3 stars(vec3 d){
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1.0, 1.0));
  const float GS = 64.0;
  vec2 g = vec2(az * cos(el), el) * GS;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++){
    vec2 c = base + vec2(float(i), float(j));
    if (hash12(c * 1.37 + 11.0) > 0.05) continue;
    vec2 pos = c + 0.15 + 0.7 * vec2(hash12(c + 3.1), hash12(c + 7.7));
    float b = hash12(c + 19.3);
    float px = length(g - pos) / GS * uF;
    float rad = 0.8 + 1.3 * b * b;
    acc += mix(vec3(0.78, 0.84, 1.0), vec3(1.0, 0.88, 0.72), hash12(c + 5.5)) * (1.0 - smoothstep(rad * 0.5, rad, px)) * (0.05 + 0.6 * b * b * b);
  }
  return acc;
}
/* the planet below: a ray-traced sphere (radius 1, centre uPlC), painted */
vec4 planet(vec3 d, out float air){
  air = 0.0;
  float b = dot(d, uPlC), c = dot(uPlC, uPlC) - 1.0;
  float disc = b * b - c;
  float limbAng = asin(1.0 / length(uPlC));
  float ang = acos(clamp(b / length(uPlC), -1.0, 1.0));
  float pxIn = (limbAng - ang) * uF;                       // pixels inside the limb
  float cov = clamp(pxIn + 0.5, 0.0, 1.0);
  air = exp(-max(-pxIn, 0.0) / (uF * 0.012)) * (1.0 - cov);  // the air glow just outside the limb
  if (disc <= 0.0 && cov <= 0.0) return vec4(0.0);
  float t = b - sqrt(max(disc, 0.0));
  vec3 S = normalize(d * t - uPlC);                         // the surface normal
  float ndl = dot(S, uSunDir);
  // painted surface: sea, land, cloud bands (they foreshorten into streaks toward the limb)
  vec3 sN = vec3(S.x * 0.94 + S.z * 0.34, S.y, -S.x * 0.34 + S.z * 0.94);
  float lon = atan(sN.z, sN.x), lat = asin(clamp(sN.y, -1.0, 1.0));
  float land = smoothstep(0.56, 0.575, fbm3(vec2(lon * 2.2, lat * 3.4) + 5.0) + 0.04 * (vnoise(vec2(lon * 16.0, lat * 22.0)) - 0.5));
  float dry = smoothstep(0.55, 0.57, fbm3(vec2(lon * 3.4, lat * 4.0) + 2.0));
  float cn = fbm3(vec2(lon * 3.0 + 1.2 * sin(lat * 5.0), lat * 9.0) + 3.0) + 0.06 * (vnoise(vec2(lon * 26.0, lat * 50.0)) - 0.5);
  float cl = smoothstep(0.545, 0.565, cn);
  // clouds in two tones: the side toward the sun lit, the far side in shade (as the beach paints its clouds)
  float cn2 = fbm3(vec2((lon - 0.05) * 3.0 + 1.2 * sin(lat * 5.0), (lat + 0.02) * 9.0) + 3.0);
  float cloudLit = smoothstep(-0.01, 0.02, cn - cn2);
  vec3 alb = mix(uPlSea, mix(uPlLand, uPlLand2, dry), land);
  alb = mix(alb, uPlCloud * mix(0.62, 1.12, cloudLit), cl * 0.92);
  float day = smoothstep(-0.02, 0.06, ndl), hlf = smoothstep(-0.16, -0.08, ndl) * (1.0 - day);
  vec3 col = alb * 1.7 * (0.55 + 0.45 * planes(clamp(ndl * 2.5, 0.0, 1.0), 3.0, 0.2)) * day + alb * 0.5 * hlf + (uPlNight + alb * 0.03) * (1.0 - day - hlf);
  // the sun's glint on the sea, laid as a painted smear in two values
  float glint = pow(max(dot(S, normalize(uSunDir - d)), 0.0), 40.0) * (1.0 - land) * (1.0 - cl);
  col += uPlAtm * 0.0 + vec3(1.0, 0.85, 0.65) * planes(clamp(glint * 1.6, 0.0, 1.0), 3.0, 0.2) * 1.4 * day;
  // haze toward the limb (more air in the way), and the lit air line on the limb
  float rim = 1.0 - clamp(pxIn / (uF * 0.05), 0.0, 1.0);
  col = mix(col, uPlHaze * (0.25 + 1.1 * day), planes(rim * rim, 3.0, 0.2) * 0.75);                     // haze in painted bands
  col += uPlAtm * smoothstep(0.86, 0.94, rim) * (0.3 + 1.2 * smoothstep(-0.3, 0.3, ndl)) * 0.8;       // the lit air line
  return vec4(col, cov);
}
vec3 space(vec3 d, out float raySrc){
  float m = max(dot(d, uSunDir), 0.0);
  vec3 c = uSkyTop + stars(d) * (1.0 - smoothstep(0.0, 0.9, pow(m, 30.0)));
  float air;
  vec4 pl = planet(d, air);
  c = mix(c, pl.rgb, pl.a);
  c += uPlAtm * air * 0.55 * (0.4 + 1.6 * pow(m, 4.0));
  float ang = acos(clamp(dot(d, uSunDir), -1.0, 1.0)) / uSunRad;
  float sd = (1.0 - smoothstep(1.0 - 1.2 / (uF * uSunRad), 1.0 + 1.2 / (uF * uSunRad), ang)) * (1.0 - pl.a);
  c += uGlowM * (pow(m, 900.0) * 1.2 + pow(m, 120.0) * 0.05) * uSunVis + uSunCol * sd;
  raySrc = sd * 0.6 + smoothstep(0.55, 1.0, pow(m, 60.0)) * 0.8 * (1.0 - pl.a);
  return c;
}

/* the hull: a cylinder lying along x (axis at y = -R, z = zc) */
float hullHit(vec3 ro, vec3 rd){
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
float hullShadow(vec3 P){ return 1.0; }

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float t = hullHit(uCam, dn);
  if (t < 0.0) return space(dn, raySrc);
  vec3 P = uCam + dn * t;
  depth = t;
  float R = uHull.x;
  vec3 n = normalize(vec3(0.0, P.y + R, P.z - uHull.y));
  float th = atan(P.z - uHull.y, P.y + R);                  // angle round the hull
  float u = th * R;                                         // arc length from the crest (m)
  float fz = t / uF, fade = 1.0 - smoothstep(0.004, 0.02, fz);
  float px = max(fz * 0.75, 0.002);
  // plates: 1.8 m along x, 1.2 m round the hull, staggered rows
  float row = floor(u / 1.2);
  float colI = floor(P.x / 1.8 + 0.5 * mod(row, 2.0));
  float h = hash12(vec2(colI, row) + 5.0);
  vec3 alb = h < 0.18 ? uPlateC : mix(uPlateA, uPlateB, step(0.55, h) * 0.8);
  alb *= 0.9 + 0.18 * hash12(vec2(colI, row) + 9.0);
  float fx = fract(P.x / 1.8 + 0.5 * mod(row, 2.0)), fu = fract(u / 1.2);
  float seam = max(1.0 - smoothstep(0.004, 0.004 + px / 1.8, min(fx, 1.0 - fx) / 1.8 * 1.8), 1.0 - smoothstep(0.004, 0.004 + px, min(fu, 1.0 - fu) * 1.2));
  float rivet = (1.0 - smoothstep(0.016, 0.016 + px, length(vec2((fx - 0.06) * 1.8, (fu - 0.5) * 1.2)))) * fade;
  float brush = (vnoise(vec2(P.x * 0.7, u * 4.0)) - 0.5) * fade + (vnoise(vec2(P.x * 0.15, u * 0.8) + 4.0) - 0.5) * 0.6;
  alb *= 1.0 + brush * 0.22;
  alb = mix(alb, uSeam, seam * (0.3 + 0.35 * hash12(vec2(colI, row) + 2.0)) * (0.4 + 0.6 * fade));
  alb = mix(alb, uSeam * 1.4, rivet * 0.6);
  // the key: the low hard sun, laid as value planes
  float ndl = dot(n, uSunDir);
  float kv = planes(clamp(0.55 + (ndl - 0.1) * 3.0 + brush * 0.12, 0.0, 1.0), 4.0, 0.12);
  float key = kv * smoothstep(-0.03, 0.03, ndl);
  vec3 col = alb * (uKey * key * 0.75 * uSunVisG + uFill * (0.3 + 0.2 * max(n.y, 0.0) + 0.5 * max(n.z, 0.0)));
  // the plate edges that face the sun catch it (the far edge of each row)
  float edge = (1.0 - smoothstep(0.0, max(0.012, px * 1.8), (1.0 - fu) * 1.2)) * step(0.0, P.z - uHull.y + 1.5);
  col += uRimG * edge * smoothstep(0.0, 0.15, ndl) * 0.8 * uSunVisG;
  // the glare path across the metal toward the sun, in bands
  vec3 r = reflect(dn, normalize(n + vec3(0.0, 0.0, brush * 0.02)));
  float g = pow(max(dot(r, uSunDir), 0.0), 18.0);
  col += uGlowM * planes(g, 3.0, 0.15) * 0.35 * uSunVisG;
  // the crest falls toward the camera: the near hull is darker (it turns away from the sun)
  col *= mix(0.55, 1.0, smoothstep(2.5, 7.0, t));
  // effect light on the plates
  col += alb * fxLight(P, 1.0) * 1.6 + fxGlint(P, r, 60.0) * 0.4;
  return col;
}
`;

  /* ---------------- handrails and the tether anchor (2D, rim-lit) ---------------- */
  function drawRail(ctx, cam, st, rail, xa, xb, ground) {
    const k = cam.pxPerMXZ((xa + xb) / 2, rail.z);
    const y = (x) => ground(x, rail.z) + rail.h;
    const a = cam.p(xa, y(xa), rail.z), b = cam.p(xb, y(xb), rail.z);
    const w = Math.max(1.2, 0.045 * k);
    const Lt = st.lightAt((xa + xb) / 2, y(xa), rail.z);
    const pal = st.pal;
    // posts at the segment's start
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

  LIB.registerSet('hull-orbit', {
    label: 'Hull in orbit',
    about: 'The top of a ship\'s hull in orbit: curved plates, handrails, a tether anchor, the curve of a planet below with its lit limb, and the hard sun just above it; no gravity.',
    params: { R: 10, zc: 9, x0: -40, x1: 40, sunX: -0.1, sunElev: 0.11, planetDown: 1.05, planetR: 1.2, rails: null, anchor: [-3.2, 8.4] },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.4, z: 3.2, yaw: 0.0, F: 820, py: 400 },
      stage: { x: 0.0, z: 9.0, cam: { x: -0.3, y: 1.1, z: 4.4, yaw: 0.0, F: 1000, py: 360 } },
      costumes: ['space-suit'],
    },
    create(set, spec) {
      const R = set.R, zc = set.zc;
      const ground = (x, z) => { const dz = z - zc; return Math.abs(dz) < R ? Math.sqrt(R * R - dz * dz) - R : -R; };
      const sl = Math.hypot(set.sunX, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunX / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      // the planet: its centre lies ahead and far below; distance chosen so its limb sits planetR from the centre
      const dist = 1 / Math.sin(set.planetR);
      const cd = [0, -Math.sin(set.planetDown), Math.cos(set.planetDown)];
      const plC = [cd[0] * dist, cd[1] * dist, cd[2] * dist];
      const SUN_R = 0.012;
      const rails = set.rails || [{ z: zc - 0.85, x0: -6, x1: 6, h: 0.26 }, { z: zc + 0.95, x0: -6, x1: 6, h: 0.26 }];
      return {
        glsl: WORLD,
        ground, gravity: 0,
        wind: () => [0, 0, 0],
        gait: { lope: 0, cadence: 0.7, bob: 0.4, lift: 0.8, kick: 0.2 },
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
            uSkyTop: lin(pal.skyTop), uGlowM: lin(pal.glow, 1.5), uGlow: lin(pal.glow, 1.0),
            uPlC: plC, uPlSea: lin(pal.plSea), uPlLand: lin(pal.plLand), uPlLand2: lin(pal.plLand2), uPlCloud: lin(pal.plCloud), uPlAtm: lin(pal.plAtm), uPlNight: lin(pal.plNight), uPlHaze: lin(pal.plHaze),
            uPlateA: lin(pal.plateA), uPlateB: lin(pal.plateB), uPlateC: lin(pal.plateC), uSeam: lin(pal.seam), uKey: lin(pal.key), uFill: lin(pal.fill, 0.62), uRimG: lin(pal.rim, 0.5),
            uHull: [R, zc, set.x0, set.x1],
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: behind ? [0, 0, 0] : lin(pal.glow, 0.12),
            uExposure: 1.0, uBloomK: 0.34, uSat: 1.0, uVignette: 0.36, uFlare: behind ? 0 : 0.04, uFlareCol: lin('#ffd2a0'),
            uShadowTint: [0.84, 0.9, 1.14], uHighTint: [1.06, 1.0, 0.9],
          };
          return st;
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          for (const rl of rails) {
            for (let x = rl.x0; x < rl.x1 - 1e-6; x += 1.2) {
              const xb = Math.min(x + 1.2, rl.x1);
              const q = [cam.p(x, ground(x, rl.z), rl.z), cam.p(xb, ground(xb, rl.z), rl.z), FIG.shadowPt(cam, xb, ground(xb, rl.z) + rl.h, rl.z, ground, sd, tanE), FIG.shadowPt(cam, x, ground(x, rl.z) + rl.h, rl.z, ground, sd, tanE)];
              if (cam.toCam(x, 0, rl.z)[2] < 0.3) continue;
              ctx.fillStyle = '#000'; ctx.globalAlpha = 0.5; ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
            }
          }
        },
        near(add, st, cam, W) {
          // [places2-lab] the space battle in the sky: off by default; a scene sets battle: true (or the battle's options)
          // and names uses: { sets: ['space-battle'] } so the painter is loaded (sets/space-battle exports it)
          const SB = set.battle && LIB.sets && LIB.sets['space-battle'];                                               // [places2-lab]
          if (SB) {                                                                                                     // [places2-lab]
            const o = Object.assign({ clip: SB.hullClip(cam, R, zc), origin: [0, 0, 0] }, set.battle === true ? {} : set.battle);   // [places2-lab]
            const tb = st.sceneT;                                                                                       // [places2-lab]
            add(cam.x + Math.sin(cam.yaw) * 3000, cam.z + Math.cos(cam.yaw) * 3000, (c) => SB.paint(c, cam, st, tb, o), 1e5, 0, (c) => SB.emit(c, cam, st, tb, o));   // [places2-lab]
          }                                                                                                             // [places2-lab]
          for (const rl of rails) {
            for (let x = rl.x0; x < rl.x1 - 1e-6; x += 1.2) {
              const xb = Math.min(x + 1.2, rl.x1);
              add((x + xb) / 2, rl.z, (c) => drawRail(c, cam, st, rl, x, xb, ground), 1.5);
            }
          }
          // the tether anchor: a ring on a small plate
          if (set.anchor) {
            const [ax, az] = set.anchor;
            add(ax, az, (c) => {
              const g = ground(ax, az), k = cam.pxPerMXZ(ax, az);
              const p = cam.p(ax, g + 0.05, az), Lt = st.lightAt(ax, g, az);
              Paint.rim(c, (cc) => { cc.beginPath(); cc.ellipse(p[0], p[1] + 0.02 * k, 0.12 * k, 0.035 * k, 0, 0, TAU); }, css(st.shade(st.pal.rail, 0.8)), css(st.pal.rim), Lt.lx, -Lt.ly, st.rimA * 0.6);
              c.strokeStyle = css(st.shade(st.pal.rail, 1.1)); c.lineWidth = Math.max(1, 0.02 * k);
              c.beginPath(); c.ellipse(p[0], p[1] - 0.03 * k, 0.05 * k, 0.05 * k, 0, 0, TAU); c.stroke();
            }, 1);
          }
        },
        railPt: (i, x) => { const rl = rails[i]; return [x, ground(x, rl.z) + rl.h, rl.z]; },
      };
    },
  });
})();
