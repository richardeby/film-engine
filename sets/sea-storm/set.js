/* ============================================================================
   SET: sea-storm  -  open sea at night in a gale. [places2-lab]
   ----------------------------------------------------------------------------
   Huge swells ray-marched in the world shader (four long-crested trains with sharp
   crests and broad troughs), painted: the dark water in stepped values, the thin
   crests glowing green where the moon's gap is behind them, foam caps on the crests
   and long wind streaks laid along the wind, spindrift in the air; a ceiling of storm
   cloud in billowed banks with a torn gap where the moon burns through and silvers
   their edges; lightning (the scene's FX lightning) lights the clouds from inside
   and the sea's upturned faces (it reaches the shader through uWx.w).
   The sea's height is the same function in JS (set.waves(x, z, t)), so a ship can
   ride it: VEH.sailship({ waves: LIB-set.waves, ... }) (see scenes/sea-storm.js).
   Things on the water (the ship) are on the mid layer: the set erases them below
   the silhouette of nearer swells (the near crests hide the hull in the troughs).
   Parameters (scene spec: set: { name: 'sea-storm', ... }):
     moonS, moonElev   the moon's gap (x/z slope, elevation)
     sea               wave height scale (1)
     wind              [x, z] the wind (foam streaks, spindrift)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL0 = {
    zenith: '#07090f', upper: '#1a2230', horizon: '#2a3440', low: '#2e3a46', glow: '#a8c0d0', moon: '#e8f0f0',
    cloud: '#2a3240', cloudDk: '#0e1219', cloudLit: '#8aa0b0', cloudRim: '#d8e8f0',
    water: '#0c1a20', waterLit: '#1e3a40', crest: '#3a7a6e', foam: '#c8d4d8', haze: '#2a3640', flash: '#c8c8ff',
    mist: '#3a4652', amb: '#3a4a5c', sunG: '#b0c8d8', rim: '#c8dcec', veil: '#0a1018', low2: '#1e2a36', smoke: '#3a4450', smokeSun: '#8aa0b0',
    horizonSun: '#6a8090',
  };
  const PALC = {};
  for (const k in PAL0) PALC[k] = SE.hex(PAL0[k]);

  /* the swell trains: [dir x, dir z, wavelength m, amplitude m, phase] (they travel along dir) */
  const TRAINS = [[0.35, -0.94, 72, 2.9, 0.0], [-0.55, -0.83, 41, 1.5, 1.7], [0.92, -0.39, 21, 0.75, 3.1], [0.15, -0.99, 9.5, 0.3, 4.6]];
  const G = 9.8;
  function makeWaves(scale) {
    const W = TRAINS.map(([dx, dz, L, A, ph]) => { const l = Math.hypot(dx, dz), k = TAU / L; return [dx / l, dz / l, k, A * scale, Math.sqrt(G * k) * 0.85, ph]; });
    const h = (x, z, t) => {
      let s = 0;
      for (const [dx, dz, k, A, w, ph] of W) { const c = 0.5 + 0.5 * Math.sin((dx * x + dz * z) * k - w * t + ph); s += A * (Math.pow(c, 2.2) * 2.0 - 0.7); }
      return s;
    };
    return { W, h };
  }

  const WORLD = `
#define SET_FX_GROUND 1
uniform vec4 uSW[4];      // dir x, dir z, k, A
uniform vec4 uSWw;        // omega of each train
uniform vec4 uSWp;        // phase of each train
uniform vec3 uSZenith, uSUpper, uSHorizon, uSGlow, uSMoon, uSCloud, uSCloudDk, uSCloudLit, uSCloudRim;
uniform vec3 uSWater, uSWaterLit, uSCrest, uSFoam, uSHaze, uSFlash;
uniform vec3 uSMoonDir;
uniform vec2 uSWind;

float seaH(vec2 p, float t){
  float s = 0.0;
  for (int i = 0; i < 4; i++){
    float c = 0.5 + 0.5 * sin(dot(uSW[i].xy, p) * uSW[i].z - uSWw[i] * t + uSWp[i]);
    s += uSW[i].w * (pow(c, 2.2) * 2.0 - 0.7);
  }
  return s;
}
/* storm cloud: billowed banks with crisp edges, silvered toward the moon (as the battlefield's smoke banks) */
vec4 bankS(vec3 d, vec2 sc, float seed, float e0, float e1, float thr, float darkK){
  float e = d.y;
  if (e < -0.02) return vec4(0.0);
  float az = atan(d.x, d.z);
  vec2 q = vec2(az * sc.x + uTime * 0.012 + seed, e * sc.y);
  vec2 w = vec2(fbm3(q * 0.7 + 1.3 + seed), fbm3(q * 0.7 + 7.1 - seed)) - 0.5;
  vec2 qq = q + 1.0 * w;
  float n = fbm5(qq);
  float band = smoothstep(e0 - 0.03, e0 + 0.04, e) * (1.0 - smoothstep(e1 - 0.08, e1 + 0.1, e));
  float m = max(dot(d, uSMoonDir), 0.0);
  float th = mix(0.95, thr + 0.22 * smoothstep(0.9, 0.995, m), band);   // thinner round the moon: the gap
  float dens = smoothstep(th, th + 0.035, n);
  if (dens <= 0.0) return vec4(0.0);
  vec2 sd = vec2(atan(uSMoonDir.x, uSMoonDir.z) - az, uSMoonDir.y - e) * sc;
  vec2 sdn = sd / (length(sd) + 1e-4);
  float n2 = fbm5(qq + sdn * 0.09);
  float lit = smoothstep(0.25, 0.8, clamp(0.5 + (n - n2) * 8.0, 0.0, 1.0));
  vec3 col = mix(uSCloudDk, uSCloud, smoothstep(0.0, 0.9, vnoise(qq * 2.0)) * 0.6 + 0.2);
  col = mix(col, uSCloudLit, lit * (0.1 + 0.9 * pow(m, 5.0)));
  float edge = 1.0 - smoothstep(th, th + 0.14, n);
  col += uSCloudRim * edge * 0.9 * pow(m, 7.0);
  col *= darkK;
  // lightning lights the cloud from inside
  col += uSFlash * uWx.w * (0.15 + 0.75 * smoothstep(0.4, 0.9, n)) * 0.55;
  return vec4(col, dens);
}
vec3 skyS(vec3 d, out float raySrc){
  float e = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uSHorizon, uSUpper, smoothstep(0.0, 0.12, e));
  c = mix(c, uSZenith, smoothstep(0.1, 0.7, e));
  float m = max(dot(d, uSMoonDir), 0.0);
  c += uSGlow * (0.45 * pow(m, 8.0) + 0.8 * pow(m, 90.0));
  float disc = 1.0 - smoothstep(0.9993, 0.9996, 1.0 - (1.0 - m));
  disc = smoothstep(0.99955, 0.9997, m);
  c += uSMoon * disc * 1.4;
  c += uSFlash * uWx.w * 0.2 * (1.0 - e);
  vec4 hi = bankS(d, vec2(1.4, 4.0), 3.1, 0.06, 0.9, 0.34, 0.9);
  vec4 lo = bankS(d, vec2(2.4, 9.0), 8.7, 0.0, 0.18, 0.4, 0.75);
  c = mix(c, hi.rgb, hi.a);
  c = mix(c, lo.rgb, lo.a * 0.9);
  raySrc = disc * (1.0 - hi.a) * 0.8;
  return c;
}
vec3 seaCol(vec3 P, vec3 dn, float D){
  vec2 p = P.xz;
  float fade = 1.0 - smoothstep(30.0, 260.0, D);
  float e = 0.35 + D * 0.004;
  float h = seaH(p, uTime), hx = seaH(p + vec2(e, 0.0), uTime), hz = seaH(p + vec2(0.0, e), uTime);
  vec3 n = normalize(vec3(h - hx, e, h - hz));
  float hn = clamp((h + 3.0) / 9.5, 0.0, 1.0);
  float ndv = max(dot(-dn, n), 0.0);
  float fres = 0.04 + 0.7 * pow(1.0 - ndv, 4.0);
  vec3 r = reflect(dn, n); r.y = abs(r.y) + 0.02;
  float rs;
  vec3 sky = skyS(normalize(r), rs);
  // the body of the water: dark, the faces turned up to the sky a step lighter
  vec3 deep = mix(uSWater * 0.55, uSWaterLit, smoothstep(0.15, 0.85, hn) * 0.75 + 0.25 * smoothstep(0.7, 0.98, n.y));
  // the crests are thin: the moon's gap behind them shows through as green
  vec3 mh = normalize(vec3(uSMoonDir.x, 0.0, uSMoonDir.z));
  float back = pow(max(dot(normalize(vec3(dn.x, 0.0, dn.z)), mh), 0.0), 2.0);
  float thin = smoothstep(0.45, 0.9, hn) * smoothstep(0.05, 0.45, 1.0 - n.y + 0.15);
  vec3 col = deep + uSCrest * thin * (0.35 + 1.4 * back);
  col = mix(col, sky, fres * 0.8);
  float gl = pow(max(dot(normalize(reflect(dn, n)), uSMoonDir), 0.0), 30.0);
  col += uSGlow * pkSteps(gl * (0.6 + 0.8 * pkStroke(vec2(dot(p, uSWind), dot(p, vec2(-uSWind.y, uSWind.x))), vec2(2.0, 0.25), 13.0)), 3.0, 0.0, 0.2) * 0.9;
  // foam: caps on the crests (broken by the brush) and long streaks laid along the wind
  vec2 wq = vec2(dot(p, uSWind), dot(p, vec2(-uSWind.y, uSWind.x)));
  float cap = smoothstep(0.7, 0.8, hn + 0.28 * (pkStroke(wq, vec2(2.2, 0.6), 2.0) - 0.5));
  float streak = smoothstep(0.74, 0.86, pkStroke(wq, vec2(9.0, 0.5), 5.0)) * smoothstep(0.3, 0.6, hn) * smoothstep(0.35, 0.8, pkStroke(wq * 0.3, vec2(4.0, 2.0), 11.0));
  float web = smoothstep(0.72, 0.86, pkStroke(wq + 9.0, vec2(1.6, 0.5), 7.0)) * smoothstep(0.5, 0.8, hn) * 0.5;
  float foam = clamp(max(max(cap, streak * 0.35), web), 0.0, 1.0) * (0.55 + 0.45 * fade);
  vec3 foamC = uSFoam * (0.35 + 0.4 * max(n.y, 0.0) + 0.3 * back * hn);
  col = mix(col, foamC, foam);
  // lightning: the upturned faces and the foam flash
  col += uSFlash * uWx.w * (0.08 + 0.45 * max(n.y, 0.0) * (0.3 + foam)) * 0.5;
  // painted values: the colour pushed into a few steps with a brushed edge
  col = pkStepsC(col, 6.0, (pkStroke(wq, vec2(3.0, 0.3), 4.0) - 0.5) * 0.3, 0.2, 0.55);
  // spray in the air: the distance fills with it
  float hk = 1.0 - exp(-D * 0.006);
  col = mix(col, uSHaze * (1.0 + 0.6 * pow(max(dot(dn, uSMoonDir), 0.0), 6.0)) + uSFlash * uWx.w * 0.15, hk * 0.8);
  col += uSFoam * fxLight(P, 1.0) * 0.3;
  return col;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 ro = uCam;
  float lenD = length(d);
  // march the swells: from the camera out to 900 m
  float t = 0.5, tp = 0.0, hit = -1.0;
  for (int i = 0; i < 110; i++){
    vec3 P = ro + dn * t;
    float dy = P.y - seaH(P.xz, uTime);
    if (dy < 0.0){ hit = t; break; }
    tp = t;
    t += max(dy * 0.6, 0.08 + t * 0.006);
    if (t > 900.0) break;
  }
  if (hit > 0.0){
    float a = tp, b = hit;
    for (int k = 0; k < 6; k++){ float m = 0.5 * (a + b); vec3 P = ro + dn * m; if (P.y - seaH(P.xz, uTime) < 0.0) b = m; else a = m; }
    vec3 P = ro + dn * b;
    depth = b / lenD;
    return seaCol(P, dn, b);
  }
  vec3 c = skyS(dn, raySrc);
  // far off the sea meets the sky in a band of spray
  if (dn.y < 0.04) c = mix(c, uSHaze * 1.05, (1.0 - smoothstep(-0.01, 0.04, dn.y)) * 0.8);
  return c;
}
`;

  LIB.registerSet('sea-storm', {
    label: 'Sea storm at night',
    about: 'Open sea in a night gale: huge painted swells with foam caps and wind streaks, the crests glowing green against a torn gap in the storm cloud where the moon burns through; lightning lights the cloud and the sea. A ship can ride its waves (waves(x, z, t)).',
    deps: { sets: ['_paint'] },
    params: { moonS: 0.25, moonElev: 0.17, sea: 1.0, wind: [1, 0.15] },
    catalog: {
      set: {},
      establish: { x: 0, y: 9.5, z: 0, yaw: 0.1, F: 820, py: 330 },
      stage: { x: 0, z: -30, cam: { x: 4, y: 10.5, z: 0, yaw: 0.25, F: 900, py: 320 } },   // no one stands on the sea: the cast is behind the camera
      costumes: [],
    },
    /* the sea's height for a scene to give a ship before the set is created (same numbers as the shader) */
    waves: (scale) => makeWaves(scale === undefined ? 1 : scale).h,
    create(set) {
      const PK = LIB.set('_paint');
      const SV = makeWaves(set.sea);
      const ml = Math.hypot(set.moonS, Math.tan(set.moonElev), 1);
      const moonDir = [set.moonS / ml, Math.tan(set.moonElev) / ml, 1 / ml];
      const wl = Math.hypot(set.wind[0], set.wind[1]) || 1, wind = [set.wind[0] / wl, set.wind[1] / wl];
      const uSW = [], uSWw = [], uSWp = [];
      for (const [dx, dz, k, A, w, ph] of SV.W) { uSW.push(dx, dz, k, A); uSWw.push(w); uSWp.push(ph); }
      /* the near swells' silhouette: for each screen column the highest point of the water between the camera and
         a depth; things on the mid layer deeper than that are erased below it */
      const swellLine = (cam, t, dMax) => {
        const pts = [], c = Math.cos(cam.yaw), s = Math.sin(cam.yaw);
        for (let sx = -8; sx <= cam.W + 8; sx += 16) {
          const xc = (sx - cam.px) / cam.F;
          let best = 1e9;
          for (let dd = 4; dd < dMax; dd += Math.max(1.0, dd * 0.06)) {
            const x = cam.x + (c * xc + s) * dd, z = cam.z + (-s * xc + c) * dd;
            const y = SV.h(x, z, t);
            const sy = cam.py - cam.F * (y - cam.y) / dd;
            if (sy < best) best = sy;
          }
          pts.push([sx, best]);
        }
        return pts;
      };
      return {
        glsl: PK.glsl + WORLD,
        ground: (x, z) => 0,
        waves: SV.h,
        wind: () => [wind[0] * 2.2, 0, wind[1] * 2.2],
        shadow: { elev: set.moonElev, dir: [-moonDir[0], 0, -moonDir[2]], alpha: 0.0, blur: 1.5, contactAlpha: 0.0, contactBlur: 1 },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sc = camera.toCam(camera.x + moonDir[0] * 1e4, camera.y + moonDir[1] * 1e4, camera.z + moonDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.moonElev, sunVis: 0.6, sunK: 0.5, sunXY, sunDir: moonDir, windAt: () => 1.4, sceneT, shot: info.shot, filmT: info.t, rimA: 0.62, shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.12);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 10, 0) * 0.006);
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: moonDir, uSunRad: 0.02, uSunCol: lin(pal.moon, 1.0), uSunVis: 0, uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSW, uSWw, uSWp, uSMoonDir: moonDir, uSWind: wind,
            uSZenith: lin(pal.zenith), uSUpper: lin(pal.upper), uSHorizon: lin(pal.horizon), uSGlow: lin(pal.glow, 0.8), uSMoon: lin(pal.moon, 2.0),
            uSCloud: lin(pal.cloud), uSCloudDk: lin(pal.cloudDk), uSCloudLit: lin(pal.cloudLit), uSCloudRim: lin(pal.cloudRim, 1.2),
            uSWater: lin(pal.water), uSWaterLit: lin(pal.waterLit), uSCrest: lin(pal.crest), uSFoam: lin(pal.foam), uSHaze: lin(pal.haze), uSFlash: lin(pal.flash, 1.0),
            uBloomThresh: 1.0, uRayLen: 0.4, uRayDecay: 0.95, uRayCol: lin(pal.glow, behind ? 0 : 0.08),
            uExposure: 1.0, uBloomK: 0.3, uSat: 1.0, uVignette: 0.45, uFlare: 0, uFlareCol: lin('#c8d8e8'),
            uShadowTint: [0.86, 0.92, 1.1], uHighTint: [0.98, 1.0, 1.04],
          };
          return st;
        },
        /* the near swells hide what sits on the water behind them (the mid layer: the ship) */
        mid(add, st, cam) {
          const t = st.sceneT;
          add(cam.x + Math.sin(cam.yaw) * 4.5, cam.z + Math.cos(cam.yaw) * 4.5, (ctx, mirror) => {
            if (mirror) return;
            const dTo = typeof set.occludeTo === 'function' ? set.occludeTo(cam) : (set.occludeTo || 160);
            if (!(dTo > 6)) return;
            const line = swellLine(cam, t, dTo);
            const poly = line.concat([[cam.W + 8, cam.H + 10], [-8, cam.H + 10]]);
            PK.occlude(ctx, poly);
          }, false);
        },
      };
    },
  });
})();
