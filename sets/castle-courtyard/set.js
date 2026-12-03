/* ============================================================================
   SET: castle-courtyard  -  a castle's inner ward at night, by moonlight and torchlight.
   ----------------------------------------------------------------------------
   Built on walled-market's wall code (the same painted stone, crenels, gatehouse,
   arch and portcullis). The camera looks along +z at the gatehouse in the
   curtain wall; side walls close the ward left and right (x = -xs, +xs), and
   a tall square keep stands at the back right with a door and lit windows.
   A low moon sits behind the gatehouse: a pale path of moonlight comes through
   the arch under the portcullis teeth, cool rims run along the parapets, stars.
   Torches are FX fires (effects/fire.js) the set brings itself at set.torches
   (create() returns them as effects; their light reaches the ground and every
   wall face through fxLight); the set paints the iron brackets, a stone well
   with a windlass, hay, barrels and crates. [port-back 2: the flames moved here
   from the scene, scenes/h3-courtyard.js, with the same options]
   Parameters (scene spec: set: { name: 'castle-courtyard', ... }): all of
   walled-market's wall parameters, plus
     xs, Hs            half width of the ward (side walls at x = -xs and +xs), side wall height
     keep              [x0, z0, x1, h]: the keep's box (x0..x1, z0..zw) and height
     torches           [{x, y, z, fx}] torch positions: a bracket and an FX fire at each
                       (size 0.42, w 0.22, d 0.2, seed 10 + index, wind 0.15, light k 2.0,
                       r 4.6; fx: {...} overrides any fire option for that torch)
     flames            true: the torches burn (the set's own FX fires); false: brackets only
                       (the scene adds its own); {...}: options added to every torch fire
     well              {x, z} or null;  stars: 0..1
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  /* golden hour: amber low sky, violet shade, warm gold rims (the beach's family, warmer) */
  const PAL0 = {
    zenith: '#070a18', upper: '#121a36', low: '#22305a', lowSun: '#3e4c7c', horizon: '#1e2850', horizonSun: '#56648e',
    glow: '#7888c0', sun: '#e8eeff', cloudLit: '#3a4468', cloudShade: '#0e1222', cloudRim: '#a8b8e8',
    mist: '#26304e', mistSun: '#6a7aa8', amb: '#2a3050', sunG: '#9aaad8', rim: '#b4c4f4', veil: '#0a0c18',
    stone: '#7a7480', stoneDk: '#2a2632', skyAmb: '#303c68', bounce: '#4a5480', earth: '#4a4038', pave: '#5a5650',
    haze: '#1a2038', dust: '#7a8ab8', far: '#2a3250',
    wood: '#2a2024', woodLit: '#6a4a3a', cloth: '#8a8078', smoke: '#2a2a34', smokeSun: '#6a6a88', fire: '#ff8a30',
  };
  const PALC = {};
  for (const k in PAL0) PALC[k] = SE.hex(PAL0[k]);

  /* ---------------- the world shader ---------------- */
  const WORLD = `
#define SET_FX_GROUND 1
uniform float uMSunVisG;
uniform vec3 uMZenith, uMUpper, uMLow, uMLowSun, uMHorizon, uMHorizonSun, uMGlow;
uniform vec3 uMCloudLit, uMCloudShade, uMCloudRim;
uniform vec3 uMStone, uMStoneDk, uMSkyAmb, uMBounce, uMSunW;
uniform vec3 uMEarth, uMPave, uMAmbG, uMSunG, uMHaze, uMDust, uMFar;
uniform vec4 uMWall;   // zw, Hw, th, hm
uniform vec4 uMGate;   // gx, gw, aw, spring
uniform vec4 uMTow;    // tw, tp, Ht, Hg
uniform vec4 uMCren;   // per, gap, dust, shafts
uniform vec4 uMCloud;  // cloud deck height, size, coverage, stretch
uniform vec4 uCY;     // xs, side wall height, stars, unused
uniform vec4 uCK;     // keep x0, z0, x1, height

/* ---------- sky (the beach's construction, golden-hour colours) ---------- */
vec3 skyGradM(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5*dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uMHorizon, uMHorizonSun, pow(az, 10.0));
  vec3 low = mix(uMLow, uMLowSun, pow(az, 5.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.09, e));
  c = mix(c, uMUpper, smoothstep(0.07, 0.45, e));
  c = mix(c, uMZenith, smoothstep(0.35, 0.95, e));
  return c;
}
vec3 sunGlowM(vec3 d){
  float m = max(dot(d, uSunDir), 0.0);
  float flat_ = exp(-abs(d.y - uSunDir.y)*30.0) * pow(m, 16.0);
  return uMGlow * (0.25*pow(m, 6.0) + 0.6*pow(m, 50.0) + 1.6*pow(m, 600.0) + 0.5*flat_);
}
float sunDiscM(vec3 d){
  float az = atan(d.x, d.z) - atan(uSunDir.x, uSunDir.z);
  float el = asin(clamp(d.y, -1.0, 1.0)) - asin(clamp(uSunDir.y, -1.0, 1.0));
  float r = length(vec2(az, el)) / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return 1.0 - smoothstep(1.0 - aa, 1.0 + aa, r);
}
vec4 cloudM(vec3 d, vec4 P, float seed){
  if (d.y < 0.003) return vec4(0.0);
  float t = P.x / d.y;
  vec2 pl = d.xz * t + uCam.xz;
  vec2 q = pl / P.y; q.x /= P.w;
  q += vec2(0.004, 0.001) * uTime + seed;
  vec2 w = vec2(fbm3(q*0.55 + 1.7), fbm3(q*0.55 + 9.2)) - 0.5;
  vec2 qq = q + 1.1*w;
  float n = fbm5(qq);
  float dens = smoothstep(P.z, P.z + 0.12, n);
  if (dens <= 0.0) return vec4(0.0);
  vec2 sd = normalize(uSunDir.xz); sd.x /= P.w;
  float n2 = fbm5(qq + sd * 0.10);
  float lit = smoothstep(0.22, 0.78, clamp(0.52 + (n - n2) * 7.5, 0.0, 1.0));
  float m = max(dot(d, uSunDir), 0.0);
  vec3 col = mix(uMCloudShade, uMCloudLit, lit);
  col = mix(col, mix(uMCloudRim * 2.0, uMCloudShade * 0.9, smoothstep(0.0, 0.75, dens)), pow(m, 9.0));
  col += uMCloudRim * (1.0 - dens) * 0.9 * pow(m, 4.0);
  col *= 0.95 + 0.10 * vnoise(qq * vec2(5.0, 15.0));
  float haze = 1.0 - exp(-t / 24000.0);
  col = mix(col, skyGradM(d) + sunGlowM(d)*0.6, haze * 0.8);
  return vec4(col, dens * (1.0 - smoothstep(0.5, 0.95, haze)) * smoothstep(0.006, 0.05, d.y));
}
vec3 skyM(vec3 d, out float raySrc){
  vec3 c = skyGradM(d) + sunGlowM(d) * 0.8;
  vec3 sunL = uSunCol * sunDiscM(d) * uSunVis + sunGlowM(d) * 0.25;
  c += sunL;
  vec2 sg = floor(vec2(atan(d.x, d.z), d.y) * 700.0);
  float shs = hash12(sg);
  c += vec3(0.75, 0.8, 1.0) * step(0.9965, shs) * (0.4 + 0.6 * hash12(sg + 3.1)) * smoothstep(0.04, 0.3, d.y) * uCY.z * 1.4;
  vec4 a = cloudM(d, uMCloud, 3.7);
  c = mix(c, a.rgb, a.a);
  float m = max(dot(d, uSunDir), 0.0);
  raySrc = (dot(sunL, vec3(0.3, 0.5, 0.2)) * 0.3 + smoothstep(0.55, 1.0, pow(m, 50.0)) * 0.9 + pow(m, 8.0) * 0.3) * (1.0 - a.a * 0.8);
  return c;
}

/* ---------- the wall's geometry ---------- */
float crenAt(float x, float pen){   // 1 on a merlon, 0 in a crenel gap (soft edges, pen metres)
  float per = uMCren.x, g = uMCren.y;
  float f = fract((x - uMGate.x) / per + 0.5 * g);
  float a = (f - g) * per, b = (1.0 - f) * per;
  return smoothstep(-pen, pen, a) * smoothstep(-pen, pen, b + pen * 0.5);
}
float towerIn(float x, float pen){   // 1 inside either tower's x range
  float gx = uMGate.x, gw = uMGate.y, tw = uMTow.x;
  float L = smoothstep(-pen, pen, x - (gx - gw - tw)) * smoothstep(-pen, pen, (gx - gw) - x);
  float R = smoothstep(-pen, pen, x - (gx + gw)) * smoothstep(-pen, pen, (gx + gw + tw) - x);
  return max(L, R);
}
float wallTopAt(float x, float pen){   // curtain or gate-section top, merlons included
  float gs = smoothstep(-pen, pen, uMGate.y - abs(x - uMGate.x));
  float base = mix(uMWall.y, uMTow.w, gs);
  return base + uMWall.w * crenAt(x, pen);
}
float archIn(vec2 q, float pen){   // 1 inside the gate arch opening
  float dx = abs(q.x - uMGate.x);
  float d = q.y < uMGate.w ? uMGate.z - dx : uMGate.z - length(vec2(dx, q.y - uMGate.w));
  return smoothstep(-pen, pen, d) * smoothstep(-pen, pen, q.y + 0.2);
}
/* sunlight reaching a point in front of the wall (0..1): over the parapet, through the arch, past the towers */
float sunVisAt(vec3 P){
  float zw = uMWall.x;
  if (P.z >= zw + uMWall.z) return 1.0;
  float sz = max(uSunDir.z, 0.02);
  float s = max(zw - P.z, 0.0) / sz;
  float pen = 0.06 + 0.014 * s;
  // the towers (their front faces stand tp in front of the wall)
  float sT = max(zw - uMTow.y - P.z, 0.0) / sz;
  vec3 QT = P + uSunDir * sT;
  float tTop = uMTow.z + uMWall.w * crenAt(QT.x * 1.37 + 0.4, pen);
  float block = towerIn(QT.x, pen) * smoothstep(-pen, pen, tTop - QT.y) * step(P.z, zw - uMTow.y + 0.01);
  // the curtain and gate section; the arch lets light through if both faces of the passage do
  vec3 Q = P + uSunDir * s;
  vec3 Q2 = P + uSunDir * (s + uMWall.z / sz);
  float below = smoothstep(-pen, pen, wallTopAt(Q.x, pen) - Q.y);
  float hole = archIn(Q.xy, pen) * archIn(Q2.xy, pen + 0.03);
  block = max(block, below * (1.0 - hole));
  return 1.0 - block;
}

/* ---------- painted stone ---------- */
vec3 stoneAlb(vec2 q, float id, float detail){
  float n = fbm3(q * vec2(0.16, 0.22) + id * 3.1);
  vec3 a = mix(uMStoneDk, uMStone, smoothstep(0.15, 0.85, n));
  // broad brush passes: horizontal strokes a metre or two long, warm and cool
  float bs = vnoise(vec2(q.x * 0.45 + id, q.y * 1.6));
  float bw = vnoise(vec2(q.x * 0.22 - id, q.y * 0.5 + 4.0));
  a *= 0.84 + 0.32 * bs;
  a = mix(a, a * vec3(1.12, 0.96, 0.86), smoothstep(0.45, 0.8, bw) * 0.8);
  a = mix(a, a * vec3(0.88, 0.92, 1.12), smoothstep(0.55, 0.2, bw) * 0.6);
  // dry-brush: the lit top lip of some stones catches the sky
  float lip = smoothstep(0.78, 0.92, fract((q.y + 0.13 * vnoise(vec2(q.x * 0.4, id))) / 0.56)) * smoothstep(0.55, 0.8, vnoise(q * vec2(1.6, 0.8) + 9.0));
  a *= 1.0 + 0.22 * lip * detail;
  float row = (q.y + 0.13 * vnoise(vec2(q.x * 0.4, id))) / 0.56;
  float ri = floor(row), rf = fract(row);
  float bl = (q.x + hash12(vec2(ri, 3.7 + id)) * 2.0) / (0.8 + 0.6 * hash12(vec2(ri, 9.1 + id)));
  float bi = floor(bl), bf = fract(bl);
  float tone = hash12(vec2(bi, ri + id * 7.0));
  a *= mix(1.0, 0.86 + 0.26 * tone, 0.55 * detail);
  float jh = 1.0 - smoothstep(0.0, 0.09, min(rf, 1.0 - rf));
  float jv = 1.0 - smoothstep(0.0, 0.06, min(bf, 1.0 - bf));
  float broken = smoothstep(0.3, 0.72, vnoise(q * vec2(0.9, 1.8) + id));
  a *= 1.0 - (0.2 * jh + 0.12 * jv * step(0.35, tone)) * broken * detail;
  // weathering: streaks running down from the parapet, a darker damp foot
  float streak = vnoise(vec2(q.x * 2.7, q.y * 0.12 + id));
  a *= 0.88 + 0.22 * streak;
  a *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, 1.6, q.y)) * (0.6 + 0.4 * vnoise(vec2(q.x * 1.1, 3.0)));
  return a;
}
/* the light on a wall face that turns away from the low sun: sky in front, warm bounce from the lit path */
vec3 wallLight(vec3 Q, vec3 n){
  float sky = 0.55 + 0.45 * smoothstep(0.0, 9.0, Q.y);
  vec3 L = uMSkyAmb * sky;
  // bounce from the sunlit path in front of the gate
  float bx = exp(-pow((Q.x - uMGate.x) / 4.5, 2.0));
  L += uMBounce * bx * exp(-Q.y / 5.0) * 0.9 * uMSunVisG;
  // direct sun on faces that turn toward it (tower sides)
  L += uMSunW * max(dot(n, uSunDir), 0.0) * 1.6 * uMSunVisG;
  return L;
}
/* a warm rim along a top edge: dpx = pixels below the edge */
float rimEdge(float dpx){ return exp(-max(dpx, 0.0) / 1.3) * step(-0.5, dpx); }

/* ---------- the ground inside the wall ---------- */
float roadX(float z){ return uMGate.x + 0.25 * sin(z * 0.11 + 1.3); }
vec3 groundM(vec3 P, vec3 dn, float D){
  vec2 p = P.xz;
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.55, fz);
  // earth in painted patches
  float n = fbm3(p * vec2(0.3, 0.22));
  float n2 = vnoise(p * vec2(1.7, 3.9));
  vec3 alb = uMEarth * (0.78 + 0.42 * n) * (0.94 + 0.12 * n2);
  // the paved road from the gate: worn irregular flags, sunk into the dust at the edges
  float rw = 2.6 + 0.6 * vnoise(vec2(p.y * 0.3, 1.0));
  float road = 1.0 - smoothstep(rw - 0.9, rw + 0.4, abs(p.x - roadX(p.y)));
  {
    vec2 g = p * vec2(1.15, 0.95) + vec2(0.37 * floor(p.y * 0.95), 0.0);
    vec2 c = floor(g), f = fract(g);
    float tone = hash12(c);
    float joint = 1.0 - smoothstep(0.0, 0.08, min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)));
    vec3 pv = uMPave * (0.8 + 0.3 * tone) * (1.0 - 0.3 * joint * fade);
    float worn = smoothstep(0.35, 0.75, fbm3(p * 0.45 + 4.0));
    alb = mix(alb, pv, road * (0.85 - 0.5 * worn));
  }
  // dry-brush streaks along the traffic, cart ruts, straw and dung flecks, pebbles
  float streak = vnoise(vec2(p.x * 2.2 + p.y * 0.1, p.y * 0.3)) - 0.5;
  alb *= 1.0 + streak * 0.24 * fade;
  float rut = exp(-pow((abs(p.x - roadX(p.y)) - 0.8) / 0.14, 2.0)) * (0.6 + 0.4 * vnoise(vec2(p.y * 0.7, 2.0)));
  alb *= 1.0 - 0.22 * rut * fade;
  float straw = smoothstep(0.86, 0.95, vnoise(p * vec2(9.0, 3.0) + 7.0)) * fade;
  alb = mix(alb, vec3(0.42, 0.36, 0.24), straw * 0.12);   // night: the straw only just shows
  float peb = smoothstep(0.84, 0.93, vnoise(p * 7.5 + 3.0)) * fade;
  alb = mix(alb, alb * 0.55, peb * 0.55);
  // light: shade from the wall (sky light), the sun where it gets through; dark at the wall foot
  vec3 Pw = P + vec3(vnoise(p * 1.3) - 0.5, 0.0, vnoise(p * 1.3 + 5.0) - 0.5) * 0.22;   // a brushed shadow edge
  float sv = sunVisAt(Pw);
  float sunK = clamp(uSunDir.y * 9.0 + 0.25, 0.0, 1.0) * uMSunVisG;
  float foot = 1.0 - 0.35 * exp(-max(uMWall.x - P.z, 0.0) / 2.5);
  vec3 col = alb * (uMAmbG * foot + uMSunG * sv * sunK);
  // the sunlit path is dusty: a little lift and warmth inside it
  col += uMDust * 0.05 * sv * sunK * (0.6 + 0.4 * n);
  // the foreground falls into cool shade (the beach does the same)
  col *= mix(0.42, 1.0, smoothstep(2.5, 11.0, D));
  col = mix(col, uMZenith * 0.35, (1.0 - smoothstep(2.0, 8.0, D)) * 0.3);
  // effect light (fires, torches)
  col += alb * fxLight(P, 1.0) * 1.6;
  return col;
}

/* ---------- outside the gate: a sunlit road and fields in haze ---------- */
vec3 outsideM(vec3 dn, float D, vec3 P){
  vec3 alb = uMEarth * (0.85 + 0.3 * fbm3(P.xz * 0.2));
  float road = 1.0 - smoothstep(1.8, 3.0, abs(P.x - uMGate.x - (P.z - uMWall.x) * 0.05));
  alb = mix(alb * vec3(0.8, 0.95, 0.6), uMPave * 1.1, road);
  vec3 col = alb * (uMAmbG * 1.2 + uMSunG * 1.4);
  float hz = 1.0 - exp(-max(P.z - uMWall.x, 0.0) / 90.0);
  return mix(col, uMFar * 1.3 + uMGlow * 0.2, hz);
}

/* ---------- ray against a box (the towers) ---------- */
float boxHit(vec3 ro, vec3 rd, vec3 lo, vec3 hi, out vec3 nrm){
  vec3 r = vec3(abs(rd.x) < 1e-6 ? 1e-6 : rd.x, abs(rd.y) < 1e-6 ? 1e-6 : rd.y, abs(rd.z) < 1e-6 ? 1e-6 : rd.z);
  vec3 t0 = (lo - ro) / r, t1 = (hi - ro) / r;
  vec3 tn = min(t0, t1), tf = max(t0, t1);
  float a = max(max(tn.x, tn.y), tn.z), b = min(min(tf.x, tf.y), tf.z);
  nrm = vec3(0.0);
  if (b < max(a, 0.0)) return 1e9;
  if (a == tn.x) nrm = vec3(-sign(r.x), 0.0, 0.0); else if (a == tn.y) nrm = vec3(0.0, -sign(r.y), 0.0); else nrm = vec3(0.0, 0.0, -sign(r.z));
  return a;
}

/* ---------- dust lit by the shafts, along the view ray ---------- */
vec2 dustAlong(vec3 ro, vec3 d, float tEnd){
  float te = min(tEnd, 90.0);
  float tz = d.z > 1e-4 ? (uMWall.x - ro.z) / d.z : 1e9;
  te = min(te, tz);
  const int N = 24;
  float dt = te / float(N);
  float acc = 0.0, sh = 0.0;
  float j = 0.5 + 0.35 * (vnoise(gl_FragCoord.xy * 0.37) - 0.5);
  float ld = length(d);
  for (int i = 0; i < N; i++){
    float t = (float(i) + j) * dt;
    vec3 P = ro + d * t;
    if (P.y < 0.0) break;
    float dens = exp(-P.y / 4.0) * (0.55 + 0.9 * vnoise(vec2(P.x * 0.35 + P.z * 0.12 + uTime * 0.12, P.y * 0.5 - P.z * 0.05 - uTime * 0.04)));
    float v = sunVisAt(P);
    acc += v * dens;
    sh += dens;
  }
  return vec2(acc, sh) * dt * ld;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 ro = uCam;
  float zw = uMWall.x, th = uMWall.z;
  float gx = uMGate.x, gw = uMGate.y, tw = uMTow.x, tp = uMTow.y;
  // candidates: the towers, the wall face, the ground
  vec3 nL, nR;
  float tL = boxHit(ro, d, vec3(gx - gw - tw, 0.0, zw - tp), vec3(gx - gw, uMTow.z + uMWall.w, zw + th), nL);
  float tR = boxHit(ro, d, vec3(gx + gw, 0.0, zw - tp), vec3(gx + gw + tw, uMTow.z + uMWall.w, zw + th), nR);
  vec3 nT = tL < tR ? nL : nR; float tT = min(tL, tR);
  float tWall = d.z > 1e-5 ? (zw - ro.z) / d.z : 1e9;
  float tG = d.y < -1e-6 ? ro.y / (-d.y) : 1e9;
  vec3 col; float hitT = 1e9; int what = 0;   // 1 tower, 2 wall, 3 ground, 4 passage, 5 outside, 0 sky
  vec3 PT = ro + d * min(tT, 5000.0);
  // a tower's crenels: a ray that meets the merlon band in a gap passes over the tower roof
  if (tT < 1e8){
    float aa = tT * length(d) / uF * 1.2;
    float cr = crenAt(PT.x * 1.37 + 0.4, aa);
    if (PT.y > uMTow.z && cr < 0.5) tT = 1e9;
  }
  vec3 PW = ro + d * min(tWall, 5000.0);
  float aaW = tWall * length(d) / uF * 1.0;
  bool wallSolid = tWall < 1e8 && PW.y < wallTopAt(PW.x, aaW * 0.5) && archIn(PW.xy, 0.0) < 0.5;
  if (tT < 1e8 && tT <= tWall + 1e-3 && tT < tG){ hitT = tT; what = 1; }
  else if (wallSolid && tWall < tG){ hitT = tWall; what = 2; }
  else if (tG < tWall){ hitT = tG; what = 3; }
  else if (tWall < 1e8 && archIn(PW.xy, 0.0) >= 0.5 && PW.y < wallTopAt(PW.x, 0.0)){
    // through the arch: the passage, then outside
    float tE = (zw + th - ro.z) / max(d.z, 1e-5);
    vec3 PE = ro + d * tE;
    if (archIn(PE.xy, 0.0) >= 0.5) { what = 5; } else { hitT = tWall; what = 4; }
  }
  float lenD = length(d);
  /* the ward: side walls (planes x = -xs / +xs facing in) and the keep (a box at the back right) */
  float tS = 1e9; vec3 nS = vec3(0.0);
  if (d.x < -1e-5){ float t = (-uCY.x - ro.x) / d.x; vec3 Q = ro + d * t; float aa = t * lenD / uF; if (Q.z < zw && Q.y < uCY.y + uMWall.w * crenAt(Q.z + 0.3, aa)) { tS = t; nS = vec3(1.0, 0.0, 0.0); } }
  if (d.x > 1e-5){ float t = (uCY.x - ro.x) / d.x; vec3 Q = ro + d * t; float aa = t * lenD / uF; if (Q.z < zw && Q.y < uCY.y + uMWall.w * crenAt(Q.z + 0.7, aa)) { tS = t; nS = vec3(-1.0, 0.0, 0.0); } }
  vec3 nK; float tK = boxHit(ro, d, vec3(uCK.x, 0.0, uCK.y), vec3(uCK.z, uCK.w, zw), nK);
  if (tK < 1e8){ vec3 QK = ro + d * tK; float aa = tK * lenD / uF; if (QK.y > uCK.w - uMWall.w && crenAt((abs(nK.x) > 0.5 ? QK.z : QK.x) * 1.2, aa) < 0.5) tK = 1e9; }
  float hitE = (what == 5 || what == 0) ? 1e9 : hitT;
  int what2 = 0; float tC = 1e9; vec3 nC = vec3(0.0);
  if (tS < hitE && tS <= tK) { tC = tS; nC = nS; what2 = 1; }
  else if (tK < hitE && tK < tS) { tC = tK; nC = nK; what2 = 2; }
  if (what2 > 0){
    vec3 Q = ro + d * tC;
    float aa = tC * lenD / uF;
    float u = abs(nC.x) > 0.5 ? Q.z : Q.x;
    float detail = 1.0 - smoothstep(30.0, 90.0, tC * lenD);
    vec3 alb = stoneAlb(vec2(u, Q.y), what2 == 1 ? 21.0 + nC.x : 31.0 + nC.z, detail);
    vec3 Lw = uMSkyAmb * (0.45 + 0.55 * smoothstep(0.0, 9.0, Q.y)) * (abs(nC.x) > 0.5 ? 0.8 : 1.0);
    Lw += uMSunW * max(dot(nC, uSunDir), 0.0) * 1.4 * uMSunVisG;
    col = alb * Lw;
    col += alb * fxLight(Q + nC * 0.3, 1.0) * 1.1;
    float topY = what2 == 1 ? uCY.y + uMWall.w * crenAt(Q.z + (nC.x > 0.0 ? 0.3 : 0.7), aa) : uCK.w;
    float dpx = (topY - Q.y) * uF / (tC * lenD) * lenD;
    col += uMGlow * 0.9 * rimEdge(dpx) * uMSunVisG;
    float pb = what2 == 1 ? uCY.y : uCK.w - uMWall.w;
    col *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.10 + aa, abs(Q.y - (pb - 0.25))));
    if (what2 == 2 && nC.z < -0.5){
      // the keep's door and two lit windows
      float cx = Q.x - (uCK.x + uCK.z) * 0.5;
      float door = (1.0 - smoothstep(0.75, 0.75 + aa, abs(cx))) * (1.0 - smoothstep(2.6, 2.6 + aa, Q.y));
      col = mix(col, uMStoneDk * 0.05, door);
      for (int k = 0; k < 2; k++){
        float wx = cx - (float(k) - 0.5) * 3.2, wy = Q.y - (9.0 + 4.0 * float(k));
        float win = (1.0 - smoothstep(0.28, 0.28 + aa, abs(wx))) * (1.0 - smoothstep(0.7, 0.7 + aa, abs(wy)));
        col = mix(col, vec3(1.5, 0.7, 0.28) * (0.75 + 0.25 * vnoise(vec2(uTime * 2.5 + float(k), 1.0))), win * (k == 0 ? 1.0 : 0.85));
      }
    }
    if (what2 == 1){
      // arrow slits along the side walls
      float sl = (1.0 - smoothstep(0.05, 0.05 + aa, abs(fract(Q.z / 5.5) - 0.5) * 5.5)) * step(3.6, Q.y) * step(Q.y, 4.8);
      col = mix(col, uMStoneDk * 0.06, sl * 0.9);
    }
    depth = tC;
  } else if (what == 1){
    vec3 Q = ro + d * hitT;
    float aa = hitT * lenD / uF;
    float u = abs(nT.x) > 0.5 ? Q.z * 1.3 : Q.x;
    vec3 alb = stoneAlb(vec2(u, Q.y), 11.0 + step(gx, Q.x), 1.0 - smoothstep(30.0, 90.0, hitT * lenD));
    vec3 Lw = wallLight(Q, nT);
    if (abs(nT.x) > 0.5) Lw *= 0.78;   // the side faces turn further from the sky
    col = alb * Lw;
    if (nT.z < -0.5){
      // form across the face: lighter toward the gate (the path's bounce), darker at the outer corner
      float across = Q.x < gx ? ((gx - gw) - Q.x) / tw : (Q.x - (gx + gw)) / tw;
      col *= 1.1 - 0.26 * smoothstep(0.15, 1.0, across);
      // machicolations: corbels under the parapet with dark slots between them
      float my = Q.y - (uMTow.z - 1.15);
      float corb = step(0.0, my) * step(my, 0.75);
      float slot = 1.0 - smoothstep(0.11, 0.11 + aa, abs(fract(Q.x / 0.62) - 0.5) * 0.62);
      col = mix(col, col * 0.3, corb * slot * smoothstep(0.0, 0.25, my));
      col *= 1.0 + 0.14 * step(uMTow.z - 0.4, Q.y);
    }
    // arrow slits and a lit window
    float cx = (Q.x - (Q.x < gx ? gx - gw - tw * 0.5 : gx + gw + tw * 0.5));
    if (nT.z < -0.5){
      float slit = (1.0 - smoothstep(0.05, 0.05 + aa, abs(cx))) * step(4.0, Q.y) * step(Q.y, 5.4);
      slit = max(slit, (1.0 - smoothstep(0.05, 0.05 + aa, abs(cx))) * step(8.0, Q.y) * step(Q.y, 9.2));
      col = mix(col, uMStoneDk * 0.08, slit * 0.9);
      float win = (1.0 - smoothstep(0.32, 0.32 + aa, abs(cx))) * smoothstep(10.2 - aa, 10.2 + aa, Q.y) * (1.0 - smoothstep(11.0 - aa, 11.0 + aa, Q.y));
      float lamp = step(Q.x, gx);   // only the left tower's window is lit
      col = mix(col, mix(uMStoneDk * 0.1, vec3(1.6, 0.75, 0.3) * (0.8 + 0.2 * vnoise(vec2(uTime * 3.0, 1.0))), lamp), win);
    }
    // the warm rim along the top and on the parapet edges
    float top = uMTow.z + uMWall.w;
    float dpx = (top - Q.y) * uF / (hitT * lenD) * lenD;
    col += uMGlow * 1.2 * rimEdge(dpx) * uMSunVisG;
    float dpx2 = (uMTow.z - Q.y) * uF / hitT;
    col += uMGlow * 0.5 * rimEdge(dpx2) * step(0.5, crenAt(Q.x * 1.37 + 0.4, 0.0)) * 0.0;
    // the parapet's cornice: a shadow line under it
    col *= 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.12 + aa, abs(Q.y - (uMTow.z - 0.35))));
    depth = hitT;
  } else if (what == 2){
    vec3 Q = PW;
    float aa = aaW;
    float detail = 1.0 - smoothstep(30.0, 90.0, hitT * lenD);
    vec3 alb = stoneAlb(Q.xy, 3.0, detail);
    col = alb * wallLight(Q, vec3(0.0, 0.0, -1.0));
    col += alb * fxLight(Q - vec3(0.0, 0.0, 0.3), 1.0) * 1.1;
    // the gate arch: a ring of voussoirs round the opening, a keystone
    float dx = Q.x - gx;
    float ad = Q.y < uMGate.w ? abs(dx) - uMGate.z : length(vec2(dx, Q.y - uMGate.w)) - uMGate.z;
    float ring = (1.0 - smoothstep(0.55, 0.55 + aa, ad)) * smoothstep(-0.02, 0.02 + aa, ad) * step(uMGate.w - 0.6, Q.y);
    float ang = atan(Q.y - uMGate.w, dx);
    float vj = 1.0 - smoothstep(0.0, 0.05 + aa * 0.5, abs(fract(ang / 0.21) - 0.5) * 0.21 * (uMGate.z + 0.3));
    col = mix(col, alb * wallLight(Q, vec3(0.0, 0.0, -1.0)) * (1.12 - 0.3 * vj), ring);
    col *= 1.0 - 0.45 * (1.0 - smoothstep(0.0, 0.10 + aa, ad)) * step(0.0, ad);   // the reveal's shadow
    // top edge rims: the parapet against the bright sky
    float topY = wallTopAt(Q.x, aa * 0.5);
    float dpx = (topY - Q.y) * uF / hitT;
    float prox = 0.55 + 0.45 * exp(-abs(Q.x - gx) / 18.0);
    col += uMGlow * 1.3 * rimEdge(dpx) * prox * uMSunVisG;
    // the wall-walk's shadow line under the parapet
    float pb = mix(uMWall.y, uMTow.w, smoothstep(-0.1, 0.1, uMGate.y - abs(dx)));
    col *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.10 + aa, abs(Q.y - (pb - 0.25))));
    depth = hitT;
  } else if (what == 4){
    // the passage under the arch: dark, warmer toward the bright exit; the portcullis teeth at the top
    vec3 Q = PW;
    float tE = (zw + th - ro.z) / max(d.z, 1e-5);
    col = uMStoneDk * uMSkyAmb * 0.25 + uMBounce * 0.25 * smoothstep(0.0, 4.0, Q.y);
    depth = hitT;
  } else if (what == 3){
    vec3 P = ro + d * hitT;
    col = groundM(P, dn, hitT);
    depth = hitT;
  } else if (what == 5){
    // outside the gate: the ground beyond the wall or the sky
    float tGo = d.y < -1e-6 ? ro.y / (-d.y) : 1e9;
    if (tGo < 1e8){ vec3 P = ro + d * tGo; col = outsideM(dn, tGo, P); depth = tGo; }
    else { col = skyM(dn, raySrc); }
    // the portcullis teeth hanging in the top of the arch
    float dx = PW.x - gx;
    float archTop = uMGate.w + sqrt(max(uMGate.z * uMGate.z - dx * dx, 0.0));
    float aa = aaW;
    float bars = (1.0 - smoothstep(0.035, 0.035 + aa, abs(fract(dx / 0.42) - 0.5) * 0.42)) * step(archTop - 0.75 + 0.18 * step(0.5, fract(dx / 0.84)), PW.y);
    float rail = (1.0 - smoothstep(0.03, 0.03 + aa, abs(PW.y - (archTop - 0.3))));
    col = mix(col, uMStoneDk * 0.06, max(bars, rail) * 0.92);
    // the passage seen through the arch: its side walls frame the exit
    raySrc = max(raySrc, 0.6) * (1.0 - max(bars, rail));
  } else {
    col = skyM(dn, raySrc);
  }
  // aerial haze: warm in the light, violet in the shade
  float dist = (depth < 1e5 ? depth : 120.0) * lenD;
  float hk = 1.0 - exp(-max(dist - 6.0, 0.0) * 0.012);
  vec3 hc = mix(uMHaze, uMDust * 0.5 + uMHaze * 0.5, 0.35);
  if (what != 0) col = mix(col, hc, hk * 0.32);
  // dust in the shafts of low sun, brightest looking toward the sun
  if (uMCren.z > 0.0){
    vec2 du = dustAlong(ro, d, depth < 1e5 ? depth : 400.0);
    float m = max(dot(dn, uSunDir), 0.0);
    float phase = 0.25 + 1.6 * pow(m, 6.0) + 0.8 * pow(m, 40.0);
    col += uMDust * du.x * uMCren.z * uMCren.w * 0.045 * phase * uMSunVisG;
    col = mix(col, uMHaze * 0.9, clamp(du.y * uMCren.z * 0.0022, 0.0, 0.22));
    raySrc += du.x * uMCren.z * 0.006 * phase;
  }
  return col;
}
`;

  /* ---------------- the same geometry in JS (for the stalls' light) ---------------- */
  function geoOf(set) {
    return { zw: set.zw, Hw: set.Hw, th: set.th, hm: set.hm, gx: set.gx, gw: set.gw, aw: set.aw, spring: set.spring, tw: set.tw, tp: set.tp, Ht: set.Ht, Hg: set.Hg, per: set.per, gap: set.gap };
  }
  function crenJS(G, x) { const f = (((x - G.gx) / G.per + 0.5 * G.gap) % 1 + 1) % 1; return f > G.gap ? 1 : 0; }
  function wallTopJS(G, x) { return (Math.abs(x - G.gx) < G.gw ? G.Hg : G.Hw) + G.hm * crenJS(G, x); }
  function archJS(G, x, y) { const dx = Math.abs(x - G.gx); if (y < 0) return false; return y < G.spring ? dx < G.aw : Math.hypot(dx, y - G.spring) < G.aw; }
  function sunVisJS(G, sunDir, x, y, z) {
    if (z >= G.zw + G.th) return 1;
    const sz = Math.max(sunDir[2], 0.02);
    const sT = Math.max(G.zw - G.tp - z, 0) / sz;
    const tx = x + sunDir[0] * sT, ty = y + sunDir[1] * sT;
    const inT = (tx > G.gx - G.gw - G.tw && tx < G.gx - G.gw) || (tx > G.gx + G.gw && tx < G.gx + G.gw + G.tw);
    if (inT && ty < G.Ht + G.hm && z < G.zw - G.tp) return 0;
    const s = Math.max(G.zw - z, 0) / sz;
    const qx = x + sunDir[0] * s, qy = y + sunDir[1] * s;
    if (qy > wallTopJS(G, qx)) return 1;
    const s2 = s + G.th / sz;
    if (archJS(G, qx, qy) && archJS(G, x + sunDir[0] * s2, y + sunDir[1] * s2)) return 1;
    return 0;
  }

  /* ======================================================================
     DRESSING (canvas, world-space polygons so it holds up when the camera turns)
     ==================================================================== */
  const CLOTHS = [['#b8402e', '#e8d2a8'], ['#2e5a7a', '#d8c8a0'], ['#c8862e', '#7a2e26'], ['#4a6a3a', '#e0cca0'], ['#7a3a5a', '#e8c890'], ['#d0a040', '#a03a2a'], ['#3a4a7a', '#c8b088'], ['#a05a2a', '#e8dcc0']];
  const GOODS = ['fruit', 'pots', 'cloth', 'spice', 'baskets', 'fruit', 'pots', 'spice'];
  /* stalls: x, z (centre of the counter), yaw (0 = the front faces -z, the camera), w (width), kind, cloth index */
  const DEFAULT_STALLS = [
    { x: -9.2, z: 25.5, yaw: 0.0, w: 3.0, kind: 'cloth', c: 0 },
    { x: -5.2, z: 26.2, yaw: 0.0, w: 2.6, kind: 'fruit', c: 3 },
    { x: 6.4, z: 26.0, yaw: 0.0, w: 2.8, kind: 'pots', c: 1 },
    { x: 10.4, z: 25.2, yaw: 0.0, w: 3.0, kind: 'spice', c: 2 },
    { x: 14.6, z: 24.4, yaw: -0.15, w: 2.8, kind: 'baskets', c: 5 },
    { x: -13.4, z: 24.0, yaw: 0.15, w: 2.8, kind: 'pots', c: 4 },
    { x: -11.6, z: 18.4, yaw: 1.25, w: 2.8, kind: 'spice', c: 7 },
    { x: -12.4, z: 13.6, yaw: 1.35, w: 2.6, kind: 'fruit', c: 6 },
    { x: 12.4, z: 17.6, yaw: -1.25, w: 2.8, kind: 'cloth', c: 5 },
    { x: 13.0, z: 12.6, yaw: -1.35, w: 2.6, kind: 'fruit', c: 0 },
  ];

  function buildStall(s, seed) {
    const r = SE.rng(seed);
    const goods = [];
    const n = s.kind === 'cloth' ? 7 : s.kind === 'pots' ? 7 : s.kind === 'baskets' ? 5 : 9;
    for (let i = 0; i < n; i++) goods.push({ u: (i + 0.5) / n + (r() - 0.5) * 0.06, v: r(), s: lerp(0.75, 1.2, r()), tone: r(), col: Math.floor(r() * 5) });
    const sacks = [];
    const ns = 2 + Math.floor(r() * 3);
    for (let i = 0; i < ns; i++) sacks.push({ u: lerp(-0.45, 0.45, (i + 0.5) / ns) + (r() - 0.5) * 0.1, d: lerp(0.25, 0.6, r()), h: lerp(0.4, 0.62, r()), tone: r(), open: r() < 0.5 });
    const folds = []; for (let i = 0; i < 14; i++) folds.push({ u: r(), a: lerp(0.2, 0.9, r()), w: lerp(0.6, 1.4, r()), tone: r() });
    return Object.assign({ goods, sacks, folds, d: 1.7, hf: 2.25, hb: 2.55, hc: 0.86, ph: r() * 10 }, s);
  }

  /* one stall: back cloth, poles, counter with goods, sacks, awning and valance */
  function drawStall(ctx, cam, s, st, G, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const c = Math.cos(s.yaw), sn = Math.sin(s.yaw);
    // local (u across the front, y up, v toward the back) -> world
    const W3 = (u, y, v) => [s.x + c * u + sn * v, y, s.z - sn * u + c * v];
    const P = (u, y, v) => { const w = W3(u, y, v); return cam.pk(w[0], w[1], w[2]); };
    const poly = (pts) => { const q = pts.map((p) => P(p[0], p[1], p[2])); Paint.poly(ctx, q); return q; };
    const hz = st.hazeK(s.x, s.z), hc = st.hazeColXZ(s.x, s.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.45), a);
    const sh = (hex, k) => st.shade(hex, k);
    const k0 = P(0, 1, 0)[3];
    const w = s.w, hw = w / 2, d = s.d, hf = s.hf, hb = s.hb, hc0 = s.hc;
    const cloth = CLOTHS[s.c % CLOTHS.length];
    const sv = sunVisJS(G, st.sunDir, s.x, hb + 0.1, s.z);           // sun on the awning top
    const svC = sunVisJS(G, st.sunDir, s.x, hc0 + 0.1, s.z - 0.2);   // sun on the counter
    const Lt = st.lightAt(s.x, 1.5, s.z);
    const ox = Lt.lx * Math.max(0.8, 0.02 * k0), oy = -Lt.ly * Math.max(0.8, 0.02 * k0);
    const ra = st.rimA * (1 - hz * 0.6) * 0.9;
    const rimC = C(st.pal.rim);
    const fill = (pts, col, rk) => { const q = pts.map((p) => P(p[0], p[1], p[2])); Paint.rim(ctx, (cc) => Paint.poly(cc, q), C(col), rimC, ox, oy, ra * (rk === undefined ? 1 : rk)); return q; };
    const camLocal = (() => { const dx = cam.x - s.x, dz = cam.z - s.z; return [c * dx - sn * dz, cam.y, sn * dx + c * dz]; })();
    // back cloth between the back poles (shade), with a few hanging folds
    fill([[-hw, 0.05, d * 0.55], [hw, 0.05, d * 0.55], [hw, hb - 0.08, d * 0.55], [-hw, hb - 0.08, d * 0.55]], sh(cloth[1], 0.62), 0.3);
    // poles
    ctx.fillStyle = C(sh('#5a4030', 0.8));
    for (const [u, v, h] of [[-hw, d * 0.55, hb], [hw, d * 0.55, hb], [-hw, -d * 0.45, hf], [hw, -d * 0.45, hf]]) {
      const a = P(u, 0, v), b = P(u, h, v), pw = Math.max(0.8, 0.05 * a[3]);
      ctx.beginPath(); ctx.moveTo(a[0] - pw, a[1]); ctx.lineTo(b[0] - pw * 0.8, b[1]); ctx.lineTo(b[0] + pw * 0.8, b[1]); ctx.lineTo(a[0] + pw, a[1]); ctx.closePath(); ctx.fill();
    }
    // the counter: a box, front cloth drape, top with goods
    const cf = -d * 0.42, cb = 0.12;
    const frontVis = camLocal[2] < cf;
    const sideU = camLocal[0] > hw ? hw : camLocal[0] < -hw ? -hw : null;
    fill([[-hw + 0.05, hc0, cf], [hw - 0.05, hc0, cf], [hw - 0.05, hc0, cb], [-hw + 0.05, hc0, cb]], mix(sh('#8a6a4a', 0.9), st.pal.rim, 0.25 * svC), 0.6);
    if (sideU !== null) fill([[sideU * 0.97, 0, cf], [sideU * 0.97, hc0, cf], [sideU * 0.97, hc0, cb], [sideU * 0.97, 0, cb]], sh('#6a4a34', 0.7), 0.5);
    if (frontVis) {
      const q = fill([[-hw + 0.03, 0, cf], [hw - 0.03, 0, cf], [hw - 0.03, hc0 + 0.02, cf], [-hw + 0.03, hc0 + 0.02, cf]], sh(cloth[0], 0.78), 0.5);
      // the drape's folds: soft vertical strokes
      ctx.lineCap = 'round';
      for (const f of s.folds.slice(0, 8)) {
        const u = lerp(-hw + 0.1, hw - 0.1, f.u), a = P(u, hc0 * 0.95, cf - 0.005), b = P(u + 0.03, 0.06, cf - 0.005);
        ctx.strokeStyle = C(f.tone > 0.5 ? sh(cloth[0], 0.5) : sh(cloth[0], 1.05), 0.5); ctx.lineWidth = Math.max(0.6, 0.035 * a[3] * f.w);
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      }
      // a contrasting hem band
      ctx.fillStyle = C(sh(cloth[1], 0.8)); poly([[-hw + 0.03, hc0 - 0.1, cf - 0.006], [hw - 0.03, hc0 - 0.1, cf - 0.006], [hw - 0.03, hc0 + 0.02, cf - 0.006], [-hw + 0.03, hc0 + 0.02, cf - 0.006]]); ctx.fill();
      void q;
    }
    // goods on the counter
    const goodsCol = {
      fruit: ['#d8701e', '#c83a24', '#e0b030', '#8aa040', '#b84a2a'], spice: ['#c8402a', '#e0a030', '#a8642a', '#d8c070', '#7a3a24'],
      pots: ['#a85a3a', '#8a4a32', '#c08a5a', '#6a4a3a', '#b87048'], cloth: ['#2e5a8a', '#b8402e', '#d8b060', '#6a3a6a', '#3a6a4a'], baskets: ['#a8844a', '#8a6a3a', '#c09a5a', '#9a7a48', '#b08a50'],
    }[s.kind];
    const gv = (cf + cb) / 2;
    for (const g of s.goods) {
      const u = lerp(-hw + 0.25, hw - 0.25, g.u), v = gv + (g.v - 0.5) * 0.25;
      const base = P(u, hc0, v), kk = base[3];
      const col = mix(SE.hex(goodsCol[g.col]), st.pal.rim, 0.18 * svC);
      const gcol = C(mix(st.shade(col, 1.0), col, 0.25 + 0.4 * svC));
      if (s.kind === 'fruit' || s.kind === 'spice') {
        // a heaped pile (spice: a cone in a shallow tray)
        const rx = 0.2 * g.s * kk, ry = (s.kind === 'spice' ? 0.16 : 0.13) * g.s * kk;
        Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(base[0] - rx, base[1]); cc.quadraticCurveTo(base[0] - rx * 0.5, base[1] - ry * 1.6, base[0], base[1] - ry * 1.4); cc.quadraticCurveTo(base[0] + rx * 0.5, base[1] - ry * 1.6, base[0] + rx, base[1]); cc.closePath(); }, gcol, rimC, ox, oy, ra);
        if (s.kind === 'fruit') { ctx.fillStyle = C(mix(SE.hex(goodsCol[g.col]), [1, 0.9, 0.7], 0.3), 0.55); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(base[0] + (i - 1) * rx * 0.45, base[1] - ry * (0.6 + 0.25 * (i % 2)), Math.max(0.6, rx * 0.12), 0, TAU); ctx.fill(); } }
      } else if (s.kind === 'pots') {
        const hh = 0.34 * g.s * kk, ww = 0.13 * g.s * kk;
        Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(base[0] - ww * 0.5, base[1]); cc.quadraticCurveTo(base[0] - ww * 1.35, base[1] - hh * 0.45, base[0] - ww * 0.45, base[1] - hh * 0.85); cc.lineTo(base[0] - ww * 0.5, base[1] - hh); cc.lineTo(base[0] + ww * 0.5, base[1] - hh); cc.lineTo(base[0] + ww * 0.45, base[1] - hh * 0.85); cc.quadraticCurveTo(base[0] + ww * 1.35, base[1] - hh * 0.45, base[0] + ww * 0.5, base[1]); cc.closePath(); }, gcol, rimC, ox, oy, ra);
      } else if (s.kind === 'cloth') {
        const hh = 0.14 * g.s * kk, ww = 0.26 * kk;
        Paint.rim(ctx, (cc) => { cc.beginPath(); cc.rect(base[0] - ww, base[1] - hh * (1 + (g.col % 2) * 0.8), ww * 2, hh * (1 + (g.col % 2) * 0.8)); }, gcol, rimC, ox, oy, ra);
      } else {
        const rr = 0.17 * g.s * kk;
        Paint.rim(ctx, (cc) => { cc.beginPath(); cc.ellipse(base[0], base[1] - rr * 0.55, rr, rr * 0.6, 0, 0, TAU); }, gcol, rimC, ox, oy, ra);
      }
    }
    // sacks on the ground in front
    for (const k of s.sacks) {
      const u = k.u * w, v = cf - k.d, b = P(u, 0, v), kk = b[3], hh = k.h * kk, ww = 0.2 * kk;
      const scol = mix(SE.hex('#b8a07a'), SE.hex('#8a7050'), k.tone);
      Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(b[0] - ww, b[1]); cc.quadraticCurveTo(b[0] - ww * 1.2, b[1] - hh * 0.7, b[0] - ww * 0.55, b[1] - hh); cc.lineTo(b[0] + ww * 0.55, b[1] - hh); cc.quadraticCurveTo(b[0] + ww * 1.2, b[1] - hh * 0.7, b[0] + ww, b[1]); cc.closePath(); }, C(sh(scol, 0.95)), rimC, ox, oy, ra * 0.8);
      if (k.open) { const sc = SE.hex(goodsCol[(Math.floor(k.tone * 5)) % 5]); ctx.fillStyle = C(mix(st.shade(sc, 1.0), sc, 0.35)); ctx.beginPath(); ctx.ellipse(b[0], b[1] - hh, ww * 0.62, ww * 0.2, 0, 0, TAU); ctx.fill(); }
    }
    // the awning: a sloped cloth from the back top to the front, striped; then the scalloped valance
    const ov = 0.18;
    const corners = [[-hw - ov, hb, d * 0.6], [hw + ov, hb, d * 0.6], [hw + ov, hf, -d * 0.55 - 0.25], [-hw - ov, hf, -d * 0.55 - 0.25]];
    // which side we see: above or below the awning plane
    const above = camLocal[1] > lerp(hf, hb, clamp((camLocal[2] - (-d * 0.55 - 0.25)) / (d * 1.15 + 0.25), 0, 1));
    const ns = 6;
    const glow = sv * st.sunK;
    for (let i = 0; i < ns; i++) {
      const u0 = lerp(-hw - ov, hw + ov, i / ns), u1 = lerp(-hw - ov, hw + ov, (i + 1) / ns);
      const cc = SE.hex(cloth[i % 2]);
      let col;
      if (above) col = mix(st.shade(cc, 1.15), mix(cc, st.pal.rim, 0.25), 0.25 + 0.55 * glow);
      else col = mix(st.shade(cc, 0.8), mix(SE.scale(cc, 1.25), st.pal.rim, 0.3), 0.12 + 0.7 * glow);   // the sun through the cloth
      ctx.fillStyle = C(col);
      poly([[u0, hb, d * 0.6], [u1, hb, d * 0.6], [u1, hf, -d * 0.55 - 0.25], [u0, hf, -d * 0.55 - 0.25]]); ctx.fill();
    }
    // the cloth's sag and folds: dry-brush strokes down the slope
    ctx.lineCap = 'round';
    for (const f of s.folds) {
      const u = lerp(-hw - ov, hw + ov, f.u);
      const a = P(u, hb - 0.02, d * 0.6 * f.a), b = P(u, hf + 0.02, -d * 0.55 - 0.2);
      ctx.strokeStyle = C(f.tone > 0.5 ? mix(st.pal.rim, [1, 1, 1], 0.2) : st.shade(cloth[0], 0.45), (f.tone > 0.5 ? 0.22 * (0.3 + glow) : 0.25)); ctx.lineWidth = Math.max(0.6, 0.03 * a[3] * f.w);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    // valance with scallops
    const vy0 = hf, vy1 = hf - 0.3, vz = -d * 0.55 - 0.25, nsc = Math.max(4, Math.round(w * 2.2));
    const vpts = [];
    vpts.push(P(-hw - ov, vy0, vz)); vpts.push(P(hw + ov, vy0, vz));
    for (let i = nsc; i >= 0; i--) {
      const u = lerp(-hw - ov, hw + ov, i / nsc);
      vpts.push(P(u, vy1, vz));
      if (i > 0) vpts.push(P(lerp(-hw - ov, hw + ov, (i - 0.5) / nsc), vy1 - 0.09, vz));
    }
    const vcol = mix(st.shade(cloth[0], 0.85), mix(SE.hex(cloth[0]), st.pal.rim, 0.3), 0.1 + 0.6 * glow);
    Paint.rim(ctx, (cc) => { cc.beginPath(); vpts.forEach((p, i) => (i ? cc.lineTo(p[0], p[1]) : cc.moveTo(p[0], p[1]))); cc.closePath(); }, C(vcol), rimC, ox, oy, ra);
    // a lit edge along the awning's top where the low sun grazes it
    if (glow > 0.05 || ra > 0.1) {
      const a = P(-hw - ov, hb, d * 0.6), b = P(hw + ov, hb, d * 0.6);
      ctx.strokeStyle = C(st.pal.rim, (0.35 + 0.5 * glow) * ra); ctx.lineWidth = Math.max(0.8, 0.035 * a[3]);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
  }

  /* a long banner hanging on a tower face (shade side), swaying a little */
  function drawBanner(ctx, cam, b, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(b.x, b.z), hc = st.hazeColXZ(b.x, b.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.7), a);
    const n = 10, pts = [];
    const sway = (y) => 0.06 * Math.sin(t * 1.1 + b.ph + y * 0.5) * (b.top - y) / b.len;
    for (let i = 0; i <= n; i++) { const y = b.top - b.len * i / n; pts.push([b.x - b.w / 2 + sway(y), y]); }
    const right = [];
    for (let i = n; i >= 0; i--) { const y = b.top - b.len * i / n; right.push([b.x + b.w / 2 + sway(y), y]); }
    // a swallow-tail end
    const tip = b.top - b.len, notch = tip + b.w * 0.45;
    const outline = pts.slice(0, n).concat([[b.x - b.w / 2 + sway(tip), tip], [b.x + sway(notch), notch], [b.x + b.w / 2 + sway(tip), tip]]).concat(right.slice(1));
    const q = outline.map((p) => cam.p(p[0], p[1], b.z));
    const Lt = st.lightAt(b.x, b.top, b.z), k = cam.pxPerMXZ(b.x, b.z);
    const body = mix(st.shade(b.col, 0.95), SE.hex(b.col), 0.22);
    Paint.rim(ctx, (cc) => Paint.poly(cc, q), C(body), C(st.pal.rim), Lt.lx * Math.max(0.8, 0.02 * k), -Lt.ly * Math.max(0.8, 0.02 * k), st.rimA * 0.6);
    // folds down its length and the emblem (a pale disc with a cross: a city's arms)
    ctx.lineCap = 'round';
    for (const f of [0.28, 0.55, 0.78]) {
      const a = cam.p(b.x - b.w / 2 + b.w * f + sway(b.top - 0.3), b.top - 0.3, b.z), c = cam.p(b.x - b.w / 2 + b.w * f + sway(tip + 0.6), tip + 0.6, b.z);
      ctx.strokeStyle = C(st.shade(b.col, 0.55), 0.45); ctx.lineWidth = Math.max(0.6, 0.06 * k);
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    }
    const ey = b.top - b.len * 0.36, e = cam.p(b.x + sway(ey), ey, b.z), er = b.w * 0.3 * k;
    ctx.fillStyle = C(mix(st.shade(b.em, 1.0), SE.hex(b.em), 0.25)); ctx.beginPath(); ctx.arc(e[0], e[1], er, 0, TAU); ctx.fill();
    ctx.fillStyle = C(st.shade(b.col, 0.7)); ctx.fillRect(e[0] - er * 0.16, e[1] - er * 0.75, er * 0.32, er * 1.5); ctx.fillRect(e[0] - er * 0.75, e[1] - er * 0.16, er * 1.5, er * 0.32);
    // the pole it hangs from
    const p0 = cam.p(b.x - b.w * 0.7, b.top + 0.05, b.z), p1 = cam.p(b.x + b.w * 0.7, b.top + 0.05, b.z);
    ctx.strokeStyle = C(st.shade('#3a2a20', 0.7)); ctx.lineWidth = Math.max(0.8, 0.07 * k); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke();
  }

  /* a flag flying from a pole on a tower top, in the sun: the cloth glows where the light comes through */
  function drawFlag(ctx, cam, f, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const hz = st.hazeK(f.x, f.z), hc = st.hazeColXZ(f.x, f.z);
    const C = (col, a) => css(mix(col, hc, hz * 0.6), a);
    const k = cam.pxPerMXZ(f.x, f.z);
    const a = cam.p(f.x, f.y, f.z), b = cam.p(f.x, f.y + f.pole, f.z);
    ctx.strokeStyle = C(st.shade('#2a2020', 0.7)); ctx.lineWidth = Math.max(0.9, 0.08 * k); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    const n = 9, L = f.len, H = f.h, top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, x = f.x + L * u * (0.92 + 0.06 * Math.sin(t * 3.0 + f.ph));
      const wv = Math.sin(u * 5.2 - t * 6.2 + f.ph) * 0.12 * u + Math.sin(u * 9.0 - t * 9.0) * 0.04 * u;
      const droop = -0.12 * u * u;
      top.push(cam.p(x, f.y + f.pole - 0.05 + wv + droop, f.z + wv * 0.4));
      bot.push(cam.p(x, f.y + f.pole - 0.05 - H * (1 - 0.25 * u) + wv * 1.1 + droop, f.z + wv * 0.4));
    }
    const shape = top.concat(bot.reverse());
    const glowC = mix(SE.scale(SE.hex(f.col), 1.3), st.pal.rim, 0.35);
    ctx.fillStyle = C(mix(st.shade(f.col, 0.9), glowC, 0.75 * st.sunK));
    Paint.poly(ctx, shape); ctx.fill();
    // the waves' shaded troughs
    ctx.globalAlpha = 0.35; ctx.fillStyle = C(st.shade(f.col, 0.6));
    for (let i = 1; i < n; i += 3) { const q = [top[i], top[i + 1], bot[n - i - 1], bot[n - i]]; Paint.poly(ctx, q); ctx.fill(); }
    ctx.globalAlpha = 1;
  }

  /* strings of pennants across the square: a sagging line, small triangles that glow against the sky */
  function drawPennants(ctx, cam, p, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const n = Math.max(6, Math.round(Math.hypot(p.x1 - p.x0, p.z1 - p.z0) / 0.55));
    const at = (u) => { const x = lerp(p.x0, p.x1, u), z = lerp(p.z0, p.z1, u), y = lerp(p.y0, p.y1, u) - p.sag * 4 * u * (1 - u) + 0.04 * Math.sin(t * 1.3 + u * 6 + p.ph); return [x, y, z]; };
    const hz = st.hazeK((p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2), hc = st.hazeColXZ((p.x0 + p.x1) / 2, (p.z0 + p.z1) / 2);
    ctx.strokeStyle = css(mix(st.shade('#2a2420', 0.6), hc, hz * 0.6), 0.8); ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let i = 0; i <= 24; i++) { const w = at(i / 24), q = cam.p(w[0], w[1], w[2]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }
    ctx.stroke();
    for (let i = 0; i < n; i++) {
      const u0 = (i + 0.15) / n, u1 = (i + 0.85) / n, a = at(u0), b = at(u1), m = at((u0 + u1) / 2);
      const sw = 0.05 * Math.sin(t * 2.4 + i * 1.7 + p.ph);
      const tip = [m[0] + sw, m[1] - 0.32, m[2] + sw * 0.5];
      const col = SE.hex(p.cols[i % p.cols.length]);
      const glow = 0.25 + 0.6 * st.sunK * sunVisJS(p.G, st.sunDir, m[0], m[1], m[2]);
      ctx.fillStyle = css(mix(mix(st.shade(col, 1.0), mix(SE.scale(col, 1.2), st.pal.rim, 0.3), glow), hc, hz * 0.6));
      const qa = cam.p(a[0], a[1], a[2]), qb = cam.p(b[0], b[1], b[2]), qt = cam.p(tip[0], tip[1], tip[2]);
      ctx.beginPath(); ctx.moveTo(qa[0], qa[1]); ctx.lineTo(qb[0], qb[1]); ctx.lineTo(qt[0], qt[1]); ctx.closePath(); ctx.fill();
    }
  }

  /* a torch's iron bracket on a wall: an arm out from the wall and a cup (the flame is an FX fire) */
  function drawBracket(ctx, cam, b, st, set) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const inX = b.x < -set.xs + 1 ? 1 : b.x > set.xs - 1 ? -1 : 0, inZ = inX === 0 ? -1 : 0;
    const w0 = [b.x - inX * 0.15, b.y - 0.45, b.z - inZ * 0.15], w1 = [b.x, b.y - 0.15, b.z];
    const a = cam.pk(w0[0], w0[1], w0[2]), c = cam.pk(w1[0], w1[1], w1[2]);
    if (a[2] < 0.5) return;
    ctx.strokeStyle = css(st.shade('#1a1618', 0.8)); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(0.8, 0.05 * a[3]);
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke();
    ctx.fillStyle = css(st.shade('#2a2224', 0.9)); ctx.beginPath(); ctx.moveTo(c[0] - 0.07 * c[3], c[1]); ctx.lineTo(c[0] + 0.07 * c[3], c[1]); ctx.lineTo(c[0] + 0.035 * c[3], c[1] + 0.2 * c[3]); ctx.lineTo(c[0] - 0.035 * c[3], c[1] + 0.2 * c[3]); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = css(SE.hex('#ffb060'), 0.6); ctx.lineWidth = Math.max(0.6, 0.012 * c[3]); ctx.beginPath(); ctx.moveTo(c[0] - 0.07 * c[3], c[1]); ctx.lineTo(c[0] + 0.07 * c[3], c[1]); ctx.stroke();
  }
  /* the well: a round stone drum, a wooden windlass on two posts, a rope and bucket */
  function drawWell(ctx, cam, w, st, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const R = 0.85, H = 0.8, n = 24;
    const Lt = st.lightAt(w.x, 1, w.z), k0 = cam.pk(w.x, 0.5, w.z)[3];
    const ox = Lt.lx * Math.max(0.8, 0.02 * k0), oy = -Lt.ly * Math.max(0.8, 0.02 * k0);
    const ring = (y, r) => { const q = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; q.push(cam.pk(w.x + Math.cos(a) * r, y, w.z + Math.sin(a) * r)); } return q; };
    const top = ring(H, R), bot = ring(0, R), inner = ring(H, R * 0.72);
    if (top.some((q) => q[2] < 0.4)) return;
    const hull = FILM.hull(top.concat(bot).map((q) => [q[0], q[1]]));
    Paint.rim(ctx, (cc) => Paint.poly(cc, hull), css(st.shade('#6a6470', 1.05)), css(st.pal.rim), ox, oy, st.rimA * 0.9);
    ctx.save(); Paint.poly(ctx, hull); ctx.clip();
    ctx.strokeStyle = css(st.shade('#2a2630', 0.8), 0.6); ctx.lineWidth = Math.max(0.6, 0.015 * k0);
    for (const y of [0.25, 0.52]) { const q = ring(y, R * 1.01); ctx.beginPath(); for (let i = 0; i <= n / 2; i++) { const p = q[i % n]; if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); } ctx.stroke(); }
    ctx.restore();
    ctx.fillStyle = css(st.shade('#7a7480', 1.2)); Paint.poly(ctx, top.map((q) => [q[0], q[1]])); ctx.fill();
    ctx.fillStyle = css(SE.hex('#05060a')); Paint.poly(ctx, inner.map((q) => [q[0], q[1]])); ctx.fill();
    ctx.lineCap = 'round';
    const p0 = cam.pk(w.x - R * 0.95, H, w.z), p1 = cam.pk(w.x - R * 0.95, H + 1.3, w.z), q0 = cam.pk(w.x + R * 0.95, H, w.z), q1 = cam.pk(w.x + R * 0.95, H + 1.3, w.z);
    ctx.strokeStyle = css(st.shade('#4a3424', 0.9)); ctx.lineWidth = Math.max(1, 0.08 * k0);
    for (const [a, b] of [[p0, p1], [q0, q1]]) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    const r0 = cam.pk(w.x - R * 1.05, H + 1.15, w.z), r1 = cam.pk(w.x + R * 1.05, H + 1.15, w.z);
    ctx.lineWidth = Math.max(1, 0.09 * k0); ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.stroke();
    ctx.strokeStyle = css(st.pal.rim, st.rimA * 0.6); ctx.lineWidth = Math.max(0.6, 0.02 * k0); ctx.beginPath(); ctx.moveTo(r0[0] + ox, r0[1] + oy - 0.03 * k0); ctx.lineTo(r1[0] + ox, r1[1] + oy - 0.03 * k0); ctx.stroke();
    const sw = 0.03 * Math.sin(t * 1.3);
    const rp = cam.pk(w.x + 0.1, H + 1.15, w.z), bk = cam.pk(w.x + 0.1 + sw, H + 0.35, w.z);
    ctx.strokeStyle = css(st.shade('#8a7a5a', 1.0)); ctx.lineWidth = Math.max(0.6, 0.012 * k0); ctx.beginPath(); ctx.moveTo(rp[0], rp[1]); ctx.lineTo(bk[0], bk[1]); ctx.stroke();
    Paint.rim(ctx, (cc) => { cc.beginPath(); cc.moveTo(bk[0] - 0.11 * k0, bk[1]); cc.lineTo(bk[0] + 0.11 * k0, bk[1]); cc.lineTo(bk[0] + 0.08 * k0, bk[1] + 0.22 * k0); cc.lineTo(bk[0] - 0.08 * k0, bk[1] + 0.22 * k0); cc.closePath(); }, css(st.shade('#5a4030', 1.0)), css(st.pal.rim), ox, oy, st.rimA * 0.7);
  }
  /* yard clutter near the camera: hay heaps, barrels, crates */
  function drawYard(ctx, cam, y, st) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(y.x, 0, y.z); if (b[2] < 0.4) return;
    const k = b[3], Lt = st.lightAt(y.x, 0.5, y.z), ox = Lt.lx * Math.max(0.8, 0.02 * k), oy = -Lt.ly * Math.max(0.8, 0.02 * k);
    const rimC = css(st.pal.rim), ra = st.rimA * 0.9;
    if (y.kind === 'hay') {
      const w = 0.9 * y.s * k, h = 0.6 * y.s * k, pts = [];
      for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; pts.push([b[0] + Math.cos(a) * w * (1 + 0.06 * Math.sin(i * 3.1)), b[1] + Math.sin(a) * h * (1 + 0.1 * Math.sin(i * 2.3))]); }
      Paint.rim(ctx, (cc) => Paint.poly(cc, pts), css(st.shade('#8a7440', 1.05)), rimC, ox, oy, ra);
      ctx.strokeStyle = css(st.shade('#b89a58', 1.2), 0.5); ctx.lineWidth = Math.max(0.6, 0.012 * k); ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const u = (i / 11 - 0.5) * 1.6 * w, v = h * (0.3 + 0.5 * Math.abs(Math.sin(i * 1.9))); ctx.beginPath(); ctx.moveTo(b[0] + u, b[1] - v * 0.4); ctx.lineTo(b[0] + u + 0.1 * k * Math.sin(i), b[1] - v); ctx.stroke(); }
    } else if (y.kind === 'barrel') {
      const w = 0.32 * y.s * k, h = 0.85 * y.s * k;
      const shape = (cc) => { cc.beginPath(); cc.moveTo(b[0] - w * 0.85, b[1]); cc.quadraticCurveTo(b[0] - w * 1.12, b[1] - h * 0.5, b[0] - w * 0.85, b[1] - h); cc.lineTo(b[0] + w * 0.85, b[1] - h); cc.quadraticCurveTo(b[0] + w * 1.12, b[1] - h * 0.5, b[0] + w * 0.85, b[1]); cc.closePath(); };
      Paint.rim(ctx, shape, css(st.shade('#5a4030', 1.0)), rimC, ox, oy, ra);
      ctx.strokeStyle = css(st.shade('#1e1a1c', 0.8), 0.85); ctx.lineWidth = Math.max(0.7, 0.03 * k);
      for (const f of [0.18, 0.82]) { ctx.beginPath(); ctx.moveTo(b[0] - w * 1.05, b[1] - h * f); ctx.quadraticCurveTo(b[0], b[1] - h * f + 0.04 * k, b[0] + w * 1.05, b[1] - h * f); ctx.stroke(); }
      ctx.fillStyle = css(st.shade('#3a2a20', 1.0)); ctx.beginPath(); ctx.ellipse(b[0], b[1] - h, w * 0.85, w * 0.22, 0, 0, TAU); ctx.fill();
    } else {
      const w = 0.42 * y.s * k, h = 0.6 * y.s * k;
      Paint.rim(ctx, (cc) => { cc.beginPath(); cc.rect(b[0] - w, b[1] - h, w * 2, h); }, css(st.shade('#6a5038', 1.0)), rimC, ox, oy, ra);
      ctx.strokeStyle = css(st.shade('#2a2018', 0.8), 0.7); ctx.lineWidth = Math.max(0.6, 0.02 * k);
      ctx.beginPath(); ctx.moveTo(b[0] - w, b[1] - h * 0.5); ctx.lineTo(b[0] + w, b[1] - h * 0.5); ctx.moveTo(b[0] - w, b[1] - h); ctx.lineTo(b[0] + w, b[1]); ctx.stroke();
      ctx.fillStyle = css(st.shade('#7a5e42', 1.25)); ctx.beginPath(); ctx.moveTo(b[0] - w, b[1] - h); ctx.lineTo(b[0] - w * 0.6, b[1] - h - 0.18 * k); ctx.lineTo(b[0] + w * 1.3, b[1] - h - 0.18 * k); ctx.lineTo(b[0] + w, b[1] - h); ctx.closePath(); ctx.fill();
    }
  }

  LIB.registerSet('castle-courtyard', {
    label: 'Castle courtyard, night',
    about: 'A castle ward at night: the gatehouse with its portcullis, side walls, a tall keep with lit windows, a well; moonlight through the arch, torches on the walls.',
    params: {
      zw: 38, Hw: 7.2, th: 3.2, hm: 1.0, gx: 0.8, gw: 2.8, aw: 2.1, spring: 3.7, tw: 4.6, tp: 2.2, Ht: 12.0, Hg: 9.6, per: 1.6, gap: 0.42,
      sunS: 0.02, sunElev: 0.2, dust: 0.55, shafts: 1.0, stalls: false, banners: true, flags: false, pennants: false,
      xs: 13.0, Hs: 8.0, keep: [4.6, 22.0, 13.0, 19.0], stars: 1.0, well: { x: -3.2, z: 15.0 },
      torches: [{ x: -12.8, y: 2.7, z: 12.0 }, { x: -12.8, y: 2.7, z: 24.0 }, { x: 8.8, y: 2.9, z: 21.8 }, { x: -1.6, y: 3.2, z: 37.8 }, { x: 3.2, y: 3.2, z: 37.8 }, { x: 12.8, y: 2.7, z: 10.0 }],
      flames: true,
    },
    catalog: {
      set: {},
      establish: { x: 0.4, y: 1.7, z: -1.0, yaw: 0.0, F: 760, py: 430 },
      stage: { x: -1.2, z: 11.5, cam: { x: -0.4, y: 1.6, z: 3.5, yaw: 0.0, F: 1050, py: 380 } },
      costumes: ['mail-surcoat', 'hooded-cloak'],
    },
    create(set, spec) {
      const SUN_R = 0.016;
      const G = geoOf(set);
      const sl = Math.hypot(set.sunS, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunS / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      return {
        glsl: WORLD,
        ground: () => 0,
        wind: () => [0.6, 0, 0.15],
        sunVis: (x, y, z) => sunVisJS(G, sunDir, x, y, z),
        geo: G,
        /* the torch flames: one FX fire per torch (the options h3-courtyard used to add from the scene), so
           the set is whole by itself (and its catalog views burn). They join the scene's effects after its own. */
        effects: set.flames === false || !window.FX ? [] : (set.torches || []).map((p, i) => FX.make('fire', Object.assign(
          { at: [p.x, p.y, p.z], size: 0.42, w: 0.22, d: 0.2, seed: 10 + i, layer: 'near', wind: 0.15, light: { k: 2.0, r: 4.6 } },
          set.flames && typeof set.flames === 'object' ? set.flames : null, p.fx))),
        /* shade over most of the square: the sun only reaches the ground through the arch, so cast
           shadows stay faint (they are strongest in the golden path) */
        shadow: {
          elev: Math.max(set.sunElev, 0.2) + 0.1, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.2, blur: 1.8, contactAlpha: 0.6, contactBlur: 1.3, taper: true,
        },
        build(W, r) {
          W.dress.stalls = [];
          if (set.stalls) {
            const list = Array.isArray(set.stalls) ? set.stalls : DEFAULT_STALLS;
            list.forEach((s, i) => { if (!(set.stallAvoid && set.stallAvoid(s.x, s.z))) W.dress.stalls.push(buildStall(s, 500 + i)); });
          }
          W.dress.banners = set.banners ? [
            { x: G.gx - G.gw - G.tw * 0.5, z: G.zw - G.tp - 0.06, top: G.Ht - 1.0, len: 5.4, w: 1.3, col: '#8a1e1e', em: '#e0c070', ph: 0.3 },
            { x: G.gx + G.gw + G.tw * 0.5, z: G.zw - G.tp - 0.06, top: G.Ht - 1.0, len: 5.4, w: 1.3, col: '#8a1e1e', em: '#e0c070', ph: 1.9 },
            { x: G.gx, z: G.zw - 0.06, top: G.Hg - 0.7, len: 2.6, w: 1.9, col: '#2a3a6a', em: '#e8d8a8', ph: 2.6 },
          ] : [];
          W.dress.flags = set.flags ? [
            { x: G.gx - G.gw - G.tw * 0.5, z: G.zw + 0.2, y: G.Ht + G.hm, pole: 3.2, len: 2.6, h: 1.0, col: '#c8282a', ph: 0.4 },
            { x: G.gx + G.gw + G.tw * 0.5, z: G.zw + 0.2, y: G.Ht + G.hm, pole: 3.2, len: 2.6, h: 1.0, col: '#e0b030', ph: 2.2 },
          ] : [];
          const cols1 = ['#c83a2a', '#e8c060', '#2e5a8a', '#e8dcc0', '#3a7a4a'];
          W.dress.torches = (set.torches || []).slice();
          W.dress.well = set.well;
          W.dress.yard = [
            { kind: 'hay', x: -6.8, z: 6.2, s: 1.0 }, { kind: 'hay', x: -3.0, z: 3.4, s: 0.8 }, { kind: 'barrel', x: -4.6, z: 4.0, s: 0.9 }, { kind: 'crate', x: 2.6, z: 3.6, s: 0.9 }, { kind: 'barrel', x: 3.4, z: 4.2, s: 0.85 }, { kind: 'barrel', x: 5.2, z: 5.4, s: 1.0 }, { kind: 'barrel', x: 5.9, z: 6.1, s: 0.9 },
            { kind: 'crate', x: 4.3, z: 6.6, s: 1.0 }, { kind: 'hay', x: 9.5, z: 16.0, s: 1.3 }, { kind: 'barrel', x: -10.6, z: 18.5, s: 1.0 }, { kind: 'crate', x: -11.2, z: 17.4, s: 1.1 },
          ];
          W.dress.pennants = set.pennants ? [
            { x0: -14, x1: -4.2, z0: 21.5, z1: 23.5, y0: 4.2, y1: 4.6, sag: 0.5, ph: 0.2, cols: cols1, G },
            { x0: 5.6, x1: 15.5, z0: 23.0, z1: 20.0, y0: 4.6, y1: 4.0, sag: 0.45, ph: 1.4, cols: cols1, G },
            { x0: -14.5, x1: -10.5, z0: 9.5, z1: 20.5, y0: 4.0, y1: 4.0, sag: 0.4, ph: 2.8, cols: ['#e8c060', '#b8402e', '#e8dcc0'], G },
          ] : [];
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const sunVis = clamp((set.sunElev + SUN_R) / (2 * SUN_R), 0, 1);
          const sunK = clamp(sunDir[1] * 9 + 0.25, 0, 1) * sunVis;
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const windAt = (x, z, tt) => 0.3 + 0.1 * Math.sin(tt * 0.9 + x * 0.15 + z * 0.05) + 0.12 * (SE.noise1(tt * 0.55 + x * 0.06) - 0.5);
          const st = { pal, elev: set.sunElev, sunVis, sunK, sunXY, sunDir, windAt, sceneT, shot: info.shot, filmT: info.t, rimA: 0.6, shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.10);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 6, 0) * 0.012);
          st.hazeColXZ = () => SE.mix(pal.haze, pal.dust, 0.25);
          const D = set.dust;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 5), uSunVis: behind ? 0 : sunVis, uMSunVisG: sunVis,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uMZenith: lin(pal.zenith), uMUpper: lin(pal.upper), uMLow: lin(pal.low), uMLowSun: lin(pal.lowSun),
            uMHorizon: lin(pal.horizon), uMHorizonSun: lin(pal.horizonSun, 1.1), uMGlow: lin(pal.glow, 1.2),
            uMCloudLit: lin(pal.cloudLit), uMCloudShade: lin(pal.cloudShade), uMCloudRim: lin(pal.cloudRim),
            uMStone: lin(pal.stone), uMStoneDk: lin(pal.stoneDk), uMSkyAmb: lin(pal.skyAmb, 1.25), uMBounce: lin(pal.bounce, 0.55), uMSunW: lin(pal.sunG, 0.6),
            uMEarth: lin(pal.earth), uMPave: lin(pal.pave), uMAmbG: lin(pal.amb, 1.25), uMSunG: lin(pal.sunG, 1.25),
            uMHaze: lin(pal.haze), uMDust: lin(pal.dust, 1.2), uMFar: lin(pal.far),
            uMWall: [G.zw, G.Hw, G.th, G.hm], uMGate: [G.gx, G.gw, G.aw, G.spring], uMTow: [G.tw, G.tp, G.Ht, G.Hg],
            uMCren: [G.per, G.gap, D, set.shafts], uMCloud: [2400, 1400, 0.62, 2.6],
            uCY: [set.xs, set.Hs, set.stars, 0], uCK: [set.keep[0], set.keep[1], set.keep[2], set.keep[3]],
            uBloomThresh: 1.0, uRayLen: 0.55, uRayDecay: 0.958, uRayCol: lin(pal.glow, 0.32 * sunVis * (behind ? 0 : 1)),
            uExposure: 1.0, uBloomK: 0.4, uSat: 1.0, uVignette: 0.42, uFlare: 0, uFlareCol: lin('#c0d0ff'),
            uShadowTint: [0.86, 0.9, 1.12], uHighTint: [1.04, 1.0, 0.94],
          };
          return st;
        },
        /* far dressing on the wall and the towers */
        mid(add, st, cam, W) {
          const t = st.sceneT;
          for (const f of W.dress.flags) add(f.x, f.z, (c) => drawFlag(c, cam, f, st, t), false);
          for (const b of W.dress.banners) add(b.x, b.z, (c) => drawBanner(c, cam, b, st, t), false);
        },
        /* stalls and pennant lines, depth-sorted with the figures */
        near(add, st, cam, W) {
          const t = st.sceneT;
          for (const s of W.dress.stalls) add(s.x, s.z, (c) => drawStall(c, cam, s, st, G, t), 3.5, 0.3);
          for (const p of W.dress.pennants) add((p.x0 + p.x1) / 2, Math.min(p.z0, p.z1) - 0.5, (c) => drawPennants(c, cam, p, st, t), 8, -2);
          for (const b of W.dress.torches) add(b.x, b.z, (c) => drawBracket(c, cam, b, st, set), 1, 0.3);
          if (W.dress.well) add(W.dress.well.x, W.dress.well.z, (c) => drawWell(c, cam, W.dress.well, st, t), 2.5, 0);
          for (const y of W.dress.yard) add(y.x, y.z, (c) => drawYard(c, cam, y, st), 1.5, 0);
        },
        /* the shade under each stall's awning, painted on the ground */
        drawGround(ctx, cam, st, W) {
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          for (const s of W.dress.stalls) {
            const c = Math.cos(s.yaw), sn = Math.sin(s.yaw);
            const pts = [];
            for (let i = 0; i < 16; i++) {
              const a = i / 16 * TAU, u = Math.cos(a) * (s.w / 2 + 0.5), v = Math.sin(a) * (s.d * 0.75) + 0.05;
              const q = cam.toCam(s.x + c * u + sn * v, 0, s.z - sn * u + c * v); if (q[2] < 0.5) { pts.length = 0; break; }
              pts.push(cam.p(s.x + c * u + sn * v, 0, s.z - sn * u + c * v));
            }
            if (pts.length < 3) continue;
            ctx.fillStyle = css(st.pal.veil, 0.42); Paint.poly(ctx, pts); ctx.fill();
          }
        },
      };
    },
  });
})();
