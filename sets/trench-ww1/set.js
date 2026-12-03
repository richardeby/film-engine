/* ============================================================================
   SET: trench-ww1  -  a First World War front-line trench at a grey dawn. [places2-lab]
   ----------------------------------------------------------------------------
   A straight fire bay running along x between two traverses: mud and puddles on the
   floor, a line of duckboards, a fire step, the front wall revetted with timber planks
   below and sandbags above, a sandbag parapet; the parados behind. Beyond the parapet
   no-man's-land: churned mud, water-filled shell holes, wire on pickets, shattered
   stumps, mist lying in the low ground; a pale dawn band low in the east (+z), smoke
   and cloud. Flares are the scene's FX flares (their light reaches the mud through
   fxLight). Painted with the painter kit: pkGridK sandbags and planks, pkPasses,
   pkGrime, pkStepsC, pkHazeLayer for the mist, pkFg. (SETS.md's trench recipe.)
   The earth is a handful of boxes ray-cast in the world shader (floor, walls,
   traverses, fire step, parapet, parados); ground(x, z) is 0 in the trench, H outside.
   The wire and the stumps beyond the parapet are canvas, clipped to the sky above the
   parapet's silhouette (so the parapet hides them from the trench).
   Parameters (scene spec: set: { name: 'trench-ww1', ... }):
     zc, hw, H, pp     the trench centre line (z), half width, wall height, parapet height
     x0, x1            the traverses at the bay's ends
     sunS, sunElev     the dawn light (behind the enemy lines, +z)
     wire, stumps      counts (seeded)
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL0 = {
    zenith: '#2e3446', upper: '#5a606e', low: '#8e8e8c', lowSun: '#d8c8a0', horizon: '#868884', horizonSun: '#e6dcb4',
    glow: '#f0d8a0', sun: '#f4e2b8', cloud: '#4a4e5a', cloudLit: '#c8b898', mist: '#8a8e90', mistSun: '#d8ccaa',
    amb: '#565c6c', sunG: '#e8d4a8', rim: '#f0dcb0', veil: '#2a2c34', haze: '#7e8284', smoke: '#5e5c60', smokeSun: '#c8b89a',
    mud: '#3a3228', mudWet: '#2a241e', earth: '#4e4436', bag: '#6c6250', bagDk: '#423b30', plank: '#5a4632', plankDk: '#3a2c20', duck: '#6a5a44',
    wire: '#2a2622', stump: '#2e2824', low2: '#7a7a74',
  };
  const PALC = {};
  for (const k in PAL0) PALC[k] = SE.hex(PAL0[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform vec4 uT;        // zc, hw, H, pp
uniform vec4 uTX;       // x0, x1, fire step height, fire step depth
uniform vec3 uTZenith, uTUpper, uTLow, uTLowSun, uTHorizon, uTHorizonSun, uTGlow, uTCloud, uTCloudLit, uTMist, uTMistSun;
uniform vec3 uTAmb, uTSunG, uTHaze, uTMud, uTMudWet, uTEarth, uTBag, uTBagDk, uTPlank, uTPlankDk, uTDuck;
uniform float uTSunVisG;

vec3 skyT(vec3 d, out float raySrc){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0)), sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5 * dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uTHorizon, uTHorizonSun, pow(az, 5.0));
  vec3 low = mix(uTLow, uTLowSun, pow(az, 4.0));
  vec3 c = mix(hor, low, smoothstep(0.0, 0.06, e));
  c = mix(c, uTUpper, smoothstep(0.06, 0.3, e));
  c = mix(c, uTZenith, smoothstep(0.25, 0.85, e));
  float m = max(dot(d, uSunDir), 0.0);
  c += uTGlow * (0.15 * pow(m, 5.0) + 0.3 * pow(m, 60.0));
  // a grey ceiling of cloud in long strokes, a pale break low over the enemy lines
  float a = atan(d.x, d.z);
  vec2 q = vec2(a * 2.6 / (e * 2.2 + 0.3), e * 14.0);
  float n = pkStroke(q, vec2(1.3, 0.35), 2.0) * 0.6 + pkStroke(q + 3.0, vec2(0.5, 0.2), 5.0) * 0.45;
  float band = smoothstep(0.03, 0.1, e);
  float th = 0.52 + 0.18 * pow(az, 6.0) * (1.0 - smoothstep(0.05, 0.25, e));
  float dens = smoothstep(th, th + 0.04, n) * band;
  vec3 cc = mix(uTCloud, uTCloudLit, pow(m, 4.0) * 0.7 + 0.15 * smoothstep(th + 0.1, th, n));
  c = mix(c, cc, dens * 0.9);
  raySrc = pow(m, 30.0) * 0.4 * (1.0 - dens);
  return c;
}
/* the earth as boxes: returns t, the normal and which box (0 floor .. 7) */
float boxT(vec3 ro, vec3 rd, vec3 bmin, vec3 bmax, out vec3 n){
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - ro) * inv, t1 = (bmax - ro) * inv;
  vec3 tmn = min(t0, t1), tmx = max(t0, t1);
  float tN = max(max(tmn.x, tmn.y), tmn.z), tF = min(min(tmx.x, tmx.y), tmx.z);
  if (tN > tF || tN <= 0.0) return 1e9;
  n = tN == tmn.x ? vec3(-sign(rd.x), 0.0, 0.0) : tN == tmn.y ? vec3(0.0, -sign(rd.y), 0.0) : vec3(0.0, 0.0, -sign(rd.z));
  return tN;
}
float earthHit(vec3 ro, vec3 rd, out vec3 n, out float id){
  float zc = uT.x, hw = uT.y, H = uT.z, pp = uT.w, x0 = uTX.x, x1 = uTX.y;
  float best = 1e9; id = -1.0; n = vec3(0.0, 1.0, 0.0);
  vec3 nn; float t;
  t = boxT(ro, rd, vec3(-400.0, -5.0, zc - hw), vec3(400.0, 0.0, zc + hw), nn); if (t < best){ best = t; n = nn; id = 0.0; }               // floor
  t = boxT(ro, rd, vec3(-400.0, -5.0, zc + hw), vec3(400.0, H, 900.0), nn); if (t < best){ best = t; n = nn; id = 1.0; }                 // the front: no-man's-land
  t = boxT(ro, rd, vec3(-400.0, -5.0, -300.0), vec3(400.0, H, zc - hw), nn); if (t < best){ best = t; n = nn; id = 2.0; }               // behind the lines
  t = boxT(ro, rd, vec3(x1, -5.0, zc - hw - 0.1), vec3(400.0, H + 0.3, zc + hw + 0.1), nn); if (t < best){ best = t; n = nn; id = 3.0; }  // traverses
  t = boxT(ro, rd, vec3(-400.0, -5.0, zc - hw - 0.1), vec3(x0, H + 0.3, zc + hw + 0.1), nn); if (t < best){ best = t; n = nn; id = 3.0; }
  t = boxT(ro, rd, vec3(x0, 0.0, zc + hw - uTX.w), vec3(x1, uTX.z, zc + hw), nn); if (t < best){ best = t; n = nn; id = 4.0; }        // the fire step
  t = boxT(ro, rd, vec3(-400.0, H, zc + hw), vec3(400.0, H + pp, zc + hw + 1.1), nn); if (t < best){ best = t; n = nn; id = 5.0; }       // parapet
  t = boxT(ro, rd, vec3(-400.0, H, zc - hw - 0.9), vec3(400.0, H + pp * 0.55, zc - hw), nn); if (t < best){ best = t; n = nn; id = 6.0; } // parados
  return best;
}
/* sandbags: rows of pillows (pkGridK keeps a hint of the joints), each bag shaded round and toned */
vec3 bagsT(vec2 q, float detail, float seed){
  float rh = 0.15;
  float ry = q.y + 0.06 * sin(q.x * 0.8 + seed) + 0.05 * (vnoise(vec2(q.x * 0.6, seed)) - 0.5);
  float row = floor(ry / rh);
  float bl = 0.32 + 0.18 * hash12(vec2(row, seed + 1.0));
  float bx = (q.x + hash12(vec2(row, seed + 2.0)) * 3.0) / bl;
  float bi = floor(bx), fx = fract(bx);
  // each bag slumps by its own amount, so the rows wander and the joints don't line up
  float droop = (hash12(vec2(bi, row) + seed * 1.3) - 0.5) * 0.35;
  float fy = clamp(fract(ry / rh) + droop * (0.5 + 0.5 * sin(fx * 3.1415)), 0.0, 1.0);
  // a sack seen side on: its top edge arches down at the tied ends, the top catches the sky, the belly is in shade
  float sx = max(sin(fx * 3.1415), 0.0);
  float arch = 0.3 * (1.0 - pow(sx, 0.5));
  float top = 1.0 - arch;
  float inBag = smoothstep(top + 0.02, top - 0.06, fy);
  float pillow = pow(sx, 0.4) * smoothstep(0.0, 0.45, fy) * inBag;
  vec3 a = mix(uTBagDk, uTBag, 0.2 + 0.8 * hash12(vec2(bi, row) + seed));
  a = mix(a, uTMud * 1.25, smoothstep(0.42, 0.75, fbm3(q * vec2(0.9, 1.8) + seed)) * 0.7);          // caked mud
  a *= (0.45 + 0.7 * pillow * (0.55 + 0.45 * smoothstep(0.35, top, fy))) * detail + 0.75 * (1.0 - detail);
  float crev = (1.0 - inBag) + (1.0 - smoothstep(0.0, 0.08, min(fx, 1.0 - fx))) * 0.5;
  float lose = smoothstep(0.35, 0.75, vnoise(q * vec2(0.7, 1.5) + seed * 3.0));
  a = mix(a, uTMudWet * 0.45, clamp(crev, 0.0, 1.0) * (0.25 + 0.55 * lose) * detail);
  a = pkPasses(a, q * vec2(0.6, 2.0), 0.16, seed);
  return a;
}
vec3 litT(vec3 n, vec3 P, vec2 q, float seed, float open){
  float sky = 0.5 + 0.5 * n.y;
  // in the trench (open < 1) the sky light is bounced round the walls and the duckboards: a lighter shade
  float inT = 1.0 - smoothstep(0.96, 1.0, open);
  vec3 L = uTAmb * (1.0 + 0.65 * sky) * mix(0.78, 1.0, open) * (1.0 + 1.7 * inT);
  float zf = uT.x + uT.y;
  float sunIn = P.z < zf ? smoothstep(-0.05, 0.05, P.y - (uT.z + uT.w - (zf - P.z) / max(uSunDir.z, 0.05) * uSunDir.y)) : 1.0;
  sunIn *= smoothstep(-0.1, 0.1, (pkStroke(q, vec2(0.6, 0.2), seed + 3.0) - 0.5) * 0.4 + 0.1);
  L += uTSunG * 0.9 * max(dot(n, uSunDir), 0.0) * uTSunVisG * sunIn;
  return pkStepsC(L, 5.0, (pkStroke(q, vec2(2.6, 0.22), seed) - 0.5) * 0.3, 0.2, 0.6);
}
/* no-man's-land and the ground behind: churned mud, shell holes with water, a wet sheen toward the dawn */
vec3 fieldT(vec3 P, vec3 dn, float D, float front){
  vec2 p = P.xz;
  float fade = 1.0 - smoothstep(15.0, 140.0, D);
  vec3 alb = mix(uTMud, uTEarth, smoothstep(0.3, 0.8, fbm3(p * 0.12)));
  alb = pkPasses(alb, p * vec2(0.6, 0.2), 0.15, 3.0);
  float churn = smoothstep(0.62, 0.85, vnoise(p * vec2(1.4, 0.9) + 3.0));
  alb = mix(alb, uTMudWet, churn * 0.5);
  // shell holes: cells with a crater; a dark bowl, a lit far lip, water in the bottom mirroring the dawn
  vec2 cell = floor(p / 6.0), f = fract(p / 6.0) - 0.5;
  vec2 o = vec2(hash12(cell + 2.0), hash12(cell + 9.0)) - 0.5;
  float r = 0.24 + 0.2 * hash12(cell + 5.0);
  float dd = length(f - o * 0.5) / r;
  float has = step(0.22, hash12(cell + 13.0)) * front;
  float bowl = (1.0 - smoothstep(0.75, 1.0, dd + (vnoise(p * 1.5) - 0.5) * 0.25)) * has;
  float lip = smoothstep(0.85, 1.0, dd) * (1.0 - smoothstep(1.0, 1.25, dd)) * has;
  float water = (1.0 - smoothstep(0.35, 0.5, dd + (vnoise(p * 2.2) - 0.5) * 0.2)) * has;
  alb = mix(alb, uTMudWet * 0.45, bowl * 0.85);
  vec3 col = alb * litT(vec3(0.0, 1.0, 0.0), P, p, 6.0, 1.0);
  // the lip catches the low light on the side away from it (the bowl faces it)
  float side = dot(normalize(f - o * 0.5 + 1e-4), normalize(uSunDir.xz));
  col += uTSunG * alb * lip * smoothstep(-0.2, -0.8, side) * 0.9 * uTSunVisG;
  col *= 1.0 - 0.35 * bowl * smoothstep(0.0, 0.8, side);
  vec3 rd = vec3(dn.x, -dn.y, dn.z);
  float rs;
  vec3 sk = skyT(rd, rs);
  col = mix(col, sk * 0.85, water * 0.9 * (0.5 + 0.5 * fade));
  float m = max(dot(rd, uSunDir), 0.0);
  col += uTSunG * pow(m, 20.0) * 0.12 * (0.3 + churn) * uTSunVisG;
  col += alb * fxLight(P, 1.0) * 1.5;
  return col;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float zc = uT.x, hw = uT.y, H = uT.z, pp = uT.w;
  vec3 ro = uCam;
  float lenD = length(d);
  vec3 n; float id;
  float t = earthHit(ro, d, n, id);
  vec3 col;
  if (id < -0.5 || t * lenD > 700.0){
    col = skyT(dn, raySrc);
    return col;
  }
  vec3 P = ro + d * t;
  float D = t * lenD;
  depth = t;
  float detail = 1.0 - smoothstep(10.0, 40.0, D);
  // how open to the sky a point in the trench is (deep in the trench: less sky, no low sun)
  float open = id < 0.5 || id == 4.0 ? 0.35 : (n.y > 0.5 ? 1.0 : 0.45 + 0.5 * smoothstep(0.3, H, P.y));
  if (id < 0.5 || id == 4.0 && n.y > 0.5){
    // the floor: mud, puddles mirroring the strip of sky, a line of duckboards; the fire step's top
    vec2 p = P.xz;
    vec3 alb = mix(uTMudWet, uTMud, smoothstep(0.3, 0.8, fbm3(p * vec2(0.6, 1.5))));
    alb = pkPasses(alb, p * vec2(0.4, 2.0), 0.14, 1.0);
    float duck = id < 0.5 ? (1.0 - smoothstep(0.34, 0.38, abs(P.z - zc + 0.1))) : 0.0;
    float slat = smoothstep(0.08, 0.1, abs(fract(P.x / 0.16) - 0.5) * 0.16);
    vec3 wood = uTDuck * (0.75 + 0.35 * vnoise(vec2(floor(P.x / 0.16), 3.0))) * (0.55 + 0.45 * slat);
    wood = mix(wood, uTMud, smoothstep(0.55, 0.85, vnoise(p * vec2(0.7, 2.0) + 4.0)) * 0.6);     // mud over the boards
    alb = mix(alb, wood, duck);
    col = alb * litT(vec3(0.0, 1.0, 0.0), P, p * vec2(1.0, 3.0), 2.0, open);
    float pd = smoothstep(0.62, 0.66, fbm3(p * vec2(0.7, 1.4) + 7.0)) * (1.0 - duck);
    vec3 rd = vec3(dn.x, -dn.y, dn.z);
    float rs;
    col = mix(col, skyT(rd, rs) * 0.6, pd * 0.8);
    col += alb * fxLight(P, 1.0) * 1.5;
    col = pkFg(col, D, 1.0, 5.0, vec3(0.84, 0.88, 1.12), 0.45);
  } else if (n.y > 0.5){
    // tops: no-man's-land (front) or the ground behind, the parapet and parados tops in sandbags
    if (id == 5.0 || id == 6.0){
      vec3 alb = bagsT(P.xz * vec2(1.0, 2.4), detail, id);
      col = alb * litT(n, P, P.xz, 3.0, 1.0);
    } else {
      col = fieldT(P, dn, D, step(zc, P.z));
    }
    // mist lying in the low ground beyond the wire
  } else {
    // walls: the front wall revetted with planks below and sandbags above; sandbag faces elsewhere
    bool alongX = abs(n.z) > 0.5;
    float u = alongX ? P.x : P.z;
    vec2 q = vec2(u, P.y);
    vec3 alb;
    bool front = id == 1.0 || id == 5.0 || (id == 4.0);
    if (front && P.y < 1.55 && id != 5.0){
      // timber revetment: horizontal planks between posts, mud splashed up the foot
      vec2 pid;
      float j = pkGridK(vec2(u, P.y), vec2(1.7, 0.21), 0.37, 0.025, vec2(0.004), 5.0, 0.45, pid);
      alb = mix(uTPlankDk, uTPlank, 0.35 + 0.65 * hash12(pid + 3.0)) * (0.82 + 0.3 * vnoise(vec2(u * 3.0, P.y * 9.0)));
      alb = mix(alb, uTPlankDk * 0.5, j * 0.75);
      float post = 1.0 - smoothstep(0.07, 0.1, abs(fract(u / 1.7) - 0.5) * 1.7 - 0.0);
      alb = mix(alb, uTPlankDk * 0.8, (1.0 - smoothstep(0.06, 0.09, abs(fract(u / 1.7 + 0.5) - 0.5) * 1.7)) * 0.9);
      void(post);
    } else {
      alb = bagsT(q, detail, id + (alongX ? 0.0 : 3.0));
    }
    alb *= 1.0 - 0.45 * pkGrime(vec2(u, P.y), 0.5, 0.25, 4.0);
    alb = mix(alb, uTMudWet, (1.0 - smoothstep(0.0, 0.35, P.y)) * 0.6);
    col = alb * litT(n, P, q, 4.0, open);
    col += alb * fxLight(P, 1.0) * 1.4;
    col = pkFg(col, D, 0.8, 4.0, vec3(0.84, 0.88, 1.12), 0.35);
  }
  // mist over no-man's-land (strokes at knee height above the field), and the air's haze with distance
  float tm = abs(dn.y) > 1e-4 ? (H + 0.6 - ro.y) / dn.y : -1.0;
  float zM = ro.z + dn.z * max(tm, 0.0);
  float mist = pkHazeLayer(ro, dn, D, H + 0.6, 9.0, 3.0) * smoothstep(zc + 4.0, zc + 20.0, zM);
  float hk = 1.0 - exp(-max(D - 6.0, 0.0) * 0.014);
  vec3 hc = mix(uTHaze, uTHorizonSun * 0.85, 0.35 * pow(max(dot(dn, uSunDir), 0.0), 3.0));
  col = mix(col, hc, hk * 0.8);
  col = mix(col, mix(uTMist, uTMistSun, pow(max(dot(dn, uSunDir), 0.0), 3.0)), mist * 0.55);
  return col;
}
`.replace('void(post);', '');

  /* ======================================================================
     DRESSING beyond the parapet (canvas), clipped to the sky above the parapet
     ==================================================================== */
  function parapetClip(cam, T) {
    // the parapet's silhouette: its inner top edge seen from below its top, its outer edge from above
    const yTop = T.H + T.pp, zE = cam.y < yTop ? T.zc + T.hw : T.zc + T.hw + 1.1;
    const pts = [];
    for (let x = -80; x <= 80; x += 4) { const q = cam.toCam(x, yTop, zE); if (q[2] < 0.3) continue; pts.push(cam.p(x, yTop, zE)); }
    if (pts.length < 2) return null;
    pts.sort((a, b) => a[0] - b[0]);
    return (ctx) => {
      ctx.beginPath(); ctx.moveTo(-50, -50); ctx.lineTo(cam.W + 50, -50);
      ctx.lineTo(cam.W + 50, pts[pts.length - 1][1]);
      for (let i = pts.length - 1; i >= 0; i--) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.lineTo(-50, pts[0][1]); ctx.closePath(); ctx.clip();
    };
  }
  /* a wire entanglement: a run of pickets with coils of wire between them, rim-lit, hazed */
  function drawWire(ctx, cam, w, st, T) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const R = SE.rng(w.seed), y0 = T.H;
    const posts = [];
    for (let i = 0; i <= w.n; i++) {
      const x = w.x + i * w.sp + (R() - 0.5) * 0.6, z = w.z + (R() - 0.5) * 1.2, h = 1.1 + 0.3 * R(), lean = (R() - 0.5) * 0.3;
      const b = cam.pk(x, y0, z), t = cam.pk(x + lean, y0 + h, z + lean * 0.5);
      if (b[2] < 1) return;
      posts.push({ b, t, x, z, h });
    }
    const hz = st.hazeK(w.x, w.z), hc = st.hazeColXZ();
    const C = (c, a) => css(mix(c, hc, hz * 0.75), a);
    ctx.lineCap = 'round';
    for (const p of posts) { ctx.strokeStyle = C(st.shade(PAL0.wire, 1)); ctx.lineWidth = Math.max(0.8, 0.06 * p.b[3]); ctx.beginPath(); ctx.moveTo(p.b[0], p.b[1]); ctx.lineTo(p.t[0], p.t[1]); ctx.stroke(); }
    // the coils: loops between the posts
    ctx.lineWidth = Math.max(0.5, 0.012 * posts[0].b[3]);
    for (let i = 0; i < posts.length - 1; i++) {
      const a = posts[i], b = posts[i + 1];
      for (let lp = 0; lp < 7; lp++) {
        const u0 = lp / 7, u1 = (lp + 1) / 7, x = lerp(a.x, b.x, (u0 + u1) / 2), z = lerp(a.z, b.z, (u0 + u1) / 2);
        const c = cam.pk(x, y0 + 0.5, z), r = 0.5 * c[3];
        ctx.strokeStyle = C(st.shade(PAL0.wire, 1.1), 0.8);
        ctx.beginPath(); ctx.ellipse(c[0], c[1], r * 0.55, r, 0.3 * Math.sin(lp + i), 0, TAU); ctx.stroke();
        ctx.strokeStyle = C(st.pal.rim, st.rimA * 0.35);
        ctx.beginPath(); ctx.ellipse(c[0] + 0.6, c[1] - 0.6, r * 0.55, r, 0.3 * Math.sin(lp + i), -1.4, 0.6); ctx.stroke();
      }
      // the top strand
      ctx.strokeStyle = C(st.shade(PAL0.wire, 1)); ctx.beginPath(); ctx.moveTo(a.t[0], a.t[1]); ctx.quadraticCurveTo((a.t[0] + b.t[0]) / 2, (a.t[1] + b.t[1]) / 2 + 0.1 * a.b[3], b.t[0], b.t[1]); ctx.stroke();
    }
  }
  /* a shattered tree: a stripped trunk, a broken top, a stub of a branch */
  function drawStump(ctx, cam, s, st, T) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const b = cam.pk(s.x, T.H, s.z); if (b[2] < 1) return;
    const k = b[3], hz = st.hazeK(s.x, s.z), hc = st.hazeColXZ();
    const C = (c, a) => css(mix(c, hc, hz * 0.7), a);
    const t = cam.pk(s.x + s.lean, T.H + s.h, s.z), w = 0.35 * k;
    const Lt = st.lightAt(s.x, T.H + s.h * 0.5, s.z);
    const path = (cc) => { cc.beginPath(); cc.moveTo(b[0] - w, b[1]); cc.lineTo(t[0] - w * 0.35, t[1] + w * 0.4); cc.lineTo(t[0] - w * 0.1, t[1] - w * 0.3); cc.lineTo(t[0] + w * 0.15, t[1] + w * 0.6); cc.lineTo(t[0] + w * 0.4, t[1] + w * 0.2); cc.lineTo(b[0] + w * 1.1, b[1]); cc.closePath(); };
    Paint.rim(ctx, path, C(st.shade(PAL0.stump, 1)), C(st.pal.rim), Lt.lx * Math.max(1, w * 0.12), -Lt.ly * Math.max(1, w * 0.12), st.rimA * 0.8 * (1 - hz * 0.6));
    if (s.branch) {
      const m = cam.pk(s.x + s.lean * 0.6, T.H + s.h * 0.62, s.z), e = cam.pk(s.x + s.lean * 0.6 + s.branch, T.H + s.h * 0.62 + 0.9, s.z);
      ctx.strokeStyle = C(st.shade(PAL0.stump, 1)); ctx.lineWidth = Math.max(1, 0.12 * k); ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(e[0], e[1]); ctx.stroke();
    }
  }

  LIB.registerSet('trench-ww1', {
    label: 'Front-line trench at dawn',
    about: 'A First World War fire bay at a grey dawn: duckboards, mud, timber revetments and sandbag walls, a fire step, the parapet; beyond, shell holes, wire and shattered stumps in the mist.',
    deps: { sets: ['_paint'] },
    params: { zc: 6, hw: 1.15, H: 2.3, pp: 0.55, x0: -12, x1: 12, sunS: 0.22, sunElev: 0.07, wire: 7, stumps: 6, step: 0.5, stepD: 0.45 },
    catalog: {
      set: {},
      establish: { x: -9.5, y: 1.6, z: 5.6, yaw: Math.PI / 2 - 0.12, F: 760, py: 330 },
      stage: { x: -4, z: 5.6, cam: { x: -9.5, y: 1.6, z: 5.4, yaw: Math.PI / 2 - 0.1, F: 900, py: 330 } },
      costumes: ['tactical'],
    },
    create(set) {
      const PK = LIB.set('_paint');
      const T = { zc: set.zc, hw: set.hw, H: set.H, pp: set.pp };
      const sl = Math.hypot(set.sunS, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunS / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const SUN_R = 0.03;
      const wires = [], stumps = [];
      const R = SE.rng(4411);
      for (let i = 0; i < (set.wire || 0); i++) wires.push({ x: -40 + i * 12 + R() * 4, z: T.zc + 9 + R() * 6 + (i % 2) * 5, n: 3, sp: 3.2, seed: 100 + i });
      for (let i = 0; i < (set.stumps || 0); i++) stumps.push({ x: -45 + R() * 90, z: T.zc + 22 + R() * 70, h: 2.5 + 4 * R(), lean: (R() - 0.5) * 0.8, branch: R() < 0.5 ? (R() - 0.5) * 2 : 0 });
      return {
        glsl: PK.glsl + WORLD,
        ground: (x, z) => (Math.abs(z - T.zc) < T.hw && x > set.x0 && x < set.x1 ? 0 : T.H),
        wind: () => [0.3, 0, 0.1],
        T,
        shadow: {
          elev: Math.max(set.sunElev, 0.25), dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(),
          alpha: 0.18, blur: 2.2, contactAlpha: 0.6, contactBlur: 1.3, taper: true,
        },
        light(camera, info) {
          const sceneT = info.sceneT;
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.sunElev, sunVis: 0.7, sunK: 0.5, sunXY, sunDir, windAt: () => 0.3, sceneT, shot: info.shot, filmT: info.t, rimA: 0.6, shaderTime: sceneT };
          st.shade = (cc, k) => {
            const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.05;
            return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.12);
          };
          st.lightAt = (x, y, z) => {
            const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1;
            return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) };
          };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 6, 0) * 0.014);
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 1.2), uSunVis: behind ? 0 : 0.4, uTSunVisG: 0.75,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uT: [T.zc, T.hw, T.H, T.pp], uTX: [set.x0, set.x1, set.step, set.stepD],
            uTZenith: lin(pal.zenith), uTUpper: lin(pal.upper), uTLow: lin(pal.low), uTLowSun: lin(pal.lowSun), uTHorizon: lin(pal.horizon), uTHorizonSun: lin(pal.horizonSun),
            uTGlow: lin(pal.glow), uTCloud: lin(pal.cloud), uTCloudLit: lin(pal.cloudLit), uTMist: lin(pal.mist), uTMistSun: lin(pal.mistSun),
            uTAmb: lin(pal.amb, 1.25), uTSunG: lin(pal.sunG), uTHaze: lin(pal.haze), uTMud: lin(pal.mud), uTMudWet: lin(pal.mudWet), uTEarth: lin(pal.earth),
            uTBag: lin(pal.bag), uTBagDk: lin(pal.bagDk), uTPlank: lin(pal.plank), uTPlankDk: lin(pal.plankDk), uTDuck: lin(pal.duck),
            uBloomThresh: 1.0, uRayLen: 0.4, uRayDecay: 0.95, uRayCol: lin(pal.glow, behind ? 0 : 0.1),
            uExposure: 1.0, uBloomK: 0.3, uSat: 0.95, uVignette: 0.42, uFlare: 0, uFlareCol: lin('#f0d8a0'),
            uShadowTint: [0.9, 0.92, 1.06], uHighTint: [1.04, 1.0, 0.94],
          };
          return st;
        },
        near(add, st, cam) {
          const clip = parapetClip(cam, T);
          // everything beyond the parapet as one far item, clipped to the sky above the parapet's silhouette
          const fx = cam.x + Math.sin(cam.yaw) * 200, fz = cam.z + Math.cos(cam.yaw) * 200;
          add(fx, fz, (ctx) => {
            ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
            if (clip) clip(ctx);
            const items = stumps.map((s) => ({ d: cam.toCam(s.x, 0, s.z)[2], f: () => drawStump(ctx, cam, s, st, T) }))
              .concat(wires.map((w) => ({ d: cam.toCam(w.x, 0, w.z)[2], f: () => drawWire(ctx, cam, w, st, T) })));
            items.sort((a, b) => b.d - a.d);
            for (const it of items) if (it.d > 1) it.f();
            ctx.restore();
          }, 1e4, 0);
        },
      };
    },
  });
})();
