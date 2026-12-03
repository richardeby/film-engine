/* ============================================================================
   SET: moon-surface  -  an airless grey plain with craters and rocks, a black
   sky with a few stars, a painted planet and a hard low sun behind the action
   (so the backlit rim still works).
   ----------------------------------------------------------------------------
   Space pass (space-lab, 2026-11-25): the ground is laid in brush strokes and
   value planes (three lit values and a cast-shadow value, seams broken along the
   strokes) instead of smooth gradients; crater crests catch the sun as a painted
   line; the rocks are faceted, chipped blocks with lit planes and a rim; the
   planet is painted in flat shapes with a half-tone terminator and a lit limb;
   a few stars as dabs. The palette goes through info.grade (night, overcast and
   scene regrades reach the sky and the ground) and the ground shades the effect
   lights itself (SET_FX_GROUND: flares, flashlights, explosions pool on it).
   World shader: stars, planet, sun, three layers of far crater walls, and a
   ray-marched terrain (base swell + craters) with hard sun shadows. The same
   height function runs in JS (ground(x, z)), so feet sit on the painted ground.
   2D: faceted boulders with long inky shadows, boot prints, ballistic dust.
   Parameters (scene spec: set: { name: 'moon-surface', ... }):
     sunAz      sun azimuth as x/z slope (negative = left of +z)     default -0.16
     sunElev    sun elevation in radians (low and behind the action)  default 0.13
     planetAz, planetEl, planetR   where the planet hangs and its angular radius (radians)
     planetPhase  0 (full) .. 1 (thin crescent toward the sun); default 0.35
     craters    [[x, z, radius, depth], ...] replaces the default crater field
     rocks      number of boulders (default 34); rockSeed; clearZ0/clearZ1, clearX0/clearX1 keep a lane free
     extraRocks [[x, z, size], ...]
     stars      star density 0..1 (default 0.05: a few dabs)
     variant    'low-sun' (default) or 'high-sun' (sunElev 0.5, shorter shadows)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const FIG = SE.FIG;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    rim: '#ffe4bc', upper: '#46567e', veil: '#0a0d1a', amb: '#56607e',
    sun: '#fff1da', glow: '#ffd9a6', skyTop: '#020309', skyHor: '#0a0c18',
    regA: '#86827c', regB: '#57545a', regDark: '#34343c', key: '#fff2e2', fill: '#5a6a96', shadow: '#05060c',
    plSea: '#1d4a86', plLand: '#56703e', plLand2: '#8c7650', plCloud: '#dfe6ec', plAtm: '#7cc0ff', plNight: '#070b1a',
    rock: '#837e76', rockDark: '#57534e', rockLit: '#d8cdb8', dust: '#b8b0a4',
    horizon: '#1a1c2a', mist: '#30323e',
  };
  const PALC = {};   // the same palette as rgb triples (what st.pal holds, and what info.grade changes)
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);
  const CRATERS = [
    [-4.5, 26.0, 7.5, 1.7], [10.5, 15.5, 3.2, 0.75], [-7.6, 4.6, 1.6, 0.34], [5.6, 5.2, 0.95, 0.2],
    [21.0, 58.0, 14.0, 3.0], [-30.0, 46.0, 10.5, 2.3], [6.5, 36.0, 4.2, 0.95], [-14.5, 15.0, 2.6, 0.6],
    [1.6, 17.0, 1.3, 0.3], [-1.2, 3.4, 0.55, 0.12], [13.0, 8.0, 1.2, 0.28], [-19.0, 30.0, 3.4, 0.8],
    [40.0, 110.0, 22.0, 4.2], [-60.0, 130.0, 26.0, 4.8], [2.0, 70.0, 7.0, 1.6], [-9.5, 9.2, 0.8, 0.16],
  ];
  /* the terrain height: the same formula in JS and GLSL */
  const hBase = (x, z) => 0.12 * Math.sin(0.21 * x + 0.6) * Math.sin(0.17 * z + 1.1) + 0.07 * Math.sin(0.43 * x - 0.37 * z + 2.0) + 0.04 * Math.sin(0.9 * x + 0.7 * z);
  const craterH = (x, z, C) => {
    const dx = x - C[0], dz = z - C[1], r2 = (dx * dx + dz * dz) / (C[2] * C[2]);
    if (r2 > 9) return 0;
    const r = Math.sqrt(r2);
    return C[3] * (Math.min(r2 - 1, 0) * 0.85 + 0.22 * Math.exp(-(r - 1) * (r - 1) / 0.09));
  };

  const WORLD = (nC) => `
#define SET_FX_GROUND 1
uniform float uSunVisG;   // the sun on the ground (graded: a night grade dims it)
uniform vec3 uSkyTop, uSkyHor, uGlowM;
uniform vec3 uPlDir; uniform float uPlR, uPlPhase, uPlLight; uniform vec3 uPlSea, uPlLand, uPlLand2, uPlCloud, uPlAtm, uPlNight;
uniform vec3 uRegA, uRegB, uRegDark, uKey, uFill, uRimG;
uniform vec4 uCraters[16];
uniform float uStars;
const int NC = ${nC};

float hBase(vec2 p){ return 0.12*sin(0.21*p.x + 0.6)*sin(0.17*p.y + 1.1) + 0.07*sin(0.43*p.x - 0.37*p.y + 2.0) + 0.04*sin(0.9*p.x + 0.7*p.y); }
float craterH(vec2 p, vec4 C){ vec2 q = p - C.xy; float r2 = dot(q, q)/(C.z*C.z); if (r2 > 9.0) return 0.0; float r = sqrt(r2);
  return C.w*(min(r2 - 1.0, 0.0)*0.85 + 0.22*exp(-(r - 1.0)*(r - 1.0)/0.09)); }
float terrain(vec2 p){ float h = hBase(p); for (int i = 0; i < NC; i++) h += craterH(p, uCraters[i]); return h; }
/* n value planes with soft seams (gouache: a few flat values, not a gradient) */
float planes(float x, float n, float soft){ float s = x * n; float i = floor(s); float f = s - i; return (i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n; }

/* ---------------- sky: a few stars, the sun, the painted planet ---------------- */
vec3 starField(vec3 d){
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1.0, 1.0));
  const float GS = 64.0;
  vec2 g = vec2(az * cos(el), el) * GS;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++){
    vec2 c = base + vec2(float(i), float(j));
    if (hash12(c * 1.37 + 11.0) > uStars) continue;
    vec2 pos = c + 0.15 + 0.7 * vec2(hash12(c + 3.1), hash12(c + 7.7));
    float b = hash12(c + 19.3);
    float px = length(g - pos) / GS * uF;
    float rad = 0.8 + 1.4 * b * b;                       // a dab, not a pixel
    float k = 1.0 - smoothstep(rad * 0.5, rad, px);
    vec3 tint = mix(vec3(0.78, 0.84, 1.0), vec3(1.0, 0.88, 0.72), hash12(c + 5.5));
    acc += tint * k * (0.05 + 0.6 * b * b * b);
  }
  // the galaxy: a faint band laid in a few broad strokes
  float bc = d.y - 0.32*d.x - 0.18;
  float band = exp(-bc*bc/0.0144);
  acc += vec3(0.014, 0.015, 0.026) * band * smoothstep(0.42, 0.7, vnoise(vec2(az * 2.2 + bc * 5.0, bc * 18.0) + 4.0));
  return acc;
}
vec4 planetCol(vec3 d){
  float c = dot(d, uPlDir);
  if (c < 0.0) return vec4(0.0);
  float s = sin(uPlR);
  vec3 U = normalize(cross(vec3(0.0, 1.0, 0.0), uPlDir)), Vv = cross(uPlDir, U);
  vec3 off = d - uPlDir * c;
  vec2 q = vec2(dot(off, U), dot(off, Vv)) / s;
  float r = length(q);
  if (r > 1.4) return vec4(0.0);
  float aa = 1.4 / (uF * uPlR);
  float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  float zz = sqrt(max(1.0 - r*r, 0.0));
  vec3 N = normalize(q.x * U + q.y * Vv - zz * uPlDir);          // the face we see
  // its light: from the sun's side on screen, turned toward us by the phase (readable at phone size)
  vec3 sT = uSunDir - uPlDir * dot(uSunDir, uPlDir);
  vec3 Ls = normalize(normalize(sT + vec3(1e-5)) * (0.55 + 0.45 * uPlPhase) - uPlDir * (1.0 - uPlPhase));
  float ndl = dot(N, Ls);
  // the surface in flat painted shapes: sea, two land tones, cloud swirls, ice caps
  vec3 sN = vec3(N.x*0.92 + N.y*0.39, -N.x*0.39 + N.y*0.92, N.z);
  float lon = atan(sN.z, sN.x), lat = asin(clamp(sN.y, -1.0, 1.0));
  /* [painter-lab] a painted globe: soft coasts and cloud bands laid in strokes, the land muted under the air,
     the light turning round the sphere (a lit plane, a half-tone, a soft terminator), an ocean glint, the air
     thickening toward the limb. It was flat shapes with hard edges (a sticker). */
  float ln = fbm3(vec2(lon*1.3, lat*2.2) + 7.0) + 0.05 * (vnoise(vec2(lon*8.0, lat*12.0)) - 0.5);
  float land = smoothstep(0.57, 0.625, ln);
  float dry = smoothstep(0.52, 0.6, fbm3(vec2(lon*2.6, lat*3.0) + 2.0));
  float cn = fbm3(vec2(lon*1.8 + 1.4*sin(lat*3.0), lat*5.5) + 3.0) + 0.08 * (vnoise(vec2(lon*14.0, lat*26.0)) - 0.5);
  float streak = vnoise(vec2(lon * 3.0 + 2.0 * sin(lat * 4.0), lat * 22.0));      // cloud bands drawn along the winds
  float cl = smoothstep(0.58, 0.68, cn + (streak - 0.5) * 0.1);
  float ice = smoothstep(0.76, 0.86, abs(sN.y) + 0.06 * vnoise(vec2(lon*5.0, 1.0)));
  vec3 landC = mix(uPlLand, uPlLand2, dry);
  landC = mix(landC, uPlSea * 1.4, 0.14);                                           // muted under the air
  vec3 alb = mix(uPlSea * (0.85 + 0.3 * vnoise(vec2(lon * 6.0, lat * 9.0))), landC, land);
  alb = mix(alb, uPlCloud, max(cl * 0.88, ice));
  float ndlS = ndl + (vnoise(vec2(lon * 9.0, lat * 9.0)) - 0.5) * 0.06;              // a brushed terminator
  float lit = clamp(ndlS, 0.0, 1.0);
  float day = smoothstep(-0.02, 0.22, ndlS);
  float hlf = smoothstep(-0.2, -0.02, ndlS) * (1.0 - day);
  float shape = 0.5 + 0.5 * planes(lit, 3.0, 0.25);                                 // the light turns round it in steps
  vec3 col = alb * uPlLight * (day * shape + 0.3 * hlf) + (uPlNight + alb * 0.025) * (1.0 - day - hlf);
  // the ocean's glint, where the sun mirrors toward us
  vec3 H = normalize(Ls - uPlDir);
  float gl = pow(max(dot(N, H), 0.0), 70.0) * (1.0 - land) * (1.0 - cl) * day;
  col += uPlCloud * uPlLight * gl * 0.5;
  // the air thickening toward the limb on the lit side
  float fr = pow(1.0 - zz, 2.2);
  col = mix(col, uPlAtm * uPlLight * 0.7, fr * 0.45 * day);
  // the atmosphere: a lit line on the sun-side limb, and a thin halo outside it
  float limb = smoothstep(0.88, 0.96, r) * disc * smoothstep(-0.05, 0.25, ndl);
  col = mix(col, uPlAtm * uPlLight * 0.55, limb * 0.8);
  vec2 qs = normalize(vec2(dot(Ls, U), dot(Ls, Vv)) + vec2(1e-5));
  float side = smoothstep(-0.2, 0.6, dot(normalize(q + vec2(1e-5)), qs));
  float halo = exp(-max(r - 1.0, 0.0) * 34.0) * (1.0 - disc) * side;
  return vec4(col * disc + uPlAtm * halo * 0.45, max(disc, halo * 0.45));
}
float sunDiscM(vec3 d){
  float ang = acos(clamp(dot(d, uSunDir), -1.0, 1.0));
  float r = ang / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return (1.0 - smoothstep(1.0 - aa, 1.0 + aa, r)) * (1.0 - 0.18*r*r);
}
vec3 skyM(vec3 d, out float raySrc){
  float e = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uSkyHor, uSkyTop, smoothstep(0.0, 0.35, e));
  float m = max(dot(d, uSunDir), 0.0);
  float glare = pow(m, 900.0) * 1.2 + pow(m, 120.0) * 0.035;   // lens glare only, tight: no air, a black sky
  c += uStars > 0.0 ? starField(d) * (1.0 - smoothstep(0.0, 0.9, pow(m, 30.0))) : vec3(0.0);
  vec4 pl = planetCol(d);
  c = mix(c, pl.rgb, pl.a);
  c += uGlowM * glare * uSunVis;
  c += uSunCol * sunDiscM(d);
  raySrc = 0.0;
  return c;
}

/* ---------------- far crater walls: three painted layers, lit crests ---------------- */
vec4 walls(vec3 d, float Dmax){
  float az = atan(d.x, d.z);
  float el = d.y / max(length(d.xz), 1e-4);
  vec4 res = vec4(0.0);
  float prox = pow(max(dot(normalize(vec3(d.x, 0.0, d.z) + vec3(1e-5)), normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 6.0);
  for (int i = 2; i >= 0; i--){
    float Z = i == 0 ? 420.0 : i == 1 ? 1100.0 : 3400.0;
    if (Z > Dmax) continue;
    float H = i == 0 ? 9.0 : i == 1 ? 26.0 : 120.0;
    float fr = i == 0 ? 0.012 : i == 1 ? 0.004 : 0.0011;
    float X = az * Z;
    float ridge = fbm1(X * fr + float(i) * 13.0);
    float jag = (vnoise1(X * fr * 12.0) - 0.5) * 0.10;
    float h = H * (0.25 + 0.9 * ridge + jag);
    float top = (h - uCam.y) / Z;
    float px = (top - el) * uF;
    float cov = clamp(px + 0.5, 0.0, 1.0) * smoothstep(Z * 0.92, Z, Dmax);
    if (cov <= 0.0) continue;
    // nearer layers darker; a lit plane under the crest, broken by vertical strokes
    vec3 c = i == 0 ? uRegDark * 0.34 : i == 1 ? uRegDark * 0.5 + uSkyHor * 0.25 : uRegDark * 0.66 + uSkyHor * 0.6;
    float bn = vnoise(vec2(X * fr * 40.0, 0.5));
    float bandW = (i == 0 ? 2.5 : 4.0) * (0.6 + 0.8 * bn);
    float band = 1.0 - smoothstep(bandW, bandW + 1.5, px);
    c = mix(c, c * 1.5 + uKey * (0.015 + 0.03 * prox), band * 0.75);
    float ck = i == 0 ? 0.55 : i == 1 ? 0.16 : 0.06;                    // only the near crest gets a hard lit line
    c += uKey * ck * exp(-max(px, 0.0) / 1.1) * (0.2 + 1.3 * prox);
    res = vec4(mix(res.rgb, c, cov), max(res.a, cov));
  }
  return res;
}

/* ---------------- the ground: brush strokes and value planes ---------------- */
float sunShadow(vec3 p){
  float res = 1.0, t = 0.06;
  for (int i = 0; i < 30; i++){
    vec3 q = p + uSunDir * t;
    float dh = q.y - terrain(q.xz);
    res = min(res, 28.0 * dh / t);
    if (res < 0.0) break;
    t += 0.05 + t * 0.12;
    if (t > 120.0) break;
  }
  return smoothstep(0.0, 1.0, res);
}
vec3 groundM(vec3 P, vec3 dn, float D, bool near_){
  float e = 0.06 + D * 0.004;                   // a wide normal kernel: the big forms, not bumps
  float h0 = near_ ? terrain(P.xz) : 0.0;
  vec3 n = near_ ? normalize(vec3(h0 - terrain(P.xz + vec2(e, 0.0)), e, h0 - terrain(P.xz + vec2(0.0, e)))) : vec3(0.0, 1.0, 0.0);
  float fz = D * D / (uF * max(uCam.y, 0.3));    // metres of ground per pixel (depth)
  float fade = 1.0 - smoothstep(0.05, 0.35, fz);   // fine strokes stop where they would speckle
  float fadeC = 1.0 - smoothstep(0.3, 2.5, fz);    // broad strokes carry further
  // brush strokes laid across the view: long in x, thin in z, wobbling
  float b1 = vnoise(vec2(P.x * 0.42 + 0.5 * sin(P.z * 0.55), P.z * 2.4)) - 0.5;
  float b2 = vnoise(vec2(P.x * 0.11 + 0.3 * sin(P.z * 0.21), P.z * 0.5) + 9.0) - 0.5;
  float brush = b1 * fade * 0.7 + b2 * fadeC * 0.7;
  // albedo: two regolith tones in broad patches with brushy edges; bright ejecta round the craters
  float pa = fbm3(P.xz * vec2(0.05, 0.09) + 3.0) + brush * 0.16;
  vec3 alb = mix(uRegB, uRegA, smoothstep(0.47, 0.52, pa));
  float ej = 0.0, rimL = 0.0;
  vec2 sxz = normalize(uSunDir.xz);
  float wpx = 1.7 * fz;                          // a crest line about 2 px wide at any distance
  for (int i = 0; i < NC; i++){
    vec4 C = uCraters[i];
    vec2 q = P.xz - C.xy; float lq = length(q); float r = lq / C.z;
    if (r > 2.2) continue;
    float ang = atan(q.y, q.x);
    ej += exp(-pow((r - 1.3) / 0.32, 2.0)) * 0.28 * smoothstep(0.4, 0.62, vnoise(vec2(ang * 7.0, r * 2.0)) + brush * 0.4);
    float side = dot(q / max(lq, 1e-4), sxz);    // +1 on the crest toward the sun
    float w = max(0.04, wpx / C.z);
    rimL = max(rimL, exp(-pow((r - 1.0 - 0.025 * side) / w, 2.0)) * smoothstep(-0.7, 0.5, side + 0.25 * b1));
  }
  alb *= (1.0 + ej) * (1.0 + brush * 0.48);   // the strokes show in the paint itself [painter-lab: 0.34 -> 0.48]
  alb = pkPasses(alb, P.xz * vec2(0.35, 1.6), 0.1 * fadeC, 4.0);   // [painter-lab] warm and cool passes laid across the view
  alb *= 0.84 + 0.34 * smoothstep(0.36, 0.64, pkStroke(P.xz, vec2(18.0, 3.2), 3.0)) * fadeC + 0.08 * (1.0 - fadeC);   // [painter-lab] long bands across the mid plain
  // the key: three lit values and the cast-shadow value; seams break along the strokes
  float ndl = dot(n, uSunDir);
  float sh = near_ ? sunShadow(P + n * 0.03) : 1.0;
  float kv = clamp(0.72 + (ndl - uSunDir.y) * 7.5 + brush * 0.22, 0.0, 1.0);   // gentle swells show as planes
  kv = planes(kv, 4.0, 0.12);
  float shk = smoothstep(0.3, 0.7, sh + brush * 0.3 * fade);
  float key = kv * shk * smoothstep(-0.02, 0.03, ndl);
  vec3 col = alb * (uKey * key * 0.62 * uSunVisG + uFill * (0.55 + 0.45 * n.y));
  // crater crests catch the sun
  col += uRimG * rimL * (0.35 + 0.65 * shk) * uSunVisG * (0.5 + 0.5 * fadeC);
  // dry-brush scumbles of light where the ground faces the sun
  col += uKey * 0.035 * smoothstep(0.12, 0.3, b1) * fade * kv * shk * uSunVisG;
  // the regolith's glare path toward the sun, laid in strokes
  vec3 rr = reflect(dn, n);
  float sheen = pow(max(dot(rr, uSunDir), 0.0), 30.0);
  col += uGlowM * sheen * 0.05 * shk * clamp(0.5 + brush * 1.6, 0.0, 1.0) * uSunVisG;
  // [painter-lab] the glare path toward the low sun as broken horizontal strokes, not a smooth sheen
  float gp = pow(max(dot(rr, uSunDir), 0.0), 8.0) * smoothstep(0.45, 0.75, pkStroke(P.xz, vec2(2.2, 0.16), 5.0)) * fadeC;
  col += uGlowM * gp * 0.06 * shk * uSunVisG;
  // [painter-lab] the shadow side of every swell cools, the lit side warms (the beach's temperature split)
  col *= mix(vec3(0.9, 0.95, 1.08), vec3(1.06, 1.0, 0.92), kv * shk);
  // painting depth: the far ground flattens into one band (no air: value, not haze)
  col = mix(col, uRegDark * 0.16 + uFill * 0.05, smoothstep(60.0, 900.0, D) * 0.55);
  // the foreground falls into the dark like the beach's
  col *= mix(0.55, 1.0, smoothstep(2.5, 9.0, D));
  // effect light (flares, flashlights, explosions): a pool in the regolith's own colour
  col += alb * fxLight(vec3(P.x, near_ ? h0 : P.y, P.z), 1.0) * 1.6;
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 col;
  vec3 ro = uCam;
  vec3 rd = dn;
  float tHit = -1.0;
  float TMAX = 160.0;
  if (rd.y < 0.02){
    float t = 0.0;
    if (ro.y > 1.6 && rd.y < 0.0) t = (ro.y - 1.6) / (-rd.y);
    float lastT = t;
    for (int i = 0; i < 110; i++){
      vec3 p = ro + rd * t;
      float dh = p.y - terrain(p.xz);
      if (dh < 0.0){
        float a = lastT, b = t;
        for (int j = 0; j < 7; j++){ float m = 0.5*(a + b); vec3 q = ro + rd * m; if (q.y - terrain(q.xz) < 0.0) b = m; else a = m; }
        tHit = 0.5*(a + b); break;
      }
      lastT = t;
      t += max(dh / (abs(rd.y) + 0.45), 0.01 + 0.003 * t);
      if (t > TMAX) break;
    }
  }
  if (tHit > 0.0){
    vec3 P = ro + rd * tHit;
    depth = tHit;
    col = groundM(P, rd, tHit, true);
  } else if (rd.y < -0.0005){
    float D = (ro.y + 0.05) / (-rd.y);
    depth = D;
    vec3 P = ro + rd * D;
    col = groundM(P, rd, D, false);
    vec4 wl = walls(d, D);
    col = mix(col, wl.rgb, wl.a);
  } else {
    col = skyM(dn, raySrc);
    vec4 wl = walls(d, 1e9);
    col = mix(col, wl.rgb, wl.a);
  }
  return col;
}
`;

  /* ---------------- boulders: faceted, chipped blocks with lit planes and a rim ---------------- */
  const V3 = {
    sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
    cross: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
    dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
    norm: (a) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
  };
  function makeRock(r, x, z, s) {
    const n = 6 + Math.floor(r() * 3);
    const w = s * lerp(0.9, 1.6, r()), d = s * lerp(0.8, 1.3, r()), h = s * lerp(0.45, 0.95, r());
    const rot = r() * TAU, tx = (r() - 0.5) * 0.6, tz = (r() - 0.5) * 0.6;
    const base = [], top = [], ht = [];
    for (let i = 0; i < n; i++) {
      const a = rot + (i + (r() - 0.5) * 0.55) / n * TAU;
      const rb = 1 + (r() - 0.5) * 0.3;
      base.push([Math.cos(a) * rb * w * 0.5, Math.sin(a) * rb * d * 0.5]);
      const rt = lerp(0.55, 0.86, r()), a2 = a + (r() - 0.5) * 0.3;
      const p = [Math.cos(a2) * rt * rb * w * 0.5, Math.sin(a2) * rt * rb * d * 0.5];
      top.push(p);
      // the shoulder ring leans with the top plane; a chip knocks one or two shoulders down
      ht.push(h * (lerp(0.72, 0.92, r()) + (p[0] / w) * tx + (p[1] / d) * tz) * (r() < 0.18 ? 0.74 : 1));
    }
    return { x, z, w, d, h, n, base, top, ht, apex: [(r() - 0.5) * w * 0.22, (r() - 0.5) * d * 0.22], seed: Math.floor(r() * 1e6), tone: r() };
  }
  function rockVerts(rk, gy) {
    const P = (p, y) => [rk.x + p[0], gy + y, rk.z + p[1]];
    return { B: rk.base.map((p) => P(p, -0.04)), T: rk.top.map((p, i) => P(p, rk.ht[i])), A: P(rk.apex, rk.h) };
  }
  function drawRock(ctx, cam, rk, st, ground) {
    const gy = ground(rk.x, rk.z);
    const { B, T, A } = rockVerts(rk, gy);
    const pr = (p) => cam.p(p[0], p[1], p[2]);
    const hull = FILM.hull(B.concat(T, [A]).map(pr));
    const hpath = (c) => { c.beginPath(); hull.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
    const k = cam.pxPerMXZ(rk.x, rk.z);
    const Lt = st.lightAt(rk.x, gy + rk.h, rk.z);
    const rw = clamp(0.028 * k, 0.8, 3.0), ox = Lt.lx * rw, oy = -Lt.ly * rw;
    const pal = st.pal;
    const base = mix(pal.rock, pal.rockDark, rk.tone * 0.7);
    const shadeC = st.shade(base, 0.9);
    const litC = mix(SE.scale(pal.rockLit, 0.85), pal.rim, 0.25);
    // the rim crescent: the silhouette in the rim colour, the planes laid over it shifted away from the light
    ctx.save(); hpath(ctx); ctx.clip();
    ctx.fillStyle = css(shadeC); hpath(ctx); ctx.fill();
    ctx.globalAlpha = st.rimA * Lt.prox; ctx.fillStyle = css(pal.rim); hpath(ctx); ctx.fill(); ctx.globalAlpha = 1;
    ctx.translate(-ox, -oy);
    const faces = [];
    for (let i = 0; i < rk.n; i++) { const j = (i + 1) % rk.n; faces.push([B[i], B[j], T[j], T[i]]); faces.push([T[i], T[j], A]); }
    const camP = [cam.x, cam.y, cam.z], list = [];
    for (const f of faces) {
      const nrm = V3.norm(V3.cross(V3.sub(f[1], f[0]), V3.sub(f[f.length - 1], f[0])));
      const cen = f.reduce((a, p) => [a[0] + p[0] / f.length, a[1] + p[1] / f.length, a[2] + p[2] / f.length], [0, 0, 0]);
      // outward normal (the ring runs either way round): point it away from the rock's middle
      const mid = [rk.x, gy + rk.h * 0.35, rk.z];
      const nn = V3.dot(nrm, V3.sub(cen, mid)) < 0 ? [-nrm[0], -nrm[1], -nrm[2]] : nrm;
      if (V3.dot(nn, V3.sub(camP, cen)) <= 0) continue;
      list.push({ f, n: nn, d: cam.toCam(cen[0], cen[1], cen[2])[2] });
    }
    list.sort((a, b) => b.d - a.d);
    const rr = SE.rng(rk.seed);
    for (const it of list) {
      const lit = Math.max(0, V3.dot(it.n, st.sunDir)), sky = Math.max(0, it.n[1]);
      // painted planes: shade, a sky-lit top value, and two lit values for planes that face the low sun
      let c = mix(shadeC, pal.upper, 0.22 * sky);
      c = mix(c, litC, smooth(0.05, 0.12, lit) * (0.45 + 0.55 * smooth(0.25, 0.35, lit)));
      c = mix(c, SE.scale(c, 0.9 + 0.2 * rr()), 0.6);   // each plane its own dab of paint
      ctx.fillStyle = css(c);
      ctx.beginPath(); it.f.forEach((p, i) => { const q = pr(p); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fill();
    }
    // dry-brush: a few strokes across the planes on the big rocks, and a crack
    const big = rk.w * k;
    if (big > 26) {
      ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const a = pr([rk.x + (rr() - 0.5) * rk.w * 0.6, gy + rk.h * lerp(0.2, 0.8, rr()), rk.z - rk.d * 0.4]);
        const L = (0.15 + rr() * 0.25) * rk.w * k;
        ctx.strokeStyle = css(rr() < 0.5 ? SE.scale(shadeC, 0.8) : mix(shadeC, pal.upper, 0.35), 0.35);
        ctx.lineWidth = Math.max(0.7, 0.025 * k * rk.h);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(a[0] + L, a[1] + (rr() - 0.5) * L * 0.25); ctx.stroke();
      }
      const c0 = pr(T[Math.floor(rr() * rk.n)]), c1 = pr([rk.x + (rr() - 0.5) * rk.w * 0.3, gy + rk.h * 0.15, rk.z - rk.d * 0.45]);
      ctx.strokeStyle = css(SE.scale(shadeC, 0.6), 0.5); ctx.lineWidth = Math.max(0.6, 0.012 * k);
      ctx.beginPath(); ctx.moveTo(c0[0], c0[1]); ctx.quadraticCurveTo((c0[0] + c1[0]) / 2 + 0.05 * k, (c0[1] + c1[1]) / 2, c1[0], c1[1]); ctx.stroke();
    }
    ctx.restore();
    // the base sinks into the regolith: a dark band at the foot
    ctx.save(); hpath(ctx); ctx.clip();
    const bl = cam.p(rk.x, gy, rk.z - rk.d * 0.45);
    const lg = ctx.createLinearGradient(0, bl[1] - rk.h * 0.3 * k, 0, bl[1]);
    lg.addColorStop(0, css(pal.shadow, 0)); lg.addColorStop(1, css(pal.shadow, 0.5));
    ctx.fillStyle = lg; ctx.fillRect(bl[0] - rk.w * k, bl[1] - rk.h * 0.3 * k, rk.w * 2 * k, rk.h * k);
    ctx.restore();
  }
  function rockShadow(ctx, cam, rk, sd, tanE, ground) {
    const gy = ground(rk.x, rk.z);
    const { B, T, A } = rockVerts(rk, gy);
    const q = B.map((p) => cam.p(p[0], gy, p[2]));
    for (const p of T.concat([A])) q.push(FIG.shadowPt(cam, p[0], p[1], p[2], ground, sd, tanE));
    const h = FILM.hull(q);
    ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  }

  /* ---------------- dust kicked by feet, knees and hands ---------------- */
  const hash = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123; return s - Math.floor(s); };
  function burstsFor(W, g) {
    const out = [];
    W.actors.forEach((A, ai) => {
      for (let i = 0; i < 2; i++) {
        A.feet[i].steps.forEach((s, si) => {
          const dx = s.to.x - s.from.x, dz = s.to.z - s.from.z, L = Math.hypot(dx, dz);
          if (L < 0.12) return;
          const dir = [dx / L, dz / L];
          const seed = ai * 1000 + i * 500 + si;
          // toe-off: thrown back and up; landing: a low splash forward and to the sides
          out.push({ t: s.t0, x: s.from.x + Math.cos(s.from.th) * 0.12, z: s.from.z + Math.sin(s.from.th) * 0.12, n: Math.round(6 + 8 * Math.min(L, 1.2)), seed, kind: 'kick', dir, p: Math.min(L, 1.3) });
          out.push({ t: s.t1, x: s.to.x, z: s.to.z, n: Math.round(5 + 6 * Math.min(L, 1.2)), seed: seed + 77, kind: 'land', dir, p: Math.min(L, 1.3) });
        });
      }
      // knees that come down onto the ground
      let was = false;
      for (let fi = 1; fi < A.frames.length; fi++) {
        const S = A.frames[fi]; if (!S) continue;
        for (let i = 0; i < 2; i++) {
          const kn = S.legs[i].knee, gy = W.ground(kn[0], kn[2]);
          const down = kn[1] - gy < 0.09 * A.B.H;
          if (down && !was) out.push({ t: fi / 24, x: kn[0], z: kn[2], n: 26, seed: ai * 7000 + fi, kind: 'land', dir: [Math.cos(S.root.th), Math.sin(S.root.th)], p: 1.4 });
          if (i === 1) was = down || (S.legs[0].knee[1] - W.ground(S.legs[0].knee[0], S.legs[0].knee[2]) < 0.09 * A.B.H);
        }
      }
    });
    return out;
  }
  function drawBurst(ctx, cam, b, st, g, ground, T) {
    const tau = T - b.t;
    if (tau < 0 || tau > 2.6) return;
    const col = mix(st.shade(st.pal.dust, 1.1), st.pal.rim, 0.55);
    for (let j = 0; j < b.n; j++) {
      const h1 = hash(b.seed * 13.1 + j * 1.7), h2 = hash(b.seed * 7.3 + j * 3.1), h3 = hash(b.seed * 3.7 + j * 5.3), h4 = hash(b.seed * 9.9 + j * 0.7);
      let vx, vz, vy;
      if (b.kind === 'kick') {
        const sp = (0.35 + 0.8 * h1) * b.p, side = (h2 - 0.5) * 0.7;
        vx = -b.dir[0] * sp - b.dir[1] * side; vz = -b.dir[1] * sp + b.dir[0] * side; vy = (0.35 + 0.75 * h3) * b.p;
      } else {
        const a = h1 * TAU, sp = (0.15 + 0.55 * h2) * b.p;
        vx = Math.cos(a) * sp + b.dir[0] * 0.25 * b.p; vz = Math.sin(a) * sp + b.dir[1] * 0.25 * b.p; vy = (0.15 + 0.5 * h3) * b.p;
      }
      const tf = 2 * vy / g;
      if (tau > tf) continue;   // landed: gone into the regolith
      const x = b.x + vx * tau, z = b.z + vz * tau, y = ground(b.x, b.z) + 0.02 + vy * tau - 0.5 * g * tau * tau;
      const p = cam.pk(x, y, z), p2 = cam.pk(x - vx / 24, y - (vy - g * tau) / 24, z - vz / 24);
      const sz = Math.max(0.7, (0.008 + 0.012 * h4) * p[3]);
      ctx.strokeStyle = css(col, 0.85 * (1 - smooth(0.75, 1, tau / tf) * 0.6)); ctx.lineWidth = sz; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(p2[0], p2[1]); ctx.lineTo(p[0] + 0.01, p[1]); ctx.stroke();
    }
  }

  LIB.registerSet('moon-surface', {
    deps: { sets: ['_paint'] },   // [painter-lab] the painter kit
    label: 'Moon surface',
    about: 'Airless grey plain painted in value planes: craters with lit crests, faceted boulders, a black sky with a few stars, a painted planet, a hard low sun behind the action; boot prints and ballistic dust.',
    params: { sunAz: -0.16, sunElev: 0.13, planetAz: 0.36, planetEl: 0.2, planetR: 0.085, planetPhase: 0.35, rocks: 34, rockSeed: 9, stars: 0.05, clearZ0: 6.6, clearZ1: 11.6, clearX0: -12, clearX1: 12, variant: 'low-sun' },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 2.0, z: -2.0, yaw: 0.06, F: 820, py: 430 },
      stage: { x: -0.5, z: 9.0, cam: { x: -0.4, y: 1.35, z: 2.4, yaw: 0.0, F: 1150, py: 360 } },
      costumes: ['space-suit'],
    },
    create(set, spec) {
      if (set.variant === 'high-sun' && spec.set && spec.set.sunElev === undefined) set.sunElev = 0.5;
      const craters = set.craters || CRATERS;
      const ground = (x, z) => { let h = hBase(x, z); for (const C of craters) h += craterH(x, z, C); return h; };
      const G = 1.62;
      const sl = Math.hypot(set.sunAz, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunAz / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const pc = Math.cos(set.planetEl);
      const plDir = [Math.sin(set.planetAz) * pc, Math.sin(set.planetEl), Math.cos(set.planetAz) * pc];
      const SUN_R = 0.012;
      const C16 = [];
      for (let i = 0; i < 16; i++) { const c = craters[i] || [0, -999, 1, 0]; C16.push(c[0], c[1], c[2], c[3]); }
      let bursts = null;
      const inst = {
        glsl: LIB.set('_paint').glsl + WORLD(Math.min(16, craters.length)),   // [painter-lab] the painter kit
        ground, gravity: G,
        wind: () => [0, 0, 0],
        /* a low-gravity lope for everyone on this set (a costume or a segment can override) */
        gait: { lope: 0.8, cadence: 0.78, bob: 1.7, lift: 1.25, kick: 0.35 },
        shadow: {
          elev: set.sunElev, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.86, blur: 0.6, contactAlpha: 0.75, contactBlur: 0.8, color: PAL.shadow, taper: true,
        },
        build(W, r) {
          const rr = SE.rng(set.rockSeed || 9);
          W.dress.rocks = [];
          for (let i = 0; i < (set.rocks || 0); i++) {
            const far = rr();
            const x = lerp(-26, 26, rr()), z = lerp(2.4, 2.4 + 60 * far * far, rr());
            const s = lerp(0.12, 0.9, Math.pow(rr(), 2.2)) * (1 + far * 1.5);
            if (z > set.clearZ0 - s && z < set.clearZ1 + s && x > set.clearX0 && x < set.clearX1) continue;
            W.dress.rocks.push(makeRock(rr, x, z, s));
          }
          for (const extra of set.extraRocks || []) W.dress.rocks.push(makeRock(rr, extra[0], extra[1], extra[2]));
          bursts = burstsFor(W, G);
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          /* the palette goes through the grade first (scene regrades, night, overcast, dust) */
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : Object.assign({}, PALC);
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.sunElev, sunVis: 1, sunK: 1, sunXY, sunDir, windAt: () => 0, sceneT, shot: info.shot, filmT: info.t, rimA: 1.0, shaderTime: sceneT, gravity: G };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.08);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.7 + 0.3 * Math.exp(-l / 700) };
          };
          st.hazeK = () => 0;
          st.hazeColXZ = () => pal.regDark;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 40), uSunVis: behind ? 0 : 1, uSunVisG: 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSkyTop: lin(pal.skyTop), uSkyHor: lin(pal.skyHor), uGlowM: lin(pal.glow, 1.6), uGlow: lin(pal.glow, 1.0),
            uPlDir: plDir, uPlR: set.planetR, uPlPhase: set.planetPhase, uPlLight: 2.3,
            uPlSea: lin(pal.plSea), uPlLand: lin(pal.plLand), uPlLand2: lin(pal.plLand2), uPlCloud: lin(pal.plCloud), uPlAtm: lin(pal.plAtm), uPlNight: lin(pal.plNight),
            uRegA: lin(pal.regA), uRegB: lin(pal.regB), uRegDark: lin(pal.regDark), uKey: lin(pal.key), uFill: lin(pal.fill, 0.18), uRimG: lin(pal.rim, 0.32),
            uCraters: C16, uStars: set.stars,
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: [0, 0, 0],
            uExposure: 1.0, uBloomK: 0.34, uSat: 1.0, uVignette: 0.36, uFlare: behind ? 0 : 0.035, uFlareCol: lin('#ffd2a0'),
            uShadowTint: [0.84, 0.9, 1.14], uHighTint: [1.06, 1.0, 0.9],
          };
          return st;
        },
        /* boot prints: pressed into the regolith wherever a foot has landed */
        drawGround(ctx, cam, st, W) {
          const T = st.sceneT;
          for (const A of W.actors) for (let i = 0; i < 2; i++) for (const s of A.feet[i].steps) {
            if (s.t1 > T) continue;
            const p = s.to, L = Math.hypot(s.to.x - s.from.x, s.to.z - s.from.z);
            if (L < 0.12) continue;
            const q = cam.toCam(p.x, 0, p.z); if (q[2] < 0.5) continue;
            const c = Math.cos(p.th), sn = Math.sin(p.th), bl = 0.17 * A.B.H, bw = 0.065 * A.B.H;
            const gy = ground(p.x, p.z);
            const pts = [];
            for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; const u = Math.cos(a) * bl * 0.5 + 0.03, v = Math.sin(a) * bw * (Math.cos(a) > 0 ? 0.52 : 0.42); pts.push(cam.p(p.x + c * u + sn * v, gy, p.z + sn * u - c * v)); }
            ctx.fillStyle = css(st.pal.shadow, 0.42);
            ctx.beginPath(); pts.forEach((s2, k) => (k ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.fill();
            // the wall nearest the camera faces the low sun: a thin lit edge
            const kk = cam.pxPerMXZ(p.x, p.z);
            ctx.strokeStyle = css(st.pal.rim, 0.32); ctx.lineWidth = Math.max(0.5, 0.012 * kk);
            ctx.beginPath(); for (let k = 3; k <= 11; k++) { const s2 = pts[k]; if (k === 3) ctx.moveTo(s2[0], s2[1] + 0.6); else ctx.lineTo(s2[0], s2[1] + 0.6); } ctx.stroke();
          }
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) { for (const rk of W.dress.rocks) { const q = cam.toCam(rk.x, 0, rk.z); if (q[2] > 0.3) rockShadow(ctx, cam, rk, sd, tanE, ground); } },
        near(add, st, cam, W) {
          for (const rk of W.dress.rocks) add(rk.x, rk.z, (c) => drawRock(c, cam, rk, st, ground), rk.w + 1);
          for (const b of bursts || []) {
            if (st.sceneT < b.t || st.sceneT > b.t + 2.6) continue;
            const q = cam.toCam(b.x, 0, b.z); if (q[2] < 0.4) continue;
            add.at(q[2] - 0.05, (c) => drawBurst(c, cam, b, st, G, ground, st.sceneT));
          }
        },
      };
      return inst;
    },
  });
})();
