/* ============================================================================
   SET: safehouse  -  a small room at night: a window with venetian blinds and
   the city's neon coming through, a wall of maps and photos tied with red
   string, a table with two chairs and a desk lamp, a filing cabinet.
   ----------------------------------------------------------------------------
   The room is the world shader: floor boards (and a rug), plaster walls with a
   dado rail, the ceiling, and the window: the night city behind the slats,
   bright between them. The window is the key light: the blinds throw soft
   stripes on the floor, the walls and the ceiling (an analytic projection
   through the slats), the light-shaft pass radiates from it (beams in the
   room's dust, over the figures), and it rims everyone from behind. The desk
   lamp is an effect the set brings (set.effects): a warm pool on the table,
   the walls and the floor, and the warm wash on the faces, with shadows away
   from it. Furniture, the lamp and the board are 2D gouache, depth-sorted with
   the figures (the board sits on the back wall in the mid layer).
   No core change: an interior fits the set API as it is (a room is a world
   shader; the window is the 'sun' for rims, shadows and light shafts).
   Parameters (scene spec: set: { name: 'safehouse', ... }):
     room {x0, x1, zb, h}; win {x, w, y0, y1}; board {x, w, y0, y1}; blind (0..1 open)
     table {x, z, w, d, h}; chairs [{x, z, th}]; lamp {x, z} (on the table); cabinet {x, z}
     outside: the colour of the city glow through the window
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css, Paint } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };
  const PAL = {
    rim: '#8aa0e8', upper: '#3a4066', veil: '#100e1a', amb: '#5a5878', horizon: '#3a3450', mist: '#3a3450', smoke: '#4a4458', smokeSun: '#9aa8d8', glow: '#8aa0ff',
    low: '#3a3450', sunG: '#8aa0e0', horizonSun: '#6a6aa0',
    wall: '#4a4048', wallB: '#3e3a44', floor: '#3a2c28', ceil: '#2e2a34', trim: '#2a2026', rug: '#4a2c30',
    out: '#3a2a6a', outN1: '#ff4a9a', outN2: '#3ae0ff', winLt: '#c8d0ff', amb2: '#4a4866', lamp: '#ffbe6a',
    wood: '#4a3226', woodD: '#33221a', paper: '#d8ccb0', photo: '#2a2a30', string: '#c0302a', metal: '#4a4c56', shade: '#2e6a4a', brass: '#a07a3a',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
uniform vec3 uSWall, uSWallB, uSFloor, uSCeil, uSTrim, uSRug, uSOut, uSN1, uSN2, uSWinLt, uSAmb;
uniform vec4 uSRoom;   // x0, x1, back wall z, ceiling height
uniform vec4 uSWin;    // window centre x, half width, y0, y1
uniform vec4 uSLt;     // xyz: toward the outside light (into the window), w: slat pitch
uniform vec4 uSRugR;   // rug centre x, z, half w, half d
uniform float uSBlind;

/* the lamp (and any effect light) on a surface with normal n */
vec3 ptLight(vec3 P, vec3 n){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;
    float lam = clamp(dot(n, d) * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * lam;
  }
  return s;
}
/* light through the blinds: project P toward the window along the light, test the slats (soft with distance) */
float blindLit(vec3 P){
  vec3 L = uSLt.xyz;
  float t = (uSRoom.z - P.z) / max(L.z, 1e-3);
  if (t < 0.0) return 0.0;
  vec3 Q = P + L * t;
  float soft = 0.012 + t * 0.018;
  float inW = smoothstep(-soft, soft, uSWin.y - abs(Q.x - uSWin.x)) * smoothstep(uSWin.z - soft, uSWin.z + soft, Q.y) * (1.0 - smoothstep(uSWin.w - soft, uSWin.w + soft, Q.y));
  float s = fract((Q.y - uSWin.z) / uSLt.w);
  float sw = soft / uSLt.w;
  float open_ = smoothstep(1.0 - uSBlind - sw, 1.0 - uSBlind + sw, s) * (1.0 - smoothstep(1.0 - sw * 0.5, 1.0, s));
  return inW * open_;
}
/* the night city through the window (and between the slats) */
vec3 outside(vec3 dn, vec3 Q){
  float e = dn.y;
  vec3 c = mix(uSOut * 1.6, uSOut * 0.5, smoothstep(-0.05, 0.4, e));
  // blurred towers and their lit windows, neon glows
  float X = Q.x * 3.0 + dn.x * 8.0;
  float tw = step(0.45, vnoise(vec2(floor(X * 1.3), 2.0)));
  float top = 0.12 + 0.35 * vnoise(vec2(floor(X * 1.3), 5.0));
  float bld = (1.0 - smoothstep(top - 0.03, top + 0.03, e)) * tw;
  c = mix(c, uSOut * 0.35, bld * 0.8);
  c += uSWinLt * 0.12 * bld * smoothstep(0.55, 0.8, vnoise(vec2(X * 2.0, e * 9.0)));
  c += uSN1 * 1.6 * exp(-pow((Q.x - uSWin.x - 0.35) * 3.0, 2.0) - pow((Q.y - uSWin.z - 0.45) * 2.6, 2.0));
  c += uSN2 * 1.1 * exp(-pow((Q.x - uSWin.x + 0.55) * 3.5, 2.0) - pow((Q.y - uSWin.w + 0.25) * 3.0, 2.0));
  return c;
}
/* a wall: plaster with a dado rail and a baseboard; n = its normal; u = along it */
vec3 wallCol(vec3 P, vec3 n, float u, vec2 aa){
  float h1 = vnoise(vec2(u * 0.7, P.y * 0.5));
  vec3 alb = mix(uSWallB, uSWall, smoothstep(0.92, 0.96, P.y)) * (0.86 + 0.24 * h1);
  alb *= 0.92 + 0.12 * vnoise(vec2(u * 6.0, P.y * 0.8));                              // brush streaks
  float dado = smoothstep(0.88 - aa.y, 0.88 + aa.y, P.y) * (1.0 - smoothstep(0.93 - aa.y, 0.93 + aa.y, P.y));
  float base = 1.0 - smoothstep(0.12 - aa.y, 0.12 + aa.y, P.y);
  alb = mix(alb, uSTrim, max(dado, base));
  vec3 lt = uSAmb * (0.7 + 0.3 * smoothstep(0.0, 2.0, P.y)) + ptLight(P, n) * 1.2 + uSWinLt * blindLit(P) * 0.9;
  return alb * lt;
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float x0 = uSRoom.x, x1 = uSRoom.y, zb = uSRoom.z, hc = uSRoom.w;
  float tB = d.z > 1e-5 ? (zb - uCam.z) / d.z : 1e9;
  float tL = d.x < -1e-5 ? (x0 - uCam.x) / d.x : 1e9;
  float tR = d.x > 1e-5 ? (x1 - uCam.x) / d.x : 1e9;
  float tF = d.y < -1e-5 ? uCam.y / (-d.y) : 1e9;
  float tC = d.y > 1e-5 ? (hc - uCam.y) / d.y : 1e9;
  float t = min(min(tB, min(tL, tR)), min(tF, tC));
  vec3 P = uCam + d * min(t, 500.0);
  vec2 aa = clamp(vec2(fwidth(P.x + P.z), fwidth(P.y)) * 0.7, vec2(0.001), vec2(1.0));
  vec2 aF = clamp(vec2(fwidth(P.x), fwidth(P.z)) * 0.7, vec2(0.001), vec2(1.0));
  vec3 col;
  depth = t;
  if (t == tF){
    // floor boards along z, a rug under the table
    float bw = 0.14;
    float bi = floor(P.x / bw);
    float jt = fract((P.z + hash12(vec2(bi, 3.0)) * 3.0) / 2.4);
    vec3 alb = uSFloor * (0.75 + 0.45 * hash12(vec2(bi, 1.0)));
    alb *= 0.88 + 0.2 * vnoise(vec2(P.x * 30.0, P.z * 1.5));
    float seam = 1.0 - smoothstep(0.0, 0.006 + aF.x, min(fract(P.x / bw), 1.0 - fract(P.x / bw)) * bw);
    float butt = 1.0 - smoothstep(0.0, 0.004 + aF.y * 0.4, min(jt, 1.0 - jt) * 2.4);
    alb *= 1.0 - 0.45 * max(seam, butt);
    vec2 rq = abs(P.xz - uSRugR.xy) - uSRugR.zw;
    float rug = 1.0 - smoothstep(-aF.x, aF.x, max(rq.x, rq.y));
    float border = rug * smoothstep(-0.16 - aF.x, -0.16 + aF.x, max(rq.x, rq.y));
    vec3 rc = uSRug * (0.85 + 0.25 * vnoise(P.xz * 9.0));
    rc = mix(rc, uSRug * 0.55 + uSTrim * 0.3, border);
    alb = mix(alb, rc, rug);
    vec3 lt = uSAmb * 0.75 + ptLight(P, vec3(0.0, 1.0, 0.0)) * 0.85 + uSWinLt * blindLit(P) * 1.2;
    col = alb * lt;
    // a waxed sheen: the window and the lamp in it
    vec3 r = reflect(dn, vec3(0.0, 1.0, 0.0));
    col += fxGlint(P, r, 30.0) * 0.12 * (1.0 - rug);
    col *= mix(0.55, 1.0, smoothstep(0.8, 3.5, t * length(d)));
  } else if (t == tC){
    vec3 alb = uSCeil * (0.9 + 0.2 * vnoise(P.xz * 1.3));
    col = alb * (uSAmb * 0.6 + ptLight(P, vec3(0.0, -1.0, 0.0)) * 1.0 + uSWinLt * blindLit(P) * 0.5);
  } else if (t == tB){
    // the back wall and the window in it
    float inW = smoothstep(-aa.x, aa.x, uSWin.y - abs(P.x - uSWin.x)) * smoothstep(uSWin.z - aa.y, uSWin.z + aa.y, P.y) * (1.0 - smoothstep(uSWin.w - aa.y, uSWin.w + aa.y, P.y));
    vec3 wc = wallCol(P, vec3(0.0, 0.0, -1.0), P.x, aa);
    // the frame and sill
    float fr = smoothstep(-aa.x, aa.x, uSWin.y + 0.07 - abs(P.x - uSWin.x)) * smoothstep(uSWin.z - 0.1 - aa.y, uSWin.z - 0.1 + aa.y, P.y) * (1.0 - smoothstep(uSWin.w + 0.07 - aa.y, uSWin.w + 0.07 + aa.y, P.y));
    wc = mix(wc, uSTrim * (uSAmb * 1.2 + uSWinLt * 0.25), fr * (1.0 - inW));
    if (inW > 0.0){
      float s = fract((P.y - uSWin.z) / uSLt.w);
      float sw = aa.y / uSLt.w;
      float open_ = smoothstep(1.0 - uSBlind - sw, 1.0 - uSBlind + sw, s) * (1.0 - smoothstep(1.0 - sw, 1.0, s));
      vec3 o = outside(dn, P);
      // the slats: backlit, translucent; their lower edges catch the light
      vec3 slat = uSWinLt * 0.32 * (0.8 + 0.2 * vnoise(vec2(P.x * 3.0, floor(P.y / uSLt.w))));
      float lip = smoothstep(1.0 - uSBlind - sw - 0.18, 1.0 - uSBlind - sw, s) * (1.0 - open_);
      slat += uSWinLt * 0.9 * lip;
      // the blind cords
      float cord = 1.0 - smoothstep(0.004, 0.004 + aa.x, abs(abs(P.x - uSWin.x) - uSWin.y * 0.55));
      vec3 wv = mix(slat, o, open_);
      wv = mix(wv, uSTrim * 0.4, cord * 0.8);
      wc = mix(wc, wv, inW);
      raySrc = inW * open_ * clamp(dot(o, vec3(0.3, 0.5, 0.2)) * 1.2, 0.0, 1.0);
    }
    col = wc;
  } else {
    float side = t == tL ? 1.0 : -1.0;
    col = wallCol(P, vec3(side, 0.0, 0.0), P.z, aa);
  }
  // the lamp's light in the room's air (float, so no banding)
  {
    vec3 s = vec3(0.0);
    float tmax = t * length(d);
    for (int i = 0; i < 8; i++){
      vec4 L = uFxL[i];
      if (L.w <= 0.0) continue;
      vec3 q = L.xyz - uCam;
      float tc = clamp(dot(q, dn), 0.0, tmax);
      vec3 c = uCam + dn * tc - L.xyz;
      float f = 1.0 / (1.0 + dot(c, c) / (L.w * L.w * 0.35));
      s += uFxC[i] * f * f;
    }
    col += s * 0.06;
  }
  return col;
}
`;

  /* ---------------- furniture: wooden boxes in gouache ---------------- */
  function hullOf(cam, pts) { const q = pts.map((p) => cam.pk(p[0], p[1], p[2])); if (q.some((s) => s[2] < 0.2)) return null; return FILM.hull(q.map((s) => [s[0], s[1]])); }
  function boxPts(x0, x1, y0, y1, z0, z1) { const o = []; for (const x of [x0, x1]) for (const y of [y0, y1]) for (const z of [z0, z1]) o.push([x, y, z]); return o; }
  function fillHull(ctx, cam, st, pts, colr, k, rimK) {
    const h = hullOf(cam, pts); if (!h) return null;
    const c = pts.reduce((a, p) => [a[0] + p[0] / pts.length, a[1] + p[1] / pts.length, a[2] + p[2] / pts.length], [0, 0, 0]);
    const Lt = st.lightAt(c[0], c[1], c[2]), kk = cam.pk(c[0], c[1], c[2])[3], rw = clamp(0.012 * kk, 0.7, 3);
    Paint.rim(ctx, FIG.pathOf([h]), css(st.shade(colr, k)), css(st.pal.rim), Lt.lx * rw, -Lt.ly * rw, st.rimA * (rimK === undefined ? 0.8 : rimK));
    return h;
  }
  /* the top face of a box, lit by the lamp: a warm pool */
  function topFace(ctx, cam, st, x0, x1, y, z0, z1, colr, pool) {
    const q = [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]].map((p) => cam.pk(p[0], p[1], p[2]));
    if (q.some((s) => s[2] < 0.2) || cam.y <= y) return;
    ctx.fillStyle = css(SE.mix(st.shade(colr, 1.15), st.pal.upper, 0.15)); ctx.beginPath(); q.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill();
    if (pool) {
      ctx.save(); ctx.clip();
      const c = cam.pk(pool.x, y, pool.z);
      const g = ctx.createRadialGradient(c[0], c[1], 0, c[0], c[1], pool.r * c[3]);
      g.addColorStop(0, css(pool.col, 0.85)); g.addColorStop(0.45, css(pool.col, 0.35)); g.addColorStop(1, css(pool.col, 0));
      ctx.setTransform(1, 0, 0, Math.max(0.15, (cam.y - y) / Math.max(c[2], 0.5)) * 1.2, 0, c[1] * (1 - Math.max(0.15, (cam.y - y) / Math.max(c[2], 0.5)) * 1.2));
      ctx.fillStyle = g; ctx.fillRect(c[0] - pool.r * c[3], c[1] - pool.r * c[3], pool.r * 2 * c[3], pool.r * 2 * c[3]);
      ctx.restore();
    }
  }
  function drawTable(ctx, cam, st, T, lamp, blind) {
    const legs = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (const [sx, sz] of legs) { const x = T.x + sx * (T.w / 2 - 0.06), z = T.z + sz * (T.d / 2 - 0.06); fillHull(ctx, cam, st, boxPts(x - 0.03, x + 0.03, 0, T.h - 0.04, z - 0.03, z + 0.03), PAL.woodD, 0.8, 0.6); }
    fillHull(ctx, cam, st, boxPts(T.x - T.w / 2, T.x + T.w / 2, T.h - 0.045, T.h, T.z - T.d / 2, T.z + T.d / 2), PAL.wood, 0.9, 0.9);
    topFace(ctx, cam, st, T.x - T.w / 2, T.x + T.w / 2, T.h, T.z - T.d / 2, T.z + T.d / 2, PAL.wood, lamp ? { x: lamp.x, z: lamp.z - 0.1, r: 0.75, col: SE.hex(PAL.lamp) } : null);
    // the blinds' stripes across the table top (the same projection as the shader's)
    if (blind) {
      const L = blind.L, y = T.h, pitch = blind.pitch;
      ctx.save();
      const top = [[T.x - T.w / 2, y, T.z - T.d / 2], [T.x + T.w / 2, y, T.z - T.d / 2], [T.x + T.w / 2, y, T.z + T.d / 2], [T.x - T.w / 2, y, T.z + T.d / 2]].map((p) => cam.pk(p[0], p[1], p[2]));
      ctx.beginPath(); top.forEach((s2, i) => (i ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.clip();
      ctx.fillStyle = css(blind.col, 0.32);
      for (let k = 0; k < 40; k++) {
        const q0 = blind.y0 + k * pitch + (1 - blind.open) * pitch, q1 = blind.y0 + (k + 1) * pitch;
        if (q0 > blind.y1) break;
        const za = blind.zb - (q0 - y) * L[2] / L[1], zc = blind.zb - (Math.min(q1, blind.y1) - y) * L[2] / L[1];
        const ta = (blind.zb - za) / L[2], tc = (blind.zb - zc) / L[2];
        const xa0 = blind.x0 - L[0] * ta, xa1 = blind.x1 - L[0] * ta, xc0 = blind.x0 - L[0] * tc, xc1 = blind.x1 - L[0] * tc;
        const q = [[xa0, y, za], [xa1, y, za], [xc1, y, zc], [xc0, y, zc]].map((p) => cam.pk(p[0], p[1] + 0.002, p[2]));
        if (q.some((s2) => s2[2] < 0.2)) continue;
        ctx.beginPath(); q.forEach((s2, i) => (i ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    }
    // papers and a folder on the top
    for (const p of [[-0.12, -0.08, 0.21, 0.29, 0.25], [0.18, 0.06, 0.22, 0.3, -0.3], [-0.3, 0.1, 0.24, 0.32, 0.6]]) {
      const cx = T.x + p[0], cz = T.z + p[1], c = Math.cos(p[4]), s = Math.sin(p[4]);
      const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => cam.pk(cx + (u * p[2] / 2) * c - (v * p[3] / 2) * s, T.h + 0.004, cz + (u * p[2] / 2) * s + (v * p[3] / 2) * c));
      if (q.some((s2) => s2[2] < 0.2)) continue;
      const lk = lamp ? 1 / (1 + ((cx - lamp.x) ** 2 + (cz - lamp.z) ** 2) / 0.25) : 0;
      ctx.fillStyle = css(SE.mix(st.shade(PAL.paper, 1.1), SE.hex(PAL.lamp), 0.65 * lk)); ctx.beginPath(); q.forEach((s2, i) => (i ? ctx.lineTo(s2[0], s2[1]) : ctx.moveTo(s2[0], s2[1]))); ctx.closePath(); ctx.fill();
    }
  }
  function drawChair(ctx, cam, st, C) {
    const c = Math.cos(C.th), s = Math.sin(C.th);
    const W = (f, sd, y) => [C.x + f * c - sd * s, y, C.z + f * s + sd * c];   // f along the facing, sd to its right
    const pts = (f0, f1, s0, s1, y0, y1) => { const o = []; for (const f of [f0, f1]) for (const sd of [s0, s1]) for (const y of [y0, y1]) o.push(W(f, sd, y)); return o; };
    for (const [f, sd] of [[-0.18, -0.18], [0.18, -0.18], [0.18, 0.18], [-0.18, 0.18]]) fillHull(ctx, cam, st, pts(f - 0.02, f + 0.02, sd - 0.02, sd + 0.02, 0, 0.42), PAL.woodD, 0.8, 0.5);
    fillHull(ctx, cam, st, pts(-0.21, 0.21, -0.21, 0.21, 0.41, 0.455), PAL.wood, 0.9, 0.8);
    // the back: two posts and a rail, behind the sitter
    for (const sd of [-0.18, 0.18]) fillHull(ctx, cam, st, pts(-0.21, -0.17, sd - 0.02, sd + 0.02, 0.455, 0.95), PAL.woodD, 0.85, 0.8);
    fillHull(ctx, cam, st, pts(-0.21, -0.17, -0.2, 0.2, 0.8, 0.94), PAL.wood, 0.9, 0.9);
  }
  function drawCabinet(ctx, cam, st, K) {
    const h = fillHull(ctx, cam, st, boxPts(K.x - 0.24, K.x + 0.24, 0, 1.32, K.z - 0.32, K.z + 0.32), PAL.metal, 0.9, 0.9);
    if (!h) return;
    ctx.save(); FIG.pathOf([h])(ctx); ctx.clip();
    const fx = K.x - 0.24;   // the drawers face the room's centre (-x)
    ctx.strokeStyle = css(st.shade('#1a1a20', 0.8), 0.7);
    for (let i = 1; i < 4; i++) { const a = cam.pk(fx, 1.32 * i / 4, K.z - 0.3), b = cam.pk(fx, 1.32 * i / 4, K.z + 0.3); ctx.lineWidth = Math.max(0.7, 0.01 * a[3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    for (let i = 0; i < 4; i++) { const a = cam.pk(fx - 0.005, 1.32 * (i + 0.62) / 4, K.z), w = 0.05 * a[3]; ctx.fillStyle = css(st.shade('#a8a8b0', 1.1)); ctx.fillRect(a[0] - w, a[1] - 0.15 * w, 2 * w, 0.3 * w + 0.6); }
    ctx.restore();
  }
  /* a banker's lamp: a brass foot and stem, a green glass shade; the bulb glows under it */
  function lampGeom(L, T) { const y = T.h; return { base: [L.x, y, L.z], top: [L.x, y + 0.34, L.z], shade: [L.x, y + 0.36, L.z - 0.05], bulb: [L.x, y + 0.31, L.z - 0.05] }; }
  function drawLamp(ctx, cam, st, L, T) {
    const g = lampGeom(L, T);
    const b = cam.pk(g.base[0], g.base[1], g.base[2]), tp = cam.pk(g.top[0], g.top[1], g.top[2]);
    if (b[2] < 0.3) return;
    ctx.fillStyle = css(st.shade(PAL.brass, 1.3)); ctx.beginPath(); ctx.ellipse(b[0], b[1], 0.09 * b[3], 0.03 * b[3], 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = css(st.shade(PAL.brass, 1.2)); ctx.lineWidth = Math.max(1, 0.015 * b[3]); ctx.beginPath(); ctx.moveTo(b[0], b[1]); ctx.lineTo(tp[0], tp[1]); ctx.stroke();
    const pts = [];
    for (let i = 0; i <= 12; i++) { const a = Math.PI * i / 12; pts.push([g.shade[0] + Math.cos(a) * 0.17, g.shade[1] + Math.sin(a) * 0.075, g.shade[2] - 0.0]); }
    for (let i = 12; i >= 0; i--) { const a = Math.PI * i / 12; pts.push([g.shade[0] + Math.cos(a) * 0.17, g.shade[1] + Math.sin(a) * 0.075, g.shade[2] + 0.1]); }
    const h = hullOf(cam, pts); if (!h) return;
    Paint.rim(ctx, FIG.pathOf([h]), css(SE.mix(st.shade(PAL.shade, 1.3), SE.hex('#3aa070'), 0.35)), css(st.pal.rim), 0, -1.5, 0.6);
    // the lit underside of the shade
    const u0 = cam.pk(g.shade[0] - 0.165, g.shade[1] - 0.005, g.shade[2] + 0.05), u1 = cam.pk(g.shade[0] + 0.165, g.shade[1] - 0.005, g.shade[2] + 0.05);
    ctx.fillStyle = css(SE.hex('#ffe0a0')); ctx.beginPath(); ctx.ellipse((u0[0] + u1[0]) / 2, (u0[1] + u1[1]) / 2, Math.abs(u1[0] - u0[0]) / 2, Math.max(1, 0.018 * u0[3]), 0, 0, TAU); ctx.fill();
  }
  /* the board: maps, photos, cards and red string, pinned on the back wall (mid layer, affine onto the wall plane) */
  function drawBoard(ctx, cam, st, B, zb, lampL) {
    const a = cam.pk(B.x - B.w / 2, B.y1, zb - 0.01), b = cam.pk(B.x + B.w / 2, B.y1, zb - 0.01), c = cam.pk(B.x - B.w / 2, B.y0, zb - 0.01);
    if (a[2] < 0.3 || b[2] < 0.3) return;
    const W = B.w * 100, H = (B.y1 - B.y0) * 100;
    ctx.setTransform((b[0] - a[0]) / W, (b[1] - a[1]) / W, (c[0] - a[0]) / H, (c[1] - a[1]) / H, a[0], a[1]);
    const lk = (u, v) => { if (!lampL) return 0; const x = B.x - B.w / 2 + u / 100, y = B.y1 - v / 100; const d2 = (x - lampL[0]) ** 2 + (y - lampL[1]) ** 2 + (zb - lampL[2]) ** 2; return 1 / (1 + d2 / 1.1); };
    const sh = (colr, k, u, v) => css(SE.mix(st.shade(colr, k), SE.mix(SE.hex(colr), SE.hex(PAL.lamp), 0.4), clamp(lk(u, v) * 0.85, 0, 0.8)));
    // cork
    ctx.fillStyle = sh('#6a4a34', 0.95, W / 2, H / 2); ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = css(st.shade('#2a1e18', 0.8)); ctx.lineWidth = 3; ctx.strokeRect(1.5, 1.5, W - 3, H - 3);
    const r = SE.rng(B.seed || 7);
    const pins = [];
    // two maps
    for (const m of [[0.06, 0.08, 0.34, 0.5], [0.55, 0.42, 0.36, 0.46]]) {
      const x = m[0] * W, y = m[1] * H, w = m[2] * W, h = m[3] * H;
      ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.rotate((r() - 0.5) * 0.06);
      ctx.fillStyle = sh('#cfc3a2', 1.15, x + w / 2, y + h / 2); ctx.fillRect(-w / 2, -h / 2, w, h);
      ctx.strokeStyle = css(st.shade('#7a6a5a', 1.0), 0.8); ctx.lineWidth = 1.2;
      for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-w / 2, -h / 2 + h * r()); ctx.lineTo(w / 2, -h / 2 + h * r()); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-w / 2 + w * r(), -h / 2); ctx.lineTo(-w / 2 + w * r(), h / 2); ctx.stroke(); }
      ctx.strokeStyle = css(st.shade('#4a6a8a', 1.2), 0.9); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2, h * 0.1); ctx.bezierCurveTo(-w * 0.1, -h * 0.2, w * 0.1, h * 0.3, w / 2, -h * 0.05); ctx.stroke();
      ctx.restore();
      pins.push([x + w * 0.3, y + h * 0.35], [x + w * 0.72, y + h * 0.6]);
    }
    // photos and cards
    for (let i = 0; i < 9; i++) {
      const x = (0.04 + 0.9 * r()) * W, y = (0.08 + 0.75 * r()) * H, pw = 16 + 8 * r(), ph = pw * 1.25, card = r() < 0.35;
      ctx.save(); ctx.translate(x, y); ctx.rotate((r() - 0.5) * 0.25);
      ctx.fillStyle = sh(card ? '#d8d0bc' : '#e0dcd0', 1.15, x, y); ctx.fillRect(-pw / 2, -ph / 2, pw, ph);
      if (!card) {
        ctx.fillStyle = sh('#2a2a32', 1.0, x, y); ctx.fillRect(-pw / 2 + 2, -ph / 2 + 2, pw - 4, ph - 8);
        ctx.fillStyle = sh('#8a7a6a', 1.2, x, y); ctx.beginPath(); ctx.ellipse(0, -ph * 0.12, pw * 0.16, pw * 0.2, 0, 0, TAU); ctx.fill();
        ctx.fillRect(-pw * 0.28, ph * 0.05, pw * 0.56, ph * 0.22);
      } else { ctx.strokeStyle = css(st.shade('#3a3a5a', 1.0), 0.7); ctx.lineWidth = 1; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(-pw * 0.38, -ph * 0.3 + k * ph * 0.17); ctx.lineTo(pw * 0.38, -ph * 0.3 + k * ph * 0.17); ctx.stroke(); } }
      ctx.restore();
      pins.push([x, y - ph * 0.42]);
    }
    // red string between pins
    ctx.strokeStyle = sh(PAL.string, 1.6, W / 2, H / 2); ctx.lineWidth = 1.6;
    const order = [0, 4, 7, 2, 9, 5, 3, 11, 1, 6];
    ctx.beginPath(); order.forEach((k, i) => { const p = pins[k % pins.length]; if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke();
    for (const p of pins) { ctx.fillStyle = css(SE.hex('#d83a30')); ctx.beginPath(); ctx.arc(p[0], p[1], 2.4, 0, TAU); ctx.fill(); }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* the desk lamp as an effect: its light (the warm key on the faces and the table), the bulb's glow */
  function lampFx(L, T) {
    const FXo = window.FX, P = FXo.P;
    const g = lampGeom(L, T), col = SE.hex(PAL.lamp);
    const lp = [g.bulb[0], g.bulb[1] - 0.06, g.bulb[2]];
    return {
      kind: 'desk-lamp',
      lights(t, C, out) { out.push({ p: lp, c: FXo.lin(col, L.k || 1.15), r: L.r || 1.1 }); },
      items(t, C, out) {
        const cam = C.cam, q = cam.toCam(lp[0], lp[1], lp[2]);
        if (q[2] < 0.3) return;
        out.push({
          d: q[2] - 0.12, layer: 'near',
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const u = cam.pk(g.bulb[0], g.bulb[1] - 0.02, g.bulb[2] + 0.05);
            P.glowE(ctx, u[0], u[1] + 0.01 * u[3], 0.26 * u[3], 0.05 * u[3], 0, col, 0.9);
          },
        });
      },
    };
  }

  LIB.registerSet('safehouse', {
    label: 'Safehouse at night',
    about: 'A small room: venetian blinds with neon city light coming through, a wall of maps and photos with red string, a table, two chairs, a desk lamp.',
    params: {
      room: { x0: -3.0, x1: 3.0, zb: 4.4, h: 2.7 }, win: { x: 1.25, w: 1.6, y0: 0.95, y1: 2.25 }, board: { x: -1.45, w: 2.3, y0: 1.0, y1: 2.15, seed: 7 },
      blind: 0.42, table: { x: -0.35, z: 2.55, w: 1.1, d: 0.76, h: 0.74 }, chairs: [{ x: -1.38, z: 2.55, th: 0 }, { x: 0.68, z: 2.55, th: Math.PI }],
      lamp: { x: -0.2, z: 2.78 }, cabinet: { x: 2.66, z: 3.7 }, rug: [-0.35, 2.5, 1.5, 1.05], outside: '#3a2a6a',
    },
    catalog: {
      set: {},
      establish: { x: -1.6, y: 1.55, z: -0.6, yaw: 0.22, F: 760, py: 380 },
      stage: { x: -0.35, z: 2.2, cam: { x: -0.35, y: 1.4, z: -1.0, yaw: 0.0, F: 900, py: 380 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const R = set.room, Wn = set.win;
      const lightDir = (() => { const v = [0.16, 0.74, 1]; const l = Math.hypot(...v); return v.map((c) => c / l); })();
      const effects = window.FX && set.lamp ? [lampFx(set.lamp, set.table)] : [];
      return {
        glsl: WORLD,
        ground: () => 0,
        wind: () => [0, 0, 0],
        effects,
        shadow: { elev: 0.42, dir: [-lightDir[0], 0, -lightDir[2]], alpha: 0.3, blur: 2.2, contactAlpha: 0.65, contactBlur: 1.3, color: '#06050a' },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          /* the key is the window: rims face it, shadows fall from it, the light shafts start at it */
          const wc = [Wn.x, (Wn.y0 + Wn.y1) / 2, R.zb];
          const q = camera.toCam(wc[0], wc[1], wc[2]);
          const behind = q[2] <= 0.3;
          const sunXY = behind ? [camera.px, camera.py - 400] : [camera.px + camera.F * q[0] / q[2], camera.py - camera.F * (q[1] - camera.y) / q[2]];
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.42, sunVis: 0.6, sunK: 0.4, sunXY, sunDir: lightDir, sceneT: info.sceneT, shot: info.shot, filmT: info.t, rimA: 0.62, shaderTime: info.sceneT, windAt: () => 0 };
          st.shade = (cc, k) => { const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3; return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1); };
          st.lightAt = (x, y, z) => { const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1; return { lx: dx / l, ly: -dy / l, prox: 0.7 + 0.3 * Math.exp(-l / 600) }; };
          st.hazeK = () => 0; st.hazeColXZ = () => pal.horizon;
          st.uniforms = {
            uSunDir: lightDir, uSunRad: 0.01, uSunCol: [0, 0, 0], uSunVis: 0,
            uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uSWall: lin(pal.wall), uSWallB: lin(pal.wallB), uSFloor: lin(pal.floor), uSCeil: lin(pal.ceil), uSTrim: lin(pal.trim), uSRug: lin(pal.rug),
            uSOut: lin(set.outside || pal.out), uSN1: lin(pal.outN1), uSN2: lin(pal.outN2), uSWinLt: lin(pal.winLt, 1.25), uSAmb: lin(pal.amb2, 1.5),
            uSRoom: [R.x0, R.x1, R.zb, R.h], uSWin: [Wn.x, Wn.w / 2, Wn.y0, Wn.y1], uSLt: [lightDir[0], lightDir[1], lightDir[2], 0.085],
            uSRugR: set.rug || [0, -99, 0, 0], uSBlind: set.blind,
            uBloomThresh: 0.85, uRayLen: 0.7, uRayDecay: 0.965, uRayCol: behind ? [0, 0, 0] : lin('#8a9cff', 0.32),
            uExposure: 1.0, uBloomK: 0.42, uSat: 1.02, uVignette: 0.46, uFlare: 0, uFlareCol: [0, 0, 0],
            uShadowTint: [0.86, 0.88, 1.12], uHighTint: [1.05, 1.0, 0.94],
          };
          return st;
        },
        mid(add, st, cam, W) {
          if (set.board) { const B = set.board; const lp = set.lamp ? [set.lamp.x, set.table.h + 0.25, set.lamp.z] : null; add(B.x, R.zb - 0.05, (c, m) => { if (!m) drawBoard(c, cam, st, B, R.zb, lp); }, false); }
        },
        near(add, st, cam, W) {
          const T = set.table;
          const blind = { L: lightDir, pitch: 0.085, open: set.blind, y0: Wn.y0, y1: Wn.y1, x0: Wn.x - Wn.w / 2, x1: Wn.x + Wn.w / 2, zb: R.zb, col: SE.hex(PAL.winLt) };
          if (T) add(T.x, T.z, (c) => drawTable(c, cam, st, T, set.lamp, blind), 2, 0.3);
          for (const C of set.chairs || []) add(C.x - Math.cos(C.th) * 0.12, C.z, (c) => drawChair(c, cam, st, C), 1.5, 0.05);
          if (set.lamp && T) add(set.lamp.x, set.lamp.z, (c) => drawLamp(c, cam, st, set.lamp, T), 1, -0.02);
          if (set.cabinet) add(set.cabinet.x, set.cabinet.z, (c) => drawCabinet(c, cam, st, set.cabinet), 1.5);
        },
      };
    },
  });
})();
