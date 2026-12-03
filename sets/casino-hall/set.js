/* ============================================================================
   SET: casino-hall  -  a grand gaming room at night: gold light, chandeliers, tables.
   ----------------------------------------------------------------------------
   A room: carpet floor (y = 0), the back wall at z = zBack, side walls at x = +-hw, the ceiling at
   y = ceil. World shader: a patterned carpet, panelled walls (deep red silk panels in gilded frames,
   a dark wood dado, pilasters), coffered ceiling, all lit by the chandeliers (effect lights) and
   the sconces on the walls, with a warm haze in the air.
   The chandeliers are effects the set brings: each lights the figures, the tables, the walls and
   the floor, and paints a dark frame, tiers of crystal glints and a warm halo (emit layer).
   The gaming tables are painted in the near layer (depth-sorted with the figures): green baize in a
   padded wood rim, the lamp's pool on the felt, chip stacks and cards.
   Parameters (scene spec: set: { name: 'casino-hall', ... }):
     hw, zBack, ceil       room half-width, back wall, ceiling (m)
     chandeliers           [{x, z, y, k, r}]
     tables                [{x, z, w, d, yaw}] (oval tables; w, d the felt's size)
     wall, trim, carpet    colours
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, mix, css } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };
  const PAL = {
    rim: '#ffd890', upper: '#5a4a3a', veil: '#140c0a', amb: '#6a5a50', horizon: '#3a2a20', mist: '#4a3a2e',
    smoke: '#5a4a3a', smokeSun: '#ffd090', glow: '#ffd090', haze: '#3a2616', low: '#2a1a14', sunG: '#ffc070', horizonSun: '#6a4a2a',
    wall: '#6a1a1e', trim: '#b8903a', wood: '#3a2016', carpet: '#5a1414', carpet2: '#a07a30', ceilC: '#3a2a1c', ambW: '#8a7060',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform vec3 uCWall, uCTrim, uCWood, uCCarpet, uCCarpet2, uCCeil, uCAmbW, uCHaze;
uniform vec4 uCGeo;   // half width, back wall z, ceiling, seed
float cbox(vec2 p, vec2 lo, vec2 hi, vec2 aa){ vec2 a = smoothstep(lo - aa, lo + aa, p) * (1.0 - smoothstep(hi - aa, hi + aa, p)); return a.x * a.y; }
vec3 cFx(vec3 P3, vec3 n){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i]; if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;
    float lam = clamp(dot(n, d) * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * (0.15 + 0.85 * lam);
  }
  return s;
}
/* a panelled wall: u along it, v up */
vec3 wallC(vec2 uv, vec2 aa, float side){
  float bay = 3.2, bu = fract(uv.x / bay) * bay, bi = floor(uv.x / bay);
  vec3 alb = uCWall * (0.8 + 0.35 * fbm3(uv * vec2(0.8, 0.5) + side * 5.0)) * (0.85 + 0.3 * hash12(vec2(floor(uv.x / 3.2), side)));
  // silk damask: a soft repeating figure in the panel
  vec2 dq = fract(uv * vec2(1.6, 1.1)) - 0.5;
  float dam = smoothstep(0.32, 0.18, length(dq * vec2(1.0, 0.7)) + 0.08 * sin(atan(dq.y, dq.x) * 4.0));
  alb *= 0.9 + 0.18 * dam;
  // the dado: dark wood to 1.0 m, a gilded rail on it
  alb = mix(alb, uCWood * (0.8 + 0.3 * fbm3(uv * vec2(3.0, 0.4))), step(uv.y, 1.0));
  float rail = cbox(vec2(0.5, uv.y), vec2(0.0, 0.98), vec2(1.0, 1.08), vec2(0.1, aa.y));
  // pilasters between the bays, panels framed in gilt
  float pil = cbox(vec2(bu, 0.5), vec2(-0.1, 0.0), vec2(0.32, 1.0), vec2(aa.x, 0.1)) + cbox(vec2(bu, 0.5), vec2(bay - 0.32, 0.0), vec2(bay + 0.1, 1.0), vec2(aa.x, 0.1));
  alb = mix(alb, uCWood * 1.3, clamp(pil, 0.0, 1.0) * step(1.0, uv.y));
  float fo = cbox(vec2(bu, uv.y), vec2(0.55, 1.35), vec2(bay - 0.55, 4.6), aa);
  float fi = cbox(vec2(bu, uv.y), vec2(0.62, 1.42), vec2(bay - 0.62, 4.53), aa);
  float gilt = clamp(rail + (fo - fi), 0.0, 1.0);
  // [painter-lab] the gilt catches the light only where a stroke of it does; elsewhere it sinks into the wall
  float gk = smoothstep(0.35, 0.7, pkStroke(uv, vec2(0.9, 0.5), side + 3.0));
  alb = mix(alb, mix(uCTrim * 0.45, uCTrim * (0.85 + 0.4 * vnoise(uv * 9.0)), gk), gilt * (0.55 + 0.45 * gk));
  // the cornice
  alb = mix(alb, uCTrim * 0.7, smoothstep(uCGeo.z - 0.5, uCGeo.z - 0.42, uv.y));
  // [painter-lab] broad warm and cool passes; the upper wall darkened by years of smoke
  alb = pkPasses(alb, vec2(uv.x * 0.6, uv.y * 1.4) + side * 4.0, 0.12, side);
  alb *= 1.0 - 0.35 * smoothstep(3.2, 5.6, uv.y) * (0.6 + 0.4 * vnoise(vec2(uv.x * 0.7, side)));
  // [painter-lab] heavy drapes over every other bay of the left wall: folds in three values (breaks the grid)
  if (side > 3.5 && side < 4.5 && uCGeo.w > -1.0){
    float bi2 = floor(uv.x / bay);
    if (mod(bi2, 2.0) < 0.5 && uv.y > 0.15){
      float fu = (bu - 0.2) / (bay - 0.4);
      if (fu > 0.0 && fu < 1.0){
        float fold = 0.5 + 0.5 * sin(fu * 28.0 + 1.3 * sin(uv.y * 0.9 + bi2));
        float tie = exp(-pow((uv.y - 1.6) / 0.4, 2.0)) * (1.0 - abs(fu - 0.5) * 1.2);
        vec3 drape = vec3(0.30, 0.035, 0.04) * mix(0.45, 1.25, pkSteps(fold, 3.0, (vnoise(vec2(fu * 6.0, uv.y)) - 0.5) * 0.6, 0.18));
        drape *= 1.0 - 0.3 * smoothstep(4.0, 5.8, uv.y);
        drape = mix(drape, uCTrim * 0.8, smoothstep(0.65, 0.9, tie) * 0.7);
        float edge = smoothstep(0.0, 0.03, fu) * smoothstep(1.0, 0.97, fu);
        alb = mix(alb, drape, edge);
      }
    }
  }
  return alb;
}
vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  vec3 o = uCam; float tB = 1e9; int hit = 0; vec3 n = vec3(0.0);
  if (d.y < -1e-6){ float t = o.y / -d.y; tB = t; hit = 1; n = vec3(0.0, 1.0, 0.0); }
  if (d.y > 1e-6){ float t = (uCGeo.z - o.y) / d.y; if (t < tB){ tB = t; hit = 2; n = vec3(0.0, -1.0, 0.0); } }
  if (d.z > 1e-6){ float t = (uCGeo.y - o.z) / d.z; if (t < tB){ tB = t; hit = 3; n = vec3(0.0, 0.0, -1.0); } }
  if (d.z < -1e-6){ float t = (-6.0 - o.z) / d.z; if (t < tB){ tB = t; hit = 3; n = vec3(0.0, 0.0, 1.0); } }
  if (abs(d.x) > 1e-6){ float xs = d.x > 0.0 ? uCGeo.x : -uCGeo.x; float t = (xs - o.x) / d.x; if (t < tB){ tB = t; hit = 4; n = vec3(-sign(d.x), 0.0, 0.0); } }
  vec3 P = o + d * tB;
  vec2 aa = clamp(vec2(fwidth(P.x) + fwidth(P.z), fwidth(P.y) + fwidth(P.z)) * 0.6, vec2(0.002), vec2(2.0));
  vec3 L = uCAmbW * 0.28 + cFx(P, n) * 1.25;
  L = pkStepsC(L, 5.0, (pkStroke(hit == 1 ? P.xz : vec2(P.x + P.z, P.y), vec2(1.8, 0.4), 2.0) - 0.5) * 0.35, 0.2, 0.55);   // [painter-lab] painted values
  vec3 col;
  if (hit == 1){
    // the carpet: a medallion lattice in gold on deep red, worn paths between the tables
    vec2 q = P.xz;
    vec2 g = fract(q / 1.4) - 0.5;
    float med = smoothstep(0.2, 0.14, length(g)) - smoothstep(0.12, 0.07, length(g));
    float lat = smoothstep(0.035, 0.0, abs(abs(g.x) + abs(g.y) - 0.5));
    vec3 alb = uCCarpet * (0.8 + 0.3 * fbm3(q * 0.7));
    alb = mix(alb, uCCarpet2 * 0.6, clamp(med + lat * 0.6, 0.0, 1.0) * 0.26 * smoothstep(0.3, 0.7, vnoise(q * 0.55)));   // [painter-lab] the pattern only hinted
    alb = pkPasses(alb, q * vec2(0.5, 1.2), 0.12, 6.0);
    alb = mix(alb, uCCarpet * 0.6, cbox(q, vec2(-uCGeo.x + 0.4, -6.0), vec2(uCGeo.x - 0.4, uCGeo.y - 0.4), vec2(0.04)) * 0.0 + (1.0 - cbox(q, vec2(-uCGeo.x + 0.6, -6.0), vec2(uCGeo.x - 0.6, uCGeo.y - 0.6), vec2(0.04))) * 0.6);
    alb *= 1.0 - 0.18 * smoothstep(0.55, 0.8, fbm3(q * vec2(0.3, 0.5) + 4.0));
    col = alb * L;
  } else if (hit == 2){
    vec2 q = P.xz;
    vec2 cf = abs(fract(q / 2.4) - 0.5) * 2.4;
    float beam = 1.0 - cbox(cf, vec2(0.18), vec2(1.02), aa);
    // [painter-lab] dark beams the colour of the coffers; only a gilt lip catches the light, and only in strokes,
    // so the ceiling reads as a dark mass with a few lit lines, not a grid
    vec3 alb = mix(uCCeil, uCCeil * 0.7, beam);
    float lip = (1.0 - smoothstep(0.0, 0.05 + aa.x, abs(min(cf.x, cf.y) - 0.18))) * smoothstep(0.5, 0.8, pkStroke(q, vec2(1.6, 0.4), 8.0));
    alb = mix(alb, uCTrim * 0.6, lip * 0.8);
    alb = pkPasses(alb, q, 0.15, 8.0);
    col = alb * (uCAmbW * 0.2 + cFx(P, n) * 0.9);
  } else {
    vec2 uv = hit == 3 ? vec2(P.x, P.y) : vec2(P.z, P.y);
    vec3 alb = wallC(uv, aa, hit == 4 ? (n.x > 0.0 ? 4.0 : 5.0) : float(hit));   // [painter-lab] the left wall (4) apart from the right (5)
    col = alb * L;
    // sconces: warm glows on the pilasters
    float bay = 3.2, bu = fract(uv.x / bay) * bay;
    float sc = exp(-pow((bu - 0.11) / 0.12, 2.0) - pow((uv.y - 2.3) / 0.16, 2.0));
    col += vec3(2.4, 1.6, 0.8) * sc;
    col += vec3(0.5, 0.32, 0.14) * exp(-pow((bu - 0.11) / 0.6, 2.0) - pow((uv.y - 2.5) / 0.9, 2.0)) * 0.2;
    col += alb * vec3(1.6, 1.05, 0.5) * pkSteps(pkPool(vec2(bu, uv.y), vec2(0.11, 2.45), vec2(0.75, 1.25), 0.35, floor(uv.x / bay)), 3.0, 0.0, 0.2) * 0.55;   // [painter-lab]
  }
  depth = tB;
  col = mix(col, uCHaze, 1.0 - exp(-tB * length(d) * 0.05));
  col += cFx(o + d * min(tB, 12.0) * 0.5, vec3(0.0, -1.0, 0.0)) * 0.025;
  // [painter-lab] cigar smoke hanging in two layers under the chandeliers: drifting strokes, lit by them
  for (int k = 0; k < 2; k++){
    float yk = uCGeo.z - (k == 0 ? 1.3 : 2.1);
    float sm = pkHazeLayer(o, d, tB, yk, k == 0 ? 3.5 : 2.6, float(k) * 5.0 + 1.0);
    if (sm > 0.0){ vec3 Q = o + d * ((yk - o.y) / d.y); col += (cFx(Q, vec3(0.0, 1.0, 0.0)) * 0.5 + uCAmbW * 0.03) * sm * 0.32; }
  }
  return col;
}
`;

  function chandelierFx(c, i) {
    const FXo = window.FX, P = FXo.P;
    const y = c.y || 4.6, LC = FXo.lin('#ffd49a', c.k || 1.6), R = c.r || 7.5;
    return {
      kind: 'chandelier',
      lights(t, C, out) { out.push({ p: [c.x, y - 0.3, c.z], c: LC, r: R }); },
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const q = cam.toCam(c.x, y, c.z); if (q[2] < 0.8) return;
        const tiers = [[0.95, 0], [0.7, 0.35], [0.42, 0.68]];
        out.push({
          d: q[2], layer: 'near',
          draw(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const top = cam.pk(c.x, 6.0, c.z), hub = cam.pk(c.x, y + 0.85, c.z);
            ctx.strokeStyle = css(st.shade('#3a2a1a', 1.2)); ctx.lineWidth = Math.max(1, 0.03 * hub[3]);
            ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.lineTo(hub[0], hub[1]); ctx.stroke();
            for (const [r, dy] of tiers) {
              const p = cam.pk(c.x, y + dy, c.z);
              ctx.strokeStyle = css(mix(st.shade('#8a6a30', 1.4), SE.hex('#ffd890'), 0.35)); ctx.lineWidth = Math.max(0.8, 0.025 * p[3]);
              ctx.beginPath(); ctx.ellipse(p[0], p[1], r * p[3], r * p[3] * 0.18, 0, 0, TAU); ctx.stroke();
            }
          },
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const h = cam.pk(c.x, y + 0.3, c.z);
            P.glow(ctx, h[0], h[1], Math.max(12, 2.4 * h[3]), [1, 0.82, 0.5], 0.3, 0.2);
            for (const [r, dy] of tiers) {
              const n = Math.round(14 * r + 6);
              for (let j = 0; j < n; j++) {
                const a = j / n * TAU + i * 0.7 + dy * 3, g = cam.pk(c.x + Math.cos(a) * r, y + dy - 0.12, c.z + Math.sin(a) * r);
                if (g[2] < 0.5) continue;
                const tw = 0.6 + 0.4 * Math.sin(t * 3.0 + j * 1.7 + i);
                P.glow(ctx, g[0], g[1], Math.max(2, 0.09 * g[3]), [1, 0.92, 0.75], 0.9 * tw, 0.3);
              }
            }
          },
        });
      },
    };
  }

  function drawTable(ctx, cam, st, T, fx) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const n = 28, H = 0.76;
    const ring = (rw, rd, y) => { const pts = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; const lx = Math.cos(a) * rw, lz = Math.sin(a) * rd; const cy = Math.cos(T.yaw || 0), sy = Math.sin(T.yaw || 0); pts.push(cam.pk(T.x + lx * cy + lz * sy, y, T.z - lx * sy + lz * cy)); } return pts; };
    const path = (pts) => { ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); };
    const li = window.FX ? window.FX.lightAt(st.fxLights, [T.x, H + 0.4, T.z]) : { c: [0, 0, 0] };
    const lit = (c, k) => { const l = SE.toLin(SE.hex(c)), a = SE.toLin(st.pal.amb); return SE.toSRGB([l[0] * (a[0] * k + li.c[0] * 0.9), l[1] * (a[1] * k + li.c[1] * 0.9), l[2] * (a[2] * k + li.c[2] * 0.9)]); };
    const base = ring(T.w * 0.18, T.d * 0.18, 0.02), stem = ring(T.w * 0.12, T.d * 0.12, H - 0.08);
    if (base.some((p) => p[2] < 0.4)) return;
    // the pedestal and the skirt (a dark mass under the felt)
    const skirt = ring(T.w * 0.5 + 0.12, T.d * 0.5 + 0.12, H - 0.16);
    ctx.fillStyle = css(lit('#2a1610', 0.7)); path(skirt.concat()); ctx.fill();
    ctx.fillStyle = css(lit('#1e100a', 0.6));
    const a = cam.pk(T.x, 0, T.z), b = cam.pk(T.x, H - 0.16, T.z);
    ctx.fillRect(a[0] - 0.18 * a[3], b[1], 0.36 * a[3], a[1] - b[1]);
    // the padded rim and the felt with the lamp's pool on it
    const rim = ring(T.w * 0.5 + 0.12, T.d * 0.5 + 0.12, H), felt = ring(T.w * 0.5, T.d * 0.5, H + 0.01);
    ctx.fillStyle = css(lit('#5a2c18', 1.0)); path(rim); ctx.fill();
    const c0 = cam.pk(T.x, H, T.z);
    const g = ctx.createRadialGradient(c0[0], c0[1], 0, c0[0], c0[1], T.w * 0.55 * c0[3]);
    g.addColorStop(0, css(mix(lit('#1e6a3a', 1.0), SE.hex('#ffe0a0'), 0.12))); g.addColorStop(1, css(lit('#124a28', 0.8)));
    ctx.fillStyle = g; path(felt); ctx.fill();
    ctx.strokeStyle = css(mix(lit('#c8a050', 1.2), SE.hex('#ffe0a0'), 0.3), 0.6); ctx.lineWidth = Math.max(0.6, 0.012 * c0[3]); path(ring(T.w * 0.38, T.d * 0.38, H + 0.012)); ctx.stroke();
    // chips and cards
    const cols = ['#c83a2a', '#2a4ac8', '#e8e0d0', '#1a1a1a', '#2a9a4a'];
    for (let k = 0; k < 6; k++) {
      const u = (k / 6 - 0.5) * T.w * 0.6, v = (k % 2 ? 0.15 : -0.12) * T.d;
      const hgt = 0.02 + 0.012 * ((k * 7) % 5);
      const p0 = cam.pk(T.x + u, H + 0.012, T.z + v), p1 = cam.pk(T.x + u, H + 0.012 + hgt, T.z + v);
      const rr = 0.022 * p0[3];
      ctx.fillStyle = css(lit(cols[k % cols.length], 1.2)); ctx.fillRect(p0[0] - rr, p1[1], rr * 2, p0[1] - p1[1] + 0.5);
      ctx.fillStyle = css(mix(lit(cols[k % cols.length], 1.6), SE.hex('#ffe8c0'), 0.2)); ctx.beginPath(); ctx.ellipse(p1[0], p1[1], rr, rr * 0.35, 0, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = css(st.pal.rim, 0.5); ctx.lineWidth = Math.max(0.6, 0.012 * c0[3]);
    const r2 = rim; ctx.beginPath(); for (let i = Math.round(n * 0.55); i < Math.round(n * 0.95); i++) { const p = r2[i]; if (i === Math.round(n * 0.55)) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke();
  }

  LIB.registerSet('casino-hall', {
    deps: { sets: ['_paint'] },   // [painter-lab] the painter kit
    label: 'Casino hall',
    about: 'A grand gaming room at night: silk-panelled walls in gilt frames, a patterned carpet, a coffered ceiling, crystal chandeliers that light everything gold, green baize tables with chips.',
    params: { hw: 9.5, zBack: 15, ceil: 6.0, seed: 1,
      chandeliers: [{ x: -3.5, z: 6.5 }, { x: 3.5, z: 6.5 }, { x: 0, z: 11.5 }],
      tables: [{ x: -3.6, z: 6.6, w: 2.4, d: 1.3, yaw: 0.1 }, { x: 3.4, z: 6.8, w: 2.4, d: 1.3, yaw: -0.15 }, { x: -0.2, z: 11.4, w: 2.6, d: 1.4, yaw: 0 }] },
    catalog: {
      set: {},
      establish: { x: 0.0, y: 1.8, z: -4.0, yaw: 0.0, F: 760, py: 380 },
      stage: { x: 0, z: 4.0, cam: { x: 0.0, y: 1.55, z: -1.5, yaw: 0.0, F: 1000, py: 360 } },
      costumes: ['evening'],
    },
    create(set, spec) {
      const effects = window.FX ? (set.chandeliers || []).map((c, i) => chandelierFx(c, i)) : [];
      const inst = {
        glsl: LIB.set('_paint').glsl + WORLD,   // [painter-lab] the painter kit
        ground: () => 0,
        effects,
        near(add, st, cam) {
          for (const T of set.tables || []) add(T.x, T.z, (ctx) => drawTable(ctx, cam, st, T), 2);
        },
        wind: () => [0.05, 0, 0],
        shadow: { elev: 1.0, dir: [0, 0, -1], alpha: 0.3, blur: 3.0, contactAlpha: 0.6, contactBlur: 1.6, color: '#0c0606' },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sceneT = info.sceneT;
          const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), rx = Math.cos(camera.yaw), rz = -Math.sin(camera.yaw);
          const kd = [fx + rx * 0.2, 0.8, fz + rz * 0.2], kl = Math.hypot(kd[0], kd[1], kd[2]);
          const sunDir = [kd[0] / kl, kd[1] / kl, kd[2] / kl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const sunXY = [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          { const l = Math.hypot(sunDir[0], sunDir[2]) || 1; inst.shadow.dir = [-sunDir[0] / l, 0, -sunDir[2] / l]; }
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.8, sunVis: 0, sunK: 0.3, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 0.75, shaderTime: sceneT, windAt: () => 0.05 };
          st.shade = (cc, k) => { const l = SE.toLin(typeof cc === 'string' ? SE.hex(cc) : cc); k = (k === undefined ? 1 : k) * 1.3; return SE.mix(SE.toSRGB([l[0] * amb[0] * k, l[1] * amb[1] * k, l[2] * amb[2] * k]), veil, 0.1); };
          st.lightAt = (x, y, z) => { const p = camera.p(x, y, z); const dx = sunXY[0] - p[0], dy = sunXY[1] - p[1]; const l = Math.hypot(dx, dy) || 1; return { lx: dx / l, ly: -dy / l, prox: 0.8 }; };
          st.hazeK = (x, z) => 1 - Math.exp(-Math.max(camera.depthXZ(x, z), 0) * 0.03);
          st.hazeColXZ = () => pal.haze;
          st.uniforms = {
            uSunDir: sunDir, uSunRad: 0.01, uSunCol: [0, 0, 0], uSunVis: 0, uSunUV: [sunXY[0] / camera.W, 1 - sunXY[1] / camera.H],
            uCWall: lin(SE.hex(set.wall || PAL.wall)), uCTrim: lin(SE.hex(set.trim || PAL.trim)), uCWood: lin(pal.wood), uCCarpet: lin(SE.hex(set.carpet || PAL.carpet)),
            uCCarpet2: lin(pal.carpet2), uCCeil: lin(pal.ceilC), uCAmbW: lin(pal.ambW), uCHaze: lin(pal.haze),
            uCGeo: [set.hw, set.zBack, set.ceil, set.seed],
            uBloomThresh: 0.8, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: [0, 0, 0],
            uExposure: 1.0, uBloomK: 0.55, uSat: 1.05, uVignette: 0.48, uFlare: 0, uFlareCol: [0, 0, 0],
            uShadowTint: [0.95, 0.9, 1.05], uHighTint: [1.06, 1.0, 0.9],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
