/* ============================================================================
   SET: roof-dusk  -  city rooftops at dusk, a gap between two roofs.
   ----------------------------------------------------------------------------
   Roof A (y = 0, x < gapX0) and roof B (y = roofB, a step lower, x > gapX1)
   with a canyon between them that drops to a street far below. Back parapets
   at z = backZ. Beyond: three layers of skyline in silhouette against the dusk
   (stepped tops, set-back storeys, water towers on legs, antennas, warm lit
   windows on the shadow side, a rim of the low sun along every roofline), a
   dusk sky with a lit cloud deck and the sun just above the far roofs, light
   shafts through the gaps.
   2D dressing on the roofs: a water tower, vent stacks, AC boxes, a stair
   bulkhead and an antenna mast, all rim-lit gouache with long shadows toward
   the lens. ground(x, z) matches the two roof heights (a jump across the gap
   lands on roof B: MOVES.jump picks the landing height up from the ground).
   Parameters (scene spec: set: { name: 'roof-dusk', ... }):
     gapX0, gapX1   the canyon between the roofs (m);  roofB  roof B's height (m, <= 0)
     backZ          the back parapets;  sunAz (x/z slope), sunElev (rad)
     dress          true: the default roof furniture;  windows: lit fraction in the skyline
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };
  const PAL = {
    rim: '#ffbc7a', upper: '#5a6098', veil: '#2a2a52', amb: '#62608e', low: '#a87090', horizon: '#e89a80', mist: '#b08aa0',
    smoke: '#6a5a78', smokeSun: '#ffb886', glow: '#ff9a5a', sunG: '#ff8a50', horizonSun: '#ffc27e',
    zen: '#141a3c', up: '#3a3c74', lowS: '#9a6488', hor: '#e08a7a', horSun: '#ffc078', sun: '#ff8a3c', cloudL: '#e8907a', cloudD: '#4a3a62',
    bld0: '#3a3658', bld1: '#4e4670', bld2: '#7a6a90', win: '#ffb868', roof: '#4a4450', wall: '#3c3448', street: '#1a1620',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
uniform vec3 uRZen, uRUp, uRLowS, uRHor, uRHorSun, uRGlow, uRCloudL, uRCloudD;
uniform vec3 uRBld0, uRBld1, uRBld2, uRWin, uRRoof, uRWall, uRAmb, uRSunG, uRStreet, uRRim;
uniform vec4 uRGeo;    // gapX0, gapX1, roof B height, back parapet z
uniform vec4 uRGeo2;   // street y, parapet height, lit-window fraction, seed

vec3 skyGradR(vec3 d){
  float e = clamp(d.y, 0.0, 1.0);
  vec2 dh = normalize(d.xz + vec2(1e-6, 0.0));
  vec2 sh = normalize(uSunDir.xz);
  float az = clamp(0.5 + 0.5 * dot(dh, sh), 0.0, 1.0);
  vec3 hor = mix(uRHor, uRHorSun, pow(az, 10.0));
  vec3 c = mix(hor, uRLowS, smoothstep(0.0, 0.12, e));
  c = mix(c, uRUp, smoothstep(0.08, 0.42, e));
  c = mix(c, uRZen, smoothstep(0.35, 0.95, e));
  return c;
}
vec3 sunGlowR(vec3 d){
  float m = max(dot(d, uSunDir), 0.0);
  float flat_ = exp(-abs(d.y - uSunDir.y) * 30.0) * pow(m, 16.0);
  return uRGlow * (0.25 * pow(m, 5.0) + 0.6 * pow(m, 50.0) + 1.6 * pow(m, 600.0) + 0.6 * flat_);
}
float sunDiscR(vec3 d){
  float a = acos(clamp(dot(d, uSunDir), -1.0, 1.0)) / uSunRad;
  float aa = 1.2 / (uF * uSunRad);
  return (1.0 - smoothstep(1.0 - aa, 1.0 + aa, a)) * (1.0 - 0.25 * a * a);
}
vec3 skyR(vec3 dn, out float raySrc){
  vec3 c = skyGradR(dn) + sunGlowR(dn) * 0.8;
  vec3 sunL = uSunCol * sunDiscR(dn);
  c += sunL;
  float vis = 1.0;
  if (dn.y > 0.004){
    float t = 1800.0 / dn.y;
    vec2 pl = dn.xz * t + uCam.xz;
    vec2 q = pl / vec2(2400.0, 900.0) + vec2(uTime * 0.003, 0.0);
    vec2 w = vec2(fbm3(q * 0.6 + 1.7), fbm3(q * 0.6 + 9.2)) - 0.5;
    float n = fbm5(q + w * 1.1);
    float dens = smoothstep(0.5, 0.64, n) * smoothstep(0.01, 0.06, dn.y);
    vec2 sd = normalize(uSunDir.xz);
    float n2 = fbm5(q + w * 1.1 + sd * 0.08);
    float lit = smoothstep(0.25, 0.75, clamp(0.5 + (n - n2) * 7.0, 0.0, 1.0));
    float m = max(dot(dn, uSunDir), 0.0);
    vec3 cl = mix(uRCloudD, uRCloudL, lit) + uRGlow * pow(m, 8.0) * (1.0 - dens) * 1.2;
    cl *= 0.95 + 0.1 * vnoise(q * vec2(5.0, 16.0));
    c = mix(c, cl, dens * 0.92); vis = 1.0 - dens * 0.9;
  }
  raySrc = (dot(sunL, vec3(0.3, 0.5, 0.2)) * 0.3 + smoothstep(0.6, 1.0, pow(max(dot(dn, uSunDir), 0.0), 40.0)) * 0.9 + pow(max(dot(dn, uSunDir), 0.0), 6.0) * 0.25) * vis;
  return c;
}

/* one layer of the skyline: buildings on a plane at distance Z, stepped tops, water towers, antennas, lit windows */
vec4 cityL(vec3 d, float Z, float seed, float hMin, float hMax, float cw, vec3 bcol, float hz, float wk, out float block){
  block = 0.0;
  float dz = Z - uCam.z;
  if (d.z < 0.05) return vec4(0.0);
  float s = d.x / d.z, sl = d.y / d.z;
  float X = uCam.x + s * dz, y = uCam.y + sl * dz;
  float pxm = uF * d.z / (dz * length(d));
  float c = X / cw + seed, id = floor(c), fx = fract(c);
  float h1 = hash12(vec2(id, seed)), h2 = hash12(vec2(id, seed + 3.1)), h3 = hash12(vec2(id, seed + 7.7));
  float H = hMin + (hMax - hMin) * h1 * h1;
  // the skyline dips where the sun sets, so the sun shows between the towers (as it does over the beach's sea)
  float sunS = uSunDir.x / max(uSunDir.z, 0.05);
  float dip = smoothstep(0.03, 0.2, abs((id + 0.5 - seed) * cw - sunS * Z) / Z);   // a fixed place in the world, so trucking moves don't change the skyline
  H = mix(min(H, hMin + 2.0), H, dip);
  float W = cw;
  float px1 = 1.0 / (pxm * W);
  float gapL = 0.02 + 0.06 * h2;
  float inX = smoothstep(gapL - px1, gapL + px1, fx) * (1.0 - smoothstep(1.0 - gapL * 0.5 - px1, 1.0 - gapL * 0.5 + px1, fx));
  // a set-back top storey
  float sb = step(0.55, h2) * smoothstep(0.28 - px1, 0.28 + px1, fx) * (1.0 - smoothstep(0.78 - px1, 0.78 + px1, fx));
  float Ht = H + sb * (2.5 + 3.5 * h3);
  float cov = clamp((Ht - y) * pxm + 0.5, 0.0, 1.0) * inX;
  // a water tower on some roofs: legs, a barrel, a cone
  float xw = (fx - (0.35 + 0.3 * h3)) * W;
  float wt = step(0.62, h3) * (1.0 - sb);
  float legs = (1.0 - smoothstep(0.08, 0.08 + 1.0 / pxm, abs(abs(xw) - 1.1))) * step(H, y) * step(y, H + 3.0);
  float tank = (1.0 - smoothstep(1.5, 1.5 + 1.0 / pxm, abs(xw))) * step(H + 3.0, y) * step(y, H + 6.2);
  float cone = (1.0 - smoothstep(0.0, 1.0 / pxm, abs(xw) - 1.6 * (1.0 - (y - H - 6.2) / 1.2))) * step(H + 6.2, y) * step(y, H + 7.4);
  float tower = clamp(legs + tank + cone, 0.0, 1.0) * wt;
  // an antenna
  float ant = step(0.7, h1) * (1.0 - smoothstep(0.05, 0.05 + 0.8 / pxm, abs((fx - 0.82) * W))) * step(Ht, y) * step(y, Ht + 4.0 + 6.0 * h2);
  float any = max(cov, max(tower, ant));
  if (any <= 0.0) return vec4(0.0);
  block = cov;
  vec3 col = bcol * (0.85 + 0.25 * h2);
  col *= 0.94 + 0.1 * vnoise(vec2(X * 0.6, y * 0.08 + id));
  // lit windows on the shadow side
  vec2 wc = vec2(X / 2.3, y / 3.2);
  vec2 wf = fract(wc);
  float lw = step(hash12(floor(wc) + id * 3.0 + seed), wk * (0.4 + 1.2 * h3)) * step(0.3, wf.x) * step(wf.x, 0.72) * step(0.3, wf.y) * step(wf.y, 0.78) * step(y, Ht - 1.0) * step(0.5, y);
  col += uRWin * lw * (0.6 + 0.8 * hash12(floor(wc) * 1.3 + 5.0)) * (1.0 - hz * 0.8);
  // the low sun behind catches every roofline and edge
  vec3 dir = normalize(vec3(s, 0.0, 1.0));
  float prox = pow(max(dot(dir, normalize(vec3(uSunDir.x, 0.0, uSunDir.z))), 0.0), 8.0);
  col += uRRim * exp(-max((Ht - y) * pxm, 0.0) / 1.5) * (0.25 + 0.9 * prox) * cov;
  col = mix(col, bcol * 0.55 + uRRim * 0.05, max(tower, ant) * (1.0 - cov));
  col += uRRim * tower * (1.0 - cov) * 0.15 * (0.3 + prox);
  // haze toward the horizon colour
  col = mix(col, skyGradR(normalize(vec3(s, 0.004, 1.0))) * 0.85, hz);
  return vec4(col, any);
}
vec4 skyline(vec3 d, vec3 dn){
  vec4 res = vec4(0.0);
  float b;
  vec4 L2 = cityL(d, 420.0, 31.0, 4.0, 70.0, 26.0, uRBld2, 0.55, uRGeo2.z * 0.6, b);
  vec4 L1 = cityL(d, 140.0, 17.0, -2.0, 34.0, 15.0, uRBld1, 0.25, uRGeo2.z, b);
  vec4 L0 = cityL(d, 55.0, 5.0, -4.0, 14.0, 11.0, uRBld0, 0.08, uRGeo2.z, b);
  res = L2;
  res = vec4(mix(res.rgb, L1.rgb, L1.a), max(res.a, L1.a));
  res = vec4(mix(res.rgb, L0.rgb, L0.a), max(res.a, L0.a));
  return res;
}

/* the near roofs: tar and gravel, seams, the low sun's sheen toward it */
vec3 roofCol(vec3 P, vec3 dn, float D, vec2 aa, float yb){
  float n1 = fbm3(P.xz * vec2(0.45, 0.6) + yb);
  vec3 alb = uRRoof * (0.78 + 0.44 * n1);
  float grav = vnoise(P.xz * 11.0);
  float fz = D * D / (uF * max(uCam.y - yb, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.6, fz);
  alb *= 1.0 + (grav - 0.5) * 0.25 * fade;
  // tar seams in a loose grid
  vec2 g = abs(fract(P.xz / vec2(3.6, 4.8) + vec2(0.13, 0.31)) - 0.5);
  float seam = 1.0 - smoothstep(0.012, 0.012 + aa.x / 3.6 + 0.004, 0.5 - max(g.x, g.y));
  alb *= 1.0 - 0.35 * seam;
  vec3 col = alb * (uRAmb * 1.3 + uRSunG * 0.25 * uSunVis);
  // the sheen of the low sun on the tar, strongest looking toward it
  vec3 r = reflect(dn, normalize(vec3(0.0, 1.0, 0.0) + vec3(vnoised(P.xz * 2.0).yz * 0.03, 0.0).xzy));
  float sh = pow(max(dot(r, uSunDir), 0.0), 9.0);
  col += uRGlow * sh * 0.32 * (0.6 + 0.4 * n1);
  col += skyGradR(r) * 0.05;
  col *= mix(0.5, 1.0, smoothstep(1.2, 6.0, D));
  // the coping along the roof's edge over the canyon catches the sky
  float ed = yb < -0.01 ? P.x - uRGeo.y : uRGeo.x - P.x;
  float cop = 1.0 - smoothstep(0.16, 0.16 + aa.x + 0.01, ed);
  col = mix(col, uRWall * uRAmb * 1.9 + uRRim * 0.22, cop * 0.9);
  return col;
}
/* a building wall (the canyon walls, the parapets): brick in shadow, a few lit windows low down */
vec3 wallCol(vec3 P, float u, float yTop, vec2 aa){
  vec3 alb = uRWall * (0.8 + 0.35 * vnoise(vec2(u * 1.7, P.y * 0.25)));
  float depthDown = clamp((yTop - P.y) / 22.0, 0.0, 1.0);
  vec3 col = alb * (uRAmb * mix(1.1, 0.25, depthDown));
  vec2 wc = vec2(u / 2.4, (P.y - yTop) / 3.1);
  vec2 wf = fract(wc);
  float win = smoothstep(0.28, 0.3, wf.x) * (1.0 - smoothstep(0.7, 0.72, wf.x)) * smoothstep(0.25, 0.27, wf.y) * (1.0 - smoothstep(0.75, 0.77, wf.y)) * step(P.y, yTop - 2.0);
  float lit = step(hash12(floor(wc) + 41.0), 0.22);
  col = mix(col, mix(col * 0.6, uRWin * 0.7, lit), win);
  return col;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float gx0 = uRGeo.x, gx1 = uRGeo.y, hB = uRGeo.z, zb = uRGeo.w, ys = uRGeo2.x, ph = uRGeo2.y;
  float best = 1e9; int kind = 0; float u = 0.0, yTop = 0.0;
  // roof A (y = 0, x < gx0) and roof B (y = hB, x > gx1)
  if (d.y < 0.0){
    float t = uCam.y / (-d.y); vec3 P = uCam + d * t;
    if (P.x < gx0 && P.z < zb) { best = t; kind = 1; }
  }
  if ((d.y < 0.0 && uCam.y > hB) || (d.y > 0.0 && uCam.y < hB)){
    float t = (uCam.y - hB) / (-d.y); vec3 P = uCam + d * t;
    if (t > 0.0 && t < best && P.x > gx1 && P.z < zb) { best = t; kind = 2; }
  }
  // the canyon walls
  if (d.x > 1e-5){ float t = (gx1 - uCam.x) / d.x; vec3 P = uCam + d * t; if (t > 0.0 && t < best && P.y < hB && P.z < zb && P.y > ys) { best = t; kind = 3; u = P.z; yTop = hB; } }
  if (d.x < -1e-5){ float t = (gx0 - uCam.x) / d.x; vec3 P = uCam + d * t; if (t > 0.0 && t < best && P.y < 0.0 && P.z < zb && P.y > ys) { best = t; kind = 4; u = P.z; yTop = 0.0; } }
  // the back parapets
  if (d.z > 1e-5){
    float t = (zb - uCam.z) / d.z; vec3 P = uCam + d * t;
    float top = P.x < gx0 ? ph : (P.x > gx1 ? hB + ph : -1e3);
    float bot = P.x < gx0 ? 0.0 : (P.x > gx1 ? hB : ys);
    if (t > 0.0 && t < best && P.y < top && P.y > bot - 30.0) { best = t; kind = 5; u = P.x; yTop = top; }
  }
  // the street at the bottom of the canyon
  if (d.y < 0.0){ float t = (uCam.y - ys) / (-d.y); vec3 P = uCam + d * t; if (t < best && P.x > gx0 && P.x < gx1) { best = t; kind = 6; } }
  vec3 P = uCam + d * min(best, 5000.0);
  vec2 aa = clamp(vec2(fwidth(P.x), fwidth(P.z)) * 0.7, vec2(0.002), vec2(3.0));
  vec3 col;
  float sray;
  vec3 sky = skyR(dn, sray);
  vec4 sk = skyline(d, dn);
  if (kind == 1 || kind == 2){
    col = roofCol(P, dn, best, aa, kind == 2 ? hB : 0.0);
    depth = best;
  } else if (kind == 3 || kind == 4){
    col = wallCol(P, u, yTop, aa);
    depth = best;
  } else if (kind == 5){
    vec3 alb = uRWall * (0.85 + 0.3 * vnoise(vec2(u * 0.9, P.y * 2.0)));
    col = alb * uRAmb * 1.05;
    float cop = smoothstep(yTop - 0.1, yTop - 0.04, P.y);
    col = mix(col, uRWall * 1.4 * uRAmb + uRRim * 0.35, cop);
    // what lies beyond shows over a parapet only above it; below the parapet we see its face
    depth = best;
  } else if (kind == 6){
    col = uRStreet * (0.6 + 0.4 * vnoise(P.xz * 0.5)) + uRWin * 0.25 * exp(-abs(P.x - 0.5 * (gx0 + gx1)) * 3.0) * smoothstep(0.6, 0.9, vnoise(vec2(P.z * 0.15, 3.0)));
    depth = best;
  } else {
    col = mix(sky, sk.rgb, sk.a);
    raySrc = sray * (1.0 - sk.a);
  }
  return col;
}
`;

  /* ---------------- roof furniture (2D, rim-lit, depth-sorted with the figures) ---------------- */
  function boxHull(cam, b, gy) {
    const pts = [];
    for (const x of [b.x - b.w / 2, b.x + b.w / 2]) for (const z of [b.z - b.d / 2, b.z + b.d / 2]) for (const y of [gy, gy + b.h]) pts.push(cam.pk(x, y, z));
    return pts;
  }
  function drawBox(ctx, cam, st, b, gy) {
    const P = boxHull(cam, b, gy);
    if (P.some((q) => q[2] < 0.3)) return;
    const hull = FILM.hull(P), path = FIG.pathOf([hull]);
    const k = cam.pk(b.x, gy + b.h, b.z)[3];
    const Lt = st.lightAt(b.x, gy + b.h * 0.6, b.z);
    const rw = clamp(0.02 * k, 0.8, 3.4);
    Paint.rim(ctx, path, css(st.shade(b.col, 0.8)), css(st.pal.rim), Lt.lx * rw, -Lt.ly * rw, st.rimA * 0.9);
    ctx.save(); path(ctx); ctx.clip();
    // the top catches the sky
    if (cam.y > gy + b.h) {
      const T = [P[1], P[3], P[7], P[5]];
      ctx.fillStyle = css(SE.mix(st.shade(b.col, 1.15), st.pal.upper, 0.25)); ctx.beginPath(); T.forEach((q, i) => (i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]))); ctx.closePath(); ctx.fill();
    }
    // a louvre or panel lines on the front
    if (b.lines) {
      ctx.strokeStyle = css(st.shade(b.col, 0.45), 0.6); ctx.lineWidth = Math.max(0.6, 0.012 * k);
      for (let i = 1; i < b.lines; i++) { const y = gy + b.h * i / b.lines; const a = cam.p(b.x - b.w / 2, y, b.z - b.d / 2), c = cam.p(b.x + b.w / 2, y, b.z - b.d / 2); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(c[0], c[1]); ctx.stroke(); }
    }
    if (b.door) { const a = cam.p(b.x - 0.45, gy, b.z - b.d / 2), c = cam.p(b.x + 0.45, gy + 2.0, b.z - b.d / 2); ctx.fillStyle = css(st.shade('#2a2026', 0.7)); ctx.fillRect(a[0], c[1], c[0] - a[0], a[1] - c[1]); }
    const g0 = cam.p(b.x, gy, b.z - b.d / 2), g1 = cam.p(b.x, gy + b.h, b.z - b.d / 2);
    const lg = ctx.createLinearGradient(0, g1[1], 0, g0[1]); lg.addColorStop(0, css(st.pal.veil, 0)); lg.addColorStop(1, css(st.pal.veil, 0.35));
    ctx.fillStyle = lg; ctx.fillRect(-10, g1[1], cam.W + 20, g0[1] - g1[1] + 4);
    ctx.restore();
  }
  function boxShadow(ctx, cam, b, gy, sd, tanE) {
    const q = [];
    for (const x of [b.x - b.w / 2, b.x + b.w / 2]) for (const z of [b.z - b.d / 2, b.z + b.d / 2]) { q.push(cam.p(x, gy, z)); q.push(FIG.shadowPt(cam, x, gy + b.h, z, () => gy, sd, tanE)); }
    const h = FILM.hull(q.map((p) => [p[0], p[1]]));
    ctx.fillStyle = '#000'; ctx.beginPath(); h.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
  }
  /* a wooden water tank on steel legs, with a cone roof */
  function drawTower(ctx, cam, st, w, gy) {
    const R = w.r, legH = w.legs, tH = w.tank;
    const yb = gy + legH, yt = yb + tH;
    const c0 = cam.pk(w.x, yb, w.z), c1 = cam.pk(w.x, yt, w.z), cT = cam.pk(w.x, yt + R * 0.75, w.z);
    if (c0[2] < 0.5) return;
    const k = c0[3];
    const Lt = st.lightAt(w.x, yt, w.z);
    const body = css(st.shade(w.col, 0.8)), steel = css(st.shade('#2a2830', 0.8)), rim = css(st.pal.rim);
    // legs and cross braces
    ctx.strokeStyle = steel; ctx.lineCap = 'round';
    for (const [dx, dz] of [[-0.75, -0.75], [0.75, -0.75], [0.75, 0.75], [-0.75, 0.75]]) {
      const a = cam.pk(w.x + dx * R, gy, w.z + dz * R), b = cam.pk(w.x + dx * R * 0.85, yb, w.z + dz * R * 0.85);
      ctx.lineWidth = Math.max(1, 0.07 * a[3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    }
    ctx.lineWidth = Math.max(0.6, 0.025 * k);
    for (const f of [0.35, 0.7]) { const a = cam.p(w.x - 0.75 * R, gy + legH * f, w.z - 0.75 * R), b = cam.p(w.x + 0.75 * R, gy + legH * (f + 0.3), w.z - 0.75 * R); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    // the tank: the hull of its top and bottom rims
    const ring = (y, r) => { const q = []; for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; q.push(cam.pk(w.x + Math.cos(a) * r, y, w.z + Math.sin(a) * r)); } return q; };
    const tank = FILM.hull(ring(yb, R).concat(ring(yt, R)).map((q) => [q[0], q[1]]));
    const tp = FIG.pathOf([tank]);
    Paint.rim(ctx, tp, body, rim, Lt.lx * clamp(0.03 * k, 1, 4), -Lt.ly * clamp(0.03 * k, 1, 4), st.rimA);
    ctx.save(); tp(ctx); ctx.clip();
    ctx.strokeStyle = css(st.shade(w.col, 0.5), 0.55); ctx.lineWidth = Math.max(0.6, 0.012 * k);
    for (let i = -4; i <= 4; i++) { const a = cam.p(w.x + i / 4.6 * R, yb, w.z - R), b = cam.p(w.x + i / 4.6 * R, yt, w.z - R); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    ctx.strokeStyle = css(st.shade('#1a1a20', 0.8), 0.8); ctx.lineWidth = Math.max(0.8, 0.03 * k);
    for (const f of [0.15, 0.5, 0.85]) { const q = ring(yb + tH * f, R * 1.01).filter((p, i) => i >= 10 || i === 0).sort((a, b) => a[0] - b[0]); ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); }
    ctx.restore();
    // the cone roof
    const cone = FILM.hull(ring(yt, R * 1.08).concat([cT]).map((q) => [q[0], q[1]]));
    Paint.rim(ctx, FIG.pathOf([cone]), css(st.shade('#3a3036', 0.85)), rim, Lt.lx * clamp(0.03 * k, 1, 4), -Lt.ly * clamp(0.03 * k, 1, 4), st.rimA);
  }
  function drawMast(ctx, cam, st, m, gy) {
    const a = cam.pk(m.x, gy, m.z), b = cam.pk(m.x, gy + m.h, m.z);
    if (a[2] < 0.5) return;
    ctx.strokeStyle = css(st.shade('#2a2830', 0.8)); ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1, 0.05 * a[3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
    ctx.lineWidth = Math.max(0.7, 0.025 * a[3]);
    for (const f of [0.55, 0.72, 0.88]) { const c = cam.p(m.x, gy + m.h * f, m.z), w = (1 - f) * 1.6 + 0.3; const l = cam.p(m.x - w, gy + m.h * f, m.z), r = cam.p(m.x + w, gy + m.h * f, m.z); ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(r[0], r[1]); ctx.stroke(); }
    ctx.strokeStyle = css(st.pal.rim, 0.5 * st.rimA); ctx.lineWidth = Math.max(0.6, 0.012 * a[3]);
    ctx.beginPath(); ctx.moveTo(a[0] + 0.02 * a[3], a[1]); ctx.lineTo(b[0] + 0.02 * b[3], b[1]); ctx.stroke();
    // the red warning lamp at the top (painted; it is dusk, so it barely glows)
    ctx.fillStyle = css([1, 0.25, 0.15], 0.9); ctx.beginPath(); ctx.arc(b[0], b[1], Math.max(1.2, 0.06 * b[3]), 0, TAU); ctx.fill();
  }
  function drawVent(ctx, cam, st, v, gy) {
    const a = cam.pk(v.x, gy, v.z), b = cam.pk(v.x, gy + v.h, v.z);
    if (a[2] < 0.5) return;
    const w0 = v.r * a[3], Lt = st.lightAt(v.x, gy + v.h, v.z);
    const path = (c) => { c.beginPath(); c.moveTo(a[0] - w0, a[1]); c.lineTo(b[0] - w0, b[1]); c.lineTo(b[0] - w0 * 1.5, b[1] - 0.04 * b[3]); c.lineTo(b[0] + w0 * 1.5, b[1] - 0.04 * b[3]); c.lineTo(b[0] + w0, b[1]); c.lineTo(a[0] + w0, a[1]); c.closePath(); };
    Paint.rim(ctx, path, css(st.shade('#4a4650', 0.8)), css(st.pal.rim), Lt.lx * clamp(0.02 * a[3], 0.8, 3), -Lt.ly * clamp(0.02 * a[3], 0.8, 3), st.rimA * 0.9);
    ctx.fillStyle = css(st.shade('#3a3640', 0.9)); ctx.beginPath(); ctx.ellipse(b[0], b[1] - 0.06 * b[3], w0 * 1.7, w0 * 0.7, 0, Math.PI, TAU); ctx.fill();
  }

  LIB.registerSet('roof-dusk', {
    label: 'Rooftops at dusk',
    about: 'City rooftops at dusk with a gap to jump: skyline silhouettes with lit windows, water towers, vents and antennas, the low sun behind.',
    params: { gapX0: 0.0, gapX1: 1.35, roofB: -0.8, backZ: 19.0, sunAz: -0.22, sunElev: 0.05, windows: 0.22, dress: true },
    catalog: {
      set: {},
      establish: { x: 0.2, y: 2.2, z: -3.0, yaw: 0.0, F: 760, py: 400 },
      stage: { x: -5.2, z: 8.5, cam: { x: -5.0, y: 1.4, z: 2.5, yaw: 0.0, F: 1000, py: 360 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const SUN_R = 0.012;
      const ground = (x, z) => (x > (set.gapX0 + set.gapX1) / 2 ? set.roofB : 0);
      const sl = Math.hypot(set.sunAz, Math.tan(set.sunElev), 1);
      const sunDir = [set.sunAz / sl, Math.tan(set.sunElev) / sl, 1 / sl];
      const dressing = [];
      if (set.dress) {
        dressing.push({ kind: 'tower', x: 9.5, z: 15.5, r: 1.6, legs: 3.2, tank: 3.4, col: '#5a4038' });
        dressing.push({ kind: 'box', x: -9.5, z: 15.0, w: 3.2, d: 2.6, h: 2.6, col: '#4a4250', door: true });
        dressing.push({ kind: 'box', x: -4.6, z: 12.5, w: 1.4, d: 1.0, h: 0.9, col: '#5a5a62', lines: 5 });
        dressing.push({ kind: 'box', x: 5.2, z: 12.0, w: 1.6, d: 1.1, h: 1.0, col: '#5a5a62', lines: 6 });
        dressing.push({ kind: 'box', x: 13.5, z: 10.0, w: 2.2, d: 1.6, h: 0.5, col: '#4a4652' });
        dressing.push({ kind: 'vent', x: -6.8, z: 11.0, r: 0.12, h: 1.4 });
        dressing.push({ kind: 'vent', x: -2.4, z: 14.0, r: 0.16, h: 1.9 });
        dressing.push({ kind: 'vent', x: 3.4, z: 9.6, r: 0.11, h: 1.1 });
        dressing.push({ kind: 'mast', x: -13.0, z: 17.0, h: 7.5 });
        dressing.push({ kind: 'mast', x: 6.6, z: 17.5, h: 5.0 });
      }
      for (const e of set.extra || []) dressing.push(e);
      return {
        glsl: WORLD,
        ground,
        wind: () => [1.2, 0, 0.2],
        shadow: { elev: 0.3, dir: (() => { const l = Math.hypot(sunDir[0], sunDir[2]); return [-sunDir[0] / l, 0, -sunDir[2] / l]; })(), alpha: 0.42, blur: 1.4, contactAlpha: 0.6, contactBlur: 1.1, color: '#100c1c', taper: true },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const behind = sc[2] <= 1;
          const sunXY = behind ? [camera.px - Math.sign(sc[0]) * 3000, camera.py - 200] : [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: set.sunElev, sunVis: 1, sunK: 0.7, sunXY, sunDir, sceneT: info.sceneT, shot: info.shot, filmT: info.t, rimA: 1.0, shaderTime: info.sceneT,
            windAt: (x, z, tt) => 0.4 + 0.15 * Math.sin(tt * 1.1 + x * 0.2) + 0.15 * (SE.noise1(tt * 0.6 + x * 0.05) - 0.5) };
          st.shade = (cc, k) => { const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3; return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1); };
          st.lightAt = (x, y, z) => { const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1; return { lx: dx / l, ly: -dy / l, prox: 0.65 + 0.35 * Math.exp(-l / 650) }; };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z) - 10, 0) / 260);
          st.hazeColXZ = () => pal.horizon;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: SUN_R, uSunCol: lin(pal.sun, 22), uSunVis: behind ? 0 : 1,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uRZen: lin(pal.zen), uRUp: lin(pal.up), uRLowS: lin(pal.lowS), uRHor: lin(pal.hor), uRHorSun: lin(pal.horSun, 1.1), uRGlow: lin(pal.glow, 1.1),
            uRCloudL: lin(pal.cloudL), uRCloudD: lin(pal.cloudD),
            uRBld0: lin(pal.bld0), uRBld1: lin(pal.bld1), uRBld2: lin(pal.bld2), uRWin: lin(pal.win, 1.4), uRRoof: lin(pal.roof), uRWall: lin(pal.wall),
            uRAmb: lin(pal.amb, 1.6), uRSunG: lin(pal.sunG), uRStreet: lin(pal.street), uRRim: lin(pal.rim, 1.2),
            uRGeo: [set.gapX0, set.gapX1, set.roofB, set.backZ], uRGeo2: [-24, 0.95, set.windows, 1],
            uBloomThresh: 1.0, uRayLen: 0.55, uRayDecay: 0.955, uRayCol: lin(pal.glow, behind ? 0 : 0.22),
            uExposure: 1.0, uBloomK: 0.32, uSat: 1.05, uVignette: 0.34, uFlare: behind ? 0 : 0.08, uFlareCol: lin('#ffb070'),
            uShadowTint: [0.86, 0.88, 1.1], uHighTint: [1.05, 1.0, 0.9],
          };
          return st;
        },
        shadows(ctx, cam, st, W, fi, sd, tanE) {
          for (const b of dressing) {
            const gy = ground(b.x, b.z);
            if (cam.toCam(b.x, 0, b.z)[2] < 0.4) continue;
            if (b.kind === 'box') boxShadow(ctx, cam, b, gy, sd, tanE);
            else if (b.kind === 'tower') boxShadow(ctx, cam, { x: b.x, z: b.z, w: b.r * 2, d: b.r * 2, h: b.legs + b.tank }, gy, sd, tanE);
            else if (b.kind === 'vent') boxShadow(ctx, cam, { x: b.x, z: b.z, w: b.r * 2, d: b.r * 2, h: b.h }, gy, sd, tanE);
          }
        },
        near(add, st, cam, W) {
          for (const b of dressing) {
            const gy = ground(b.x, b.z);
            const r = b.kind === 'tower' ? 4 : b.kind === 'mast' ? 3 : 2.5;
            if (b.kind === 'box') add(b.x, b.z, (c) => drawBox(c, cam, st, b, gy), r);
            else if (b.kind === 'tower') add(b.x, b.z, (c) => drawTower(c, cam, st, b, gy), r);
            else if (b.kind === 'mast') add(b.x, b.z, (c) => drawMast(c, cam, st, b, gy), r);
            else if (b.kind === 'vent') add(b.x, b.z, (c) => drawVent(c, cam, st, b, gy), r);
          }
        },
      };
    },
  });
})();
