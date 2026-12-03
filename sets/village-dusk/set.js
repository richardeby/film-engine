/* ============================================================================
   SET: village-dusk  -  a medieval village lane at dusk. [places2-lab]
   ----------------------------------------------------------------------------
   The camera looks along +z down a muddy lane toward a low sun. Thatched cottages
   line both sides: timber-framed limewashed walls on a painted-stone plinth (or all
   stone), thick thatch with a cut ridge, stone chimneys with smoke rising. The sun
   comes in low from ahead and to the right, so the right-hand cottages throw long
   shadows across the lane and the light reaches it only through the gaps between
   them (streaks across the mud); the lane's ruts and puddles mirror the sky. A
   crossing lane with a stone well, a treeline and hazed hills close the view.
   Painted with the painter kit (sets/_paint): pkStone on every stone face (its first
   use in a still), pkPasses, pkStepsC, pkGrime, pkStroke, pkFg; the near trees are
   PK.foliage. The cottages, the well and the treeline are in the world shader (so
   they sit behind every figure: keep figures in front of them on screen); fences,
   carts, haystacks, tufts and the near trees are canvas and sort with the figures.
   Parameters (scene spec: set: { name: 'village-dusk', ... }):
     sunS, sunElev     sun azimuth (x/z slope) and elevation (rad)
     cottages          [{x, z, w, d, h, rise, yaw, kind: 0 timber-framed | 1 stone | 2 tower,
                         chim: v (local z of the chimney, null = none), lit: 0..1 windows lit}]
     lane              {hw (half width), amp, freq, rut} the lane's centre x = amp sin(freq z)
     well              {x, z, r, h} or false
     smoke             chimney smoke on (true)
     carts, stacks     [{x, z, yaw}] hay carts and haystacks (canvas, sort with the figures)
     fences            [[x0, z0, x1, z1], ...] post-and-rail runs
     trees             [{x, z, r, h}] near trees (canvas foliage)
     tufts             foreground tufts (seeded count)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  /* dusk: a deep violet zenith, rose and amber at the horizon, a low gold sun; cool lavender shade */
  const PAL0 = {
    zenith: '#28304e', upper: '#5a5878', low: '#b8786a', lowSun: '#f0a05a', horizon: '#a87468', horizonSun: '#ffc274',
    glow: '#ff9a48', sun: '#ffb460', cloud: '#7a5a6a', cloudLit: '#f2a070', cloudDk: '#3e3a56',
    mist: '#9a7a7a', mistSun: '#e8a878', amb: '#5c5a7a', sunG: '#ffa860', rim: '#ffbc7a', veil: '#2a2638',
    mud: '#3a2c24', earth: '#5a4634', grass: '#505434', haze: '#8a7280', hill: '#3c3648', hillFar: '#6a5a70', tree: '#2a2830',
    stoneDk: '#4e4642', stoneLt: '#b4a48c', daub: '#cabb9c', timber: '#3a2a22', thatch: '#9a7a4a', thatchDk: '#5a4a34',
    win: '#ffb050', smoke: '#6e6270', smokeDk: '#463e4c', smokeSun: '#e8a478', horizonSun2: '#ffd090', low2: '#c08070',
    wood: '#4a3626', woodDk: '#2e221a', hay: '#b09050', hayDk: '#6a5432', leaf: '#2e3424', leafMid: '#3e4430', leafLit: '#7a6a3a',
  };
  const PALC = {};
  for (const k in PAL0) PALC[k] = SE.hex(PAL0[k]);
  const MAXC = 12;

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uVSunVisG, uVCotN;
uniform vec3 uVZenith, uVUpper, uVLow, uVLowSun, uVHorizon, uVHorizonSun, uVGlow, uVCloud, uVCloudLit, uVCloudDk;
uniform vec3 uVMud, uVEarth, uVGrass, uVAmbG, uVSkyG, uVSunG, uVHaze, uVHill, uVHillFar, uVTree;
uniform vec3 uVStoneDk, uVStoneLt, uVDaub, uVTimber, uVThatch, uVThatchDk, uVWin, uVRim;
uniform vec4 uVCotA[${MAXC}];   // x, z, w (local x), d (local z, along the ridge)
uniform vec4 uVCotB[${MAXC}];   // wall height, roof rise, yaw, kind
uniform vec4 uVCotC[${MAXC}];   // chimney local z (or -99), chimney top, windows lit 0..1, seed
uniform vec4 uVLane;            // half width, curve amp, curve freq, rut offset
uniform vec4 uVWell;            // x, z, r, h (r = 0: none)

float laneX(float z){ return uVLane.y * sin(z * uVLane.z); }

vec3 skyGradV(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5 * dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uVHorizon, uVHorizonSun, pow(az, 6.0));
  vec3 low = mix(uVLow, uVLowSun, pow(az, 5.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.07, e));
  c = mix(c, uVUpper, smoothstep(0.07, 0.36, e));
  c = mix(c, uVZenith, smoothstep(0.3, 0.9, e));
  return c;
}
float sunDiscV(vec3 d){
  float az = atan(d.x, d.z) - atan(uSunDir.x, uSunDir.z);
  float el = asin(clamp(d.y, -1.0, 1.0)) - asin(clamp(uSunDir.y, -1.0, 1.0));
  float r = length(vec2(az, el)) / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
}
/* dusk clouds: long streaks laid along the horizon with crisp edges, their undersides lit by the sun */
vec4 cloudsV(vec3 d){
  float e = d.y;
  if (e < 0.012) return vec4(0.0);
  float az = atan(d.x, d.z);
  vec2 q = vec2(az * 3.2 / (e * 2.5 + 0.35) + uTime * 0.004, e * 18.0);
  float a = pkStroke(q, vec2(1.4, 0.32), 3.0);
  float b = pkStroke(q + vec2(4.0, 1.3), vec2(0.6, 0.22), 7.0);
  float n = a * 0.62 + b * 0.42 + 0.1 * vnoise(q * vec2(3.0, 6.0));
  float band = smoothstep(0.015, 0.06, e) * (1.0 - smoothstep(0.3, 0.55, e));
  float th = 0.7 - 0.08 * band;
  float dens = smoothstep(th, th + 0.025, n) * band;
  if (dens <= 0.0) return vec4(0.0);
  float m = max(dot(normalize(d), uSunDir), 0.0);
  float core = smoothstep(th + 0.03, th + 0.14, n);
  vec3 col = mix(uVCloudLit, uVCloud, core * 0.75);
  col = mix(col, uVCloudDk, smoothstep(0.12, 0.42, e) * 0.7);
  col += uVGlow * pow(m, 5.0) * 0.7 * (1.0 - 0.6 * core);
  col *= 0.94 + 0.1 * vnoise(q * vec2(5.0, 11.0));
  return vec4(col, dens);
}
vec3 skyV(vec3 d, out float raySrc){
  vec3 c = skyGradV(d);
  float m = max(dot(d, uSunDir), 0.0);
  c += uVGlow * (0.2 * pow(m, 6.0) + 0.4 * pow(m, 70.0));
  vec4 cl = cloudsV(d);
  float disc = sunDiscV(d);
  c = mix(c, cl.rgb, cl.a);
  c += uSunCol * disc * uSunVis * (1.0 - 0.8 * cl.a);
  raySrc = (disc * (1.0 - cl.a * 0.85) * 1.2 + pow(m, 40.0) * 0.5 * (1.0 - cl.a * 0.6)) * uSunVis;
  return c;
}
float ridgeV(float az, float D, float H, float seed){
  float h = H * (0.45 + 0.7 * fbm3(vec2(az * 3.0 + seed, seed * 0.3)));
  return (h - uCam.y) / D;
}
/* a treeline of round crowns (as d.y) at an azimuth: domes of random size, lobed */
float crownsV(float az, float D, float H, float K, float seed){
  float x = az * K + seed;
  float i = floor(x);
  float h = 0.0;
  for (int j = -1; j <= 1; j++){
    float c = i + float(j);
    float r = 0.6 + 0.55 * hash12(vec2(c, seed));
    float cx = c + 0.5 + (hash12(vec2(c, seed + 3.0)) - 0.5) * 0.6;
    float ht = H * (0.5 + 0.6 * hash12(vec2(c, seed + 7.0)));
    float dx = (x - cx) / r;
    if (abs(dx) < 1.0) h = max(h, ht + sqrt(1.0 - dx * dx) * r * H * 0.32 * (0.9 + 0.2 * vnoise(vec2(x * 7.0, c))));
  }
  // lower near the sun: the lane runs out to the fields there
  float dip = smoothstep(0.04, 0.3, abs(az - atan(uSunDir.x, uSunDir.z)));
  return (h * (0.35 + 0.65 * dip) - uCam.y) / D;
}

/* ---- the cottages: convex solids (half-space spans) ---- */
void vHs(vec3 o, vec3 r, vec3 n, float c, inout float tN, inout float tF, inout vec3 nN){
  float dn = dot(n, r), dist = c - dot(n, o);
  if (abs(dn) < 1e-7){ if (dist < 0.0) tN = 1e9; return; }
  float t = dist / dn;
  if (dn < 0.0){ if (t > tN){ tN = t; nN = n; } } else tF = min(tF, t);
}
/* one cottage in its local frame: part 0 walls and gables, 1 thatch, 2 chimney; returns t (or 1e9) */
float cotHit(vec3 o, vec3 r, vec4 A, vec4 B, vec4 C, out vec3 nL, out float part){
  float hw = A.z * 0.5, hd = A.w * 0.5, h = B.x, rise = B.y;
  float k = rise / hw;
  vec2 rn = normalize(vec2(k, 1.0));
  float ov = B.w > 1.5 ? 0.12 : 0.42, th = B.w > 1.5 ? 0.12 : 0.36;
  float best = 1e9; nL = vec3(0.0, 1.0, 0.0); part = -1.0;
  float tN = -1e9, tF = 1e9; vec3 nN = vec3(0.0);
  vHs(o, r, vec3(1.0, 0.0, 0.0), hw, tN, tF, nN); vHs(o, r, vec3(-1.0, 0.0, 0.0), hw, tN, tF, nN);
  vHs(o, r, vec3(0.0, 0.0, 1.0), hd, tN, tF, nN); vHs(o, r, vec3(0.0, 0.0, -1.0), hd, tN, tF, nN);
  vHs(o, r, vec3(0.0, -1.0, 0.0), 0.0, tN, tF, nN);
  vHs(o, r, vec3(rn.x, rn.y, 0.0), (h + rise) * rn.y, tN, tF, nN);
  vHs(o, r, vec3(-rn.x, rn.y, 0.0), (h + rise) * rn.y, tN, tF, nN);
  if (tN <= tF && tN > 0.0 && tN < best){ best = tN; nL = nN; part = 0.0; }
  for (int s = 0; s < 2; s++){
    float sg = s == 0 ? 1.0 : -1.0;
    tN = -1e9; tF = 1e9;
    vHs(o, r, vec3(-sg, 0.0, 0.0), 0.0, tN, tF, nN);
    vHs(o, r, vec3(sg, 0.0, 0.0), hw + ov, tN, tF, nN);
    vHs(o, r, vec3(0.0, 0.0, 1.0), hd + ov, tN, tF, nN); vHs(o, r, vec3(0.0, 0.0, -1.0), hd + ov, tN, tF, nN);
    vHs(o, r, vec3(sg * rn.x, rn.y, 0.0), (h + rise + th) * rn.y, tN, tF, nN);
    vHs(o, r, vec3(-sg * rn.x, -rn.y, 0.0), -(h + rise - 0.03) * rn.y, tN, tF, nN);
    if (tN <= tF && tN > 0.0 && tN < best){ best = tN; nL = nN; part = 1.0; }
  }
  if (C.x > -50.0){
    tN = -1e9; tF = 1e9;
    float cu = B.w > 1.5 ? 0.0 : 0.0, cw = 0.34;
    vHs(o, r, vec3(1.0, 0.0, 0.0), cu + cw, tN, tF, nN); vHs(o, r, vec3(-1.0, 0.0, 0.0), -(cu - cw), tN, tF, nN);
    vHs(o, r, vec3(0.0, 0.0, 1.0), C.x + cw, tN, tF, nN); vHs(o, r, vec3(0.0, 0.0, -1.0), -(C.x - cw), tN, tF, nN);
    vHs(o, r, vec3(0.0, 1.0, 0.0), C.y, tN, tF, nN); vHs(o, r, vec3(0.0, -1.0, 0.0), -(h * 0.5), tN, tF, nN);
    if (tN <= tF && tN > 0.0 && tN < best){ best = tN; nL = nN; part = 2.0; }
  }
  return best;
}
vec3 toLocalV(vec3 v, float yaw){ float c = cos(yaw), s = sin(yaw); return vec3(c * v.x - s * v.z, v.y, s * v.x + c * v.z); }
vec3 toWorldV(vec3 v, float yaw){ float c = cos(yaw), s = sin(yaw); return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z); }
/* the nearest cottage along ro + rd t (t < tMax) */
float cotsHit(vec3 ro, vec3 rd, float tMax, out vec3 Q, out vec3 nL, out float part, out float ci){
  float best = tMax; part = -1.0; ci = -1.0; Q = vec3(0.0); nL = vec3(0.0, 1.0, 0.0);
  for (int i = 0; i < ${MAXC}; i++){
    if (float(i) >= uVCotN) break;
    vec4 A = uVCotA[i], B = uVCotB[i], C = uVCotC[i];
    vec3 o = toLocalV(ro - vec3(A.x, 0.0, A.y), B.z), r = toLocalV(rd, B.z);
    // a bounding sphere first
    vec3 oc = o - vec3(0.0, (B.x + B.y) * 0.5, 0.0);
    float br = length(vec3(A.z * 0.5 + 0.6, (B.x + B.y) * 0.5 + 1.4, A.w * 0.5 + 0.6));
    float bb = dot(oc, r), rr = dot(r, r), cc = dot(oc, oc) - br * br;
    float disc = bb * bb - rr * cc;
    if (disc < 0.0) continue;
    if ((-bb - sqrt(disc)) / rr > best) continue;
    vec3 n; float pt;
    float t = cotHit(o, r, A, B, C, n, pt);
    if (t < best){ best = t; Q = o + r * t; nL = n; part = pt; ci = float(i); }
  }
  return best;
}
/* 1 in the sun, 0 in a cottage's shadow */
float cotSun(vec3 P){
  vec3 Q, n; float pt, ci;
  float t = cotsHit(P + uSunDir * 0.02, uSunDir, 400.0, Q, n, pt, ci);
  return t < 399.0 ? 0.0 : 1.0;
}

/* ---- the well: a stone drum (canvas paints its frame and roof) ---- */
float wellHit(vec3 ro, vec3 rd, float tMax, out vec3 Q, out vec3 n){
  Q = vec3(0.0); n = vec3(0.0, 1.0, 0.0);
  if (uVWell.z <= 0.0) return tMax;
  vec2 oc = ro.xz - uVWell.xy, r2 = rd.xz;
  float a = dot(r2, r2), b = dot(oc, r2), c = dot(oc, oc) - uVWell.z * uVWell.z;
  float disc = b * b - a * c;
  if (disc < 0.0 || a < 1e-9) return tMax;
  float t = (-b - sqrt(disc)) / a;
  float y = ro.y + rd.y * t;
  if (t > 0.0 && t < tMax && y >= 0.0 && y <= uVWell.w){ Q = ro + rd * t; n = normalize(vec3(Q.x - uVWell.x, 0.0, Q.z - uVWell.y)); return t; }
  if (rd.y < 0.0){
    float tt = (uVWell.w - ro.y) / rd.y; vec3 P = ro + rd * tt;
    if (tt > 0.0 && tt < tMax && length(P.xz - uVWell.xy) < uVWell.z){ Q = P; n = vec3(0.0, 1.0, 0.0); return tt; }
  }
  return tMax;
}

/* light on a world surface: sky ambient by facing, the low sun where it reaches, stepped into painted values */
vec3 litV(vec3 nW, float sun, vec2 q, float seed){
  float sky = 0.5 + 0.5 * nW.y;
  vec3 L = uVAmbG * (0.9 + 0.45 * sky) + uVSkyG * 0.22 * max(nW.y, 0.0);
  L += uVSunG * 0.07 * (1.0 - abs(nW.y));                     // warm bounce from the lit lane
  L += uVSunG * 1.15 * max(dot(nW, uSunDir), 0.0) * sun * uVSunVisG;
  return pkStepsC(L, 5.0, (pkStroke(q, vec2(1.6, 0.25), seed) - 0.5) * 0.3, 0.2, 0.6);
}

vec3 cotShade(vec3 Q, vec3 nL, float part, float ci, vec3 dn, float D, vec3 Pw){
  int i = int(ci);
  vec4 A = uVCotA[i], B = uVCotB[i], C = uVCotC[i];
  float hw = A.z * 0.5, hd = A.w * 0.5, h = B.x, rise = B.y, kind = B.w, seed = C.w;
  vec3 nW = toWorldV(nL, B.z);
  float detail = 1.0 - smoothstep(22.0, 70.0, D);
  float sun = cotSun(Pw + nW * 0.03);
  vec3 alb; vec3 emit = vec3(0.0);
  vec2 q;
  float back = pow(max(dot(dn, uSunDir), 0.0), 2.0);
  if (part > 0.5 && part < 1.5){
    // thatch: straw strokes down the slope, a cut ridge band with a scalloped edge, old thatch darker and mossy
    float sd = abs(Q.x);                                       // from the ridge (across)
    float sl = sd * length(vec2(1.0, rise / hw));              // along the slope (m)
    q = vec2(Q.z, sl);
    float fib = pkStroke(vec2(Q.z, sl), vec2(0.07, 0.7), seed + 2.0);
    float fib2 = pkStroke(vec2(Q.z + 3.0, sl), vec2(0.25, 1.4), seed + 5.0);
    float age = smoothstep(0.35, 0.75, fbm3(vec2(Q.z * 0.5, sl * 0.6) + seed));
    alb = mix(uVThatch, uVThatchDk, 0.25 + 0.55 * age);
    alb *= 0.78 + 0.3 * mix(0.5, fib, detail) + 0.16 * (fib2 - 0.5);
    alb = mix(alb, uVGrass * 0.8, smoothstep(0.62, 0.8, fbm3(vec2(Q.z * 1.1, sl * 1.3) + seed * 3.0)) * 0.35);
    float scal = 0.55 + 0.07 * cos(Q.z * 6.2832 / 0.55);
    float ridge = 1.0 - smoothstep(scal - 0.04, scal + 0.02, sl);
    alb = mix(alb, uVThatch * 1.12, ridge * 0.7);
    alb *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.05, abs(sl - scal + 0.02))) * detail;   // the ridge's lower lip
    float liggers = (1.0 - smoothstep(0.012, 0.03, abs(sl - 0.16))) + (1.0 - smoothstep(0.012, 0.03, abs(sl - 0.36)));
    alb *= 1.0 - 0.35 * liggers * detail * step(abs(Q.x), hw);
    // the eaves' cut ends and the underside are in deep shade
    if (kind > 1.5) alb = mix(uVStoneDk * 0.55, uVStoneDk * 0.8, fib2) * (0.85 + 0.3 * vnoise(vec2(Q.z * 3.0, sl * 4.0)));
    if (nL.y < 0.2) alb *= abs(nL.x) > 0.5 ? 0.62 : 0.5;
    if (nL.y < -0.2) alb *= 0.4;
    vec3 col = alb * litV(nW, sun, q * vec2(1.0, 2.0), seed);
    // backlight through the straw along the ridge: the thatch's top edge glows where the sun is behind it
    col += uVRim * alb * (1.0 - smoothstep(0.0, 0.32, sl)) * back * 1.3 * uVSunVisG;
    return col;
  }
  // walls, gables and chimneys
  bool side = abs(nL.x) > 0.5;
  float along = side ? Q.z : Q.x;
  float L = side ? hd : hw;
  q = vec2(along + seed * 3.7, Q.y);
  float plinth = 0.72 + 0.12 * vnoise(vec2(along * 1.7, seed));
  bool stone = kind > 0.5 || part > 1.5 || Q.y < plinth;
  if (stone){
    alb = pkStoneK(q * 1.9, seed + (side ? 0.0 : 5.0) + part * 3.0, detail, uVStoneDk, uVStoneLt, 2.4);
  } else {
    alb = uVDaub * (0.84 + 0.22 * fbm3(q * vec2(0.8, 1.3) + seed));
    alb = pkPasses(alb, q * vec2(1.4, 2.6), 0.1, seed);
    // the timber frame: posts, the sill over the plinth, a mid rail, the wall plate, braces in the end panels
    float a0 = along + L;
    float nP = max(floor(2.0 * L / 1.25), 1.0), sp = 2.0 * L / nP;
    float wob = (vnoise(vec2(Q.y * 2.6, a0 * 1.9 + seed)) - 0.5) * 0.05;
    float fp = abs(fract(a0 / sp + 0.5) - 0.5) * sp;
    float post = 1.0 - smoothstep(0.075, 0.1, fp + wob);
    float ry = min(abs(Q.y - plinth - 0.06), abs(Q.y - h * 0.56));
    ry = min(ry, abs(Q.y - h + 0.09));
    float rail = (1.0 - smoothstep(0.065, 0.09, ry + wob)) * step(Q.y, h + 0.02);
    float pi = floor(a0 / sp), lu = fract(a0 / sp);
    float lv = clamp((Q.y - plinth) / (h * 0.56 - plinth), 0.0, 1.0);
    float diag = abs((mod(pi, 2.0) < 0.5 ? lu : 1.0 - lu) - lv) * sp * 0.7;
    float brace = (1.0 - smoothstep(0.06, 0.085, diag + wob)) * step(plinth, Q.y) * step(Q.y, h * 0.56) * step(hash12(vec2(pi, seed + 1.0)), 0.55);
    // the gable: a king post and a collar
    float gab = step(h, Q.y) * (1.0 - smoothstep(0.07, 0.095, abs(Q.x) + wob)) + step(h, Q.y) * (1.0 - smoothstep(0.06, 0.085, abs(Q.y - h - rise * 0.42) + wob));
    float tim = max(max(post * step(Q.y, h + 0.02), rail), max(brace, gab * (side ? 0.0 : 1.0)));
    tim *= 1.0 - 0.55 * smoothstep(0.66, 0.82, vnoise(Q.xy * vec2(1.2, 0.8) + Q.z + seed));
    vec3 tc = uVTimber * (0.72 + 0.5 * vnoise(vec2(a0 * 5.0, Q.y * 1.4 + seed)));
    alb = mix(alb, tc, tim * (0.45 + 0.55 * detail));
  }
  // windows and a door on the walls (not on chimneys)
  if (part < 0.5){
    float wsp = 2.2, wc = (floor(along / wsp) + 0.5) * wsp;
    float wi = hash12(vec2(floor(along / wsp) + seed * 3.0, side ? 1.0 : 2.0));
    float wy0 = 1.05, wy1 = 1.72;
    if (!side){ wy0 = h + 0.35; wy1 = h + 0.95; }
    float wx = abs(along - wc), inW = step(wx, 0.34) * step(wy0, Q.y) * step(Q.y, wy1) * step(abs(along), L - 0.5) * step(0.25, wi);
    float isDoor = step(wi, 0.25) * step(abs(along - wc), 0.44) * step(Q.y, 1.86) * step(abs(along), L - 0.55) * (side ? 1.0 : 0.0);
    if (isDoor > 0.5){
      float pl = abs(fract((along - wc + 0.44) / 0.18) - 0.5);
      alb = uVTimber * (0.55 + 0.2 * smoothstep(0.1, 0.4, pl)) * (0.85 + 0.3 * vnoise(vec2(along * 9.0, Q.y)));
    }
    if (inW > 0.5){
      float frame = max(1.0 - smoothstep(0.24, 0.28, wx), 0.0);
      float mull = 1.0 - smoothstep(0.02, 0.035, abs(along - wc));
      float lit = step(1.0 - C.z, hash12(vec2(wc * 1.7, seed + 9.0)));
      vec3 glass = mix(vec3(0.02, 0.02, 0.03), uVWin * (1.3 + 0.5 * vnoise(vec2(wc, Q.y * 3.0))), lit);
      float inner = (1.0 - smoothstep(0.22, 0.26, wx)) * step(wy0 + 0.06, Q.y) * step(Q.y, wy1 - 0.06);
      alb = mix(uVTimber * 0.6, alb, 0.0);
      if (inner > 0.5){ emit = glass * (1.0 - mull * 0.85); alb = vec3(0.0); }
      void(frame);
    }
  }
  alb *= 1.0 - 0.38 * pkGrime(vec2(along * 0.8, Q.y), 0.55, 0.22, seed);
  vec3 col = alb * litV(nW, sun, q, seed + 1.0) + emit;
  // the edge of a wall toward the sun catches a warm stroke (the corners read as painted edges)
  float edge = 1.0 - smoothstep(0.0, 0.12, L - abs(along));
  col += uVRim * alb * edge * back * 0.6 * uVSunVisG * sun;
  return col;
}
`.replace('void(frame);', '');

  const WORLD2 = `
vec3 groundV(vec3 P, vec3 dn, float D){
  vec2 p = P.xz;
  float fade = 1.0 - smoothstep(16.0, 90.0, D);
  float lx = p.x - laneX(p.y);
  float hwl = uVLane.x * (1.0 + 0.2 * (vnoise(vec2(p.y * 0.25, 2.0)) - 0.5));
  float inLane = 1.0 - smoothstep(hwl - 0.35, hwl + 0.3, abs(lx) + (vnoise(p * 1.3) - 0.5) * 0.5);
  float n = fbm3(p * vec2(0.3, 0.12));
  vec3 grass = uVGrass * (0.72 + 0.5 * vnoise(p * vec2(1.1, 0.4)));
  vec3 earth = mix(uVEarth, uVMud, smoothstep(0.3, 0.8, n));
  float worn = smoothstep(0.35, 0.75, fbm3(p * 0.18 + 4.0));
  vec3 alb = mix(grass, earth, worn * 0.6);
  alb = mix(alb, uVMud * (0.78 + 0.42 * n), inLane);
  alb = pkPasses(alb, vec2(p.x * 1.8, p.y * 0.3), 0.13, 2.0);
  // two ruts where the wheels run, standing water in their low parts
  float r1 = exp(-pow((abs(lx) - uVLane.w) / (0.17 + 0.05 * (1.0 - fade)), 2.0)) * inLane;
  alb *= 1.0 - 0.38 * r1 * (0.6 + 0.4 * vnoise(vec2(p.y * 0.7, 5.0)));
  float churn = smoothstep(0.7, 0.9, vnoise(p * vec2(4.2, 2.6) + 1.7)) * inLane * fade;
  alb = mix(alb, uVMud * 0.5, churn * 0.55);
  float tuft = smoothstep(0.78, 0.95, vnoise(p * vec2(5.0, 1.8) + 3.0)) * (1.0 - inLane) * fade;
  alb = mix(alb, uVGrass * 1.45, tuft * 0.55);
  // round the well: trodden flagstones
  if (uVWell.z > 0.0){
    float wr = length(p - uVWell.xy);
    float flag = (1.0 - smoothstep(uVWell.z + 1.0, uVWell.z + 1.5, wr + (vnoise(p * 2.0) - 0.5) * 0.4));
    alb = mix(alb, pkStone(p * 2.4, 41.0, fade, uVStoneDk * 0.8, uVStoneLt * 0.75), flag * 0.85);
  }
  vec2 wob = vec2(pkStroke(p, vec2(0.45, 0.14), 5.0), pkStroke(p + 7.0, vec2(0.14, 0.45), 6.0)) - 0.5;
  float sun = cotSun(P + vec3(wob.x, 0.0, wob.y) * 1.0);
  sun *= 0.62 + 0.55 * pkStroke(p, vec2(2.8, 0.5), 8.0);       // the light laid on in uneven strokes
  vec3 L = uVAmbG + uVSunG * 0.62 * uVSunVisG * sun;
  L = pkStepsC(L, 5.0, (pkStroke(p, vec2(2.4, 0.3), 4.0) - 0.5) * 0.3, 0.2, 0.6);
  vec3 col = alb * L;
  // puddles mirror the sky; a dark lip round each
  float pv = fbm3(p * vec2(0.55, 0.3) + 11.0);
  float pth = 0.6 + 0.07 * (1.0 - smoothstep(4.0, 14.0, D)) + 0.5 * (1.0 - smoothstep(4.0, 6.0, D));
  float pd = smoothstep(pth, pth + 0.04, pv) * inLane;
  pd = max(pd, smoothstep(0.35, 0.7, r1) * smoothstep(0.42, 0.52, vnoise(vec2(p.y * 0.3, 9.0))));
  pd *= 0.35 + 0.65 * fade;
  vec3 rd = vec3(dn.x, -dn.y, dn.z);
  float rs;
  vec3 sk = skyV(rd, rs);
  // the cottages mirrored in the water: dark shapes in the bright sky
  vec3 Qm, nm; float ptm, cim;
  float tm = cotsHit(P + rd * 0.01, rd, 200.0, Qm, nm, ptm, cim);
  if (tm < 199.0) sk = mix(uVAmbG * 0.45, sk, 0.12);
  else {
    float az = atan(rd.x, rd.z);
    float ct = crownsV(az, 85.0, 9.0, 9.0, 2.0);
    if (rd.y < ct + 0.004) sk = mix(sk, uVTree * 0.9, 0.85);
  }
  col = mix(col, sk * 0.78, pd);
  col *= 1.0 - 0.35 * (smoothstep(0.55, 0.6, pv) - smoothstep(0.6, 0.62, pv)) * inLane;
  float m = max(dot(rd, uSunDir), 0.0);
  col += uVSunG * pow(m, 28.0) * 0.14 * inLane * uVSunVisG * sun;
  col = pkFg(col, D, 1.5, 7.0, vec3(0.82, 0.86, 1.14), 0.5);
  col += alb * fxLight(P, 1.0) * 1.6;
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
  // the far things: hills, a treeline behind the village
  vec3 col;
  float tMax = DG < 380.0 ? tG : 1e9;
  vec3 Q, nL; float part, ci;
  float tC = cotsHit(ro, d, min(tMax, 300.0 / lenD), Q, nL, part, ci);
  vec3 Qw, nw;
  float tW = wellHit(ro, d, min(tC, tMax), Qw, nw);
  if (tW < min(tC, tMax)){
    vec3 P = ro + d * tW; float D = tW * lenD;
    vec2 q = nw.y > 0.5 ? (P.xz - uVWell.xy) * 3.0 : vec2(atan(nw.x, nw.z) * uVWell.z, P.y);
    vec3 alb = pkStone(q * 2.0, 17.0, 1.0 - smoothstep(20.0, 60.0, D), uVStoneDk, uVStoneLt);
    if (nw.y > 0.5 && length(P.xz - uVWell.xy) < uVWell.z - 0.17) alb = vec3(0.015, 0.015, 0.02);
    col = alb * litV(nw, cotSun(P + nw * 0.03), q, 3.0);
    col = pkFg(col, D, 1.5, 7.0, vec3(0.82, 0.86, 1.14), 0.5);
    col += alb * fxLight(P, 1.0) * 1.4;
    depth = tW;
  } else if (part > -0.5){
    vec3 P = ro + d * tC; float D = tC * lenD;
    col = cotShade(Q, nL, part, ci, dn, D, P);
    col += col * fxLight(P, 1.0) * 1.2;
    float hk = 1.0 - exp(-max(D - 8.0, 0.0) * 0.02);
    col = mix(col, mix(uVHaze, uVHorizonSun * 0.8, 0.3 * pow(max(dot(dn, uSunDir), 0.0), 4.0)), hk * 0.7);
    col = pkFg(col, D, 2.0, 8.0, vec3(0.82, 0.86, 1.14), 0.4);
    depth = tC;
  } else if (tG < 1e8 && DG < 380.0){
    vec3 P = ro + d * tG;
    col = groundV(P, dn, DG);
    depth = tG;
    float hk = 1.0 - exp(-max(DG - 6.0, 0.0) * 0.018);
    vec3 hc = mix(uVHaze, uVHorizonSun * 0.85, 0.3 * pow(max(dot(dn, uSunDir), 0.0), 4.0));
    col = mix(col, hc, hk * 0.75);
  } else {
    col = skyV(dn, raySrc);
    float e2 = ridgeV(az + 0.4, 900.0, 34.0, 5.3);
    float c2 = smoothstep(-0.8 * px, 0.8 * px, e2 - dn.y);
    vec3 h2 = mix(uVHillFar, uVHaze * 1.1, 0.35) * (0.92 + 0.12 * vnoise(vec2(az * 30.0, dn.y * 400.0)));
    h2 += uVGlow * 0.45 * exp(-max(e2 - dn.y, 0.0) / px / 1.4) * pow(max(dot(dn, uSunDir), 0.0), 3.0);
    col = mix(col, h2, c2 * 0.8);
    float e1 = crownsV(az, 85.0, 9.0, 9.0, 2.0);
    float c1 = smoothstep(-0.9 * px, 0.9 * px, e1 - dn.y);
    vec3 h1 = mix(uVTree, uVHaze, 0.32) * (0.85 + 0.25 * vnoise(vec2(az * 90.0, dn.y * 300.0)));
    h1 += uVGlow * 0.8 * exp(-max(e1 - dn.y, 0.0) / px / 1.6) * pow(max(dot(dn, uSunDir), 0.0), 3.0);
    col = mix(col, h1, c1);
    if (c1 > 0.5 || c2 > 0.5){ depth = (c1 > 0.5 ? 85.0 : 900.0) / lenD; raySrc *= 1.0 - max(c1, c2); }
  }
  return col;
}
`;

  /* ======================================================================
     DRESSING (canvas, world space)
     ==================================================================== */
  const DEFAULT_COTTAGES = [
    { x: -6.6, z: 9.0, w: 4.8, d: 7.6, h: 2.4, rise: 2.6, yaw: 0.02, kind: 0, chim: 2.6, lit: 0.7 },
    { x: -6.9, z: 16.6, w: 4.4, d: 5.6, h: 2.3, rise: 2.4, yaw: -0.04, kind: 1, chim: -1.8, lit: 0.5 },
    { x: -7.4, z: 31.0, w: 5.0, d: 8.0, h: 2.5, rise: 2.7, yaw: 0.05, kind: 0, chim: 2.8, lit: 0.6 },
    { x: -7.0, z: 42.5, w: 5.2, d: 6.0, h: 2.4, rise: 2.5, yaw: 1.52, kind: 0, chim: 1.6, lit: 0.5 },
    { x: 6.3, z: 11.5, w: 4.4, d: 7.0, h: 2.3, rise: 2.5, yaw: -0.03, kind: 1, chim: -2.4, lit: 0.6 },
    { x: 7.0, z: 30.5, w: 4.8, d: 6.4, h: 2.4, rise: 2.5, yaw: 0.04, kind: 1, chim: 2.1, lit: 0.6 },
    { x: 6.6, z: 40.5, w: 4.2, d: 6.0, h: 2.3, rise: 2.4, yaw: -0.06, kind: 0, chim: null, lit: 0.4 },
    { x: 15.0, z: 58.0, w: 4.4, d: 4.4, h: 10.5, rise: 2.2, yaw: 0.3, kind: 2, chim: null, lit: 0.0 },
    { x: -14.5, z: 50.0, w: 4.6, d: 7.0, h: 2.4, rise: 2.5, yaw: 0.6, kind: 0, chim: 2.2, lit: 0.5 },
  ];
  const DEFAULT_FENCES = [[3.4, 1.5, 3.7, 8.2], [-3.9, 1.0, -4.1, 4.6], [3.8, 16.2, 4.4, 24.0], [-4.3, 20.2, -4.8, 26.2]];
  const DEFAULT_CARTS = [{ x: 2.75, z: 6.6, yaw: 0.25 }];
  const DEFAULT_STACKS = [{ x: 6.4, z: 5.4, r: 1.5, h: 3.0 }, { x: 8.6, z: 7.6, r: 1.3, h: 2.6 }];
  const DEFAULT_TREES = [];

  /* a local frame for world-space painting (x across, y up, z along), the cottages' convention */
  function frame(cam, ox, oz, yaw, oy) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    const W3 = (u, y, v) => [ox + c * u + s * v, (oy || 0) + y, oz - s * u + c * v];
    const P = (u, y, v) => { const w = W3(u, y, v); return cam.pk(w[0], w[1], w[2]); };
    return { W3, P, c, s };
  }
  const litK = (st, x, y, z, k0) => {
    const Lt = st.lightAt(x, y, z);
    return { Lt, ox: Lt.lx * Math.max(0.8, 0.016 * k0), oy: -Lt.ly * Math.max(0.8, 0.016 * k0) };
  };

  /* a post-and-rail fence: leaning posts, two sagging rails, a rim on the sun side */
  function drawFence(ctx, cam, f, st, sunAt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const [x0, z0, x1, z1] = f, L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 2.1));
    const R = SE.rng(Math.round(x0 * 31 + z0 * 17 + 7));
    const posts = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = lerp(x0, x1, u), z = lerp(z0, z1, u);
      const lean = (R() - 0.5) * 0.14, h = 1.05 + 0.18 * R();
      posts.push({ b: cam.pk(x, 0, z), t: cam.pk(x + lean, h, z + lean * 0.4), x, z, h });
    }
    if (posts.some((p) => p.b[2] < 0.5)) return;
    const hz = st.hazeK(x0, z0), hc = st.hazeColXZ(x0, z0), lit = sunAt(x0, z0);
    const C = (col, a) => css(mix(col, hc, hz * 0.6), a);
    const wood = st.shade(PAL0.wood, 1.0), rimC = C(st.pal.rim);
    ctx.lineCap = 'round';
    for (const ry of [0.45, 0.88]) {
      ctx.strokeStyle = C(mix(wood, st.shade(PAL0.woodDk, 1), 0.3));
      for (let i = 0; i < n; i++) {
        const a = posts[i], b = posts[i + 1];
        const pa = cam.pk(lerp(a.x, a.x, 0), ry * a.h, a.z), pb = cam.pk(b.x, ry * b.h - 0.03, b.z);
        const mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2 + 0.05 * pa[3];
        ctx.lineWidth = Math.max(0.8, 0.07 * Math.min(pa[3], pb[3]));
        ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.quadraticCurveTo(mx, my, pb[0], pb[1]); ctx.stroke();
        ctx.save(); ctx.globalAlpha = st.rimA * 0.55 * lit; ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.5, 0.02 * pa[3]);
        ctx.beginPath(); ctx.moveTo(pa[0], pa[1] - 0.03 * pa[3]); ctx.quadraticCurveTo(mx, my - 0.03 * pa[3], pb[0], pb[1] - 0.03 * pb[3]); ctx.stroke(); ctx.restore();
      }
    }
    for (const p of posts) {
      const k = p.b[3], w = Math.max(1.2, 0.12 * k);
      const { ox, oy } = litK(st, p.x, 0.6, p.z, k);
      Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(p.b[0] - w / 2, p.b[1]); cc.lineTo(p.t[0] - w * 0.42, p.t[1] + w * 0.2); cc.lineTo(p.t[0], p.t[1] - w * 0.15); cc.lineTo(p.t[0] + w * 0.45, p.t[1] + w * 0.25); cc.lineTo(p.b[0] + w / 2, p.b[1]); cc.closePath(); }, C(wood), rimC, ox, oy, st.rimA * 0.8 * (0.35 + 0.65 * lit));
      ctx.fillStyle = C(st.shade('#4a4a2c', 1.0)); ctx.beginPath(); ctx.ellipse(p.b[0], p.b[1], w * 1.4, w * 0.35, 0, 0, TAU); ctx.fill();
    }
  }

  /* a dome of straw: a hay rick or a cart's load. Body, a darker base, a lit crown, straw strokes, a rim */
  function hayMass(ctx, pts, base, st, ox, oy, lit, R, C) {
    const path = (cc) => Paint.poly(cc, pts);
    Paint.rim(ctx, path, C(st.shade(PAL0.hay, 1.05)), C(st.pal.rim), ox * 1.3, oy * 1.3, st.rimA * (0.45 + 0.55 * lit));
    ctx.save(); path(ctx); ctx.clip();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const W = x1 - x0, H = y1 - y0;
    // the shadow side away from the light, the dark foot
    ctx.fillStyle = C(st.shade(PAL0.hayDk, 0.9), 0.55);
    ctx.beginPath(); ctx.ellipse((x0 + x1) / 2 - ox * W * 0.05, y1 + H * 0.1, W * 0.62, H * 0.42, 0, 0, TAU); ctx.fill();
    // straw strokes falling from the crown
    ctx.lineCap = 'round';
    for (let i = 0; i < 46; i++) {
      const u = R(), sx = x0 + W * u, sy = y0 + H * (0.08 + 0.75 * R()), len = H * (0.12 + 0.2 * R());
      const dk = R() < 0.5;
      ctx.strokeStyle = dk ? C(st.shade(PAL0.hayDk, 1.0), 0.5) : C(mix(st.shade(PAL0.hay, 1.25), SE.hex(PAL0.hay), 0.15 * lit), 0.45);
      ctx.lineWidth = Math.max(0.6, W * 0.012);
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (u - 0.5) * len * 0.5, sy + len); ctx.stroke();
    }
    ctx.restore();
    void base;
  }
  function drawStack(ctx, cam, s, st, sunAt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(s.x, 0, s.z); if (b[2] < 0.8) return;
    const k = b[3], R = SE.rng(Math.round(s.x * 13 + s.z * 7 + 3));
    const hz = st.hazeK(s.x, s.z), hc = st.hazeColXZ(s.x, s.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.6), a);
    const { ox, oy } = litK(st, s.x, s.h, s.z, k);
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const a = i / 24 * Math.PI, rr = 1 + 0.05 * Math.sin(i * 2.7 + s.x);
      const yy = Math.pow(Math.sin(a), 0.75) * s.h * rr, xx = -Math.cos(a) * s.r * (1 + 0.08 * Math.sin(a * 3)) * rr;
      const q = cam.pk(s.x + xx, yy, s.z); pts.push([q[0], q[1]]);
    }
    hayMass(ctx, pts, b, st, ox, oy, sunAt(s.x, s.z), R, C);
    // a pole through the top
    const t0 = cam.pk(s.x, s.h * 0.92, s.z), t1 = cam.pk(s.x + 0.05, s.h + 0.45, s.z);
    ctx.strokeStyle = C(st.shade(PAL0.woodDk, 1)); ctx.lineWidth = Math.max(0.8, 0.05 * k);
    ctx.beginPath(); ctx.moveTo(t0[0], t0[1]); ctx.lineTo(t1[0], t1[1]); ctx.stroke();
  }
  /* a two-wheeled hay cart, shafts down on the ground */
  function drawCart(ctx, cam, c, st, sunAt) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const F = frame(cam, c.x, c.z, c.yaw), P = F.P;
    const o0 = P(0, 0, 0); if (o0[2] < 0.8) return;
    const k0 = o0[3], R = SE.rng(Math.round(c.x * 11 + c.z * 5 + 1));
    const hz = st.hazeK(c.x, c.z), hc = st.hazeColXZ(c.x, c.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.6), a);
    const { ox, oy } = litK(st, c.x, 1, c.z, k0);
    const lit = sunAt(c.x, c.z), ra = st.rimA * (0.4 + 0.6 * lit);
    const poly = (pts) => { const q = pts.map((p) => P(p[0], p[1], p[2])); return (cc) => Paint.poly(cc, q); };
    const fill = (pts, col, rk) => Paint.rim(ctx, poly(pts), C(st.shade(col, 1.0)), C(st.pal.rim), ox, oy, ra * (rk === undefined ? 1 : rk));
    const Wd = 0.7, L = 1.3, y0 = 0.62;
    // shafts resting on the ground ahead
    ctx.lineCap = 'round';
    for (const sx of [-0.42, 0.42]) {
      const a = P(sx, y0, L), b = P(sx * 0.8, 0.05, L + 2.0);
      ctx.strokeStyle = C(st.shade(PAL0.woodDk, 1)); ctx.lineWidth = Math.max(1, 0.07 * a[3]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    fill([[-Wd, y0, -L], [Wd, y0, -L], [Wd, y0, L], [-Wd, y0, L]], PAL0.woodDk, 0.4);
    // the load: a heap of hay over the bed
    const pts = [];
    for (let i = 0; i <= 20; i++) {
      const a = i / 20 * Math.PI, xx = -Math.cos(a) * (Wd + 0.25), yy = y0 + 0.25 + Math.pow(Math.sin(a), 0.6) * 1.05 * (1 + 0.06 * Math.sin(i * 3.1));
      const q = P(xx, yy, -0.1 * Math.sin(a)); pts.push([q[0], q[1]]);
    }
    const qa = P(Wd + 0.25, y0 + 0.2, 0), qb = P(-Wd - 0.25, y0 + 0.2, 0);
    pts.push([qa[0], qa[1]]); pts.push([qb[0], qb[1]]);
    // the near side board, then the load over it
    for (const side of [-1, 1]) fill([[side * Wd, y0, -L], [side * Wd, y0, L], [side * Wd, y0 + 0.4, L], [side * Wd, y0 + 0.4, -L]], PAL0.wood, 0.7);
    hayMass(ctx, pts, o0, st, ox, oy, lit, R, C);
    // wheels: spoked rings on the axle
    for (const side of [-1, 1]) {
      const n = 22, ring = [], hub = P(side * (Wd + 0.1), 0.62, 0);
      for (let i = 0; i < n; i++) { const a = i / n * TAU; ring.push(P(side * (Wd + 0.1), 0.62 + Math.sin(a) * 0.62, Math.cos(a) * 0.62)); }
      ctx.strokeStyle = C(st.shade(PAL0.woodDk, 0.95)); ctx.lineWidth = Math.max(1.2, 0.08 * hub[3]); ctx.lineJoin = 'round';
      ctx.beginPath(); ring.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.stroke();
      ctx.save(); ctx.globalAlpha = ra * 0.7; ctx.strokeStyle = C(st.pal.rim); ctx.lineWidth = Math.max(0.6, 0.022 * hub[3]);
      ctx.beginPath(); for (let i = 0; i <= n / 2; i++) { const q = ring[(i + 3) % n]; if (i) ctx.lineTo(q[0] + ox * 0.6, q[1] + oy * 0.6); else ctx.moveTo(q[0] + ox * 0.6, q[1] + oy * 0.6); } ctx.stroke(); ctx.restore();
      ctx.strokeStyle = C(st.shade(PAL0.woodDk, 0.8)); ctx.lineWidth = Math.max(0.7, 0.035 * hub[3]);
      for (let i = 0; i < 10; i++) { const q = ring[(i * n / 10) | 0]; ctx.beginPath(); ctx.moveTo(hub[0], hub[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      ctx.fillStyle = C(st.shade('#2a2018', 0.9)); ctx.beginPath(); ctx.arc(hub[0], hub[1], Math.max(1, 0.09 * hub[3]), 0, TAU); ctx.fill();
    }
    void R;
  }
  /* the well's frame: two posts, a winding beam, a little pitched roof, the rope and bucket */
  function drawWellFrame(ctx, cam, w, st) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const F = frame(cam, w.x, w.z, 0.4), P = F.P;
    const b = P(0, 0, 0); if (b[2] < 0.8) return;
    const k = b[3], hz = st.hazeK(w.x, w.z), hc = st.hazeColXZ(w.x, w.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.6), a);
    const { ox, oy } = litK(st, w.x, 2, w.z, k);
    ctx.lineCap = 'round';
    const wood = st.shade(PAL0.wood, 1);
    for (const sx of [-1, 1]) {
      const a = P(sx * (w.r + 0.05), w.h, 0), t = P(sx * (w.r + 0.05), 2.05, 0);
      ctx.strokeStyle = C(wood); ctx.lineWidth = Math.max(1, 0.1 * k);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(t[0], t[1]); ctx.stroke();
    }
    const l = P(-w.r - 0.2, 1.75, 0), r = P(w.r + 0.2, 1.75, 0);
    ctx.lineWidth = Math.max(1, 0.08 * k); ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(r[0], r[1]); ctx.stroke();
    const rope = P(0, 1.75, 0), bk = P(0, 1.1, 0);
    ctx.strokeStyle = C(st.shade('#8a7a5a', 1)); ctx.lineWidth = Math.max(0.5, 0.015 * k);
    ctx.beginPath(); ctx.moveTo(rope[0], rope[1]); ctx.lineTo(bk[0], bk[1]); ctx.stroke();
    Paint.rim(ctx, (cc) => Paint.poly(cc, [P(-0.16, 1.1, 0), P(0.16, 1.1, 0), P(0.13, 0.82, 0), P(-0.13, 0.82, 0)]), C(st.shade(PAL0.woodDk, 1)), C(st.pal.rim), ox, oy, st.rimA * 0.6);
    // the roof: two boards over the beam
    const roof = [P(-w.r - 0.45, 2.0, -0.55), P(0, 2.55, -0.55), P(w.r + 0.45, 2.0, -0.55), P(w.r + 0.45, 2.0, 0.55), P(0, 2.55, 0.55), P(-w.r - 0.45, 2.0, 0.55)];
    Paint.rim(ctx, (cc) => Paint.poly(cc, [roof[0], roof[1], roof[2], roof[3], roof[4], roof[5]]), C(st.shade(PAL0.woodDk, 1.05)), C(st.pal.rim), ox * 1.4, oy * 1.4, st.rimA * 0.9);
  }
  /* a near tree: a trunk and painted foliage masses (the kit's PK.foliage) */
  function drawTree(ctx, cam, tr, st, PK) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(tr.x, 0, tr.z); if (b[2] < 1) return;
    const k = b[3], hz = st.hazeK(tr.x, tr.z), hc = st.hazeColXZ(tr.x, tr.z);
    const C = (rgb, a) => css(mix(rgb, hc, hz * 0.55), a);
    const top = cam.pk(tr.x + 0.3, tr.h * 0.62, tr.z);
    ctx.fillStyle = css(mix(st.shade(PAL0.woodDk, 1), hc, hz * 0.5));
    const w = 0.32 * k;
    ctx.beginPath(); ctx.moveTo(b[0] - w, b[1]); ctx.quadraticCurveTo(b[0] - w * 0.3, (b[1] + top[1]) / 2, top[0] - w * 0.3, top[1]); ctx.lineTo(top[0] + w * 0.3, top[1]); ctx.quadraticCurveTo(b[0] + w * 0.4, (b[1] + top[1]) / 2, b[0] + w, b[1]); ctx.closePath(); ctx.fill();
    const Lt = st.lightAt(tr.x, tr.h, tr.z);
    const lumps = [[0, 0.78, 1.0], [-0.55, 0.62, 0.72], [0.6, 0.66, 0.7], [0.1, 0.95, 0.65]];
    lumps.forEach((l, i) => {
      const c = cam.pk(tr.x + l[0] * tr.r, tr.h * l[1], tr.z);
      PK.foliage(ctx, { cx: c[0], cy: c[1], rx: tr.r * l[2] * k, ry: tr.r * l[2] * k * 0.8, seed: Math.round(tr.x * 10 + i * 7 + 1), clumps: 6, lobes: 9, flecks: 6,
        dark: C(st.shade(PAL0.leaf, 1.0)), mid: C(st.shade(PAL0.leafMid, 1.1)), lit: C(mix(st.shade(PAL0.leafLit, 1.2), SE.hex(PAL0.leafLit), 0.25)), rim: css(st.pal.rim), rimA: st.rimA * 0.75, lx: Lt.lx, ly: Lt.ly });
    });
  }
  /* foreground tufts: blades leaning, lit tips */
  function drawTuft(ctx, cam, c, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(c.x, 0, c.z); if (b[2] < 0.4) return;
    const k = b[3], Lt = st.lightAt(c.x, 0.2, c.z), ox = Lt.lx * Math.max(0.8, 0.02 * k), oy = -Lt.ly * Math.max(0.8, 0.02 * k);
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const u = (i / 8 - 0.5) * c.s * k * 1.4, hh = c.s * k * (0.9 + 0.6 * Math.sin(i * 1.7 + c.ph)), bend = (0.4 + 0.3 * Math.sin(i + c.ph)) * hh * c.dir;
      const sw = 0.04 * hh * Math.sin(t * 1.4 + i + c.ph);
      ctx.strokeStyle = css(mix(st.shade('#4e5430', 1.0), st.shade('#7a7444', 1.0), (i % 3) / 2)); ctx.lineWidth = Math.max(0.7, 0.012 * k);
      ctx.beginPath(); ctx.moveTo(b[0] + u, b[1]); ctx.quadraticCurveTo(b[0] + u + bend * 0.3, b[1] - hh * 0.7, b[0] + u + bend + sw, b[1] - hh * 0.75); ctx.stroke();
      ctx.strokeStyle = css(st.pal.rim, st.rimA * 0.5); ctx.lineWidth = Math.max(0.5, 0.006 * k);
      ctx.beginPath(); ctx.moveTo(b[0] + u + bend * 0.6 + ox * 0.5, b[1] - hh * 0.6 + oy * 0.5); ctx.lineTo(b[0] + u + bend + sw + ox * 0.5, b[1] - hh * 0.75 + oy * 0.5); ctx.stroke();
    }
  }
  /* chimney smoke: a lazy plume of billows leaning downwind, lit on the sun side (pure function of t) */
  function drawSmoke(ctx, cam, f, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(f.x, f.z), hc = st.hazeColXZ(f.x, f.z);
    const n = 22, per = 0.42;
    const Lt = st.lightAt(f.x, f.y + 3, f.z);
    const lobes = [];
    const s0 = (t + f.ph) / per, j0 = Math.floor(s0);
    for (let j = j0 - n + 1; j <= j0; j++) {
      const a = (s0 - j) * per, nz = SE.noise1(j * 1.7 + f.ph), nz2 = SE.noise1(j * 2.9 + 4.1 + f.ph);
      const y = f.y + 0.55 * a + 0.02 * a * a;
      const r = (0.14 + 0.16 * a) * (0.65 + 0.7 * nz);
      const dx = 0.08 * a * a + 0.22 * a + (nz2 - 0.5) * (0.2 + 0.25 * a);
      const grow = smooth(0, 0.4, a) * (1 - smooth(n * per * 0.5, n * per * 0.95, a));
      const c = cam.pk(f.x + dx, y, f.z + 0.1 * a); if (c[2] < 0.5) continue;
      lobes.push({ x: c[0], y: c[1], R: r * c[3] * grow, a });
    }
    if (!lobes.length) return;
    const path = (cc, sx, sy, k) => { cc.beginPath(); for (const l of lobes) { if (l.R < 0.4) continue; cc.moveTo(l.x + sx + l.R * k, l.y + sy); cc.arc(l.x + sx, l.y + sy, l.R * k, 0, TAU); } };
    const R0 = lobes.reduce((m, l) => Math.max(m, l.R), 1), off = Math.max(0.8, R0 * 0.12);
    ctx.globalAlpha = f.a;
    ctx.fillStyle = css(mix(SE.hex(PAL0.smokeSun), hc, hz * 0.4));
    path(ctx, Lt.lx * off, -Lt.ly * off, 1); ctx.fill();
    ctx.fillStyle = css(mix(mix(SE.hex(PAL0.smoke), SE.hex(PAL0.smokeDk), 0.3), hc, hz * 0.45));
    path(ctx, 0, 0, 1); ctx.fill();
    ctx.globalAlpha = f.a * 0.4; ctx.fillStyle = css(mix(SE.hex(PAL0.smokeDk), hc, hz * 0.45));
    path(ctx, -Lt.lx * off * 1.4, Lt.ly * off * 1.4, 0.6); ctx.fill();
    ctx.globalAlpha = 1;
    if (f.hulls) {
      const d0 = cam.toCam(f.x, 0, f.z)[2];
      for (const h of f.hulls(cam)) if (h.d < d0 - 0.5) SE.LIB.set('_paint').occlude(ctx, h.pts);
    }
  }

  /* the 2D convex hull of screen points (Andrew's monotone chain) */
  function hull2(pts) {
    const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    if (P.length < 3) return P;
    const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const p of P) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
    up.pop(); lo.pop();
    return lo.concat(up);
  }
  /* The cottages are painted in the world shader, so every canvas item (people, the horse, fences, trees) would be
     drawn over them. Each cottage therefore adds occluders to the near list (the kit's PK.occlude): the cottage cut
     into slices of camera depth, each slice's screen hull added at the slice's depth, so whatever stands deeper than
     a slice and behind it on screen is erased and the cottage shows through. Columns sampled every 0.4 m over the
     footprint (roof overhang included) stand for the solid. */
  function cottageOccluders(add, cam, cots, PK) {
    for (const c of cots) {
      const cy = Math.cos(c.yaw || 0), sy = Math.sin(c.yaw || 0), tower = (c.kind || 0) > 1.5;
      const ov = tower ? 0.12 : 0.42, th = tower ? 0.12 : 0.36, hw = c.w / 2, hd = c.d / 2, k = c.rise / hw;
      const nu = Math.max(4, Math.ceil((c.w + 2 * ov) / 0.4)), nv = Math.max(4, Math.ceil((c.d + 2 * ov) / 0.4));
      const cols = [];
      let dmin = 1e9, dmax = -1e9;
      for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
        const u = -hw - ov + (c.w + 2 * ov) * i / nu, v = -hd - ov + (c.d + 2 * ov) * j / nv;
        const inBody = Math.abs(u) <= hw + 1e-6 && Math.abs(v) <= hd + 1e-6;
        const top = c.h + c.rise + th - k * Math.abs(u) - 0.04;
        const bot = inBody ? 0 : Math.max(0, c.h + c.rise - k * Math.abs(u));
        const x = c.x + cy * u + sy * v, z = c.z - sy * u + cy * v;
        const q = cam.toCam(x, 0, z); if (q[2] < 0.4) continue;
        cols.push({ d: q[2], x, z, bot, top });
        dmin = Math.min(dmin, q[2]); dmax = Math.max(dmax, q[2]);
      }
      if (c.chim !== null && c.chim !== undefined) {
        for (const du of [-0.34, 0.34]) for (const dv of [-0.34, 0.34]) {
          const x = c.x + cy * du + sy * (c.chim + dv), z = c.z - sy * du + cy * (c.chim + dv);
          const q = cam.toCam(x, 0, z); if (q[2] < 0.4) continue;
          cols.push({ d: q[2], x, z, bot: c.h, top: c.h + c.rise + 0.85 });
        }
      }
      if (cols.length < 4) continue;
      const step = Math.max(0.6, (dmax - dmin) / 14);
      for (let d0 = dmin; d0 < dmax; d0 += step) {
        const pts = [];
        for (const p of cols) if (p.d >= d0 - 0.15 && p.d <= d0 + step + 0.15) { pts.push(cam.p(p.x, p.bot, p.z)); pts.push(cam.p(p.x, p.top, p.z)); }
        if (pts.length < 3) continue;
        const hl = hull2(pts);
        if (hl.length >= 3) add.at(d0, (ctx) => PK.occlude(ctx, hl));
      }
    }
  }

  function cottageHulls(cam, cots) {
    const out = [];
    for (const c of cots) {
      const cy = Math.cos(c.yaw || 0), sy = Math.sin(c.yaw || 0), tower = (c.kind || 0) > 1.5;
      const ov = tower ? 0.12 : 0.42, th = tower ? 0.12 : 0.36, hw = c.w / 2 + ov, hd = c.d / 2 + ov;
      const pts = []; let dmin = 1e9, bad = false;
      for (const u of [-hw, 0, hw]) for (const v of [-hd, hd]) {
        const x = c.x + cy * u + sy * v, z = c.z - sy * u + cy * v, q = cam.toCam(x, 0, z);
        if (q[2] < 0.4) { bad = true; break; }
        dmin = Math.min(dmin, q[2]);
        const top = u === 0 ? c.h + c.rise + th : c.h - ov * c.rise / (c.w / 2);
        pts.push(cam.p(x, 0, z)); pts.push(cam.p(x, top, z));
      }
      if (bad) continue;
      if (c.chim !== null && c.chim !== undefined) { const x = c.x + sy * c.chim, z = c.z + cy * c.chim; pts.push(cam.p(x, c.h + c.rise + 0.85, z)); }
      out.push({ d: dmin, pts: hull2(pts) });
    }
    return out;
  }

  LIB.registerSet('village-dusk', {
    label: 'Medieval village at dusk',
    about: 'A muddy lane between thatched, timber-framed cottages on painted-stone plinths; long dusk shadows, the sun through the gaps, chimney smoke, a well, carts and hay.',
    deps: { sets: ['_paint'] },
    params: { sunS: 0.33, sunElev: 0.075, cottages: DEFAULT_COTTAGES, lane: { hw: 2.3, amp: 0.5, freq: 0.06, rut: 0.72 }, well: { x: -3.4, z: 27.2, r: 0.62, h: 0.82 }, smoke: true, carts: DEFAULT_CARTS, stacks: DEFAULT_STACKS, fences: DEFAULT_FENCES, trees: DEFAULT_TREES, tufts: 26 },
    catalog: {
      set: {},
      establish: { x: 0.9, y: 1.65, z: 0.4, yaw: 0.02, F: 880, py: 390 },
      stage: { x: 0.4, z: 12.0, cam: { x: 1.2, y: 1.5, z: 5.0, yaw: -0.02, F: 1050, py: 380 } },
      costumes: ['peasant-tunic', 'headscarf-dress'],
    },
    create(set, spec) {
      const PK = LIB.set('_paint');
      const SUN_R = 0.024;
      const sl = Math.hypot(set.sunS, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunS / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const cots = (set.cottages || []).slice(0, MAXC);
      const A = new Array(MAXC * 4).fill(0), B = new Array(MAXC * 4).fill(0), Cc = new Array(MAXC * 4).fill(0);
      cots.forEach((c, i) => {
        A[i * 4] = c.x; A[i * 4 + 1] = c.z; A[i * 4 + 2] = c.w; A[i * 4 + 3] = c.d;
        B[i * 4] = c.h; B[i * 4 + 1] = c.rise; B[i * 4 + 2] = c.yaw || 0; B[i * 4 + 3] = c.kind || 0;
        Cc[i * 4] = c.chim === null || c.chim === undefined ? -99 : c.chim; Cc[i * 4 + 1] = c.h + c.rise + 0.85; Cc[i * 4 + 2] = c.lit === undefined ? 0.5 : c.lit; Cc[i * 4 + 3] = i * 3.1 + 1.7;
      });
      // the chimney tops in world space (for the smoke)
      const chims = [];
      cots.forEach((c, i) => {
        if (c.chim === null || c.chim === undefined) return;
        const cy = Math.cos(c.yaw || 0), sy = Math.sin(c.yaw || 0);
        chims.push({ x: c.x + sy * c.chim, z: c.z + cy * c.chim, y: c.h + c.rise + 0.85, ph: i * 1.9, a: 0.78, hulls: (cam) => cottageHulls(cam, cots) });
      });
      const lane = Object.assign({ hw: 2.3, amp: 0.5, freq: 0.06, rut: 0.72 }, set.lane || {});
      const well = set.well || null;
      /* is a ground point in the sun? (the cottages' shadows, the same test as the shader's, on their boxes) */
      const sunAt = (x, z) => {
        for (const c of cots) {
          const cy = Math.cos(c.yaw || 0), sy = Math.sin(c.yaw || 0);
          // march toward the sun in 1 m steps over 40 m: inside a cottage's footprint below its roof line?
          for (let s = 0.5; s < 60; s += 0.8) {
            const px = x + sunDir[0] / Math.hypot(sunDir[0], sunDir[2]) * s, pz = z + sunDir[2] / Math.hypot(sunDir[0], sunDir[2]) * s;
            const y = s * Math.tan(set.sunElev) + 0.5;
            const dx = px - c.x, dz = pz - c.z, u = cy * dx - sy * dz, v = sy * dx + cy * dz;
            if (Math.abs(u) < c.w / 2 + 0.3 && Math.abs(v) < c.d / 2 + 0.3 && y < c.h + c.rise * (1 - Math.abs(u) / (c.w / 2))) return 0.15;
          }
        }
        return 1;
      };
      return {
        glsl: PK.glsl + WORLD + WORLD2,
        ground: () => 0,
        wind: () => [0.5, 0, 0.1],
        shadow: {
          elev: Math.max(set.sunElev, 0.2) + 0.12, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.3, blur: 1.8, contactAlpha: 0.62, contactBlur: 1.3, taper: true,
        },
        build(W) {
          const rr = SE.rng(7700);
          W.dress.tufts = [];
          for (let i = 0; i < (set.tufts || 0); i++) {
            const side = rr() < 0.5 ? -1 : 1, x = side * lerp(lane.hw - 0.2, lane.hw + 1.6, rr()), z = lerp(1.2, 7.5, rr());
            W.dress.tufts.push({ x, z, s: lerp(0.1, 0.24, rr()), ph: rr() * 10, dir: rr() < 0.6 ? -1 : 1 });
          }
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
          const windAt = (x, z, tt) => 0.35 + 0.1 * Math.sin(tt * 0.9 + x * 0.15 + z * 0.05) + 0.12 * (SE.noise1(tt * 0.5 + x * 0.06) - 0.5);
          const st = { pal, elev: set.sunElev, sunVis, sunK, sunXY, sunDir, windAt, sceneT, shot: info.shot, filmT: info.t, rimA: 0.72, shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 6, 0) * 0.018);
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 2.6), uSunVis: behind ? 0 : sunVis, uVSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uVZenith: lin(pal.zenith), uVUpper: lin(pal.upper), uVLow: lin(pal.low), uVLowSun: lin(pal.lowSun),
            uVHorizon: lin(pal.horizon), uVHorizonSun: lin(pal.horizonSun, 1.05), uVGlow: lin(pal.glow, 1.0),
            uVCloud: lin(pal.cloud), uVCloudLit: lin(pal.cloudLit), uVCloudDk: lin(pal.cloudDk),
            uVMud: lin(pal.mud), uVEarth: lin(pal.earth), uVGrass: lin(pal.grass), uVAmbG: lin(pal.amb, 1.25), uVSkyG: lin(pal.upper, 1.0), uVSunG: lin(pal.sunG, 1.0),
            uVHaze: lin(pal.haze), uVHill: lin(pal.hill), uVHillFar: lin(pal.hillFar), uVTree: lin(pal.tree),
            uVStoneDk: lin(pal.stoneDk), uVStoneLt: lin(pal.stoneLt), uVDaub: lin(pal.daub), uVTimber: lin(pal.timber),
            uVThatch: lin(pal.thatch), uVThatchDk: lin(pal.thatchDk), uVWin: lin(pal.win, 1.0), uVRim: lin(pal.rim, 1.0),
            uVCotA: A, uVCotB: B, uVCotC: Cc, uVCotN: cots.length,
            uVLane: [lane.hw, lane.amp, lane.freq, lane.rut], uVWell: well ? [well.x, well.z, well.r, well.h] : [0, 0, 0, 0],
            uBloomThresh: 1.0, uRayLen: 0.5, uRayDecay: 0.955, uRayCol: lin(pal.glow, 0.22 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.32, uSat: 1.0, uVignette: 0.4, uFlare: 0, uFlareCol: lin('#ffb070'),
            uShadowTint: [0.88, 0.86, 1.08], uHighTint: [1.06, 0.98, 0.88],
          };
          return st;
        },
        /* chimney smoke: far shapes painted before the figures */
        mid(add, st, cam) {
          if (!set.smoke) return;
          const t = st.sceneT;
          for (const f of chims) add(f.x, f.z, (c) => drawSmoke(c, cam, f, st, t), false);
        },
        near(add, st, cam, W) {
          const t = st.sceneT;
          for (const f of set.fences || []) add((f[0] + f[2]) / 2, (f[1] + f[3]) / 2, (c) => drawFence(c, cam, f, st, sunAt), 6, 0);
          for (const k of set.carts || []) add(k.x, k.z, (c) => drawCart(c, cam, k, st, sunAt), 3.5, 0.1);
          for (const s of set.stacks || []) add(s.x, s.z, (c) => drawStack(c, cam, s, st, sunAt), 3, 0.2);
          for (const tr of set.trees || []) add(tr.x, tr.z, (c) => drawTree(c, cam, tr, st, PK), 6, 0.5);
          if (well) add(well.x, well.z, (c) => drawWellFrame(c, cam, well, st), 2, 0);
          cottageOccluders(add, cam, cots, PK);
          for (const c0 of W.dress.tufts) add(c0.x, c0.z, (c) => drawTuft(c, cam, c0, st, t), 0.6, 0);
        },
      };
    },
  });
})();
