/* ============================================================================
   SET: train-roof  -  the roof of a moving train at dusk, open country streaking past.
   ----------------------------------------------------------------------------
   The train is the frame of reference: it stands still along x (heading +x) and the country moves
   past at `speed` (the shader scrolls the world by sceneT * speed). The roof is y = 0 (|z| < 1.3,
   rounding off to the cars' sides at z = +-1.45); the rails are `rail` metres below it. Cars of
   `carL` metres with `gap` metre gaps (the couplings and the ballast show through them).
   World shader: a dusk sky (the low sun ahead and to the side, a band of lit cloud), three ranges
   of hills that slide past at their own parallax, hedgerows, lone trees, fields in strips, the
   telegraph poles and their sagging wires flicking past, the ballast blurred to streaks, and the
   train itself: weathered roof panels with seams and vents, the sun glinting along them, the cars'
   sides with lit windows. Motion blur: the moving world is sampled along the motion (a 1/48 s
   shutter), so near things streak and far things stay sharp.
   The wind (the set's wind, fed to hair and cloth) is the train's headwind.
   Parameters (scene spec: set: { name: 'train-roof', ... }):
     speed (m/s), rail, carL, gap, cars (ahead and behind the camera car), sunAz, sunElev, seed,
     roofCol, sideCol, wind (headwind m/s, default from speed)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, mix } = SE;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };
  const PAL = {
    rim: '#ffc890', upper: '#6a6890', veil: '#1a1420', amb: '#6a6488', horizon: '#c87a5a', mist: '#8a6a78',
    smoke: '#6a5a6a', smokeSun: '#ffb080', glow: '#ffb080', haze: '#9a7080', low: '#3a2a38', sunG: '#ffb080', horizonSun: '#ff9a60',
    skyTop: '#2a2a58', skyMid: '#7a5a80', skyLow: '#e8946a', sunC: '#fff0c8', cloud: '#c87a6a', cloudD: '#4a3a5a',
    hillF: '#5a4a6a', hillM: '#3e3652', hillN: '#2e3038', field: '#3e4228', field2: '#5e4c2a', hedge: '#1c2018', ballast: '#4a4440',
    roof: '#4a2e2a', side: '#6a2a24', win: '#ffd890',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
uniform vec3 uRSkyTop, uRSkyMid, uRSkyLow, uRSunC, uRCloud, uRCloudD, uRHillF, uRHillM, uRHillN, uRField, uRField2, uRHedge, uRBallast, uRRoof, uRSide, uRWin, uRAmb;
uniform vec4 uRGeo;   // speed, rail depth, car length, gap
uniform vec4 uRSun;   // sun dir xyz, seed

vec3 skyR(vec3 dn){
  float e = dn.y;
  vec3 c = mix(uRSkyLow, uRSkyMid, smoothstep(0.0, 0.18, e));
  c = mix(c, uRSkyTop, smoothstep(0.12, 0.6, e));
  float sd = max(dot(dn, uRSun.xyz), 0.0);
  c += uRSunC * (pow(sd, 900.0) * 14.0 + pow(sd, 60.0) * 0.25 + pow(sd, 6.0) * 0.08);
  // a band of cloud lit from below by the sun
  if (e > 0.0){
    vec2 q = dn.xz / max(dn.y + 0.08, 0.02) * vec2(0.18, 0.55) + uRSun.w;
    float n = fbm5(q + (fbm3(q * 0.6) - 0.5));
    float band = smoothstep(0.03, 0.08, e) * (1.0 - smoothstep(0.12, 0.3, e));
    float dens = smoothstep(0.45, 0.62, n) * band;
    vec3 cl = mix(uRCloudD, uRCloud, smoothstep(0.3, 0.9, sd) * 0.6 + 0.4 * (1.0 - smoothstep(0.04, 0.2, e)));
    c = mix(c, cl, dens * 0.85);
  }
  return c;
}
/* a hill range at distance D (a vertical silhouette plane z = D), scrolled by the train's motion */
vec4 hills(vec3 dn, float D, float H, float k, float sh){
  if (abs(dn.z) < 0.02) return vec4(0.0);
  float zz = dn.z > 0.0 ? D : -D * 0.8;
  float t = (zz - uCam.z) / dn.z;
  sh += dn.z > 0.0 ? 0.0 : 13.0;
  float X = uCam.x + dn.x * t + uTime * uRGeo.x;
  float y = uCam.y + dn.y * t;
  float h = H * (0.35 + 0.65 * fbm3(vec2(X / k, sh))) - uRGeo.y;
  float aa = t / uF;
  float cov = 1.0 - smoothstep(h - aa, h + aa, y);
  return vec4(vec3(t), cov);
}
/* the country: fields in strips, hedgerows, lone trees, poles; sampled along the motion for blur */
vec3 landAlb(vec2 q){
  float strip = floor(q.y / 22.0 + 0.3 * sin(q.x / 160.0));
  float hs = hash12(vec2(strip, floor(q.x / 140.0)) + uRSun.w);
  vec3 a = mix(uRField, uRField2, hs) * (0.8 + 0.4 * fbm3(q * vec2(0.05, 0.2)));
  float ang = (hs - 0.5) * 2.2;
  a *= 0.78 + 0.22 * step(0.5, fract((q.y * cos(ang) + q.x * sin(ang)) / 1.6));   // crop rows at the field's own angle
  float hedge = smoothstep(9.0, 10.2, abs(fract(q.y / 22.0 + 0.3 * sin(q.x / 160.0)) - 0.5) * 22.0);
  float cross = smoothstep(56.5, 58.5, abs(mod(q.x + 40.0 * sin(q.y / 70.0), 120.0) - 60.0));
  float wood = smoothstep(0.56, 0.64, fbm3(q * vec2(0.012, 0.03) + 3.0));
  a = mix(a, uRHedge, clamp(max(hedge, cross), 0.0, 1.0) * 0.92);
  a = mix(a, uRHedge * 0.7, wood);
  return a * (0.6 + 0.8 * vnoise(q * vec2(0.03, 0.08)));
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float rail = uRGeo.y, L = uRGeo.z, gp = uRGeo.w;
  vec3 col = skyR(dn);
  // hills, far to near
  vec4 h3 = hills(dn, 2200.0, 140.0, 900.0, 1.0);
  col = mix(col, mix(uRHillF, skyR(dn), 0.45), h3.a);
  vec4 h2 = hills(dn, 900.0, 70.0, 380.0, 4.0);
  col = mix(col, mix(uRHillM, uRSkyLow * 0.5, 0.25), h2.a);
  vec4 h1 = hills(dn, 380.0, 30.0, 160.0, 7.0);
  col = mix(col, uRHillN * (0.9 + 0.2 * fbm3(vec2(dn.x * 40.0, dn.y * 90.0))), h1.a);
  // the land under it, with the shutter's blur along x
  if (d.y < -1e-6){
    float t = (uCam.y + rail) / -d.y;
    vec3 P = uCam + d * t;
    float dist = t * length(d);
    if (P.z > 1.45 || P.z < -1.45 || true){
      float bl = uRGeo.x / 48.0;
      vec3 a = vec3(0.0);
      for (int i = 0; i < 6; i++){
        float o = (float(i) / 5.0 - 0.5) * bl;
        vec2 q = vec2(P.x + uTime * uRGeo.x + o, P.z);
        vec3 s = landAlb(q);
        // the ballast and the sleepers beside the train
        float bz = abs(P.z);
        float bal = 1.0 - smoothstep(2.2, 3.0, bz);
        float sleep = step(0.6, fract(q.x / 0.65)) * (1.0 - smoothstep(1.3, 1.5, bz));
        s = mix(s, uRBallast * (0.7 + 0.6 * vnoise(q * 6.0)) * (1.0 - 0.4 * sleep), bal);
        a += s;
      }
      a /= 6.0;
      float sunL = 0.55 + 0.6 * clamp(uRSun.y * 3.0, 0.0, 1.0);
      vec3 c = a * (uRAmb * 0.75 + uRSunC * 0.2 * sunL);
      c = mix(c, uRSkyLow * 0.8, 1.0 - exp(-dist * 0.0022));
      col = c; depth = t;
    }
  }
  // a lineside fence on both sides (posts every 2.5 m, two wires): smeared by the shutter, it sells the speed
  if (abs(d.z) > 1e-4){
    float zf = d.z > 0.0 ? 4.6 : -4.6;
    float t = (zf - uCam.z) / d.z;
    vec3 P = uCam + d * t;
    if (t > 0.0 && t < depth && P.y > -rail && P.y < -rail + 1.25){
      float X = P.x + uTime * uRGeo.x;
      float f = abs(mod(X, 2.5) - 1.25);
      float w = 0.05 + uRGeo.x / 48.0 * 0.5;
      float post = (1.0 - smoothstep(w, w + t / uF, f)) * (0.3 + 0.7 * 0.05 / w);
      float wire = 0.0;
      for (int k = 0; k < 2; k++) wire += 1.0 - smoothstep(0.01 + t / uF * 0.5, 0.025 + t / uF, abs(P.y - (-rail + 0.55 + float(k) * 0.5)));
      col = mix(col, uRHedge * 0.6, clamp(post + wire * 0.6, 0.0, 1.0));
    }
  }
  // telegraph poles at z = 7, every 55 m, flicking past (blurred: a smear the width the pole moves in a shutter)
  if (d.z > 1e-4){
    float t = (7.0 - uCam.z) / d.z;
    vec3 P = uCam + d * t;
    if (t > 0.0 && P.y > -rail && P.y < 4.6 - rail + 3.6){
      float X = P.x + uTime * uRGeo.x;
      float f = mod(X, 55.0) - 27.5;
      float w = 0.14 + uRGeo.x / 48.0 * 0.5;
      float pole = 1.0 - smoothstep(w, w + 0.06 + t / uF, abs(f));
      float arm = (1.0 - smoothstep(0.08, 0.12 + t / uF, abs(P.y - (7.4 - rail)))) * step(abs(f), 0.9 + w);
      float cov = clamp(pole * step(P.y, 7.8 - rail) + arm, 0.0, 1.0) * (0.25 + 0.75 * 0.14 / w);
      col = mix(col, uRHillN * 0.5, cov * step(t, depth));
      // the wires: catenaries between the poles
      float u = fract(X / 55.0) - 0.5;
      float wy = 7.2 - rail - 0.9 * (0.25 - u * u) * 4.0;
      for (int k = 0; k < 2; k++){
        float wire = 1.0 - smoothstep(0.012 + t / uF * 0.6, 0.03 + t / uF * 1.2, abs(P.y - wy + float(k) * 0.35));
        col = mix(col, uRHillN * 0.4, wire * 0.75 * step(t, depth));
      }
    }
  }
  // the train: roof (y = 0, rounding off at the sides), sides with windows, gaps between cars
  {
    float tr = 1e9; int hit = 0; vec3 n = vec3(0.0);
    if (d.y < -1e-6){ float t = uCam.y / -d.y; vec3 P = uCam + d * t; if (abs(P.z) < 1.45) { tr = t; hit = 1; n = vec3(0.0, 1.0, 0.0); } }
    if (abs(d.z) > 1e-5){
      float zs = d.z > 0.0 ? -1.45 : 1.45;
      if (abs(uCam.z) > 1.45 && sign(uCam.z) == -sign(d.z) * -1.0) {}
      float t = ((uCam.z > 0.0 ? 1.45 : -1.45) - uCam.z) / d.z;
      vec3 P = uCam + d * t;
      if (t > 0.0 && abs(uCam.z) > 1.45 && P.y < 0.0 && P.y > -rail + 0.9 && t < tr){ tr = t; hit = 2; n = vec3(0.0, 0.0, sign(uCam.z)); }
    }
    if (hit > 0 && tr < depth + 1.0){
      vec3 P = uCam + d * tr;
      float cx = mod(P.x + 1000.0 * (L + gp), L + gp);
      if (cx < L){
        vec2 aa = vec2(fwidth(P.x), fwidth(P.z + P.y)) * 0.8 + 0.002;
        if (hit == 1){
          float edge = smoothstep(1.05, 1.45, abs(P.z));
          vec3 alb = uRRoof * (0.75 + 0.45 * fbm3(P.xz * vec2(0.25, 1.4)));
          float seam = 1.0 - smoothstep(0.015, 0.03 + aa.x, abs(fract(cx / 1.6) - 0.5) * 1.6 - 0.78);
          alb *= 1.0 - 0.35 * seam;
          float rib = 1.0 - smoothstep(0.02, 0.04 + aa.y, abs(abs(P.z) - 0.55));
          alb *= 1.0 + 0.25 * rib;
          float vent = step(abs(cx - L * 0.5), 0.7) * step(abs(P.z), 0.45);
          alb = mix(alb, uRRoof * 0.45, vent);
          // grime: soot along the middle, rust at the seams
          alb *= 1.0 - 0.25 * smoothstep(0.6, 0.0, abs(P.z)) * fbm3(P.xz * vec2(0.1, 2.0));
          vec3 nn = normalize(vec3(0.0, 1.0, -sign(P.z) * edge * 1.4));
          float sunK = clamp(dot(nn, uRSun.xyz), 0.0, 1.0);
          vec3 c = alb * (uRAmb * (0.6 - 0.25 * edge) + uRSunC * sunK * 0.55);
          // the low sun glinting along the roof toward it
          vec3 r = reflect(dn, nn);
          float gl = pow(max(dot(r, uRSun.xyz), 0.0), 60.0) * (0.6 + 0.4 * fbm3(P.xz * vec2(0.6, 4.0)));
          c += uRSunC * gl * 1.4;
          c += skyR(r) * 0.08;
          col = c;
        } else {
          float v = P.y + rail;
          vec3 alb = uRSide * (0.85 + 0.2 * fbm3(P.xy * vec2(0.3, 1.0)));
          float w = step(0.12, fract(cx / 2.2)) * step(fract(cx / 2.2), 0.82) * step(2.0, v) * step(v, 3.05);
          vec3 c = alb * (uRAmb * 0.55 + uRSunC * 0.12);
          c = mix(c, uRWin * (0.8 + 0.4 * hash12(vec2(floor(cx / 2.2), 3.0))), w);
          c *= mix(0.4, 1.0, smoothstep(0.9, 1.4, v));
          col = c;
        }
        depth = tr;
      } else {
        // the gap: the coupling and the dark under the cars
        float t2 = tr; vec3 P2 = uCam + d * t2;
        col = mix(col, vec3(0.02, 0.018, 0.02), step(abs(P2.z), 1.45) * 0.9);
      }
    }
  }
  // dusk haze over everything far
  return col;
}
`;

  LIB.registerSet('train-roof', {
    label: 'Train roof at dusk',
    about: 'The roof of a train at speed through open country at dusk: the low sun, hills sliding past at their own parallax, fields and telegraph poles streaking, the headwind in hair and cloth.',
    params: { speed: 26, rail: 4.2, carL: 20, gap: 1.1, sunAz: 0.55, sunElev: 0.07, seed: 3, wind: null,
      roofCol: '#4a2e2a', sideCol: '#6a2a24' },
    catalog: {
      set: {},
      establish: { x: -16, y: 3.2, z: -3.4, yaw: 1.42, F: 820, py: 380 },
      stage: { x: 0, z: 0, cam: { x: -6.5, y: 2.2, z: -2.6, yaw: 1.3, F: 1000, py: 360 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const sl = Math.hypot(Math.sin(set.sunAz), Math.tan(set.sunElev), Math.cos(set.sunAz));
      const sunW = [Math.sin(set.sunAz) / sl, Math.tan(set.sunElev) / sl, Math.cos(set.sunAz) / sl];
      const head = set.wind === null || set.wind === undefined ? set.speed * 0.35 : set.wind;
      const inst = {
        glsl: WORLD,
        ground: (x, z) => 0,
        wind: (t) => [-head * (0.85 + 0.15 * Math.sin(t * 7.3) * Math.sin(t * 2.1)), 0, 0.6 * Math.sin(t * 1.3)],
        shadow: { elev: 0.22, dir: [-1, 0, 0], alpha: 0.4, blur: 1.6, contactAlpha: 0.6, contactBlur: 1.4, color: '#120c18', taper: true },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sceneT = info.sceneT;
          /* the key light is the low sun, behind the action from every camera (rims on the figures) */
          const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), rx = Math.cos(camera.yaw), rz = -Math.sin(camera.yaw);
          const kd = [fx + rx * 0.25, 0.14, fz + rz * 0.25], kl = Math.hypot(kd[0], kd[1], kd[2]);
          const sunDir = [kd[0] / kl, kd[1] / kl, kd[2] / kl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const sunXY = [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          { const l = Math.hypot(sunDir[0], sunDir[2]) || 1; inst.shadow.dir = [-sunDir[0] / l, 0, -sunDir[2] / l]; }
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.14, sunVis: 1, sunK: 0.8, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 0.95, shaderTime: sceneT,
            windAt: (x, z, tt) => 0.9 };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.75 + 0.25 * Math.exp(-l / 700) };
          };
          st.hazeK = () => 0;
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: 0.02, uSunCol: lin(pal.sunC), uSunVis: 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uRSkyTop: lin(pal.skyTop), uRSkyMid: lin(pal.skyMid), uRSkyLow: lin(pal.skyLow), uRSunC: lin(pal.sunC), uRCloud: lin(pal.cloud), uRCloudD: lin(pal.cloudD),
            uRHillF: lin(pal.hillF), uRHillM: lin(pal.hillM), uRHillN: lin(pal.hillN), uRField: lin(pal.field), uRField2: lin(pal.field2), uRHedge: lin(pal.hedge),
            uRBallast: lin(pal.ballast), uRRoof: lin(SE.hex(set.roofCol || PAL.roof)), uRSide: lin(SE.hex(set.sideCol || PAL.side)), uRWin: lin(pal.win, 1.4), uRAmb: lin(pal.amb),
            uRGeo: [set.speed, set.rail, set.carL, set.gap], uRSun: [sunW[0], sunW[1], sunW[2], set.seed],
            uBloomThresh: 0.8, uRayLen: 0.6, uRayDecay: 0.95, uRayCol: lin('#ffb080', 0.25),
            uExposure: 1.0, uBloomK: 0.5, uSat: 1.05, uVignette: 0.42, uFlare: 0.2, uFlareCol: lin('#ffa070', 0.4),
            uShadowTint: [0.9, 0.86, 1.12], uHighTint: [1.06, 1.0, 0.92],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
