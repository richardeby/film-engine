/* ============================================================================
   SET: station-corridor  -  the inside of a space station: a long corridor of
   ribbed frames running to a bay window, with a planet and the sun outside.
   ----------------------------------------------------------------------------
   World shader (ray-traced box): deck plates and a central grating, wall panels
   with a kick plate, a handrail, pipes and cable trays, ceiling panels with lamp
   strips, rectangular frames (ribs) every few metres, side portholes, a bay
   window at the far end and a door in the near end. Painted, not rendered:
   lamp pools laid as value planes with brushy seams, per-plate tones, dry-brush
   strokes, and the sun through the bay window as a hard patch of light on the
   deck (its mullions cast bars). The frames stand dark against the bright end
   (backlight); their inner edges catch the window light. Effect light pools on
   every surface (SET_FX_GROUND) and the palette goes through info.grade.
   Figures are rimmed from the sun in the window; shadows fall short and soft
   from the overhead lamps.
   Parameters (scene spec: set: { name: 'station-corridor', ... }):
     hw, hc       half width and height of the corridor (m)          1.6, 2.7
     zBack, zEnd  the door wall behind and the bay window ahead (z)  -6, 17
     ribP, ribZ0  frame spacing and the first frame's z              3.0, -4.5
     lamps        lamp strip z positions (up to 8)                   [-1.5, 4.5, 10.5]
     sunX, sunElev   the sun outside (x/z slope, elevation)          0.12, 0.15
     planetAz, planetEl, planetR   the planet in the bay window      -0.32, -0.08, 0.36
     portholes    two round ports on the left wall, [[z0, z1], ...] (diameter = z1 - z0)   [[4.25, 4.95], [10.25, 10.95]]
     lampK        lamp strength                                       1.0
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    rim: '#ffd9a8', upper: '#5a6478', veil: '#141824', amb: '#5c6478',
    sun: '#fff1da', glow: '#ffcf98', skyTop: '#020309',
    wall: '#86847c', wall2: '#6a6c68', floor: '#545350', grate: '#2e3034', ceil: '#6a6c6c', rib: '#4c5054', trim: '#9a907c',
    pipeA: '#9a6e4c', pipeB: '#4e7a86', lamp: '#d8e6f4', key: '#ffd29a', win: '#e0b890', hazard: '#d0a030',
    plSea: '#1d4a86', plLand: '#56703e', plLand2: '#8c7650', plCloud: '#dfe6ec', plAtm: '#7cc0ff', plNight: '#070b1a',
    horizon: '#3c4050', mist: '#4a5060', smoke: '#5a5e68', smokeSun: '#d8c0a0',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform float uSunVisG;
uniform vec3 uSkyTop, uGlowM;
uniform vec3 uPlDir; uniform float uPlR; uniform vec3 uPlSea, uPlLand, uPlLand2, uPlCloud, uPlAtm, uPlNight;
uniform vec3 uWall, uWall2, uFloor, uGrate, uCeil, uRib, uTrim, uPipeA, uPipeB, uLamp, uKey, uAmb, uWinC, uHaz, uRimL;
uniform vec4 uDim;          // hw, hc, zBack, zEnd
uniform vec2 uRibS;         // frame spacing, first frame z
uniform float uLampZ[8];
uniform vec4 uPort;         // two portholes on the left wall: z0, z1, z0, z1
const float RIBW = 0.16, RIBD = 0.11;

float planes(float x, float n, float soft){ float s = x * n; float i = floor(s); float f = s - i; return (i + smoothstep(0.5 - soft, 0.5 + soft, f)) / n; }

/* ---------------- outside: black space, a few stars, the painted planet, the sun ---------------- */
vec3 stars(vec3 d){
  float az = atan(d.x, d.z), el = asin(clamp(d.y, -1.0, 1.0));
  const float GS = 64.0;
  vec2 g = vec2(az * cos(el), el) * GS;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) for (int i = 0; i < 2; i++){
    vec2 c = base + vec2(float(i), float(j));
    if (hash12(c * 1.37 + 11.0) > 0.06) continue;
    vec2 pos = c + 0.15 + 0.7 * vec2(hash12(c + 3.1), hash12(c + 7.7));
    float b = hash12(c + 19.3);
    float px = length(g - pos) / GS * uF;
    float rad = 0.8 + 1.3 * b * b;
    acc += mix(vec3(0.78, 0.84, 1.0), vec3(1.0, 0.88, 0.72), hash12(c + 5.5)) * (1.0 - smoothstep(rad * 0.5, rad, px)) * (0.05 + 0.6 * b * b * b);
  }
  return acc;
}
vec4 planet(vec3 d){
  float c = dot(d, uPlDir);
  if (c < 0.0) return vec4(0.0);
  float s = sin(uPlR);
  vec3 U = normalize(cross(vec3(0.0, 1.0, 0.0), uPlDir)), Vv = cross(uPlDir, U);
  vec3 off = d - uPlDir * c;
  vec2 q = vec2(dot(off, U), dot(off, Vv)) / s;
  float r = length(q);
  if (r > 1.25) return vec4(0.0);
  float aa = 1.4 / (uF * uPlR);
  float disc = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
  float zz = sqrt(max(1.0 - r*r, 0.0));
  vec3 N = normalize(q.x * U + q.y * Vv - zz * uPlDir);
  vec3 sT = uSunDir - uPlDir * dot(uSunDir, uPlDir);
  vec3 Ls = normalize(normalize(sT + vec3(1e-5)) * 0.85 - uPlDir * 0.5);
  float ndl = dot(N, Ls);
  vec3 sN = vec3(N.x*0.92 + N.y*0.39, -N.x*0.39 + N.y*0.92, N.z);
  float lon = atan(sN.z, sN.x), lat = asin(clamp(sN.y, -1.0, 1.0));
  float land = smoothstep(0.585, 0.605, fbm3(vec2(lon*1.6, lat*2.6) + 7.0) + 0.05 * (vnoise(vec2(lon*9.0, lat*14.0)) - 0.5));
  float dry = smoothstep(0.55, 0.57, fbm3(vec2(lon*2.6, lat*3.0) + 2.0));
  float cl = smoothstep(0.6, 0.64, fbm3(vec2(lon*2.2 + 1.4*sin(lat*3.0), lat*6.5) + 3.0) + 0.06 * (vnoise(vec2(lon*16.0, lat*30.0)) - 0.5));
  vec3 alb = mix(uPlSea, mix(uPlLand, uPlLand2, dry), land);
  alb = mix(alb, uPlCloud, cl * 0.92);
  float day = smoothstep(0.08, 0.14, ndl), hlf = smoothstep(-0.14, -0.08, ndl) * (1.0 - day);
  vec3 col = alb * 1.5 * (day + 0.38 * hlf) + (uPlNight + alb * 0.03) * (1.0 - day - hlf);
  float limb = smoothstep(0.93, 0.985, r) * disc * smoothstep(-0.05, 0.25, ndl);
  col = mix(col, uPlAtm * 1.3, limb * 0.8);
  vec2 qs = normalize(vec2(dot(Ls, U), dot(Ls, Vv)) + vec2(1e-5));
  float halo = exp(-max(r - 1.0, 0.0) * 40.0) * (1.0 - disc) * smoothstep(-0.2, 0.6, dot(normalize(q + vec2(1e-5)), qs));
  return vec4(col * disc + uPlAtm * halo * 0.45, max(disc, halo * 0.45));
}
vec3 space(vec3 d, out float raySrc){
  float m = max(dot(d, uSunDir), 0.0);
  vec3 c = uSkyTop + stars(d) * (1.0 - smoothstep(0.0, 0.9, pow(m, 30.0)));
  vec4 pl = planet(d);
  c = mix(c, pl.rgb, pl.a);
  float ang = acos(clamp(dot(d, uSunDir), -1.0, 1.0)) / uSunRad;
  float disc = 1.0 - smoothstep(1.0 - 1.2 / (uF * uSunRad), 1.0 + 1.2 / (uF * uSunRad), ang);
  c += uGlowM * (pow(m, 900.0) * 1.2 + pow(m, 120.0) * 0.05) * uSunVis + uSunCol * disc;
  raySrc = (disc * 0.6 + smoothstep(0.55, 1.0, pow(m, 60.0)) * 0.8) * (1.0 - pl.a);
  return c;
}

/* ---------------- the box: which surface a ray meets ---------------- */
// id: 0 deck, 1 ceiling, 2 left wall, 3 right wall, 4 end wall (bay window), 5 back wall (door), 6 frame face, 7 frame side, 8 frame soffit
void trace(vec3 ro, vec3 rd, out float t, out int id, out vec3 n){
  float HW = uDim.x, HC = uDim.y;
  t = 1e9; id = -1; n = vec3(0.0, 1.0, 0.0);
  if (rd.y < -1e-5){ float tt = -ro.y / rd.y; if (tt < t){ t = tt; id = 0; n = vec3(0.0, 1.0, 0.0); } }
  if (rd.y > 1e-5){ float tt = (HC - ro.y) / rd.y; if (tt < t){ t = tt; id = 1; n = vec3(0.0, -1.0, 0.0); } }
  if (rd.x < -1e-5){ float tt = (-HW - ro.x) / rd.x; if (tt < t){ t = tt; id = 2; n = vec3(1.0, 0.0, 0.0); } }
  if (rd.x > 1e-5){ float tt = (HW - ro.x) / rd.x; if (tt < t){ t = tt; id = 3; n = vec3(-1.0, 0.0, 0.0); } }
  if (rd.z > 1e-5){ float tt = (uDim.w - ro.z) / rd.z; if (tt < t){ t = tt; id = 4; n = vec3(0.0, 0.0, -1.0); } }
  if (rd.z < -1e-5){ float tt = (uDim.z - ro.z) / rd.z; if (tt < t){ t = tt; id = 5; n = vec3(0.0, 0.0, 1.0); } }
  if (abs(rd.z) > 1e-4){
    float sg = sign(rd.z);
    for (int i = 0; i < 14; i++){
      float zf = uRibS.y + uRibS.x * float(i);
      float tt = (zf - sg * RIBD - ro.z) / rd.z;
      if (tt <= 0.0 || tt >= t) continue;
      vec3 P = ro + rd * tt;
      if (abs(P.x) > HW - RIBW || P.y > HC - RIBW){ t = tt; id = 6; n = vec3(0.0, 0.0, -sg); }
    }
  }
  // the frames' inner sides and soffits (seen at a grazing angle down the corridor)
  if (abs(rd.x) > 1e-5){
    float tt = (sign(rd.x) * (HW - RIBW) - ro.x) / rd.x;
    vec3 P = ro + rd * tt;
    float k = floor((P.z - uRibS.y) / uRibS.x + 0.5); float zf = uRibS.y + uRibS.x * k;
    if (tt > 0.0 && tt < t && abs(P.z - zf) < RIBD && k >= 0.0 && k < 14.0 && P.y > 0.0 && P.y < HC){ t = tt; id = 7; n = vec3(-sign(rd.x), 0.0, 0.0); }
  }
  if (rd.y > 1e-5){
    float tt = (HC - RIBW - ro.y) / rd.y;
    vec3 P = ro + rd * tt;
    float k = floor((P.z - uRibS.y) / uRibS.x + 0.5); float zf = uRibS.y + uRibS.x * k;
    if (tt > 0.0 && tt < t && abs(P.z - zf) < RIBD && k >= 0.0 && k < 14.0 && abs(P.x) < HW){ t = tt; id = 8; n = vec3(0.0, -1.0, 0.0); }
  }
}

/* is a point inside the bay window (end wall coordinates), with its mullions */
float bayWindow(vec2 q, float px){
  float HW = uDim.x, HC = uDim.y;
  float w = (1.0 - smoothstep(HW - 0.13 - px, HW - 0.13 + px, abs(q.x))) * smoothstep(0.24 - px, 0.24 + px, q.y) * (1.0 - smoothstep(HC - 0.17 - px, HC - 0.17 + px, q.y));
  float m = smoothstep(0.05 - px, 0.05 + px, abs(abs(q.x) - 0.62)) * smoothstep(0.035 - px, 0.035 + px, abs(q.y - 1.86));
  return w * m;
}

/* the light on a surface point: lamps (value planes), the sun through the bay window, the window's glow */
vec3 lightAt(vec3 P, vec3 n, float brush, float D, out float sunK){
  float HC = uDim.y;
  float lk = 0.0;
  for (int i = 0; i < 8; i++){
    float z = uLampZ[i];
    if (z < -900.0) continue;
    vec3 L = vec3(0.0, HC - 0.06, z) - P;
    float d2 = dot(L, L);
    float lam = clamp(dot(n, L) * inversesqrt(d2 + 1e-4), 0.0, 1.0);
    lk += lam * (0.35 + 0.65 * lam) / (1.0 + d2 / 5.0);
  }
  lk = planes(clamp(lk * 0.85 + brush * 0.12, 0.0, 1.6) / 1.6, 5.0, 0.14) * 1.6;
  // the sun through the bay window: a hard patch, its edge broken a little by the brush
  sunK = 0.0;
  if (uSunDir.z > 0.01){
    float tt = (uDim.w - P.z) / uSunDir.z;
    vec3 Q = P + uSunDir * tt;
    float px = 0.004 + 0.0012 * D;
    sunK = bayWindow(Q.xy + vec2(brush * 0.03, 0.0), px) * clamp(dot(n, uSunDir) * 5.0, 0.0, 1.0) * uSunVisG;
  }
  // the window's sky glow toward the end of the corridor
  float wk = smoothstep(uDim.w - 14.0, uDim.w, P.z) * (0.45 + 0.55 * max(n.z, 0.0) + 0.25 * max(-n.y, 0.0));
  return uAmb + uLamp * lk * 1.45 + uWinC * wk * 0.42 + uKey * sunK * 1.6;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  float HW = uDim.x, HC = uDim.y;
  raySrc = 0.0;
  float t; int id; vec3 n;
  trace(uCam, dn, t, id, n);
  vec3 P = uCam + dn * t;
  depth = t;
  float fz = t / uF;                                          // metres per pixel at the hit
  float fade = 1.0 - smoothstep(0.004, 0.02, fz);
  float px = max(fz * 0.75, 0.002);
  vec3 alb; float emit = 0.0; float rimE = 0.0;
  // brush strokes on each surface, laid along it
  float brush = 0.0;
  if (id == 0){
    // deck: side plates (per-plate tone, seams) and the central grating, scuffed along the walk
    brush = (vnoise(vec2(P.x * 3.0, P.z * 0.45)) - 0.5) * fade + (vnoise(vec2(P.x * 0.8, P.z * 0.12) + 3.0) - 0.5) * 0.6;
    vec2 tile = floor(vec2(P.x / 1.0 + 0.5, P.z / 1.5));
    float tone = hash12(tile + 7.0);
    alb = uFloor * (0.9 + 0.18 * tone);
    float seam = max(1.0 - smoothstep(0.006, 0.006 + px, abs(fract(P.z / 1.5 + 0.5) - 0.5) * 1.5), 1.0 - smoothstep(0.006, 0.006 + px, abs(fract(P.x / 1.0) - 0.5)));
    seam *= 0.25 + 0.75 * smoothstep(0.35, 0.6, pkStroke(P.xz, vec2(0.4, 0.9), 2.0));   // [painter-lab] seams lost in places, not ruled
    float grate = 1.0 - smoothstep(0.52 - px, 0.52 + px, abs(P.x));
    alb = mix(alb, uGrate * (0.85 + 0.3 * smoothstep(0.3, 0.7, vnoise(vec2(P.x * 14.0, P.z * 2.0))) * fade + 0.1), grate);
    alb *= 1.0 - 0.45 * seam * (1.0 - grate) * fade;
    alb *= 1.0 + brush * 0.26;
    alb = pkPasses(alb, vec2(P.x * 2.2, P.z * 0.35), 0.1, 1.0);                 // [painter-lab] warm and cool passes along the walk
    alb *= 1.0 + 0.18 * smoothstep(0.55, 0.8, pkStroke(vec2(P.x, P.z), vec2(0.18, 2.2), 4.0)) * (1.0 - smoothstep(0.3, 0.9, abs(P.x))) * fade;   // worn bright lane
    alb *= mix(0.5, 1.0, smoothstep(0.0, 0.6, HW - abs(P.x)));                 // painted corners
  } else if (id == 1){
    brush = (vnoise(vec2(P.x * 2.0, P.z * 0.6)) - 0.5) * fade;
    alb = uCeil * (0.88 + 0.2 * hash12(floor(vec2(P.x / 0.8, P.z / 1.5)) + 3.0)) * mix(0.55, 1.0, smoothstep(0.0, 0.5, HW - abs(P.x)));
    alb = pkPasses(alb, vec2(P.z * 0.5, P.x * 2.0), 0.12, 2.0);   // [painter-lab]
    // lamp strips: emissive panels in a dark housing
    for (int i = 0; i < 8; i++){
      float z = uLampZ[i];
      if (z < -900.0) continue;
      vec2 q = vec2(abs(P.x), abs(P.z - z));
      float housing = (1.0 - smoothstep(0.3, 0.3 + px, q.x)) * (1.0 - smoothstep(0.58, 0.58 + px, q.y));
      float strip = (1.0 - smoothstep(0.2, 0.2 + px, q.x)) * (1.0 - smoothstep(0.47, 0.47 + px, q.y));
      alb = mix(alb, uRib * 0.6, housing);
      emit = max(emit, strip);
    }
  } else if (id == 2 || id == 3){
    // walls: panels, kick plate, handrail, pipes or a cable tray, portholes on the left
    brush = (vnoise(vec2(P.z * 0.5, P.y * 3.2) + float(id)) - 0.5) * fade + (vnoise(vec2(P.z * 0.3 + P.y * 0.4, P.y * 1.6) + 5.0) - 0.5) * 0.8;
    float pz = floor(P.z / 1.5), py = P.y < 1.06 ? 0.0 : 1.0;
    alb = mix(uWall, uWall2, step(0.5, hash12(vec2(pz, py) + float(id) * 3.0)) * 0.7) * (0.86 + 0.24 * hash12(vec2(pz, py + 9.0)));
    alb *= mix(0.55, 1.0, smoothstep(0.0, 0.7, P.y)) * mix(0.6, 1.0, smoothstep(0.0, 0.45, HC - P.y));   // painted corners
    float seam = 1.0 - smoothstep(0.008, 0.008 + px, abs(fract(P.z / 1.5 + 0.5) - 0.5) * 1.5);
    seam *= 0.2 + 0.8 * smoothstep(0.35, 0.6, pkStroke(vec2(P.z, P.y), vec2(0.6, 0.5), float(id) + 2.0));   // [painter-lab] seams lost in places
    alb *= 1.0 - 0.4 * seam * fade;
    alb = mix(alb, uWall2 * 0.6, 1.0 - smoothstep(0.24, 0.24 + px, P.y));                    // kick plate
    float rail = (1.0 - smoothstep(0.035, 0.035 + px, abs(P.y - 1.02)));
    alb = mix(alb, uTrim, rail);
    rimE += rail * smoothstep(0.0, 0.03, P.y - 1.02 + 0.03) * 0.4;                          // the rail's top edge
    // a hatch on the right wall, a console on the left
    if (id == 3){
      float hz0 = 5.75, hz1 = 7.15;
      float hatch = smoothstep(hz0 - px, hz0 + px, P.z) * (1.0 - smoothstep(hz1 - px, hz1 + px, P.z)) * (1.0 - smoothstep(2.02 - px, 2.02 + px, P.y));
      float hfr = hatch * (1.0 - smoothstep(0.05, 0.05 + px, min(min(P.z - hz0, hz1 - P.z), 2.02 - P.y)));
      alb = mix(alb, uRib * 0.75, hatch);
      alb = mix(alb, uTrim, hfr);
      rimE += hfr * 0.6;
      float lab = hatch * (1.0 - smoothstep(0.06, 0.06 + px, abs(P.y - 1.62))) * (1.0 - smoothstep(0.42, 0.42 + px, abs(P.z - 0.5 * (hz0 + hz1))));
      alb = mix(alb, mix(uHaz, uRib * 0.3, step(0.5, fract((P.z + P.y) * 6.0))), lab);
      float wheel = abs(length(vec2(P.z - 0.5 * (hz0 + hz1), P.y - 1.05)) - 0.2);
      alb = mix(alb, uTrim * 0.9, hatch * (1.0 - smoothstep(0.025, 0.025 + px, wheel)));
    } else {
      float cz0 = 7.3, cz1 = 8.7;
      float con = smoothstep(cz0 - px, cz0 + px, P.z) * (1.0 - smoothstep(cz1 - px, cz1 + px, P.z)) * smoothstep(1.0 - px, 1.0 + px, P.y) * (1.0 - smoothstep(1.62 - px, 1.62 + px, P.y));
      alb = mix(alb, uRib * 0.45, con);
      rimE += con * (1.0 - smoothstep(0.02, 0.02 + px, 1.62 - P.y)) * 0.6;
      vec2 cell = floor(vec2((P.z - cz0) / 0.14, (P.y - 1.0) / 0.12));
      vec2 cf = fract(vec2((P.z - cz0) / 0.14, (P.y - 1.0) / 0.12)) - 0.5;
      float led = con * step(0.62, hash12(cell + 4.0)) * (1.0 - smoothstep(0.18, 0.3, length(cf)));
      emit = max(emit, led * 0.8);
      alb = mix(alb, mix(vec3(0.25, 0.9, 0.5), vec3(1.0, 0.55, 0.15), step(0.5, hash12(cell + 9.0))), led);
    }
    // pipes on the right wall, a cable tray on the left
    if (id == 3){
      for (int k = 0; k < 3; k++){
        float yc = 2.02 + 0.15 * float(k), rr = k == 1 ? 0.06 : 0.045;
        float u = (P.y - yc) / rr;
        if (abs(u) < 1.0){
          float cyl = sqrt(1.0 - u * u);
          alb = (k == 1 ? uPipeB : uPipeA) * (0.55 + 0.6 * cyl + 0.35 * max(u, 0.0));
          n = normalize(vec3(-cyl, u, 0.0));
          rimE += smoothstep(0.5, 0.9, u) * 0.5;
        }
      }
    } else {
      float tray = (1.0 - smoothstep(0.09, 0.09 + px, abs(P.y - 2.16)));
      alb = mix(alb, uRib * 0.7 + uPipeA * 0.15 * step(0.5, fract(P.z * 1.7)), tray);
      // portholes: space outside
      for (int k = 0; k < 2; k++){
        float z0 = k == 0 ? uPort.x : uPort.z, z1 = k == 0 ? uPort.y : uPort.w;
        float rd = length(vec2(P.z - 0.5 * (z0 + z1), P.y - 1.48));
        float rad = 0.5 * (z1 - z0);
        float fr = 1.0 - smoothstep(rad + 0.09 - px, rad + 0.09 + px, rd);
        float glass = 1.0 - smoothstep(rad - px, rad + px, rd);
        alb = mix(alb, uTrim * 0.8, fr);
        rimE += fr * (1.0 - glass) * smoothstep(0.0, 0.06, P.y - 1.48) * 0.5;
        if (glass > 0.0){
          float rs; vec3 sp = space(dn, rs);
          float sk; vec3 lt = lightAt(P, n, 0.0, t, sk);
          return mix(alb * lt, sp, glass);
        }
      }
    }
    alb *= 1.0 + brush * 0.36;
    // [painter-lab] the walls painted, not panelled: warm and cool passes, grime rising from the deck and
    // streaks running down, paint rubbed bright along the rail and at the seams
    alb = pkPasses(alb, vec2(P.z * 0.7, P.y * 2.4) + float(id) * 5.0, 0.2, float(id));
    alb = pkPasses(alb, vec2(P.z * 2.2, P.y * 6.0) + float(id) * 9.0, 0.08 * fade, float(id) + 4.0);
    alb *= 1.0 - 0.4 * pkGrime(vec2(P.z, P.y), 0.7, 0.35, float(id) * 3.0);
    float rub = smoothstep(0.62, 0.85, pkStroke(vec2(P.z, P.y), vec2(0.35, 0.05), float(id) + 6.0)) * (exp(-abs(P.y - 1.02) * 7.0) + seam * 0.6) * fade;
    alb = mix(alb, alb * 1.5 + uTrim * 0.08, rub * 0.6);
  } else if (id == 4){
    // the bay window
    float w = bayWindow(P.xy, px);
    alb = uWall2;
    float fr = (1.0 - smoothstep(HW - 0.1 - px, HW - 0.1 + px, abs(P.x))) * smoothstep(0.26, 0.26 + px, P.y) * (1.0 - smoothstep(HC - 0.18 - px, HC - 0.18 + px, P.y));
    alb = mix(alb, uRib, fr);
    if (w > 0.0){
      vec3 sp = space(dn, raySrc);
      float sk; vec3 lt = lightAt(P, n, 0.0, t, sk);
      raySrc = w * (0.3 + raySrc);            // the whole bay window pours light down the corridor
      sp = mix(sp, uWinC * 1.1, 0.3 * smoothstep(4.0, 16.0, t));   // seen through the bright air of the corridor
      return mix(alb * lt, sp, w);
    }
  } else if (id == 5){
    // the door at the near end
    brush = (vnoise(vec2(P.x * 3.0, P.y * 0.6)) - 0.5) * fade;
    float door = (1.0 - smoothstep(0.62, 0.62 + px, abs(P.x))) * (1.0 - smoothstep(2.15, 2.15 + px, P.y));
    alb = mix(uWall2, uRib * 0.8, door);
    alb *= 1.0 - 0.5 * door * (1.0 - smoothstep(0.012, 0.012 + px, abs(P.x)));
    emit = door * (1.0 - smoothstep(0.03, 0.03 + px, abs(P.y - 1.9))) * (1.0 - smoothstep(0.35, 0.35 + px, abs(P.x))) * 0.6;
  } else {
    // the frames: plain painted steel, hazard paint at their feet, a lit edge on the opening
    brush = (vnoise(vec2(P.x * 2.0 + P.z, P.y * 2.0)) - 0.5) * fade;
    alb = uRib * (0.9 + 0.16 * hash12(vec2(floor((P.z - uRibS.y) / uRibS.x + 0.5), 1.0))) * (id == 6 && n.z < 0.0 ? 0.72 : 1.0);
    if (id == 6){
      float haz = (1.0 - smoothstep(0.32, 0.32 + px, P.y)) * step(0.5, fract((P.y + abs(P.x)) * 3.2));
      alb = mix(alb, uHaz, haz * 0.85);
      // the inner edge of the opening catches the window light
      float dx = abs(abs(P.x) - (HW - RIBW)), dy = abs(P.y - (HC - RIBW));
      float ew = max(0.018, px * 2.6);
      float edge = (abs(P.x) > HW - RIBW ? 1.0 - smoothstep(0.0, ew, dx) : 0.0) + (P.y > HC - RIBW && abs(P.x) < HW - RIBW + 0.001 ? 1.0 - smoothstep(0.0, ew, dy) : 0.0);
      rimE += clamp(edge, 0.0, 1.0) * (n.z < 0.0 ? 1.0 : 0.35);
    }
    alb *= 1.0 + brush * 0.16;
    alb = pkPasses(alb, vec2(P.x * 1.5 + P.z, P.y * 1.8), 0.1, 3.0);   // [painter-lab]
    alb *= 1.0 - 0.35 * pkGrime(vec2(P.x + P.z, P.y), 0.45, 0.25, 9.0);
  }
  float sunK;
  vec3 lt = lightAt(P, n, brush, t, sunK);
  vec3 col = alb * lt;
  // the deck is satin: the bay window and the lamps mirror in it, softly
  if (id == 0){
    // a painted pool of lamp light under each strip, in three values with a brushy edge
    for (int i = 0; i < 8; i++){
      float z = uLampZ[i];
      if (z < -900.0) continue;
      float pool = 1.0 - smoothstep(0.35, 1.9, length(vec2(P.x * 1.15, (P.z - z) * 0.75)) + brush * 0.25);
      col += uLamp * alb * planes(pool, 2.0, 0.3) * 1.0;
    }
    vec3 r = reflect(dn, vec3(brush * 0.02, 1.0, 0.0));
    float tt = (uDim.w - P.z) / max(r.z, 1e-3);
    vec3 Q = P + r * tt;
    float win = r.z > 0.01 ? bayWindow(Q.xy, 0.05) : 0.0;
    float fres = 0.04 + 0.96 * pow(1.0 - clamp(-dn.y, 0.0, 1.0), 5.0);
    col += uWinC * win * 0.35 * fres * (0.6 + 0.8 * max(brush + 0.2, 0.0));
    // the lamp strips mirror in the satin deck: soft streaks laid along the corridor
    if (r.y > 0.01){
      vec3 Qc = P + r * ((HC - P.y) / r.y);
      for (int i = 0; i < 8; i++){
        float z = uLampZ[i];
        if (z < -900.0) continue;
        float sx = 1.0 - smoothstep(0.18, 0.42, abs(Qc.x));
        float sz = 1.0 - smoothstep(0.45, 1.3, abs(Qc.z - z));
        col += uLamp * sx * sz * (0.1 + 0.35 * fres) * (0.7 + 0.6 * max(brush + 0.3, 0.0)) * smoothstep(2.5, 6.0, t);
      }
    }
    col += fxGlint(P, r, 40.0) * 0.5 * fres;
  }
  // effect light (flares, torches, sparks, fire): a pool on every surface
  col += alb * fxLight(P, 1.0) * 1.6;
  // [painter-lab] dry-brush scumbles of the window's light on the surfaces toward it: short broken strokes,
  // thickest near the window (the moon ground's scumble, laid along the corridor)
  {
    vec2 qs = id == 0 || id == 1 ? vec2(P.z, P.x * 3.0) : vec2(P.z, P.y * 2.0);
    float sc = smoothstep(0.62, 0.82, pkStroke(qs, vec2(0.9, 0.06), 5.0 + float(id))) * fade;
    float nearW = smoothstep(uDim.w - 16.0, uDim.w - 2.0, P.z);
    col += uWinC * alb * sc * nearW * 0.35;
  }
  // lit edges facing the window and the sun
  col += uRimL * rimE * (0.5 + 1.0 * smoothstep(uDim.w - 18.0, uDim.w, P.z));
  col += uLamp * emit * 1.5;
  // the foreground falls into the dark like the beach's (the eye goes down the corridor to the window)
  col *= mix(0.42, 1.0, smoothstep(1.5, 8.5, t));
  // [painter-lab] the sun's beam through the bay window, a shape in the air (kit pkShaft), not a general glow
  if (uSunDir.z > 0.05){
    vec3 so = vec3(0.0, 0.62 * HC, uDim.w);
    vec3 sdir = -normalize(uSunDir);
    float sr = 0.42 * HW + 0.35;
    float sh = pkShaft(uCam, dn, t, so, sdir, sr, 16.0, 7.0);
    vec3 wc = uCam - so; float camD = length(wc - sdir * dot(wc, sdir));   // a camera inside the beam sees no shape: fade it
    col += uKey * sh * 0.3 * uSunVisG * smoothstep(sr * 0.9, sr * 2.2, camD);
  }
  // depth: the far end flattens toward the window's light (painting depth, not fog)
  col = mix(col, uWinC * 0.75 + uAmb * 0.2, smoothstep(7.0, 20.0, t) * 0.5 * smoothstep(0.0, 12.0, P.z));   // warm air glowing toward the window
  return col;
}
`;

  LIB.registerSet('station-corridor', {
    deps: { sets: ['_paint'] },   // [painter-lab] the painter kit
    label: 'Station corridor',
    about: 'A space-station corridor: ribbed frames, deck plates and grating, wall panels, pipes, lamp strips, portholes, and a bay window with a planet and the sun at the far end (backlight).',
    params: { hw: 1.6, hc: 2.7, zBack: -6, zEnd: 17, ribP: 3.0, ribZ0: -4.5, lamps: [-1.5, 4.5, 10.5], sunX: 0.12, sunElev: 0.15, planetAz: -0.28, planetEl: -0.06, planetR: 0.34, portholes: [[4.25, 4.95], [10.25, 10.95]], lampK: 1.0 },
    catalog: {
      set: {},
      establish: { x: 0.35, y: 1.55, z: -6.5, yaw: -0.04, F: 760, py: 380 },
      stage: { x: 0.0, z: 7.0, cam: { x: 0.25, y: 1.45, z: -1.2, yaw: 0.0, F: 900, py: 370 } },
      costumes: ['flight-suit'],
    },
    create(set, spec) {
      const sl = Math.hypot(set.sunX, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunX / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const pc = Math.cos(set.planetEl);
      const plDir = [Math.sin(set.planetAz) * pc, Math.sin(set.planetEl), Math.cos(set.planetAz) * pc];
      const SUN_R = 0.014;
      const lampZ = new Array(8).fill(-999); (set.lamps || []).slice(0, 8).forEach((z, i) => { lampZ[i] = z; });
      const ports = (set.portholes || []).concat([[-999, -998], [-999, -998]]);
      const inst = {
        glsl: LIB.set('_paint').glsl + WORLD,   // [painter-lab] the painter kit
        ground: () => 0,
        wind: () => [0, 0, 0],
        gait: null,
        /* short, soft shadows from the overhead lamps */
        shadow: { elev: 1.15, dir: [0.05, 0, -1], alpha: 0.36, blur: 2.4, contactAlpha: 0.62, contactBlur: 1.4, color: '#0a0c14' },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : Object.assign({}, PALC);
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0] || 1) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          // facing away from the window, the rim comes from the lamps overhead (weaker)
          const st = { pal, elev: set.sunElev, sunVis: behind ? 0.3 : 1, sunK: 1, sunXY, sunDir, windAt: () => 0, sceneT, shot: info.shot, filmT: info.t, rimA: behind ? 0.45 : 1.0, shaderTime: sceneT };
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
          const k = set.lampK === undefined ? 1 : set.lampK;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 30), uSunVis: behind ? 0 : 1, uSunVisG: 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSkyTop: lin(pal.skyTop), uGlowM: lin(pal.glow, 1.4), uGlow: lin(pal.glow, 1.0),
            uPlDir: plDir, uPlR: set.planetR, uPlSea: lin(pal.plSea), uPlLand: lin(pal.plLand), uPlLand2: lin(pal.plLand2), uPlCloud: lin(pal.plCloud), uPlAtm: lin(pal.plAtm), uPlNight: lin(pal.plNight),
            uWall: lin(pal.wall), uWall2: lin(pal.wall2), uFloor: lin(pal.floor), uGrate: lin(pal.grate), uCeil: lin(pal.ceil), uRib: lin(pal.rib), uTrim: lin(pal.trim),
            uPipeA: lin(pal.pipeA), uPipeB: lin(pal.pipeB), uLamp: lin(pal.lamp, k), uKey: lin(pal.key), uAmb: lin(pal.amb, 0.5), uWinC: lin(pal.win), uHaz: lin(pal.hazard), uRimL: lin(pal.rim, 0.55),
            uDim: [set.hw, set.hc, set.zBack, set.zEnd], uRibS: [set.ribP, set.ribZ0], uLampZ: lampZ, uPort: [ports[0][0], ports[0][1], ports[1][0], ports[1][1]],
            uBloomThresh: 1.0, uRayLen: 0.6, uRayDecay: 0.96, uRayCol: behind ? [0, 0, 0] : lin(pal.glow, 0.55),
            uExposure: 1.0, uBloomK: 0.32, uSat: 1.0, uVignette: 0.38, uFlare: behind ? 0 : 0.05, uFlareCol: lin('#ffd2a0'),
            uShadowTint: [0.86, 0.9, 1.12], uHighTint: [1.06, 1.0, 0.92],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
