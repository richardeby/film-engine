/* ============================================================================
   SET: neon-street  -  a city street at night in the rain.
   ----------------------------------------------------------------------------
   The street runs along x. Two rows of building fronts face each other across
   it: the far row at z = zf, the near row at z = zn (behind the camera in an
   across-the-street shot, on the right when the camera looks down the street).
   World shader: a low cloud deck lit from below by the city, a skyline of far
   towers with lit windows, the building fronts (painted walls, floors of
   windows, lit and dark, blinds and curtains, shop windows, doors, fascias,
   shutters), a wet road and sidewalks (lane marks, curbs, gutters, slabs, a
   manhole, puddles with rain rings) that mirror the fronts, the sky, the signs
   and anything in the mirror layer, and rain haze with the signs' light
   scattered in it.
   The neon signs and the street lamps are effects the set brings (set.effects):
   each lights the figures, the car, the walls and the wet ground, paints its
   panel and tubes in the gouache layer, glows in the emit layer (so it blooms),
   is mirrored in the wet street, and lights the rain falling near it.
   Parameters (scene spec: set: { name: 'neon-street', ... }):
     zf, zn          far and near building fronts (z, metres)
     curbF, curbN    the far and near curbs (the road runs between them)
     bw              typical building width (m); seed: the street's variation
     lit             fraction of upper windows lit (0..1)
     shop            shop-window brightness
     haze            rain haze density (1/m)
     hole            [x, z] of a manhole, with steam rising from it (steam: false, or {col, alpha, rate, life, rise, wind})
     signs           the sign list (see DEFAULT_SIGNS); lamps: the street lamp list
   Use FX.make('rain', { grade: false, ... }) on this set: the street is already graded
   for a wet night, and the rain's overcast grade would grey the neon.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    // figures and effects
    rim: '#ffb2c6', upper: '#3c3c66', veil: '#120f1e', amb: '#5c5886', horizon: '#3a3050', mist: '#2e2640',
    smoke: '#4a4260', smokeSun: '#c890b0', glow: '#ff9ab8', haze: '#2a2238', low: '#2a2238', sunG: '#ff8aa8', horizonSun: '#5a3048',
    // the world
    skyTop: '#04050c', skyLow: '#1a1430', glowC: '#5a3048', cloudL: '#3a2440',
    wallA: '#3a3242', wallB: '#4a3a3a', winW: '#f0a060', winC: '#8ab0e0', winP: '#e890b0', shop: '#ffc890', trim: '#5a5662',
    road: '#34343e', walk: '#55525e', mark: '#b8ae8a', ambW: '#8e88bc', ambG: '#7a76a8',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  /* ---------------- the world shader ---------------- */
  const WORLD = `
#define SET_FX_GROUND 1
uniform vec3 uNSkyTop, uNSkyLow, uNGlow, uNCloud;
uniform vec3 uNWallA, uNWallB, uNWinW, uNWinC, uNWinP, uNShop, uNTrim;
uniform vec3 uNRoad, uNWalk, uNMark, uNAmbW, uNAmbG, uNHaze;
uniform vec4 uNGeo;     // far front z, near front z, far curb z, near curb z
uniform vec4 uNBld;     // building width, seed, haze density, lit-window fraction
uniform vec4 uNHole;    // manhole x, z, radius, on
uniform float uNShopK;

float bCell(float x, float side){ return (x + 1.6 * sin(x * 0.093 + side * 2.1 + uNBld.y)) / uNBld.x; }
float bHeight(float id, float side){ float h = hash12(vec2(id * 1.37 + side * 91.0, uNBld.y)); return 4.2 + floor(1.0 + h * 6.2) * 3.1 + 0.7; }
float boxAA(vec2 p, vec2 lo, vec2 hi, vec2 aa){
  vec2 a = smoothstep(lo - aa, lo + aa, p) * (1.0 - smoothstep(hi - aa, hi + aa, p));
  return a.x * a.y;
}
/* effect light (signs, lamps) on a wall with normal n */
vec3 wallFx(vec3 P3, vec3 n){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;
    float lam = clamp(dot(n, d) * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * (0.2 + 0.8 * lam);
  }
  return s;
}
/* glints of the effect lights in wet ground: long vertical streaks (sharp across, soft along the ray) */
vec3 streakGlint(vec3 P3, vec3 r){
  vec3 s = vec3(0.0);
  vec2 rh = normalize(r.xz + vec2(1e-5, 0.0));
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dl = length(d); vec3 ld = d / dl;
    vec2 lh = normalize(ld.xz + vec2(1e-5, 0.0));
    float ch = 1.0 - dot(rh, lh);
    float dv = ld.y - r.y;
    float g = exp(-ch * 380.0) * exp(-dv * dv * 4.0);
    float f = 1.0 / (1.0 + dl * dl / (L.w * L.w * 6.0));
    s += uFxC[i] * g * f;
  }
  return s;
}
/* the signs' and lamps' light scattered in the rainy air along the view ray */
vec3 scatterFx(vec3 ro, vec3 rd, float tmax){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 q = L.xyz - ro;
    float tc = clamp(dot(q, rd), 0.0, tmax);
    vec3 c = ro + rd * tc - L.xyz;
    float r = L.w * 0.75;
    float f = 1.0 / (1.0 + dot(c, c) / (r * r));
    s += uFxC[i] * f * f;
  }
  return s;
}

/* ---------------- sky: a low cloud deck lit from below by the city ---------------- */
vec3 skyN(vec3 dn){
  float e = clamp(dn.y, 0.0, 1.0);
  vec3 c = mix(uNGlow, uNSkyLow, smoothstep(0.0, 0.2, e));
  c = mix(c, uNSkyTop, smoothstep(0.15, 0.7, e));
  if (dn.y > 0.002){
    float t = 500.0 / dn.y;
    vec2 pl = dn.xz * t + uCam.xz;
    vec2 q = pl / vec2(700.0, 420.0) + vec2(uTime * 0.006, 0.0);
    float n = fbm5(q + (fbm3(q * 0.7 + 2.0) - 0.5) * 1.2);
    float dens = smoothstep(0.42, 0.6, n);
    float lit = smoothstep(0.3, 0.7, fbm3(q * 1.6 + 4.0));
    vec3 cl = mix(uNSkyLow * 0.9, uNCloud, lit) * (0.55 + 0.9 * (1.0 - smoothstep(0.0, 0.45, e)));
    cl *= 0.94 + 0.12 * vnoise(q * vec2(6.0, 18.0));
    c = mix(c, cl, dens * smoothstep(0.0, 0.04, e) * 0.9);
  }
  return c;
}
/* far towers on a ring round the street, with sparse lit windows and a red warning light */
vec4 skyline(vec3 dn){
  float az = atan(dn.x, dn.z);
  float el = dn.y / max(length(dn.xz), 1e-4);
  vec4 res = vec4(0.0);
  for (int i = 1; i >= 0; i--){
    float R = i == 0 ? 170.0 : 420.0;
    float X = az * R;
    float cw = i == 0 ? 16.0 : 26.0;
    float cell = floor(X / cw), fx = fract(X / cw);
    float h = hash12(vec2(cell, 5.0 + float(i) * 11.0));
    float H = (i == 0 ? 22.0 : 40.0) + (i == 0 ? 60.0 : 120.0) * pow(h, 2.0);
    float inset = 0.1 + 0.25 * hash12(vec2(cell, 3.0));
    float stepTop = H * (fx < inset + 0.15 || fx > 0.85 ? 0.88 : 1.0);
    float top = (stepTop - uCam.y) / R;
    float px = (top - el) * uF;
    float sideCov = smoothstep(inset - 0.01, inset + 0.01, fx) * (1.0 - smoothstep(0.95 - 0.01, 0.95 + 0.01, fx));
    float cov = clamp(px + 0.5, 0.0, 1.0) * sideCov;
    if (cov <= 0.0) continue;
    float y = uCam.y + el * R;
    vec3 c = mix(uNSkyLow * 0.55, uNGlow * 0.5, smoothstep(stepTop, 0.0, y) * 0.6) * (i == 0 ? 0.75 : 1.05);
    vec2 wc = vec2(X / 2.4, y / 3.4);
    vec2 wf = fract(wc);
    float wl = step(hash12(floor(wc) + float(i) * 7.0 + cell), 0.16) * step(0.3, wf.x) * step(wf.x, 0.75) * step(0.35, wf.y) * step(wf.y, 0.8);
    c += mix(uNWinW, uNWinC, step(0.7, hash12(floor(wc) * 1.7))) * wl * (i == 0 ? 0.5 : 0.28);
    float beacon = step(0.8, h) * exp(-pow((fx - 0.5) * cw * 1.2, 2.0)) * exp(-pow((y - stepTop - 0.8) * 1.2, 2.0)) * (0.6 + 0.4 * sin(uTime * 3.0 + cell));
    c += vec3(2.4, 0.15, 0.1) * beacon;
    c = mix(c, skyN(dn) * 0.9, i == 0 ? 0.25 : 0.45);
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}

/* ---------------- building fronts ---------------- */
vec3 facade(vec3 P, float side, vec2 aa, float detail, out float isWin){
  isWin = 0.0;
  float cx = bCell(P.x, side);
  float id = floor(cx), f = fract(cx);
  float h2 = hash12(vec2(id * 2.71 + side * 13.0, 4.0 + uNBld.y)), h3 = hash12(vec2(id * 0.73 + side * 57.0, 9.0 + uNBld.y));
  float H = bHeight(id, side);
  float wcell = uNBld.x;
  vec3 n = vec3(0.0, 0.0, -side);
  vec3 alb = mix(uNWallA, uNWallB, h2) * (0.8 + 0.4 * h3);
  float streak = vnoise(vec2(P.x * 2.3, P.y * 0.35 + id * 7.0));
  alb *= mix(0.92, 0.8 + 0.34 * streak, detail);
  float grime = smoothstep(0.55, 0.85, vnoise(vec2(P.x * 4.0, P.y * 0.12 + id * 3.0)));
  alb *= 1.0 - 0.28 * grime * detail;
  float low = 1.0 - smoothstep(0.0, 9.0, P.y);
  vec3 fx = wallFx(P, n);
  vec3 lightW = uNAmbW * (0.9 + 1.1 * low) + fx * 1.4;
  vec3 col = alb * lightW;
  // the top edge catches the cloud glow; a cornice with a shadow line under it
  float cap = smoothstep(H - 0.9, H - 0.1, P.y);
  col = mix(col, alb * (uNAmbW * 1.4 + uNGlow * 0.55), cap * 0.7);
  float cor = boxAA(vec2(0.5, P.y), vec2(0.0, H - 1.0), vec2(1.0, H - 0.78), vec2(1.0, aa.y));
  col *= 1.0 - 0.5 * cor;
  // pilasters at the building's edges: a lighter vertical band and a dark joint, so the fronts read as separate buildings
  {
    float ef = min(f, 1.0 - f) * wcell;
    float pil = 1.0 - smoothstep(0.28 - aa.x, 0.28 + aa.x, ef);
    col = mix(col, alb * (lightW * 1.25 + uNGlow * 0.08), pil * 0.7 * step(4.0, P.y));
    col *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.05 + aa.x, ef));
  }
  // floors of windows: each building has its own layout (bays, window size), most windows dark
  if (P.y > 4.2 && P.y < H - 1.0){
    float h4 = hash12(vec2(id * 4.1 + side * 3.0, 21.0 + uNBld.y));
    float fy = (P.y - 4.2) / 3.1, fl = floor(fy), vy = fract(fy);
    float nb = 2.0 + floor(h3 * 3.6);
    float bx = f * nb, bi = floor(bx), bu = fract(bx);
    float ww = 0.42 + 0.26 * h2, wb = 0.26, wt = 0.62 + 0.2 * fract(h3 * 7.0);
    vec2 aw = vec2(aa.x * nb / wcell, aa.y / 3.1);
    float sill = boxAA(vec2(bu, vy), vec2(0.5 - ww * 0.5 - 0.05, wb - 0.055), vec2(0.5 + ww * 0.5 + 0.05, wb), aw);
    col = mix(col, alb * (lightW * 1.5 + uNGlow * 0.1), sill * 0.8);
    float lintel = boxAA(vec2(bu, vy), vec2(0.5 - ww * 0.5 - 0.03, wt), vec2(0.5 + ww * 0.5 + 0.03, wt + 0.05), aw);
    col *= 1.0 - 0.25 * lintel;
    float w = boxAA(vec2(bu, vy), vec2(0.5 - ww * 0.5, wb), vec2(0.5 + ww * 0.5, wt), aw);
    if (w > 0.0){
      float hw = hash12(vec2(id * 17.0 + bi * 3.1 + side * 5.0, fl * 7.3 + uNBld.y));
      float hk = hash12(vec2(id * 5.0 + bi + side, fl * 2.1 + 31.0));
      float litB = uNBld.w * (0.3 + 1.4 * hash12(vec2(id * 9.7 + side, 77.0)));
      float vw = (vy - wb) / (wt - wb), uw = (bu - (0.5 - ww * 0.5)) / ww;
      vec3 wc;
      if (hw < litB){
        vec3 tint = hk < 0.8 ? uNWinW : hk < 0.93 ? uNWinC : uNWinP;
        float blinds = mix(1.0, 0.62 + 0.38 * step(0.5, fract(vw * 11.0)), step(0.6, hash12(vec2(hw * 91.0, 3.0))) * detail);
        float curtain = 1.0 - 0.7 * (1.0 - smoothstep(0.0, 0.22, min(uw, 1.0 - uw))) * step(0.3, hk);
        float grad = 0.55 + 0.6 * smoothstep(0.0, 1.0, vw);
        float lamp = 1.0 + 0.6 * exp(-pow((uw - fract(hk * 13.0)) * 3.0, 2.0)) * detail;
        wc = tint * (0.45 + 0.85 * hw / max(litB, 1e-3)) * blinds * curtain * grad * lamp;
        isWin = w;
      } else {
        wc = alb * lightW * 0.5 + uNSkyLow * 0.5 * smoothstep(0.45, 1.0, vw) + fx * 0.3;
        wc *= 0.85 + 0.3 * step(0.5, fract(uw * 2.0)) * detail;
      }
      col = mix(col, wc, w);
    }
    // a fire escape on some buildings: landings, railings and stairs in iron, catching the sign light
    if (h4 > 0.5 && nb >= 3.0){
      float x0 = 1.0 / nb - 0.08, x1 = 2.0 / nb + 0.08;
      float inX = smoothstep(x0 - aa.x / wcell, x0 + aa.x / wcell, f) * (1.0 - smoothstep(x1 - aa.x / wcell, x1 + aa.x / wcell, f));
      if (inX > 0.0){
        float yl = vy * 3.1;
        float land = 1.0 - smoothstep(0.1, 0.1 + aa.y, abs(yl - 0.05));
        float rail = 1.0 - smoothstep(0.03, 0.03 + aa.y, abs(yl - 0.95));
        float bal = step(0.82, fract(P.x / 0.14)) * step(0.05, yl) * step(yl, 0.95) * mix(0.5, 1.0, detail);
        float s = (f - x0) / (x1 - x0);
        float yline = mod(fl, 2.0) < 0.5 ? s : 1.0 - s;
        float stair = 1.0 - smoothstep(0.05, 0.05 + aa.y + 0.02, abs(yl - yline * 3.1));
        float iron = clamp(land + rail + stair * 0.9 + bal * 0.35, 0.0, 1.0) * inX;
        vec3 ic = alb * 0.18 + fx * 0.35 * (land + rail);
        col = mix(col, ic, iron);
        // the landing's shadow on the wall just below it
        col *= 1.0 - 0.3 * inX * smoothstep(2.5, 3.1, yl);
      }
    }
  }
  // the street floor: shop window, door, a dark fascia for the signs (or a rolled-down shutter)
  if (P.y < 4.2){
    float hs = hash12(vec2(id * 3.3 + side * 7.0, 17.0 + uNBld.y));
    vec2 q = vec2(f, P.y);
    vec2 aq = vec2(aa.x / wcell, aa.y);
    float win = boxAA(q, vec2(0.07, 0.45), vec2(0.6, 2.72), aq);
    float door = boxAA(q, vec2(0.67, 0.02), vec2(0.86, 2.42), aq);
    float fascia = boxAA(q, vec2(0.02, 2.92), vec2(0.98, 3.62), aq);
    col = mix(col, alb * lightW * 0.5, fascia);
    if (hs < 0.74){
      vec3 shop = uNShop * uNShopK * (0.7 + 0.6 * hash12(vec2(id, side + 3.0)));
      shop = mix(shop, vec3(shop.z, shop.y, shop.x) * vec3(0.8, 1.05, 1.5), step(0.6, hs));
      float shelf = 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.05, abs(P.y - 1.05))) * detail - 0.6 * (1.0 - smoothstep(0.0, 0.05, abs(P.y - 1.8))) * detail;
      float goods = mix(1.0, 0.65 + 0.6 * vnoise(vec2(P.x * 7.0, floor(P.y * 1.5) * 3.0 + id)), detail);
      float grad = 0.6 + 0.6 * smoothstep(0.45, 2.7, P.y);
      float mull = 1.0 - 0.85 * (1.0 - smoothstep(aq.x * 1.5, aq.x * 1.5 + 0.01, abs(f - 0.335)));
      col = mix(col, shop * shelf * goods * grad * mull, win);
      isWin = max(isWin, win);
      vec3 dc = mix(alb * 0.15, shop * 0.45, smoothstep(0.4, 2.3, P.y));
      col = mix(col, dc, door);
    } else {
      float rib = 0.78 + 0.22 * step(0.5, fract(P.y * 7.0));
      vec3 sh = mix(uNTrim, alb, 0.45) * lightW * 1.3 * rib;
      col = mix(col, sh, max(win, door) * 0.95);
    }
  }
  return col;
}

/* what a ray reflected off the wet street sees: a building front or the sky */
vec3 reflScene(vec3 P, vec3 r, float blur){
  float side = r.z > 0.0 ? 1.0 : -1.0;
  float zw = side > 0.0 ? uNGeo.x : uNGeo.y;
  float t = abs(r.z) > 1e-4 ? (zw - P.z) / r.z : -1.0;
  vec3 c;
  if (t > 0.0){
    vec3 Q = P + r * t;
    float H = bHeight(floor(bCell(Q.x, side)), side);
    if (Q.y < H){
      float iw;
      c = facade(Q, side, vec2(0.05 + 0.004 * t, 0.08 + blur * t), 0.0, iw);
      return mix(c, uNHaze, 1.0 - exp(-t * uNBld.z));
    }
  }
  c = skyN(r);
  vec4 sk = skyline(r);
  return mix(c, sk.rgb, sk.a);
}

/* the shops' light spilling onto the sidewalk in front of them */
vec3 shopSpill(vec3 P, float side){
  float zw = side > 0.0 ? uNGeo.x : uNGeo.y;
  float dz = abs(zw - P.z);
  float cx = bCell(P.x, side); float id = floor(cx), f = fract(cx);
  float hs = hash12(vec2(id * 3.3 + side * 7.0, 17.0 + uNBld.y));
  vec3 shop = uNShop * uNShopK * (0.7 + 0.6 * hash12(vec2(id, side + 3.0)));
  shop = mix(shop, vec3(shop.z, shop.y, shop.x) * vec3(0.8, 1.05, 1.5), step(0.6, hs));
  float cover = smoothstep(-0.02, 0.14, f) * (1.0 - smoothstep(0.52, 0.72, f));
  return shop * step(hs, 0.74) * mix(0.25, 1.0, cover) * exp(-dz / 1.5) * 0.2;
}
/* rain rings in the puddles: a normal offset */
vec2 ripples(vec2 p){
  vec2 g = vec2(0.0);
  for (int k = 0; k < 2; k++){
    vec2 q = p * (k == 0 ? 2.3 : 3.6) + float(k) * 7.1;
    vec2 c = floor(q), l = fract(q) - 0.5;
    float h = hash12(c + float(k) * 13.0);
    float tt = fract(uTime * (0.9 + 0.5 * h) + h * 7.0);
    vec2 o = (vec2(hash12(c + 3.3), hash12(c + 9.1)) - 0.5) * 0.5;
    vec2 v = l - o; float r = length(v) + 1e-4;
    float rad = tt * 0.42;
    float w = sin((r - rad) * 60.0) * exp(-pow((r - rad) * 16.0, 2.0)) * (1.0 - tt) * (1.0 - tt);
    g += v / r * w;
  }
  return g;
}

/* ---------------- the street ---------------- */
vec3 streetCol(vec3 P, vec3 dn, float D, vec2 aa){
  float zc = 0.5 * (uNGeo.z + uNGeo.w);
  float road = step(uNGeo.w, P.z) * step(P.z, uNGeo.z);
  float n1 = fbm3(P.xz * vec2(0.3, 0.55));
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.6, fz);
  vec3 alb;
  float gut = 0.0;
  if (road > 0.5){
    alb = uNRoad * (0.75 + 0.5 * n1);
    alb *= 1.0 + (vnoise(P.xz * vec2(0.9, 6.0)) - 0.5) * 0.25 * fade;      // tyre-polished bands
    float wear = smoothstep(0.2, 0.55, vnoise(P.xz * vec2(1.2, 3.0)));
    float cl = (1.0 - smoothstep(0.06 - aa.y, 0.06 + aa.y, abs(P.z - zc))) * step(fract(P.x / 6.0 + 0.1), 0.5);
    float el = (1.0 - smoothstep(0.05 - aa.y, 0.05 + aa.y, abs(P.z - (uNGeo.z - 0.55)))) + (1.0 - smoothstep(0.05 - aa.y, 0.05 + aa.y, abs(P.z - (uNGeo.w + 0.55))));
    alb = mix(alb, uNMark, clamp(cl + el * 0.7, 0.0, 1.0) * wear * 0.8);
    gut = 1.0 - smoothstep(0.0, 0.5, min(P.z - uNGeo.w, uNGeo.z - P.z));
    alb *= 1.0 - 0.3 * gut;
    // the manhole
    if (uNHole.w > 0.0){
      float rr = length(P.xz - uNHole.xy) / uNHole.z;
      float disc = 1.0 - smoothstep(1.0 - aa.x * 2.0 / uNHole.z, 1.0, rr);
      float ring = (1.0 - smoothstep(0.0, 0.08, abs(rr - 0.9))) * disc;
      float grid = step(0.5, fract((P.x - uNHole.x) * 6.0)) * step(0.5, fract((P.z - uNHole.y) * 6.0));
      alb = mix(alb, uNTrim * (0.45 + 0.2 * grid) + uNTrim * ring * 0.4, disc);
    }
  } else {
    alb = uNWalk * (0.8 + 0.4 * n1);
    vec2 g = abs(fract(P.xz / 1.5) - 0.5);
    float joint = smoothstep(0.5 - aa.x / 1.5 - 0.012, 0.5, max(g.x, g.y));
    alb *= 1.0 - 0.35 * joint * fade;
    // the curb stones: a lighter band along the road edge
    float dc = min(abs(P.z - uNGeo.z), abs(P.z - uNGeo.w));
    float curb = 1.0 - smoothstep(0.26 - aa.y, 0.26 + aa.y, dc);
    alb = mix(alb, uNTrim, curb * 0.8);
    float edge = 1.0 - smoothstep(0.0, 0.04 + aa.y, dc);
    alb *= 1.0 - 0.6 * edge;
  }
  float wet = uWx.x;
  float pud = smoothstep(0.52, 0.64, fbm3(P.xz * vec2(0.22, 0.45) + 5.0));
  pud = max(pud, gut * 0.95);
  vec3 lightG = uNAmbG + shopSpill(P, 1.0) + shopSpill(P, -1.0) + fxLight(P, 1.0) * 1.3;
  vec3 col = alb * lightG * (1.0 - 0.4 * wet);
  // reflection: rough wet film everywhere, near-mirror puddles with rain rings
  vec2 rp = ripples(P.xz) * pud * wet * fade;
  vec2 bn = (vnoised(P.xz * vec2(3.0, 1.4)).yz) * (1.0 - pud) * 0.035 * fade;
  vec3 nrm = normalize(vec3(rp.x * 0.3 + bn.x, 1.0, rp.y * 0.3 + bn.y));
  vec3 r = reflect(dn, nrm); r.y = max(r.y, 0.002);
  float blur = mix(0.16, 0.012, pud);
  vec3 refl = reflScene(P, r, blur);
  vec4 mc = textureLod(uRefl, dirToUV(r), mix(3.4, 1.8, pud));
  if (mc.a > 1e-4) refl = refl * (1.0 - mc.a) + s2l(mc.rgb / mc.a) * mc.a * 1.5;
  float cosv = clamp(-dn.y, 0.0, 1.0);
  float fres = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
  float kR = wet * mix(0.62, 1.0, pud) * mix(0.45, 1.0, fres);
  col = mix(col, refl, kR);
  col += streakGlint(P, r) * wet * mix(0.9, 1.6, pud);
  // the ground near the lens falls into the dark, like the beach's
  col *= mix(0.5, 1.0, smoothstep(1.5, 7.0, D));
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float tF = d.z > 1e-5 ? (uNGeo.x - uCam.z) / d.z : 1e9;
  float tN = d.z < -1e-5 ? (uNGeo.y - uCam.z) / d.z : 1e9;
  float side = tF < tN ? 1.0 : -1.0;
  float tW = min(tF, tN);
  float tG = d.y < -1e-6 ? uCam.y / (-d.y) : 1e9;
  vec3 PW = uCam + d * min(tW, 5000.0);
  vec3 PG = uCam + d * min(tG, 5000.0);
  // edge softness in metres from the screen derivatives (in uniform control flow)
  vec2 aaW = clamp(vec2(fwidth(PW.x), fwidth(PW.y)) * 0.7, vec2(0.002), vec2(3.0));
  vec2 aaG = clamp(vec2(fwidth(PG.x), fwidth(PG.z)) * 0.7, vec2(0.002), vec2(3.0));
  float lenD = length(d);
  vec3 col;
  float Hw = bHeight(floor(bCell(PW.x, side)), side);
  float dist;
  if (tW < tG && tW < 1e8 && PW.y < Hw){
    float iw;
    col = facade(PW, side, aaW, 1.0, iw);
    depth = tW; dist = tW * lenD;
    col = mix(col, uNHaze, 1.0 - exp(-dist * uNBld.z));
  } else if (tG < 1e8){
    col = streetCol(PG, dn, tG, aaG);
    depth = tG; dist = tG * lenD;
    col = mix(col, uNHaze, 1.0 - exp(-dist * uNBld.z));
  } else {
    col = skyN(dn);
    vec4 sk = skyline(dn); col = mix(col, sk.rgb, sk.a);
    dist = 90.0;
  }
  col += scatterFx(uCam, dn, min(dist, 120.0)) * 0.07;
  return col;
}
`;

  /* ---------------- signs and lamps (effects the set brings) ---------------- */
  /* side: 'far' | 'near'; kind: 'flat' (on the front, over a shop) | 'blade' (sticks out over the sidewalk);
     x (centre along the street), y (centre height), w, h (m), text, col, k (light strength), r (light radius),
     flick (0..1, how often it stutters), font, weight, fs (text height / sign height), panel (colour or false), border */
  const DEFAULT_SIGNS = [
    { side: 'far', kind: 'flat', x: -10.2, y: 3.27, w: 3.6, h: 0.62, text: 'NOODLES', col: '#ff6a3a', k: 2.2 },
    { side: 'far', kind: 'blade', x: -5.3, y: 6.0, w: 0.78, h: 3.4, text: 'HOTEL', col: '#38e6ff', k: 2.4, flick: 0.04 },
    { side: 'far', kind: 'flat', x: 0.6, y: 3.27, w: 2.2, h: 0.62, text: 'BAR', col: '#ff3a8c', k: 2.6, fs: 0.72 },
    { side: 'far', kind: 'flat', x: -1.9, y: 1.75, w: 0.95, h: 0.34, text: 'OPEN', col: '#ff4040', k: 0.8, r: 1.2, panel: false, border: false, rain: false },
    { side: 'far', kind: 'blade', x: 4.7, y: 6.2, w: 0.72, h: 3.6, text: 'KARAOKE', col: '#c070ff', k: 2.2 },
    { side: 'far', kind: 'flat', x: 9.9, y: 3.27, w: 3.4, h: 0.62, text: 'PHARMACY', col: '#40ff9a', k: 1.8 },
    { side: 'far', kind: 'blade', x: 14.6, y: 5.8, w: 0.7, h: 3.0, text: 'MOTEL', col: '#ff4a4a', k: 2.2, flick: 0.1 },
    { side: 'far', kind: 'flat', x: 20.0, y: 3.27, w: 2.6, h: 0.62, text: 'DINER', col: '#ffb040', k: 2.0 },
    { side: 'far', kind: 'blade', x: 26.0, y: 6.0, w: 0.7, h: 3.2, text: 'CLUB', col: '#3a8cff', k: 2.2 },
    { side: 'far', kind: 'blade', x: 34.0, y: 6.4, w: 0.72, h: 3.6, text: 'TATTOO', col: '#ff3a8c', k: 2.2 },
    { side: 'near', kind: 'blade', x: 8.0, y: 6.0, w: 0.72, h: 3.4, text: 'LIQUOR', col: '#40ff9a', k: 2.2 },
    { side: 'near', kind: 'blade', x: 17.0, y: 5.6, w: 0.7, h: 2.8, text: 'CAFE', col: '#ffb040', k: 2.0 },
    { side: 'near', kind: 'flat', x: 24.0, y: 3.27, w: 2.8, h: 0.62, text: 'LAUNDRY', col: '#38e6ff', k: 1.8 },
  ];
  const DEFAULT_LAMPS = [{ side: 'far', x: -15.5 }, { side: 'far', x: 12.5 }, { side: 'near', x: 30.0 }];
  const FONT = '"Bahnschrift", "Arial Narrow", Arial, sans-serif';

  function roundRect(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r); ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
  }
  /* a canvas transform that maps a sign face (local centimetres, y down) onto its projected corners
     (affine: exact at three corners, close for signs that are small for their distance) */
  function faceXf(ctx, cam, f, mirror) {
    const a = cam.pk(f.O[0], f.O[1], f.O[2], mirror);
    const b = cam.pk(f.O[0] + f.U[0] * f.w, f.O[1] + f.U[1] * f.w, f.O[2] + f.U[2] * f.w, mirror);
    const c = cam.pk(f.O[0] + f.V[0] * f.h, f.O[1] + f.V[1] * f.h, f.O[2] + f.V[2] * f.h, mirror);
    if (a[2] < 0.5 || b[2] < 0.5 || c[2] < 0.5) return 0;
    const sx = (b[0] - a[0]) / (f.w * 100), sy = (b[1] - a[1]) / (f.w * 100);
    if (Math.hypot(sx, sy) < 0.004) return 0;
    ctx.setTransform(sx, sy, (c[0] - a[0]) / (f.h * 100), (c[1] - a[1]) / (f.h * 100), a[0], a[1]);
    return a[3];
  }

  function signFx(sg, G) {
    const FXo = window.FX, P = FXo.P;
    const sd = sg.side === 'near' ? -1 : 1, zw = sd > 0 ? G.zf : G.zn;
    const col = SE.hex(sg.col), core = SE.mix(col, [1, 1, 1], 0.55), tube = SE.mix(col, [1, 1, 1], 0.25), dead = SE.mix(col, [0.12, 0.1, 0.14], 0.7);
    const seed = sg.seed || Math.round(Math.abs(sg.x) * 13 + 7);
    const on = (t) => { if (!sg.flick) return 1; const q = Math.floor(t * 12 + seed * 0.37); return FXo.hash(q * 1.31 + seed) < sg.flick ? 0.1 + 0.3 * FXo.hash(q * 7.7 + 3) : 1; };
    const top = sg.y + sg.h / 2, faces = [];
    let edge = null, centre;
    if (sg.kind === 'blade') {
      const th = 0.16, zA = zw - sd * 0.22, zB = zw - sd * (0.22 + sg.w);
      faces.push({ O: [sg.x - th / 2, top, Math.max(zA, zB)], U: [0, 0, -1], V: [0, -1, 0], w: sg.w, h: sg.h, vis: (cam) => cam.x < sg.x - th / 2 });
      faces.push({ O: [sg.x + th / 2, top, Math.min(zA, zB)], U: [0, 0, 1], V: [0, -1, 0], w: sg.w, h: sg.h, vis: (cam) => cam.x > sg.x + th / 2 });
      edge = { x0: sg.x - th / 2, x1: sg.x + th / 2, z: zB, y0: top - sg.h, y1: top };
      centre = [sg.x, sg.y, (zA + zB) / 2];
    } else {
      const zz = zw - sd * 0.07;
      faces.push({ O: [sg.x - sd * sg.w / 2, top, zz], U: [sd, 0, 0], V: [0, -1, 0], w: sg.w, h: sg.h, vis: (cam) => sd * (zz - cam.z) > 0 });
      centre = [sg.x, sg.y, zz];
    }
    const lightP = [centre[0], centre[1] - 0.25, centre[2] - sd * 0.9];
    const R = sg.r || (2.0 + 0.6 * Math.max(sg.w, sg.h)), LC = FXo.lin(sg.col, sg.k === undefined ? 2 : sg.k);
    const text = (ctx, f, glow) => {
      const W = f.w * 100, H = f.h * 100;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      if (sg.kind === 'blade') {
        const n = sg.text.length, fs = Math.min(W * 0.62, H * 0.84 / n);
        ctx.font = `${sg.weight || 600} ${fs.toFixed(1)}px ${sg.font || FONT}`;
        for (let i = 0; i < n; i++) { const y = H * 0.08 + H * 0.84 * (i + 0.5) / n; ctx.fillText(sg.text[i], W / 2, y); if (glow) ctx.strokeText(sg.text[i], W / 2, y); }
      } else {
        const fs = H * (sg.fs || 0.6);
        ctx.font = `${sg.weight || 600} ${fs.toFixed(1)}px ${sg.font || FONT}`;
        const mw = ctx.measureText(sg.text).width, sx = Math.min(1, W * 0.84 / Math.max(mw, 1));
        ctx.save(); ctx.translate(W / 2, H * 0.53); ctx.scale(sx, 1); ctx.fillText(sg.text, 0, 0); if (glow) ctx.strokeText(sg.text, 0, 0); ctx.restore();
      }
      if (sg.border !== false) { ctx.beginPath(); roundRect(ctx, 6, 6, W - 12, H - 12, Math.min(W, H) * 0.2); ctx.stroke(); }
    };
    const st0 = { wet: 1 };
    const edgePoly = (cam, mirror) => [[edge.x0, edge.y1], [edge.x1, edge.y1], [edge.x1, edge.y0], [edge.x0, edge.y0]].map((q) => cam.pk(q[0], q[1], edge.z, mirror));
    return {
      kind: 'neon-sign', sign: sg,
      grade(t, C) { st0.wet = C.U && C.U.uWx ? C.U.uWx[0] : 0; },
      lights(t, C, out) { out.push({ p: lightP, c: LC.map((v) => v * on(t)), r: R }); },
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const q = cam.toCam(centre[0], centre[1], centre[2]);
        if (q[2] < 0.6 || Math.abs(q[0]) > q[2] * (cam.W / 2 / cam.F) + Math.max(sg.w, sg.h) + 2.5) return;
        const k = on(t);
        out.push({
          d: q[2], layer: 'mid', reflect: true,
          draw(ctx, mirror) {
            for (const f of faces) {
              if (!f.vis(cam) || !faceXf(ctx, cam, f, mirror)) continue;
              const W = f.w * 100, H = f.h * 100;
              if (sg.panel !== false) { ctx.fillStyle = css(st.shade(sg.panel || '#2a2232', 0.85)); ctx.beginPath(); roundRect(ctx, 0, 0, W, H, Math.min(W, H) * 0.14); ctx.fill(); }
              ctx.fillStyle = ctx.strokeStyle = css(k > 0.5 ? tube : dead);
              ctx.lineWidth = Math.max(2.4, Math.min(W, H) * 0.045);
              text(ctx, f, false);
            }
            if (edge && !mirror) {
              const p = edgePoly(cam, mirror);
              if (p.every((s) => s[2] > 0.5)) {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                ctx.fillStyle = css(st.shade(sg.panel || '#2a2232', 0.7));
                ctx.beginPath(); p.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill();
              }
            }
          },
          emit(ctx, mirror) {
            if (k < 0.05) return;
            const c = cam.pk(centre[0], centre[1], centre[2], mirror);
            if (c[2] < 0.5) return;
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            // the halo: the sign's light in the wet air
            P.glow(ctx, c[0], c[1], (Math.max(sg.w, sg.h) * 0.75 + 0.7) * c[3], col, 0.13 * k, 0.3);
            for (const f of faces) {
              if (!f.vis(cam)) continue;
              const kk = faceXf(ctx, cam, f, mirror); if (!kk) continue;
              const W = f.w * 100, H = f.h * 100;
              ctx.lineJoin = 'round';
              // the glow round the tubes: wide soft strokes, widest and faintest first (no canvas blur filter:
              // a filter's first use in a fresh browser rasterizes a level differently, which broke determinism)
              ctx.fillStyle = ctx.strokeStyle = css(col);
              const base = Math.max(6, Math.min(W, H) * 0.12), px = Math.max(kk / 100, 1e-3);
              for (const [wk, al] of [[3.2, 0.1], [2.0, 0.18], [1.2, 0.3]]) { ctx.globalAlpha = al * k; ctx.lineWidth = Math.max(base * wk, 2.4 / px); text(ctx, f, true); }
              ctx.globalAlpha = 0.85 * k; ctx.fillStyle = ctx.strokeStyle = css(core); ctx.lineWidth = Math.max(1.6, Math.min(W, H) * 0.03);
              text(ctx, f, false);
              ctx.globalAlpha = 1;
            }
            if (edge) {   // the border tube seen edge-on: a vertical line of light down the sign's street end
              const p = edgePoly(cam, mirror);
              if (p.every((s) => s[2] > 0.5)) {
                ctx.setTransform(1, 0, 0, 1, 0, 0);
                const w = Math.abs(p[1][0] - p[0][0]);
                if (w < 0.25 * Math.abs(p[3][1] - p[0][1])) {
                  ctx.strokeStyle = css(core, 0.9 * k); ctx.lineWidth = Math.max(1.2, 0.035 * p[0][3]); ctx.lineCap = 'round';
                  ctx.beginPath(); ctx.moveTo((p[0][0] + p[1][0]) / 2, p[0][1] + 0.05 * p[0][3]); ctx.lineTo((p[3][0] + p[2][0]) / 2, p[3][1] - 0.05 * p[0][3]); ctx.stroke();
                  for (const [wk, al] of [[0.22, 0.12], [0.13, 0.22], [0.07, 0.4]]) { ctx.strokeStyle = css(col, al * k); ctx.lineWidth = Math.max(2, wk * p[0][3]); ctx.stroke(); }
                }
              }
            }
            // rain falling through the sign's light
            if (!mirror && sg.rain !== false && st0.wet > 0.05) {
              ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
              const n = Math.round(60 * st0.wet), Vf = 9.0, Hm = top + 1.6, len = 0.42;
              const spanX = sg.kind === 'blade' ? 3.2 : sg.w + 2.6;
              for (let i = 0; i < n; i++) {
                const h1 = FXo.hash2(i, seed), h2 = FXo.hash2(i + 31, seed), h3 = FXo.hash2(i + 77, seed);
                const x = centre[0] + (h1 - 0.5) * spanX, z = zw - sd * (0.3 + h3 * 3.4);
                const y = Hm - ((t * Vf * (0.9 + 0.2 * h3) + h2 * Hm) % Hm);
                const dx = x - lightP[0], dy = y - lightP[1], dz = z - lightP[2];
                const f = 1 / (1 + (dx * dx + dy * dy * 0.5 + dz * dz) / (R * R * 0.45));
                const a = f * f * 0.95 * k * st0.wet; if (a < 0.04) continue;
                const p0 = cam.pk(x, y, z), p1 = cam.pk(x - 0.06, y + len, z);
                if (p0[2] < 0.6) continue;
                ctx.strokeStyle = css(SE.mix(col, [1, 1, 1], 0.4), Math.min(1, a)); ctx.lineWidth = clamp(0.011 * p0[3], 0.6, 2.4);
                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p0[0], p0[1]); ctx.stroke();
              }
            }
          },
        });
      },
    };
  }

  /* a street lamp: pole, arm out over the road, a sodium head; its light on everything and in the rain */
  function lampFx(lp, G) {
    const FXo = window.FX, P = FXo.P;
    const sd = lp.side === 'near' ? -1 : 1, zc = (sd > 0 ? G.curbF : G.curbN) + sd * 0.4;
    const hgt = lp.h || 5.8, arm = lp.arm || 1.5, col = SE.hex(lp.col || '#ffb468');
    const head = [lp.x, hgt - 0.12, zc - sd * arm];
    const LC = FXo.lin(col, lp.k || 3.2), R = lp.r || 5.5;
    const seed = Math.round(Math.abs(lp.x) * 7 + 3);
    const st0 = { wet: 1 };
    return {
      kind: 'street-lamp', lamp: lp,
      grade(t, C) { st0.wet = C.U && C.U.uWx ? C.U.uWx[0] : 0; },
      lights(t, C, out) { out.push({ p: [head[0], head[1] - 0.35, head[2]], c: LC, r: R }); },
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const q = cam.toCam(lp.x, hgt * 0.5, zc);
        if (q[2] < 0.6 || Math.abs(q[0]) > q[2] * (cam.W / 2 / cam.F) + 4) return;
        out.push({
          d: q[2], layer: 'near',
          draw(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const a = cam.pk(lp.x, 0, zc), b = cam.pk(lp.x, hgt, zc), h = cam.pk(head[0], head[1], head[2]);
            const w0 = Math.max(1.2, 0.09 * a[3]), w1 = Math.max(1, 0.06 * b[3]);
            const body = css(st.shade('#3a3a44', 0.8)), rim = css(st.pal.rim);
            const Lt = st.lightAt(lp.x, hgt * 0.6, zc);
            SE.Paint.rim(ctx, (c) => { c.beginPath(); c.moveTo(a[0] - w0 / 2, a[1]); c.lineTo(b[0] - w1 / 2, b[1]); c.lineTo(b[0] + w1 / 2, b[1]); c.lineTo(a[0] + w0 / 2, a[1]); c.closePath(); }, body, rim, Lt.lx * 1.4, -Lt.ly * 1.4, st.rimA * 0.7);
            ctx.strokeStyle = body; ctx.lineWidth = Math.max(1, 0.05 * b[3]); ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.quadraticCurveTo(b[0], b[1] - 0.25 * b[3], (b[0] + h[0]) / 2, h[1] - 0.12 * h[3]); ctx.lineTo(h[0], h[1]); ctx.stroke();
            ctx.fillStyle = body; ctx.beginPath(); ctx.ellipse(h[0], h[1], 0.28 * h[3], 0.08 * h[3], 0, 0, TAU); ctx.fill();
            ctx.fillStyle = css(SE.mix(col, [1, 1, 1], 0.5)); ctx.beginPath(); ctx.ellipse(h[0], h[1] + 0.05 * h[3], 0.2 * h[3], 0.04 * h[3], 0, 0, TAU); ctx.fill();
          },
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const h = cam.pk(head[0], head[1] + 0.02, head[2]); if (h[2] < 0.5) return;
            P.glow(ctx, h[0], h[1] + 0.05 * h[3], 0.55 * h[3], col, 0.85, 0.22);
            P.glow(ctx, h[0], h[1] + 0.3 * h[3], 2.2 * h[3], col, 0.12, 0.3);
            if (st0.wet > 0.05) {   // rain in the lamp's cone
              ctx.lineCap = 'round';
              const n = Math.round(80 * st0.wet), Vf = 9.0, Hm = hgt + 0.2;
              for (let i = 0; i < n; i++) {
                const h1 = FXo.hash2(i, seed), h2 = FXo.hash2(i + 31, seed), h3 = FXo.hash2(i + 77, seed);
                const y = Hm - ((t * Vf * (0.9 + 0.2 * h3) + h2 * Hm) % Hm);
                const spread = 0.25 + (hgt - y) * 0.42;
                const x = head[0] + (h1 - 0.5) * 2 * spread, z = head[2] + (h3 - 0.5) * 2 * spread;
                const ry = (head[1] - y) / hgt;
                const a = (1 - ry * 0.75) * 0.7 * st0.wet * (1 - smooth(0.6, 1, Math.abs(h1 - 0.5) * 2));
                if (a < 0.04) continue;
                const p0 = cam.pk(x, y, z), p1 = cam.pk(x - 0.06, y + 0.42, z);
                if (p0[2] < 0.6) continue;
                ctx.strokeStyle = css(SE.mix(col, [1, 1, 1], 0.4), a); ctx.lineWidth = clamp(0.011 * p0[3], 0.6, 2.4);
                ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p0[0], p0[1]); ctx.stroke();
              }
            }
          },
        });
      },
    };
  }

  /* steam from the manhole: soft puffs (radial washes, no blur filter) that take the colour of the
     street's light where they are (the signs, the lamps), so the steam glows with the neon */
  function steamFx(hole, o) {
    const FXo = window.FX;
    const rate = o.rate || 7, life = o.life || 3.2, rise = o.rise || 1.25, wind = o.wind || [0.55, 0.12];
    const body = SE.hex(o.col || '#8a8498');
    return {
      kind: 'vent-steam',
      items(t, C, out) {
        const cam = C.cam, st = C.st, x0 = hole[0], z0 = hole[1];
        const q0 = cam.toCam(x0, 1.5, z0); if (q0[2] < 0.5) return;
        const i0 = Math.max(0, Math.ceil((t - life) * rate) + Math.ceil(5 * rate)), i1 = Math.floor((t + 5) * rate);
        out.push({
          d: q0[2] + 0.2, layer: 'near',
          draw(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            for (let i = i0; i <= i1; i++) {
              const tb = i / rate - 5, b = t - tb; if (b < 0 || b > life) continue;
              const h1 = FXo.hash(i * 3.17 + 11), h2 = FXo.hash(i * 7.31 + 5), h3 = FXo.hash(i * 1.93 + 17);
              const sway = (SE.noise1(b * 0.6 + h1 * 9) - 0.5) * 0.5 * Math.sqrt(b);
              const x = x0 + (h1 - 0.5) * 0.25 + wind[0] * b * (0.3 + 0.15 * b) + sway, z = z0 + (h2 - 0.5) * 0.25 + wind[1] * b;
              const y = 0.05 + rise * b * (1 - 0.06 * b) + 0.1;
              const p = cam.pk(x, y, z); if (p[2] < 0.4) continue;
              const R = (0.16 + 0.55 * b) * (0.8 + 0.4 * h3) * p[3];
              const a = 0.34 * (o.alpha || 1) * smooth(0, 0.4, b) * (1 - smooth(life * 0.3, life, b));
              // its colour: the street's ambient on the vapour plus every light near it
              const li = FXo.lightAt(st.fxLights, [x, y, z]);
              const lc = SE.toSRGB(li.c.map((v) => Math.min(v * 0.9, 1)));
              const c = SE.mix(st.shade(body, 1.6), lc, clamp(li.k * 0.8, 0, 0.85));
              const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], R);
              g.addColorStop(0, css(c, a)); g.addColorStop(0.55, css(c, a * 0.55)); g.addColorStop(1, css(c, 0));
              ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fill();
            }
          },
        });
      },
    };
  }

  LIB.registerSet('neon-street', {
    label: 'Neon street, night rain',
    about: 'A city street at night in the rain: shop fronts and lit windows, neon signs that glow, light the rain and mirror in the wet road, street lamps, a manhole.',
    params: { zf: 12.5, zn: -3.6, curbF: 9.0, curbN: 0.0, bw: 6.8, seed: 3, lit: 0.2, shop: 1.25, haze: 0.02, hole: [0.9, 2.6] },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.7, z: -3.0, yaw: 0.0, F: 700, py: 430 },
      stage: { x: 0.0, z: 10.4, cam: { x: 0.0, y: 1.55, z: 4.2, yaw: 0.0, F: 1000, py: 350 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const G = { zf: set.zf, zn: set.zn, curbF: set.curbF, curbN: set.curbN };
      const effects = window.FX ? (set.signs || DEFAULT_SIGNS).map((s) => signFx(s, G)).concat((set.lamps || DEFAULT_LAMPS).map((l) => lampFx(l, G))) : [];
      if (window.FX && set.hole && set.steam !== false) effects.push(steamFx(set.hole, set.steam || {}));
      const signList = set.signs || DEFAULT_SIGNS;
      const inst = {
        glsl: WORLD,
        ground: () => 0,
        /* rasterize every sign font once before the first frame (the fonts are resolved up front) */
        build() {
          if (typeof document === 'undefined') return;
          const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d');
          for (const sg of signList) { x.font = `${sg.weight || 600} 40px ${sg.font || FONT}`; x.fillText(sg.text, 4, 60); x.measureText(sg.text); }
        },
        wind: () => [0.5, 0, 0.1],
        effects,
        /* shadows fall toward the lens from the glow behind the action; faint on the wet street */
        shadow: { elev: 0.55, dir: [0, 0, -1], alpha: 0.2, blur: 2.4, contactAlpha: 0.62, contactBlur: 1.4, color: '#05050b' },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sceneT = info.sceneT;
          /* the key light is the street's glow behind the action: a direction tied to the camera, so
             every shot is backlit like the beach (rims on the top and the far edges) */
          const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), rx = Math.cos(camera.yaw), rz = -Math.sin(camera.yaw);
          const kd = [fx + rx * 0.14, 0.46, fz + rz * 0.14], kl = Math.hypot(kd[0], kd[1], kd[2]);
          const sunDir = [kd[0] / kl, kd[1] / kl, kd[2] / kl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const sunXY = [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          { const l = Math.hypot(sunDir[0], sunDir[2]) || 1; inst.shadow.dir = [-sunDir[0] / l, 0, -sunDir[2] / l]; }
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.5, sunVis: 0, sunK: 0.3, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 0.8, shaderTime: sceneT,
            windAt: (x, z, tt) => 0.22 + 0.08 * Math.sin(tt * 0.9 + x * 0.15) + 0.1 * (SE.noise1(tt * 0.5 + x * 0.05) - 0.5) };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.75 + 0.25 * Math.exp(-l / 700) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z), 0) * set.haze);
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: 0.01, uSunCol: [0, 0, 0], uSunVis: 0,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uNSkyTop: lin(pal.skyTop), uNSkyLow: lin(pal.skyLow), uNGlow: lin(pal.glowC), uNCloud: lin(pal.cloudL),
            uNWallA: lin(pal.wallA), uNWallB: lin(pal.wallB), uNWinW: lin(pal.winW), uNWinC: lin(pal.winC), uNWinP: lin(pal.winP), uNShop: lin(pal.shop), uNTrim: lin(pal.trim),
            uNRoad: lin(pal.road), uNWalk: lin(pal.walk), uNMark: lin(pal.mark), uNAmbW: lin(pal.ambW), uNAmbG: lin(pal.ambG), uNHaze: lin(pal.haze),
            uNGeo: [set.zf, set.zn, set.curbF, set.curbN], uNBld: [set.bw, set.seed, set.haze, set.lit],
            uNHole: set.hole ? [set.hole[0], set.hole[1], 0.36, 1] : [0, 0, 1, 0], uNShopK: set.shop,
            uBloomThresh: 0.75, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: [0, 0, 0],
            uExposure: 1.0, uBloomK: 0.5, uSat: 1.04, uVignette: 0.42, uFlare: 0, uFlareCol: [0, 0, 0],
            uShadowTint: [0.86, 0.88, 1.12], uHighTint: [1.04, 1.0, 0.96],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
