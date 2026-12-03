/* ============================================================================
   SET: subway-station  -  an underground platform; a train arrives in its own light and wind.
   ----------------------------------------------------------------------------
   The platform runs along x: the platform floor (y = 0) from the back wall at z = zNear to the
   edge at z = zEdge; the track bed (y = -bed) beyond it, to the far wall across the track at
   z = zFar; the ceiling at y = ceil with two fluorescent strips; square tiled pillars along the
   platform (z = pz, every pstep metres); the tunnel mouths at x = +-xEnd.
   Everything solid is in the world shader (so the pillars hide the train correctly): glazed
   tiles with soft grout, a coloured band, grime rising from the floor and streaking down,
   posters on the back wall, the station's name panels on the far wall, the strips' broken
   reflections in the glaze and the polished floor, the yellow safety strip, rails that gleam.
   The train (cars of lit windows, doors, a headlight, a destination board) is ray-cast too;
   it brakes to a stop at trainStop (its head; it comes in from +x heading -x). Its headlights
   and window light are effect lights (they light the figures, the floor and the walls), its
   push of air is the set's wind, and its glow, the windows and the name letters are painted
   in the emit and near layers.
   Parameters (scene spec: set: { name: 'subway-station', ... }):
     zNear, zEdge, zFar, bed, ceil, pz, pstep, xEnd   geometry (m)
     train: { stop: head x where it halts, tStop: scene time it halts, a: braking (m/s^2),
              cars, carL, col, stripe, doorsAt: scene time the doors open } or false
     name: the station name on the far wall's panels; band: the tile band colour
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    rim: '#f4e8c8', upper: '#5a6058', veil: '#10120e', amb: '#6a6e66', horizon: '#3a3c36', mist: '#4a4a44',
    smoke: '#5a5a54', smokeSun: '#d8d0b0', glow: '#f0e0b0', haze: '#2a2c28', low: '#2a2c28', sunG: '#e8dcb0', horizonSun: '#5a5444',
    tile: '#c8c2aa', band: '#2e6a54', grout: '#6a6658', floor: '#6a6a66', safety: '#c8a032', track: '#1e1c1a',
    ceilC: '#1c1e1c', lamp: '#fff4d8', ambW: '#8a8e84', train: '#a8aaa8', stripe: '#b8302a', winL: '#ffe4b0',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform vec3 uSTile, uSBand, uSGrout, uSFloor, uSSafety, uSTrack, uSCeil, uSLamp, uSAmbW, uSHaze, uSTrainC, uSStripe, uSWin;
uniform vec4 uSGeo;    // zNear, zEdge, zFar, bed depth
uniform vec4 uSGeo2;   // ceiling, pillar z, pillar step, pillar half size
uniform vec4 uSTr;     // train head x, train length, on, doors open (0..1)
uniform vec4 uSTr2;    // train centre z, car length, xEnd, seed

float sbox(vec2 p, vec2 lo, vec2 hi, vec2 aa){ vec2 a = smoothstep(lo - aa, lo + aa, p) * (1.0 - smoothstep(hi - aa, hi + aa, p)); return a.x * a.y; }
vec3 sFx(vec3 P3, vec3 n){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i]; if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;
    float lam = clamp(dot(n, d) * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * (0.2 + 0.8 * lam);
  }
  return s;
}
/* the strips' light on a point: two fluorescent lines along x under the ceiling */
float stripLight(vec3 P, vec3 n){
  float s = 0.0;
  for (int k = 0; k < 2; k++){
    float zs = k == 0 ? mix(uSGeo.x, uSGeo.y, 0.55) : mix(uSGeo.y, uSGeo.z, 0.5);
    vec3 d = vec3(0.0, uSGeo2.x - 0.15 - P.y, zs - P.z);
    float dd = dot(d.yz, d.yz) + 0.3;
    s += (0.35 + 0.65 * clamp(dot(n, normalize(d)), 0.0, 1.0)) * 4.0 / dd;
  }
  return s;
}
/* the strips seen in a glossy surface: where the reflected ray meets the ceiling */
float stripRefl(vec3 P, vec3 r, float wd){
  if (r.y <= 0.02) return 0.0;
  float t = (uSGeo2.x - 0.12 - P.y) / r.y;
  vec3 Q = P + r * t;
  float s = 0.0;
  for (int k = 0; k < 2; k++){
    float zs = k == 0 ? mix(uSGeo.x, uSGeo.y, 0.55) : mix(uSGeo.y, uSGeo.z, 0.5);
    float on = step(0.12, fract(Q.x / 3.6));   // gaps between the tubes
    s += exp(-pow((Q.z - zs) / wd, 2.0)) * mix(1.0, on, step(wd, 0.2));
  }
  return s / (1.0 + t * 0.15);
}
/* glazed tiles on a wall, painted [painter-lab]: u along the wall, v up. The tile grid is only hinted
   (pkGrid: joints that come and go, gone in the distance); broad warm and cool passes, a band with a
   brushed edge, a dark dado, grime rising from the floor and streaks running down. */
vec3 tiles(vec2 uv, vec2 aa, float side, out float glossN){
  vec2 id;
  float j = pkGridK(uv, vec2(0.3, 0.15), 0.5, 0.014, aa, side * 3.0 + uSTr2.w, side > 2.5 && side < 3.5 ? 0.12 : 0.26, id);
  float h = hash12(id + side * 31.0 + uSTr2.w);
  vec3 alb = uSTile * (0.95 + 0.05 * h);
  alb = pkPasses(alb, vec2(uv.x * 0.5, uv.y * 2.2) + side * 7.0, 0.05, side);
  // the band and the dado: brushed edges, not ruled lines
  float wob = (pkStroke(vec2(uv.x, side), vec2(0.9, 1.0), side) - 0.5) * 0.05;
  float band = smoothstep(1.32 - 0.01, 1.32 + 0.01, uv.y + wob) * (1.0 - smoothstep(1.62 - 0.01, 1.62 + 0.01, uv.y - wob));
  alb = mix(alb, pkPasses(uSBand * (0.9 + 0.1 * h), uv * 1.3, 0.14, side + 2.0), band);
  alb = mix(alb, uSTile * 0.6, 1.0 - smoothstep(0.17, 0.2, uv.y + wob));
  // the joints: darker only where the brush kept them
  alb = mix(alb, uSGrout, j * 0.12);
  if (side > 2.5 && side < 3.5) alb *= 0.78;   // the pillars: a darker glaze, so they stand as shapes
  // grime rising from the floor, streaks running down, a few stained tiles
  float g = pkGrime(uv, 1.2, 0.32, side * 5.0);
  alb *= 1.0 - 0.42 * g;
  // [painter-lab] soot from the trains on the upper wall over the track, in streaks
  if (side > 1.5 && side < 2.5) alb *= 1.0 - 0.45 * smoothstep(2.3, 3.8, uv.y) * (0.55 + 0.45 * pkStroke(uv, vec2(0.7, 2.5), 9.0));
  alb *= 1.0 - 0.18 * step(0.93, h) * (1.0 - band);
  glossN = (h - 0.5) * 0.06;
  return alb;
}
/* the train's side (facing the platform), painted: u along it from the head, v up from the rails */
vec3 trainSide(vec3 P, vec2 aa, out float isWin){
  isWin = 0.0;
  float u = P.x - uSTr.x, v = P.y + uSGeo.w;   // v: height above the rail head
  float car = floor(u / uSTr2.y), cu = u - car * uSTr2.y;
  vec3 alb = uSTrainC * (0.85 + 0.15 * fbm3(vec2(u * 0.4, v * 2.0)));
  alb *= 0.8 + 0.38 * pkStroke(vec2(u, v), vec2(0.45, 4.0), 4.0);   // [painter-lab] brushed steel: the platform's lights in vertical strokes
  // fluting: horizontal pressed lines in the stainless sides
  alb *= 0.92 + 0.08 * step(0.5, fract(v * 9.0)) * step(v, 1.6);
  // the stripe under the windows
  alb = mix(alb, uSStripe, sbox(vec2(cu, v), vec2(0.0, 1.55), vec2(uSTr2.y, 1.75), aa));
  // the gap between cars
  float gap = 1.0 - smoothstep(0.25, 0.35, min(cu, uSTr2.y - cu));
  alb = mix(alb, vec3(0.02), gap * step(v, 3.6));
  vec3 col = alb;
  // windows: lit interiors with seats and standing shapes
  float wx = fract(cu / 2.0);
  float win = sbox(vec2(wx, v), vec2(0.12, 1.95), vec2(0.88, 2.85), vec2(aa.x / 2.0, aa.y));
  // doors: at a quarter and three quarters of each car; their leaves slide apart when open
  vec3 inside = uSWin * (0.6 + 0.4 * smoothstep(1.9, 2.9, v));
  inside *= 0.5 + 0.5 * smoothstep(1.15, 2.1, v);   // [painter-lab] the car's floor in shadow, the light from the roof
  float rider = step(0.55, hash12(vec2(floor(cu / 0.7) + car * 13.0, 3.0))) * sbox(vec2(fract(cu / 0.7), v), vec2(0.3, 1.9), vec2(0.7, 2.75), aa / vec2(0.7, 1.0));
  inside = mix(inside, inside * 0.25, rider);
  for (int k = 0; k < 2; k++){
    float dc = uSTr2.y * (k == 0 ? 0.27 : 0.73);
    float open = uSTr.w * 0.62;
    float dl = sbox(vec2(cu, v), vec2(dc - 0.68 - open, 1.15), vec2(dc - open, 3.25), aa);
    float dr = sbox(vec2(cu, v), vec2(dc + open, 1.15), vec2(dc + 0.68 + open, 3.25), aa);
    float hole = sbox(vec2(cu, v), vec2(dc - 0.68, 1.15), vec2(dc + 0.68, 3.25), aa);
    win *= 1.0 - hole;
    col = mix(col, inside * 1.2, hole);
    vec3 leaf = uSTrainC * 0.62;
    float lw = sbox(vec2(cu, v), vec2(dc - 0.5 - open, 2.0), vec2(dc - 0.15 - open, 2.9), aa) + sbox(vec2(cu, v), vec2(dc + 0.15 + open, 2.0), vec2(dc + 0.5 + open, 2.9), aa);
    leaf = mix(leaf, inside, clamp(lw, 0.0, 1.0));
    col = mix(col, leaf, clamp(dl + dr, 0.0, 1.0) * (1.0 - smoothstep(dc - 0.68, dc - 0.66, cu) * (1.0 - smoothstep(dc + 0.66, dc + 0.68, cu))) + clamp(dl + dr, 0.0, 1.0) * 0.0);
    col = mix(col, leaf, clamp(dl + dr, 0.0, 1.0));
    isWin = max(isWin, hole * (1.0 - clamp(dl + dr, 0.0, 1.0)) + clamp(lw, 0.0, 1.0) * clamp(dl + dr, 0.0, 1.0));
  }
  col = mix(col, inside, win);
  isWin = max(isWin, win);
  // the roof edge catches the strips; the skirt under the floor is dark
  col = mix(col, col * 1.4 + uSLamp * 0.06, smoothstep(3.35, 3.5, v));
  col *= mix(0.35, 1.0, smoothstep(0.55, 0.95, v));
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 o = uCam;
  float tBest = 1e9; int hit = 0; vec3 n = vec3(0.0);
  // platform floor and track bed
  if (d.y < -1e-6){
    float t = o.y / -d.y; vec3 P = o + d * t;
    if (P.z <= uSGeo.y && t < tBest){ tBest = t; hit = 1; n = vec3(0.0, 1.0, 0.0); }
    float t2 = (o.y + uSGeo.w) / -d.y; vec3 P2 = o + d * t2;
    if (P2.z > uSGeo.y && t2 < tBest){ tBest = t2; hit = 2; n = vec3(0.0, 1.0, 0.0); }
  }
  // the platform's edge face (seen from the track side)
  if (abs(d.z) > 1e-5){
    float t = (uSGeo.y - o.z) / d.z; vec3 P = o + d * t;
    if (t > 0.0 && t < tBest && P.y < 0.0 && P.y > -uSGeo.w && d.z < 0.0){ tBest = t; hit = 3; n = vec3(0.0, 0.0, 1.0); }
  }
  // ceiling
  if (d.y > 1e-6){ float t = (uSGeo2.x - o.y) / d.y; if (t < tBest){ tBest = t; hit = 4; n = vec3(0.0, -1.0, 0.0); } }
  // back wall and far wall
  if (d.z < -1e-6){ float t = (uSGeo.x - o.z) / d.z; if (t < tBest){ tBest = t; hit = 5; n = vec3(0.0, 0.0, 1.0); } }
  if (d.z > 1e-6){ float t = (uSGeo.z - o.z) / d.z; if (t < tBest){ tBest = t; hit = 6; n = vec3(0.0, 0.0, -1.0); } }
  // end walls (with the tunnel mouths)
  if (abs(d.x) > 1e-6){ float xe = d.x > 0.0 ? uSTr2.z : -uSTr2.z; float t = (xe - o.x) / d.x; if (t > 0.0 && t < tBest){ tBest = t; hit = 7; n = vec3(-sign(d.x), 0.0, 0.0); } }
  // pillars: square tiled columns along the platform
  float ps = uSGeo2.z, ph = uSGeo2.w;
  for (int i = -9; i <= 9; i++){
    float px = (floor(o.x / ps) + float(i)) * ps + ps * 0.5;
    vec3 lo = vec3(px - ph, 0.0, uSGeo2.y - ph), hi = vec3(px + ph, uSGeo2.x, uSGeo2.y + ph);
    vec3 inv = 1.0 / d;
    vec3 t0 = (lo - o) * inv, t1 = (hi - o) * inv;
    vec3 tmin = min(t0, t1), tmax = max(t0, t1);
    float tn = max(max(tmin.x, tmin.y), tmin.z), tf = min(min(tmax.x, tmax.y), tmax.z);
    if (tf > max(tn, 0.0) && tn > 0.0 && tn < tBest){
      tBest = tn; hit = 8;
      n = tn == tmin.x ? vec3(-sign(d.x), 0.0, 0.0) : (tn == tmin.z ? vec3(0.0, 0.0, -sign(d.z)) : vec3(0.0, -sign(d.y), 0.0));
    }
  }
  // the train: a box over the track from its head to its tail
  if (uSTr.z > 0.5){
    vec3 lo = vec3(uSTr.x, -uSGeo.w + 0.25, uSTr2.x - 1.45), hi = vec3(uSTr.x + uSTr.y, -uSGeo.w + 3.6, uSTr2.x + 1.45);
    vec3 inv = 1.0 / d;
    vec3 t0 = (lo - o) * inv, t1 = (hi - o) * inv;
    vec3 tmin = min(t0, t1), tmax = max(t0, t1);
    float tn = max(max(tmin.x, tmin.y), tmin.z), tf = min(min(tmax.x, tmax.y), tmax.z);
    if (tf > max(tn, 0.0) && tn > 0.0 && tn < tBest){
      tBest = tn; hit = 9;
      n = tn == tmin.x ? vec3(-sign(d.x), 0.0, 0.0) : (tn == tmin.z ? vec3(0.0, 0.0, -sign(d.z)) : vec3(0.0, -sign(d.y), 0.0));
    }
  }
  vec3 P = o + d * tBest;
  vec2 aa = clamp(vec2(fwidth(P.x) + fwidth(P.z), fwidth(P.y) + fwidth(P.z)) * 0.6, vec2(0.002), vec2(2.0));
  vec3 col = vec3(0.0);
  float lenD = length(d);
  float gloss = 0.0;
  vec3 light = uSAmbW * (0.2 + 0.24 * stripLight(P, n));
  if (abs(n.y) < 0.5) light *= mix(1.0, 0.6, smoothstep(2.4, 4.2, P.y));   // [painter-lab] the upper walls sink into the dark
  if (abs(n.z) > 0.5 && (hit == 5 || hit == 6)){
    // [painter-lab] each tube fitting throws a scallop of light down the wall: a rhythm of pools, not an even wash
    float cxw = (floor(P.x / 3.6) + 0.5) * 3.6;
    float sc = pkPool(vec2(P.x, P.y), vec2(cxw, uSGeo2.x - 0.3), vec2(1.7, 2.6), 0.3, floor(P.x / 3.6) + float(hit));
    light *= 0.72 + 0.5 * pkSteps(sc, 3.0, 0.0, 0.3);
    if (hit == 6) light *= 0.72;   // [painter-lab] the wall across the track recedes: a step darker than the platform side
  }
  // [painter-lab] painted values: the strips' falloff in a few steps with brushed edges, not a smooth gradient
  vec2 qs = abs(n.y) > 0.5 ? P.xz : vec2(P.x + P.z, P.y);
  light = pkStepsC(light, 5.0, (pkStroke(qs, vec2(2.6, 0.22), 3.0) - 0.5) * 0.3, 0.2, 0.6);
  light += sFx(P, n) * 1.2;
  if (hit == 1){
    // the platform: terrazzo, the yellow safety strip, the white edge
    vec3 alb = uSFloor * (0.85 + 0.25 * fbm3(P.xz * vec2(0.6, 0.9)));
    alb = pkPasses(alb, P.xz * vec2(0.3, 2.4), 0.07, 2.0);   // [painter-lab] brush passes along the platform
    float de = uSGeo.y - P.z;
    float swob = (pkStroke(P.xz, vec2(0.8, 0.2), 6.0) - 0.5) * 0.06;
    alb = mix(alb, uSSafety * (0.75 + 0.35 * pkStroke(P.xz, vec2(0.5, 0.08), 8.0)), sbox(vec2(de + swob, 0.5), vec2(0.18, 0.0), vec2(0.72, 1.0), vec2(aa.y + 0.01, 0.1)) * (1.0 - 0.35 * smoothstep(0.6, 0.8, vnoise(P.xz * vec2(1.3, 4.0)))));
    alb = mix(alb, vec3(0.78, 0.76, 0.7), 1.0 - smoothstep(0.06, 0.08 + aa.y, de));
    alb *= 1.0 - 0.3 * smoothstep(0.6, 0.85, fbm3(P.xz * vec2(0.25, 1.1) + 9.0));   // scuffed lanes
    col = alb * light;
    // [painter-lab] a pool of light under each tube, in two painted values with a brushed edge
    {
      float zs = mix(uSGeo.x, uSGeo.y, 0.55), cx = (floor(P.x / 3.6) + 0.5) * 3.6;
      float pool = pkPool(P.xz, vec2(cx, zs), vec2(2.0, 2.2), 0.12, floor(P.x / 3.6));
      col += alb * uSLamp * pkSteps(pool, 2.0, 0.0, 0.5) * 0.26;
    }
    vec3 r = reflect(dn, vec3(0.0, 1.0, 0.0));
    col += uSLamp * stripRefl(P, r, 0.7) * 0.07;
    // [painter-lab] the train's windows: patches of their light thrown on the platform, and their reflections
    // in the polished floor as soft vertical strokes
    if (uSTr.z > 0.5){
      float zs = uSTr2.x - 1.45, dz = max(zs - P.z, 0.0);
      float u = P.x - uSTr.x + dz * 0.25;
      float inT = smoothstep(-0.3, 0.3, u) * (1.0 - smoothstep(uSTr.y - 0.3, uSTr.y + 0.3, u));
      float cu = mod(u, uSTr2.y);
      float soft = 0.04 + dz * 0.12;
      float winP = smoothstep(0.12 - soft, 0.12 + soft, fract(cu / 2.0)) * (1.0 - smoothstep(0.88 - soft, 0.88 + soft, fract(cu / 2.0)));
      float doorP = 0.0;
      for (int k = 0; k < 2; k++){ float dc = uSTr2.y * (k == 0 ? 0.27 : 0.73), op = uSTr.w * 0.62; doorP += (1.0 - smoothstep(op - soft, op + soft, abs(cu - dc))) * step(0.05, op); }
      float wob = 0.75 + 0.5 * pkStroke(P.xz, vec2(0.6, 0.25), 11.0);
      col += alb * uSWin * (winP * 1.3 + doorP * 3.0 + 0.25) * exp(-dz / 1.8) * inT * wob * step(P.z, zs);
      if (r.z > 0.02){
        float tt = (zs - P.z) / r.z; vec3 Q = P + r * tt;
        float uq = Q.x - uSTr.x, cq = mod(uq, uSTr2.y);
        float vq = Q.y + uSGeo.w;
        float inQ = step(0.0, uq) * step(uq, uSTr.y);
        float bl = 0.06 + tt * 0.05;
        float wq = smoothstep(0.12 - bl, 0.12 + bl, fract(cq / 2.0)) * (1.0 - smoothstep(0.88 - bl, 0.88 + bl, fract(cq / 2.0)));
        float band = smoothstep(1.95 - bl * 3.0, 1.95 + bl * 3.0, vq) * (1.0 - smoothstep(2.85 - bl * 3.0, 2.85 + bl * 3.0, vq));
        col += uSWin * wq * band * inQ * 0.3 * (0.6 + 0.8 * pkStroke(P.xz, vec2(0.08, 0.9), 13.0)) * exp(-tt * 0.25);
      }
    }
    vec4 mc = textureLod(uRefl, dirToUV(r), 3.0);
    if (mc.a > 1e-4) col = mix(col, s2l(mc.rgb / mc.a), mc.a * 0.22);
    col = pkFg(col, tBest * lenD, 1.5, 6.5, vec3(0.8, 0.9, 1.12), 0.55);   // [painter-lab] the foreground in cool shade
    depth = tBest;
  } else if (hit == 2){
    // the track bed: dark ballast, sleepers, two rails that gleam and the shrouded third rail
    vec3 alb = uSTrack * (0.7 + 0.6 * vnoise(P.xz * 14.0));
    float sl = step(0.62, fract(P.x / 0.65));
    alb = mix(alb, uSTrack * 1.8, sl * 0.6);
    col = alb * light * 0.8;
    for (int k = 0; k < 2; k++){
      float zr = uSTr2.x + (k == 0 ? -0.72 : 0.72);
      float rl = 1.0 - smoothstep(0.03, 0.03 + aa.y, abs(P.z - zr));
      col = mix(col, uSLamp * 0.25 * (0.5 + stripLight(P, vec3(0.0, 1.0, 0.0)) * 0.2) + sFx(P, vec3(0.0, 1.0, 0.0)) * 0.8, rl);
    }
    col *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.6, P.z - uSGeo.y));   // under the platform's lip
    depth = tBest;
  } else if (hit == 3){
    col = uSTrack * 1.5 * light * (0.6 + 0.4 * smoothstep(-uSGeo.w, 0.0, P.y));
    depth = tBest;
  } else if (hit == 4){
    // the ceiling: dark, the tube fittings, the tubes themselves
    vec3 alb = uSCeil * (0.8 + 0.4 * fbm3(P.xz * 0.5));
    float bm = sbox(vec2(fract(P.x / 3.6) * 3.6, 0.5), vec2(1.55, 0.0), vec2(2.05, 1.0), vec2(aa.x, 0.1));
    alb = mix(alb, uSCeil * 2.4, bm);
    // [painter-lab] cross beams over the pillar lines, a lit lower lip
    float bxd = abs(fract(P.x / uSGeo2.z) - 0.5) * uSGeo2.z;
    alb = mix(alb, uSCeil * 0.45, 1.0 - smoothstep(0.22, 0.22 + aa.x, bxd));
    alb = mix(alb, uSCeil * 3.2, (1.0 - smoothstep(0.0, 0.03 + aa.x, abs(bxd - 0.22))) * 0.7);
    float glowC = 0.0;
    for (int k = 0; k < 2; k++){ float zs = k == 0 ? mix(uSGeo.x, uSGeo.y, 0.55) : mix(uSGeo.y, uSGeo.z, 0.5); glowC += exp(-abs(P.z - zs) * 0.9); }
    col = alb * (uSAmbW * (0.45 + 0.9 * glowC) + sFx(P, n) * 0.6);
    for (int k = 0; k < 2; k++){
      float zs = k == 0 ? mix(uSGeo.x, uSGeo.y, 0.55) : mix(uSGeo.y, uSGeo.z, 0.5);
      float fit = sbox(vec2(P.z - zs, 0.5), vec2(-0.16, 0.0), vec2(0.16, 1.0), vec2(aa.y, 0.1));
      float tube = sbox(vec2(P.z - zs, fract(P.x / 3.6)), vec2(-0.05, 0.12), vec2(0.05, 1.0), vec2(aa.y, aa.x / 3.6));
      col = mix(col, uSCeil * 2.2 * uSAmbW, fit);
      col = mix(col, uSLamp * 3.2, tube);
    }
    depth = tBest;
  } else if (hit == 5 || hit == 6 || hit == 7 || hit == 8){
    vec2 uv; float side;
    if (hit == 7 || (hit == 8 && abs(n.x) > 0.5)){ uv = vec2(P.z, P.y); side = 7.0; }
    else { uv = vec2(P.x, P.y); side = hit == 5 ? 1.0 : (hit == 6 ? 2.0 : 3.0); }
    vec3 alb = tiles(uv, aa, side, gloss);
    if (hit == 5){
      // posters between the pillars on the back wall
      float pc = fract((P.x + 1.75) / uSGeo2.z) * uSGeo2.z;
      float ph2 = hash12(vec2(floor((P.x + 1.75) / uSGeo2.z), 8.0));
      float frame = sbox(vec2(pc, P.y), vec2(2.0, 0.85), vec2(4.6, 2.6), aa);
      float img = sbox(vec2(pc, P.y), vec2(2.1, 0.95), vec2(4.5, 2.5), aa);
      vec3 pcol = mix(vec3(0.55, 0.18, 0.12), vec3(0.12, 0.25, 0.45), step(0.5, ph2));
      pcol = mix(pcol, vec3(0.75, 0.68, 0.5), step(0.62, fract(P.y * 0.9 + ph2)) * 0.6);
      alb = mix(alb, vec3(0.05), frame);
      alb = mix(alb, pcol * (0.7 + 0.4 * fbm3(P.xy * 2.0)), img);
    }
    if (hit == 6){
      // the name panels on the far wall: dark enamel with a light border
      float pc = fract(P.x / 14.0) * 14.0;
      float pan = sbox(vec2(pc, P.y), vec2(3.0, 1.9), vec2(11.0, 2.75), aa);
      float brd = pan - sbox(vec2(pc, P.y), vec2(3.08, 1.98), vec2(10.92, 2.67), aa);
      alb = mix(alb, uSBand * 0.35, pan);
      alb = mix(alb, vec3(0.8, 0.78, 0.7), brd * 0.8);
    }
    if (hit == 7){
      // the tunnel mouth over the track: a black arch
      float zc = uSTr2.x;
      vec2 q = vec2(P.z - zc, P.y + uSGeo.w);
      float arch = (step(abs(q.x), 2.1) * step(q.y, 3.4)) + step(length(q - vec2(0.0, 3.4)), 2.1);
      alb = mix(alb, vec3(0.005), clamp(arch, 0.0, 1.0) * step(uSGeo.y, P.z));
    }
    col = alb * light;
    if (hit == 8){
      // [painter-lab] the pillar's rounded corners catch the strips: a broken bright stroke down each edge
      float pxc = floor(P.x / uSGeo2.z) * uSGeo2.z + uSGeo2.z * 0.5;
      float u = abs(n.x) > 0.5 ? P.z - uSGeo2.y : P.x - pxc;
      float e = uSGeo2.w - abs(u);
      float edge = (1.0 - smoothstep(0.0, 0.035 + aa.x, e)) * (0.45 + 0.55 * smoothstep(0.3, 0.65, vnoise(vec2(P.y * 2.6, pxc + sign(u) * 3.0))));
      col += uSLamp * 0.16 * edge * smoothstep(0.2, 1.4, P.y) * clamp(stripLight(P, n) * 0.25, 0.3, 1.0);
      col *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.5, P.y));   // the dark foot where the floor meets it
    }
    // the glaze: the strips' broken reflections
    vec3 nn = normalize(n + vec3(gloss, gloss * 0.6, gloss));
    vec3 r = reflect(dn, nn);
    col += uSLamp * stripRefl(P, r, 0.16) * 0.2;
    depth = tBest;
  } else if (hit == 9){
    float isWin = 0.0;
    if (abs(n.z) > 0.5){
      col = trainSide(P, aa, isWin);
      vec3 lit = uSAmbW * (0.45 + 0.25 * stripLight(P, n)) + sFx(P, n) * 0.8;
      col = col * mix(lit, vec3(1.0), isWin);
      vec3 r = reflect(dn, n);
      col += uSLamp * stripRefl(P, r, 0.12) * 0.25 * (1.0 - isWin);
    } else if (abs(n.x) > 0.5){
      // the cab end: the driver's window, the destination board, headlights
      vec2 q = vec2(P.z - uSTr2.x, P.y + uSGeo.w);
      vec3 alb = uSTrainC * 0.8;
      alb = mix(alb, uSStripe, sbox(q, vec2(-1.5, 1.55), vec2(1.5, 1.75), aa));
      float w = sbox(q, vec2(-1.2, 1.95), vec2(1.2, 2.85), aa);
      float dest = sbox(q, vec2(-0.9, 3.0), vec2(0.9, 3.35), aa);
      col = alb * (uSAmbW * 0.5 + sFx(P, n) * 0.5);
      col = mix(col, vec3(0.04, 0.05, 0.06) + uSLamp * stripRefl(P, reflect(dn, n), 0.12) * 0.3, w);
      col = mix(col, vec3(2.2, 1.4, 0.3), dest);
      float hl = smoothstep(0.24, 0.16, length(q - vec2(-0.95, 1.15))) + smoothstep(0.24, 0.16, length(q - vec2(0.95, 1.15)));
      col = mix(col, vec3(6.0, 5.6, 4.6), clamp(hl, 0.0, 1.0));
    } else {
      col = uSTrainC * 0.5 * uSAmbW;
    }
    depth = tBest;
  }
  float dist = tBest * lenD;
  // [painter-lab] the air: dust lit by the tubes, thicker with distance (warm-green near the light, dark between)
  vec3 hazeL = uSHaze * 0.7 + uSLamp * 0.035 * (0.6 + 0.4 * pkStroke(vec2(dc.x * 3.0, dc.y * 9.0), vec2(1.0, 0.3), 2.0));
  col = mix(col, hazeL, 1.0 - exp(-dist * 0.02));
  return col;
}
`;

  /* the train's head x at scene time t: braking at a to a stop at tStop (then waiting) */
  function trainX(T, t) { const dt = Math.max(0, T.tStop - t); return T.stop + 0.5 * T.a * dt * dt; }

  /* the train's lights and push of air, and the platform signs (effects the set brings) */
  function trainFx(T, G) {
    const FXo = window.FX, P = FXo.P;
    const head = FXo.lin('#fff0d0', 4.0), winC = FXo.lin('#ffdca0', 0.9);
    return {
      kind: 'subway-train',
      lights(t, C, out) {
        const x = trainX(T, t);
        out.push({ p: [x - 0.6, -G.bed + 1.3, G.zt], c: head, r: 9 });
        for (let k = 0; k < T.cars; k++) out.push({ p: [x + T.carL * (k + 0.5), -G.bed + 2.4, G.zt - 1.7], c: winC, r: 6.5 });
      },
      items(t, C, out) {
        const cam = C.cam, x = trainX(T, t);
        const q = cam.toCam(x, 0, G.zt);
        out.push({
          d: Math.max(q[2], 0.6), layer: 'near',
          draw() {},
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            // headlights: their glare toward the platform (only from in front of the train)
            const vx = cam.x - x, vz = cam.z - G.zt, vl = Math.hypot(vx, vz) || 1;
            const facing = clamp((-vx / vl - 0.5) / 0.5, 0, 1);
            if (facing > 0.01) for (const dz of [-0.95, 0.95]) {
              const p = cam.pk(x - 0.05, -G.bed + 1.15, G.zt + dz); if (p[2] < 0.5) continue;
              P.glow(ctx, p[0], p[1], Math.max(8, 1.6 * p[3]), [1, 0.95, 0.82], 0.75 * facing, 0.2);
              P.glow(ctx, p[0], p[1], Math.max(14, 5 * p[3]), [1, 0.9, 0.7], 0.12 * facing, 0.3);
            }
            // the window band's glow on the near side
            const n = Math.round(T.cars * T.carL / 2);
            for (let i = 0; i < n; i++) {
              const xx = x + 1 + i * 2, p = cam.pk(xx, -G.bed + 2.4, G.zt - 1.46);
              if (p[2] < 0.6 || p[0] < -100 || p[0] > cam.W + 100) continue;
              P.glow(ctx, p[0], p[1], Math.max(3, 0.9 * p[3]), [1, 0.86, 0.6], 0.07, 0.3);
            }
          },
        });
      },
    };
  }

  /* hanging platform signs: dark boxes with lit lettering (near layer, depth-sorted with the figures) */
  function signFx(sg, G) {
    const FXo = window.FX, P = FXo.P;
    const FONT = '"Bahnschrift", "Arial Narrow", Arial, sans-serif';
    return {
      kind: 'subway-sign',
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const q = cam.toCam(sg.x, G.ceil - 0.6, sg.z);
        if (q[2] < 0.8) return;
        const w = sg.w || 1.8, h = 0.42, y0 = G.ceil - 0.55;
        const corners = (mirror) => [[sg.x - w / 2, y0], [sg.x + w / 2, y0], [sg.x + w / 2, y0 - h], [sg.x - w / 2, y0 - h]].map((c) => cam.pk(c[0], c[1], sg.z, mirror));
        out.push({
          d: q[2], layer: 'near',
          draw(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const c = corners(false); if (c.some((p) => p[2] < 0.5)) return;
            const top = cam.pk(sg.x, G.ceil, sg.z);
            ctx.strokeStyle = css(st.shade('#2a2a28', 0.8)); ctx.lineWidth = Math.max(1, 0.03 * top[3]);
            for (const s of [-0.35, 0.35]) { const a = cam.pk(sg.x + s * w, G.ceil, sg.z), b = cam.pk(sg.x + s * w, y0, sg.z); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
            ctx.fillStyle = css(st.shade('#1a1c1a', 0.9));
            ctx.beginPath(); c.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
            ctx.strokeStyle = css(st.pal.rim, 0.5); ctx.lineWidth = Math.max(0.7, 0.012 * c[0][3]);
            ctx.beginPath(); ctx.moveTo(c[0][0], c[0][1]); ctx.lineTo(c[1][0], c[1][1]); ctx.stroke();
            const sx = (c[1][0] - c[0][0]) / 100, sy = (c[1][1] - c[0][1]) / 100, ux = (c[3][0] - c[0][0]) / 100, uy = (c[3][1] - c[0][1]) / 100;
            if (Math.hypot(sx, sy) < 0.05) return;
            ctx.setTransform(sx, sy, ux, uy, c[0][0], c[0][1]);
            ctx.fillStyle = sg.col || '#f2e6c0'; ctx.font = `600 ${(56).toFixed(0)}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.save(); ctx.translate(50, 54); ctx.scale(Math.min(1, 92 / Math.max(1, ctx.measureText(sg.text).width)), 1); ctx.fillText(sg.text, 0, 0); ctx.restore();
            if (sg.arrow) { ctx.fillStyle = sg.arrowCol || '#e8b030'; ctx.beginPath(); const ax = sg.arrow > 0 ? 92 : 8, d = sg.arrow > 0 ? 1 : -1; ctx.moveTo(ax, 50); ctx.lineTo(ax - d * 6, 30); ctx.lineTo(ax - d * 6, 70); ctx.closePath(); ctx.fill(); }
            ctx.setTransform(1, 0, 0, 1, 0, 0);
          },
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const p = cam.pk(sg.x, y0 - h / 2, sg.z); if (p[2] < 0.6) return;
            P.glowE(ctx, p[0], p[1], 0.65 * w * p[3], 0.18 * p[3], 0, [1, 0.92, 0.7], 0.12);
          },
        });
      },
    };
  }

  /* the station name painted on the far wall's panels, letter by letter, hidden where the train covers it */
  function nameFx(name, G, T) {
    const FONT = '"Bahnschrift", "Arial Narrow", Arial, sans-serif';
    return {
      kind: 'subway-name',
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const x0 = trainX(T, t), x1 = x0 + T.cars * T.carL;
        const nL = name.length, lw = 0.62, lh = 0.62, yC = 2.32;
        for (let pnl = -6; pnl <= 6; pnl++) {
          const xc = pnl * 14 + 7, q = cam.toCam(xc, yC, G.zFar);
          if (q[2] < 1 || Math.abs(q[0]) > q[2] * 0.8 + 6) continue;
          out.push({
            d: q[2] + 50, layer: 'near',
            draw(ctx) {
              ctx.fillStyle = css(mix(st.shade('#f2ead2', 1.9), [0.95, 0.92, 0.82], 0.35));
              ctx.font = `700 92px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              for (let i = 0; i < nL; i++) {
                const xs = xc + (i - (nL - 1) / 2) * lw;
                // hidden behind the train?
                if (T.on && cam.z < G.zt - 1.45) {
                  const f = (G.zt - 1.45 - cam.z) / (G.zFar - cam.z), xa = cam.x + (xs - cam.x) * f, ya = cam.y + (yC - cam.y) * f;
                  if (xa > x0 - 0.3 && xa < x1 + 0.3 && ya < -G.bed + 3.6 && ya > -G.bed + 0.25) continue;
                }
                const O = cam.pk(xs - lw / 2, yC + lh / 2, G.zFar), U = cam.pk(xs + lw / 2, yC + lh / 2, G.zFar), V = cam.pk(xs - lw / 2, yC - lh / 2, G.zFar);
                if (O[2] < 0.8 || U[0] - O[0] < 1) continue;
                ctx.setTransform((U[0] - O[0]) / 100, (U[1] - O[1]) / 100, (V[0] - O[0]) / 100, (V[1] - O[1]) / 100, O[0], O[1]);
                ctx.fillText(name[i], 50, 54);
              }
              ctx.setTransform(1, 0, 0, 1, 0, 0);
            },
          });
        }
      },
    };
  }

  /* a bench against the back wall (near layer) */
  function drawBench(ctx, cam, st, x, z) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const P = (a, y, b) => cam.pk(x + a, y, z + b);
    const seatC = css(st.shade('#7a5232', 1.2)), legC = css(st.shade('#2a2a2a', 1)), rimC = css(st.pal.rim, 0.45);
    const q = [P(-1.0, 0.46, -0.2), P(1.0, 0.46, -0.2), P(1.0, 0.46, 0.22), P(-1.0, 0.46, 0.22)];
    if (q.some((p) => p[2] < 0.5)) return;
    ctx.strokeStyle = legC; ctx.lineWidth = Math.max(1, 0.05 * q[0][3]);
    for (const a of [-0.85, 0.85]) for (const b of [-0.15, 0.18]) { const u = P(a, 0, b), v = P(a, 0.46, b); ctx.beginPath(); ctx.moveTo(u[0], u[1]); ctx.lineTo(v[0], v[1]); ctx.stroke(); }
    ctx.fillStyle = seatC; ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    const bk = [P(-1.0, 0.55, -0.26), P(1.0, 0.55, -0.26), P(1.0, 0.95, -0.3), P(-1.0, 0.95, -0.3)];
    ctx.fillStyle = css(st.shade('#6a4428', 1.1)); ctx.beginPath(); bk.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.6, 0.015 * q[0][3]);
    ctx.beginPath(); ctx.moveTo(bk[3][0], bk[3][1]); ctx.lineTo(bk[2][0], bk[2][1]); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(q[3][0], q[3][1]); ctx.lineTo(q[2][0], q[2][1]); ctx.stroke();
  }

  LIB.registerSet('subway-station', {
    deps: { sets: ['_paint'] },   // [painter-lab] the painter kit
    label: 'Subway station',
    about: 'An underground platform: glazed tile walls with a coloured band, tiled pillars, posters, hanging signs, benches, fluorescent strips; a train brakes in out of the tunnel in its own light and wind and opens its doors.',
    params: { zNear: -4.6, zEdge: 2.8, zFar: 8.6, bed: 1.15, ceil: 4.2, pz: 0.6, pstep: 7.0, xEnd: 74, seed: 1, station: 'HALVERN STREET', gap: 0.1,
      band: '#2e6a54', benches: [-7, 7, 21], signs: [{ x: -3.5, z: 1.6, text: 'WAY OUT', arrow: -1 }, { x: 17.5, z: 1.6, text: 'TRAINS TO RIVERSIDE', w: 2.4 }],
      train: { stop: -26, tStop: 4.4, a: 3.2, cars: 3, carL: 16, doorsAt: 4.9, col: '#a8aaa8', stripe: '#b8302a' } },
    catalog: {
      set: {},
      establish: { x: -12, y: 1.65, z: -1.6, yaw: 1.42, F: 760, py: 380 },
      stage: { x: -3, z: 0.0, cam: { x: -9.5, y: 1.6, z: -2.6, yaw: 1.3, F: 1000, py: 360 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const T = Object.assign({ stop: -26, tStop: 4.4, a: 3.2, cars: 3, carL: 16, doorsAt: 4.9 }, set.train || {});
      T.on = set.train !== false;
      // [painter-lab] the train runs 'gap' metres off the platform edge (so people can step in); gap: null = the old mid-track line
      const G = { zNear: set.zNear, zEdge: set.zEdge, zFar: set.zFar, bed: set.bed, ceil: set.ceil,
        zt: set.gap === null || set.gap === undefined ? (set.zEdge + set.zFar) / 2 : set.zEdge + set.gap + 1.45 };
      const PK = LIB.set('_paint');
      const effects = [];
      if (window.FX) {
        if (T.on) effects.push(trainFx(T, G));
        for (const sg of set.signs || []) effects.push(signFx(sg, G));
        if (set.station) effects.push(nameFx(set.station, G, T));
      }
      const inst = {
        glsl: PK.glsl + WORLD,
        ground: () => 0,
        effects,
        near(add, st, cam) {
          for (const bx of set.benches || []) add(bx, set.zNear + 0.55, (ctx) => drawBench(ctx, cam, st, bx, set.zNear + 0.55), 1.5);
          /* [painter-lab] boarding: around each open door, the train's side is an occluder at its own depth, so a
             figure that steps in past the side is hidden by the car's wall and seen only through the doorway */
          if (T.on && cam.z < G.zt - 1.45) {
            const t = st.sceneT, x0 = trainX(T, t), open = smooth(T.doorsAt, T.doorsAt + 1.2, t) * 0.62;
            if (open > 0.02) {
              const zs = G.zt - 1.45, yTop = -G.bed + 3.6, yDoor = 2.1;
              for (let k = 0; k < T.cars; k++) for (const f of [0.27, 0.73]) {
                const dc = x0 + T.carL * (k + f);
                const pk = (x, y) => cam.pk(x, y, zs);
                const poly = [pk(dc - 1.6, 0), pk(dc + 1.6, 0), pk(dc + 1.6, yTop), pk(dc - 1.6, yTop)];
                if (poly.some((q) => q[2] < 0.4)) continue;
                const hole = [pk(dc - open, 0), pk(dc + open, 0), pk(dc + open, yDoor), pk(dc - open, yDoor)];
                add.at(cam.depthXZ(dc, zs), (ctx) => PK.occlude(ctx, poly, [hole]));
              }
            }
          }
        },
        /* the train's push of air: a gust along the platform as it brakes in */
        wind: (t) => {
          const v = T.on ? T.a * Math.max(0, T.tStop - t) : 0;
          const g = clamp(v / 12, 0, 1) * smooth(-1, 1.5, t);
          return [-0.4 - 3.2 * g, 0, 0.2 + 0.6 * g];
        },
        shadow: { elev: 0.9, dir: [0, 0, -1], alpha: 0.32, blur: 3.0, contactAlpha: 0.65, contactBlur: 1.6, color: '#0a0b09' },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sceneT = info.sceneT;
          const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), rx = Math.cos(camera.yaw), rz = -Math.sin(camera.yaw);
          const kd = [fx + rx * 0.2, 0.75, fz + rz * 0.2], kl = Math.hypot(kd[0], kd[1], kd[2]);
          const sunDir = [kd[0] / kl, kd[1] / kl, kd[2] / kl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const sunXY = [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          { const l = Math.hypot(sunDir[0], sunDir[2]) || 1; inst.shadow.dir = [-sunDir[0] / l, 0, -sunDir[2] / l]; }
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.8, sunVis: 0, sunK: 0.3, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 0.62, shaderTime: sceneT,
            windAt: (x, z, tt) => { const w = inst.wind(tt); return Math.hypot(w[0], w[2]) * 0.3; } };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.75 + 0.25 * Math.exp(-l / 700) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z), 0) * 0.012);
          st.hazeColXZ = () => pal.haze;
          const tx = trainX(T, sceneT), doors = T.on ? smooth(T.doorsAt, T.doorsAt + 1.2, sceneT) : 0;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: 0.01, uSunCol: [0, 0, 0], uSunVis: 0,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSTile: lin(pal.tile), uSBand: lin(SE.hex(set.band || PAL.band)), uSGrout: lin(pal.grout), uSFloor: lin(pal.floor), uSSafety: lin(pal.safety),
            uSTrack: lin(pal.track), uSCeil: lin(pal.ceilC), uSLamp: lin(pal.lamp), uSAmbW: lin(pal.ambW), uSHaze: lin(pal.haze),
            uSTrainC: lin(SE.hex(T.col || PAL.train)), uSStripe: lin(SE.hex(T.stripe || PAL.stripe)), uSWin: lin(pal.winL, 1.6),
            uSGeo: [set.zNear, set.zEdge, set.zFar, set.bed], uSGeo2: [set.ceil, set.pz, set.pstep, 0.3],
            uSTr: [tx, T.cars * T.carL, T.on ? 1 : 0, doors], uSTr2: [G.zt, T.carL, set.xEnd, set.seed],
            uBloomThresh: 0.85, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: [0, 0, 0],
            uExposure: 1.0, uBloomK: 0.45, uSat: 1.0, uVignette: 0.46, uFlare: 0, uFlareCol: [0, 0, 0],
            uShadowTint: [0.9, 0.95, 1.05], uHighTint: [1.04, 1.02, 0.95],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
