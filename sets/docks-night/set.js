/* ============================================================================
   SET: docks-night  -  a container port at night, sodium lights in fog.
   ----------------------------------------------------------------------------
   The quay edge runs along x at z = zq; black water lies beyond it (z > zq,
   wd metres below the quay), with the far side of the harbour (a low band of
   sheds, far cranes and lights) at z = zFar. On the quay: the apron (concrete
   slabs, oil stains, tyre polish, yellow paint, the crane rails), puddles that
   mirror everything, bollards along the coping, and the container yard
   (stacks of the 'container' prop, from the yard parameter).
   World shader: a low cloud deck lit orange from below, the far shore, the
   apron and the water (rippled, mirroring the sky, the far lights, the cranes
   and the stacks, with the sodium masts' long streaks in it), and fog: depth
   haze plus the masts' light scattered in the air.
   The set brings (set.effects) its sodium mast lights: each lights figures,
   cars, the stacks, the ground and the water, paints its pole and head, and
   puts a halo and a cone of lit fog with drifting wisps in the emit layer.
   The cranes (ship-to-shore gantries: legs, portal beams, a lattice boom out
   over the water, the A-frame and stays, the machinery house, the trolley,
   a red warning light and boom floodlights) are painted in the mid layer, so
   they mirror in the water and fade into the fog with distance.
   Parameters (scene spec: set: { name: 'docks-night', ... }):
     zq, wd, zFar     the quay edge, the drop to the water, the far shore (z)
     rails            [seaside z, landside z] of the crane rails
     wet              wetness of the apron (0..1); haze: fog density (1/m)
     scatter          strength of the masts' light in the fog
     masts            [{x, z, h, col, k, r, cone}] sodium high-mast lights
     cranes           [{x, col, boom: 0 (lowered) .. 1 (raised), lights}]
     bollards         spacing along the coping (m), 0 for none
     yard             [{x, z, yaw, tiers, len, cols, marks, doors, wear, sort, seed}]
                      container stacks (the 'container' prop); [] for none
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;
  const lin = (c, k) => { const l = SE.toLin(c); k = k === undefined ? 1 : k; return [l[0] * k, l[1] * k, l[2] * k]; };

  const PAL = {
    // figures and effects
    rim: '#ffbe7a', upper: '#3a3c5c', veil: '#0e0c14', amb: '#5a5c84', horizon: '#3a2e34', mist: '#3a3236',
    smoke: '#4a4448', smokeSun: '#d0a070', glow: '#ffb070', haze: '#241c1e', low: '#2a2228', sunG: '#ffa050', horizonSun: '#6a4630',
    // the world
    skyTop: '#020309', skyLow: '#0f0e16', glowC: '#3a261e', cloudL: '#33241f',
    conc: '#5c5a56', conc2: '#48464a', paint: '#c89a3a', rail: '#9a9aa2', water: '#04060a', ambG: '#6a6890', shore: '#ffb468',
  };
  const PALC = {};
  for (const k in PAL) PALC[k] = SE.hex(PAL[k]);

  const WORLD = `
#define SET_FX_GROUND 1
uniform vec3 uDSkyTop, uDSkyLow, uDGlow, uDCloud, uDConc, uDConc2, uDPaint, uDRail, uDWater, uDAmbG, uDHaze, uDShore;
uniform vec4 uDGeo;    // quay edge z, water below the quay (m), far shore z, wetness
uniform vec4 uDFog;    // haze density, seed, scatter strength, 0
uniform vec4 uDRails;  // seaside rail z, landside rail z, yard edge z, 0

vec3 dFxN(vec3 P3, vec3 n){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dd = dot(d, d);
    float f = 1.0 / (1.0 + dd / (L.w * L.w)); f *= f;
    float lam = clamp(dot(n, d) * inversesqrt(dd + 1e-4), 0.0, 1.0);
    s += uFxC[i] * f * (0.15 + 0.85 * lam);
  }
  return s;
}
/* the masts' lights in wet ground and water: long vertical streaks */
vec3 dStreak(vec3 P3, vec3 r, float sharp){
  vec3 s = vec3(0.0);
  vec2 rh = normalize(r.xz + vec2(1e-5, 0.0));
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 d = L.xyz - P3; float dl = length(d); vec3 ld = d / dl;
    vec2 lh = normalize(ld.xz + vec2(1e-5, 0.0));
    float ch = 1.0 - dot(rh, lh);
    float dv = ld.y - r.y;
    float g = exp(-ch * sharp) * exp(-dv * dv * 3.0);
    float f = 1.0 / (1.0 + dl * dl / (L.w * L.w * 9.0));
    s += uFxC[i] * g * f;
  }
  return s;
}
/* the masts' light in the fog along the view ray */
vec3 dScatter(vec3 ro, vec3 rd, float tmax){
  vec3 s = vec3(0.0);
  for (int i = 0; i < 8; i++){
    vec4 L = uFxL[i];
    if (L.w <= 0.0) continue;
    vec3 q = L.xyz - ro;
    float tc = clamp(dot(q, rd), 0.0, tmax);
    vec3 c = ro + rd * tc - L.xyz;
    float r = L.w * 0.42;
    float f = 1.0 / (1.0 + dot(c, c) / (r * r));
    s += uFxC[i] * f * f;
  }
  return s;
}

/* a low cloud deck lit from below by the port's sodium glow */
vec3 skyD(vec3 dn){
  float e = clamp(dn.y, 0.0, 1.0);
  vec3 c = mix(uDGlow, uDSkyLow, smoothstep(0.0, 0.22, e));
  c = mix(c, uDSkyTop, smoothstep(0.18, 0.75, e));
  if (dn.y > 0.002){
    float t = 420.0 / dn.y;
    vec2 pl = dn.xz * t + uCam.xz;
    vec2 q = pl / vec2(620.0, 380.0) + vec2(uTime * 0.005, uDFog.y);
    float n = fbm5(q + (fbm3(q * 0.7 + 2.0) - 0.5) * 1.3);
    float dens = smoothstep(0.38, 0.62, n);
    float lit = smoothstep(0.25, 0.75, fbm3(q * 1.7 + 4.0));
    vec3 cl = mix(uDSkyLow * 0.85, uDCloud, lit) * (0.5 + 1.0 * (1.0 - smoothstep(0.0, 0.4, e)));
    cl *= 0.92 + 0.16 * vnoise(q * vec2(7.0, 19.0));
    c = mix(c, cl, dens * smoothstep(0.0, 0.035, e) * 0.92);
  }
  return c;
}
/* the far side of the harbour: sheds and far cranes, lit windows and yard lamps */
vec4 farShore(vec3 dn){
  if (dn.z < 0.05) return vec4(0.0);
  float t = (uDGeo.z - uCam.z) / dn.z;
  float X = uCam.x + dn.x * t, y = uCam.y + dn.y * t;
  float aa = t / uF * 1.2;
  float cell = floor(X / 22.0), fx = fract(X / 22.0);
  float h = hash12(vec2(cell, 3.0 + uDFog.y));
  float H = 3.0 + 13.0 * h * h + 4.0 * step(0.75, hash12(vec2(cell, 9.0)));
  float cov = 1.0 - smoothstep(H - aa, H + aa, y);
  // far cranes: a leg pair and a long boom every ~110 m
  float cc = floor(X / 110.0), cf = X - cc * 110.0;
  float hc = hash12(vec2(cc, 17.0 + uDFog.y));
  if (hc > 0.25){
    float x0 = 30.0 + 40.0 * hc;
    float leg = (1.0 - smoothstep(0.9 - aa, 0.9 + aa, abs(cf - x0))) + (1.0 - smoothstep(0.9 - aa, 0.9 + aa, abs(cf - x0 - 16.0)));
    leg *= step(y, 34.0);
    float boom = (1.0 - smoothstep(1.0 - aa, 1.0 + aa, abs(y - 33.0))) * step(x0 - 22.0, cf) * step(cf, x0 + 58.0);
    float frame = (1.0 - smoothstep(0.7 - aa, 0.7 + aa, abs(y - 15.0))) * step(x0, cf) * step(cf, x0 + 16.0);
    float apex = (1.0 - smoothstep(0.8 - aa, 0.8 + aa, abs(cf - x0 - 8.0 + (y - 33.0) * 0.2))) * step(33.0, y) * step(y, 46.0);
    cov = max(cov, clamp(leg + boom + frame + apex, 0.0, 1.0));
  }
  if (cov <= 0.0) return vec4(0.0);
  vec3 c = mix(uDSkyLow * 0.5, uDGlow * 0.45, 0.4);
  vec2 wc = vec2(X / 2.6, y / 2.2);
  vec2 wf = fract(wc);
  float wl = step(hash12(floor(wc) + cell * 3.1), 0.07) * step(0.25, wf.x) * step(wf.x, 0.8) * step(0.3, wf.y) * step(wf.y, 0.75) * step(y, H - 0.5);
  c += uDShore * wl * 0.7;
  float lamp = step(0.6, hash12(vec2(floor(X / 7.0), 5.0))) * exp(-pow((fract(X / 7.0) - 0.5) * 7.0 / aa * 0.5, 2.0)) * exp(-pow((y - H - 0.6) / max(aa, 0.4), 2.0));
  c += uDShore * lamp * 1.6;
  float red = step(0.25, hc) * exp(-pow((cf - 30.0 - 40.0 * hc - 8.0) / max(aa, 0.5), 2.0)) * exp(-pow((y - 46.5) / max(aa, 0.5), 2.0)) * (0.6 + 0.4 * sin(uTime * 2.6 + cc));
  c += vec3(2.2, 0.12, 0.08) * red;
  return vec4(c, cov);
}
vec3 skyAll(vec3 dn){
  vec3 c = skyD(dn);
  vec4 fs = farShore(dn);
  c = mix(c, fs.rgb, fs.a);
  float t = dn.z > 0.05 ? (uDGeo.z - uCam.z) / dn.z : 600.0;
  return mix(c, uDHaze, (1.0 - exp(-min(t, 900.0) * uDFog.x * 0.22)) * step(0.0, 1.0 - dn.y * 4.0) * (1.0 - smoothstep(0.0, 0.25, dn.y)));
}
/* what a reflected ray sees: sky, far shore, and the mirror layer (cranes, stacks, figures, cars) */
vec3 reflD(vec3 r, float lod){
  r.y = max(r.y, 0.002);
  vec3 c = skyAll(r);
  vec4 mc = textureLod(uRefl, dirToUV(r), lod);
  if (mc.a > 1e-4) c = c * (1.0 - mc.a) + s2l(mc.rgb / mc.a) * mc.a * 1.3;
  return c;
}

/* the apron: concrete slabs, joints, stains, tyre polish, paint, crane rails, the coping, puddles */
vec3 apron(vec3 P, vec3 dn, float D, vec2 aa){
  vec2 q = P.xz;
  float fz = D * D / (uF * max(uCam.y, 0.3));
  float fade = 1.0 - smoothstep(0.08, 0.6, fz);
  vec2 sc = floor(q / vec2(5.0, 5.0)), sf = fract(q / vec2(5.0, 5.0));
  float hs = hash12(sc + uDFog.y);
  vec3 alb = mix(uDConc2, uDConc, hs) * (0.78 + 0.4 * fbm3(q * vec2(0.35, 0.5)));
  // slab joints
  vec2 jd = min(sf, 1.0 - sf) * 5.0;
  float joint = 1.0 - smoothstep(0.0, 0.03 + aa.x * 1.2, min(jd.x, jd.y));
  alb *= 1.0 - 0.45 * joint * fade;
  // oil stains and patched slabs
  float oil = smoothstep(0.58, 0.72, fbm3(q * vec2(0.5, 0.7) + 11.0));
  alb *= 1.0 - 0.45 * oil;
  alb *= mix(1.0, 0.72, step(0.86, hs));
  // tyre polish: straddle-carrier lanes along x on the apron, along z between the stacks
  float lanes = smoothstep(0.55, 0.8, vnoise(vec2(q.x * 0.08, q.y * 1.6))) * step(uDRails.z, q.y);
  lanes += smoothstep(0.6, 0.85, vnoise(vec2(q.x * 1.8, q.y * 0.07))) * step(q.y, uDRails.z) * 0.7;
  alb *= 1.0 - 0.18 * lanes * fade;
  // paint: a yellow line along the yard edge, dashes along the apron, white slot ticks at the stacks' ends
  float yl = 1.0 - smoothstep(0.07 - aa.y, 0.07 + aa.y, abs(q.y - (uDRails.z + 0.9)));
  float dash = (1.0 - smoothstep(0.06 - aa.y, 0.06 + aa.y, abs(q.y - (uDRails.y + 5.2)))) * step(fract(q.x / 5.0), 0.55);
  float tick = (1.0 - smoothstep(0.05 - aa.x, 0.05 + aa.x, abs(fract(q.x / 4.1 + 0.5) - 0.5) * 4.1)) * step(uDRails.z - 0.6, q.y) * step(q.y, uDRails.z + 0.3);
  float wearP = 0.45 + 0.55 * smoothstep(0.25, 0.6, vnoise(q * vec2(0.9, 2.5) + 3.0));
  alb = mix(alb, uDPaint, clamp(yl + dash, 0.0, 1.0) * 0.72 * wearP);
  alb = mix(alb, vec3(0.62, 0.6, 0.55), tick * 0.5 * wearP);
  // crane rails: steel strips with a dark groove
  float railM = 0.0;
  for (int k = 0; k < 2; k++){
    float zr = k == 0 ? uDRails.x : uDRails.y;
    float dr = abs(q.y - zr);
    float strip = 1.0 - smoothstep(0.05 - aa.y * 0.5, 0.05 + aa.y, dr);
    float groove = 1.0 - smoothstep(0.1, 0.18 + aa.y, abs(dr - 0.14));
    alb *= 1.0 - 0.5 * groove;
    alb = mix(alb, uDRail * 0.55, strip);
    railM = max(railM, strip);
  }
  // the coping along the quay edge: pale stone, its edge painted yellow
  float dq = uDGeo.x - q.y;
  float cop = 1.0 - smoothstep(0.45, 0.47 + aa.y, dq);
  alb = mix(alb, uDConc * 1.25, cop * 0.8);
  float edgeP = 1.0 - smoothstep(0.14, 0.16 + aa.y, dq);
  alb = mix(alb, uDPaint * 0.9, edgeP * 0.8 * wearP);
  alb *= 1.0 - 0.4 * (1.0 - smoothstep(0.43, 0.47 + aa.y, abs(dq - 0.46) + 0.43));
  // light: the sky's ambient and every effect light (the masts, the car)
  vec3 lightG = uDAmbG + fxLight(P, 1.0) * 1.3;
  float wet = max(uDGeo.w, uWx.x);
  vec3 col = alb * lightG * (1.0 - 0.35 * wet);
  // puddles: near-mirrors; a rough wet film elsewhere
  float pud = smoothstep(0.46, 0.56, fbm3(q * vec2(0.17, 0.28) + 5.0)) * (1.0 - cop);
  pud = max(pud, joint * 0.3 * wet);
  vec2 bn = vnoised(q * vec2(2.6, 1.3)).yz * (1.0 - pud) * 0.04 * fade;
  vec2 dr2 = vnoised(q * 9.0 + uTime * 0.6).yz * pud * 0.004;
  vec3 nrm = normalize(vec3(bn.x + dr2.x, 1.0, bn.y + dr2.y));
  vec3 r = reflect(dn, nrm);
  vec3 refl = reflD(r, mix(3.2, 1.6, pud));
  float cosv = clamp(-dn.y, 0.0, 1.0);
  float fres = 0.04 + 0.96 * pow(1.0 - cosv, 5.0);
  float kR = wet * mix(0.45, 0.95, pud) * mix(0.4, 1.0, fres);
  col = mix(col, refl, kR);
  col += dStreak(P, r, mix(90.0, 420.0, pud)) * wet * mix(0.7, 1.5, pud);
  col += dStreak(P, r, 900.0) * railM * 1.2;
  col *= mix(0.62, 1.0, smoothstep(1.5, 7.0, D));
  return col;
}

/* the harbour water: black, rippled along the swell, mirroring the lights in long streaks */
vec3 waterD(vec3 P, vec3 dn, float D){
  vec2 q = P.xz;
  float a = vnoise(vec2(q.x * 0.18, q.y * 0.9 - uTime * 0.35));
  vec2 g1 = vnoised(vec2(q.x * 0.22, q.y * 1.3 + uTime * 0.4)).yz;
  vec2 g2 = vnoised(vec2(q.x * 0.9, q.y * 3.2 - uTime * 0.7)).yz;
  float far = smoothstep(20.0, 160.0, D);
  vec3 nrm = normalize(vec3((g1.x * 0.012 + g2.x * 0.006), 1.0, (g1.y * 0.07 + g2.y * 0.035) * mix(1.0, 0.5, far)));
  vec3 r = reflect(dn, nrm);
  float cosv = clamp(-dn.y, 0.0, 1.0);
  float fres = 0.03 + 0.97 * pow(1.0 - cosv, 5.0);
  vec3 col = uDWater * (uDAmbG * 0.6 + fxLight(P, 0.0) * 0.25);
  col *= 0.85 + 0.3 * a;
  vec3 refl = reflD(r, 2.2);
  col = mix(col, refl, clamp(0.25 + 0.7 * fres, 0.0, 0.92));
  col += dStreak(P, r, 260.0) * (1.3 + 0.8 * a);
  // the far shore's lamps smeared down the water toward us by the swell: broken vertical streaks
  if (r.z > 0.05){
    float tf = (uDGeo.z - P.z) / r.z;
    float X = P.x + r.x * tf;
    float aa = tf / uF * 1.6;
    float on = step(0.6, hash12(vec2(floor(X / 7.0), 5.0)));
    float w = exp(-pow((fract(X / 7.0) - 0.5) * 7.0 / max(aa * 1.8, 0.35), 2.0));
    float brk = smoothstep(0.35, 0.75, vnoise(vec2(P.x * 0.6, P.z * 2.2 - uTime * 0.8)));
    float reach = smoothstep(0.0, 0.5, (D - 8.0) / max(uDGeo.z - uCam.z, 1.0));
    col += uDShore * on * w * brk * reach * 0.55 * exp(-tf * uDFog.x * 0.22);
  }
  // oily sheen: faint bands where the light lies flat on the water
  col *= 0.92 + 0.16 * smoothstep(0.55, 0.8, vnoise(q * vec2(0.05, 0.3) + 7.0));
  return col;
}
/* the quay wall, seen only from out on the water */
vec3 quayWall(vec3 P){
  vec3 alb = uDConc2 * (0.6 + 0.3 * fbm3(P.xy * vec2(0.4, 1.2)));
  float tide = smoothstep(-uDGeo.y + 0.9, -uDGeo.y + 0.2, P.y);
  alb *= 1.0 - 0.55 * tide;
  float fend = step(0.82, fract(P.x / 6.0)) * step(-uDGeo.y + 0.25, P.y) * step(P.y, -0.25);
  alb = mix(alb, vec3(0.03), fend);
  return alb * (uDAmbG * 0.8 + dFxN(P, vec3(0.0, 0.0, 1.0)) * 1.2);
}

vec3 setWorld(vec3 dc, vec3 d, vec3 dn, out float raySrc, out float depth){
  raySrc = 0.0; depth = 1e6;
  float tG = d.y < -1e-6 ? uCam.y / (-d.y) : 1e9;
  float tWt = d.y < -1e-6 ? (uCam.y + uDGeo.y) / (-d.y) : 1e9;
  vec3 PG = uCam + d * min(tG, 5000.0);
  vec3 PWt = uCam + d * min(tWt, 5000.0);
  vec2 aaG = clamp(vec2(fwidth(PG.x), fwidth(PG.z)) * 0.7, vec2(0.002), vec2(3.0));
  float lenD = length(d);
  vec3 col; float dist;
  // seen from over the water, the quay wall
  float tWall = (d.z < -1e-5 && uCam.z > uDGeo.x) ? (uDGeo.x - uCam.z) / d.z : 1e9;
  float yWall = uCam.y + d.y * tWall;
  if (tG < 1e8 && PG.z < uDGeo.x && uCam.z <= uDGeo.x + 1e-3){
    col = apron(PG, dn, tG, aaG);
    depth = tG; dist = tG * lenD;
  } else if (tWall < 1e8 && yWall < 0.0 && yWall > -uDGeo.y && tWall < tWt){
    col = quayWall(uCam + d * tWall);
    depth = tWall; dist = tWall * lenD;
  } else if (tG < 1e8 && PG.z < uDGeo.x){
    col = apron(PG, dn, tG, aaG);
    depth = tG; dist = tG * lenD;
  } else if (tWt < 1e8){
    col = waterD(PWt, dn, tWt * lenD);
    depth = tWt; dist = tWt * lenD;
  } else {
    col = skyAll(dn);
    dist = 160.0;
  }
  if (depth < 1e5) col = mix(col, uDHaze, 1.0 - exp(-dist * uDFog.x));
  col += dScatter(uCam, dn, min(dist, 160.0)) * uDFog.z;
  return col;
}
`;

  /* ---------------- sodium high masts (effects the set brings) ---------------- */
  function mastFx(m, i) {
    const FXo = window.FX, P = FXo.P;
    const hgt = m.h || 24, col = SE.hex(m.col || '#ffa04a');
    const head = [m.x, hgt - 0.5, m.z];
    const LC = FXo.lin(col, m.k || 1.5), R = m.r || 17;
    const seed = 17 + i * 13;
    return {
      kind: 'sodium-mast', mast: m,
      lights(t, C, out) { out.push({ p: [head[0], head[1] - 0.8, head[2]], c: LC, r: R }); },
      items(t, C, out) {
        const cam = C.cam, st = C.st;
        const q = cam.toCam(m.x, hgt * 0.5, m.z);
        if (q[2] < 0.8 || Math.abs(q[0]) > q[2] * (cam.W / 2 / cam.F) + 16) return;
        const rx = Math.cos(cam.yaw), rz = -Math.sin(cam.yaw);   // the camera's right, for billboards
        out.push({
          d: q[2], layer: 'near',
          draw(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const a = cam.pk(m.x, 0, m.z), b = cam.pk(m.x, hgt, m.z);
            if (a[2] < 0.5) return;
            const w0 = Math.max(1.2, 0.42 * a[3]), w1 = Math.max(1, 0.2 * b[3]);
            const hk = st.hazeK ? clamp(st.hazeK(m.x, m.z), 0, 0.9) : 0;
            const body = css(mix(st.shade('#3c3a40', 0.85), st.pal.haze, hk)), rim = css(st.pal.rim);
            const Lt = st.lightAt(m.x, hgt * 0.6, m.z);
            SE.Paint.rim(ctx, (c) => { c.beginPath(); c.moveTo(a[0] - w0 / 2, a[1]); c.lineTo(b[0] - w1 / 2, b[1]); c.lineTo(b[0] + w1 / 2, b[1]); c.lineTo(a[0] + w0 / 2, a[1]); c.closePath(); }, body, rim, Lt.lx * 1.2, -Lt.ly * 1.2, st.rimA * 0.5 * (1 - hk));
            // the head: a frame with four lamps
            const hw = 1.5;
            const l = cam.pk(m.x - rx * hw, hgt, m.z - rz * hw), r = cam.pk(m.x + rx * hw, hgt, m.z + rz * hw);
            ctx.strokeStyle = body; ctx.lineWidth = Math.max(1, 0.22 * b[3]); ctx.lineCap = 'butt';
            ctx.beginPath(); ctx.moveTo(l[0], l[1]); ctx.lineTo(r[0], r[1]); ctx.stroke();
            ctx.fillStyle = body;
            for (let j = 0; j < 4; j++) {
              const u = -hw + (j + 0.5) * hw * 2 / 4, p = cam.pk(m.x + rx * u, hgt - 0.3, m.z + rz * u);
              ctx.beginPath(); ctx.ellipse(p[0], p[1], 0.32 * p[3], 0.2 * p[3], 0, 0, TAU); ctx.fill();
            }
            // the base plinth
            ctx.fillStyle = css(mix(st.shade('#4a4848', 0.9), st.pal.haze, hk));
            ctx.fillRect(a[0] - 0.5 * a[3], a[1] - 0.5 * a[3], a[3], 0.5 * a[3]);
          },
          emit(ctx) {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const h = cam.pk(head[0], head[1], head[2]); if (h[2] < 0.6) return;
            const hk = st.hazeK ? clamp(st.hazeK(m.x, m.z), 0, 0.9) : 0;
            const fade = 1 - hk * 0.55;
            for (let j = 0; j < 4; j++) {
              const u = -1.5 + (j + 0.5) * 0.75, p = cam.pk(m.x + rx * u, hgt - 0.38, m.z + rz * u);
              P.glow(ctx, p[0], p[1], Math.max(3, 0.55 * p[3]), SE.mix(col, [1, 1, 1], 0.45), 0.95 * fade, 0.3);
            }
            P.glow(ctx, h[0], h[1], Math.max(8, 2.2 * h[3]), col, 0.22 * fade, 0.18);
            if (m.cone === false) return;
            /* the cone of lit fog under the head: a shape, with a soft edge and drifting wisps */
            const g0 = cam.pk(m.x, 0, m.z);
            if (g0[2] < 0.6) return;
            const spread = hgt * (m.spread || 0.3);
            const tl = cam.pk(m.x - rx * 1.6, hgt - 0.6, m.z - rz * 1.6), tr = cam.pk(m.x + rx * 1.6, hgt - 0.6, m.z + rz * 1.6);
            const bl = cam.pk(m.x - rx * spread, 0, m.z - rz * spread), br = cam.pk(m.x + rx * spread, 0, m.z + rz * spread);
            if (bl[2] < 0.6 || br[2] < 0.6) return;
            const cone = (c2, s) => {
              const mx0 = (tl[0] + tr[0]) / 2, mx1 = (bl[0] + br[0]) / 2;
              c2.beginPath();
              c2.moveTo(mx0 + (tl[0] - mx0) * s, tl[1]); c2.lineTo(mx0 + (tr[0] - mx0) * s, tr[1]);
              c2.lineTo(mx1 + (br[0] - mx1) * s, br[1]); c2.lineTo(mx1 + (bl[0] - mx1) * s, bl[1]); c2.closePath();
            };
            const kk = (m.coneK === undefined ? 0.7 : m.coneK) * fade;
            for (const [s, al] of [[1.0, 0.012], [0.8, 0.014], [0.6, 0.018], [0.42, 0.022], [0.26, 0.026]]) {
              const g = ctx.createLinearGradient(0, tl[1], 0, bl[1]);
              g.addColorStop(0, css(col, al * 3.2 * kk)); g.addColorStop(0.35, css(col, al * 1.2 * kk)); g.addColorStop(0.75, css(col, al * 0.45 * kk)); g.addColorStop(1, css(col, al * 0.12 * kk));
              ctx.fillStyle = g; cone(ctx, s); ctx.fill();
            }
            // wisps: slow drifting bands of denser fog caught in the cone
            ctx.save(); cone(ctx, 1.0); ctx.clip();
            for (let j = 0; j < 7; j++) {
              const h1 = FXo.hash2(j, seed), h2 = FXo.hash2(j + 9, seed), h3 = FXo.hash2(j + 21, seed);
              const y = hgt * (0.12 + 0.72 * h1), u = ((h2 * 2 - 1) * spread * 0.8 + t * (0.5 + 0.6 * h3)) % (spread * 1.6);
              const uu = u > spread * 0.8 ? u - spread * 1.6 : u;
              const p = cam.pk(m.x + rx * uu, y, m.z + rz * uu);
              if (p[2] < 0.6) continue;
              const len = (2.5 + 4 * h3) * p[3], th = (0.35 + 0.6 * h2) * p[3];
              const g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], len);
              const a2 = 0.05 * kk * (1 - y / hgt * 0.5);
              g.addColorStop(0, css(col, a2)); g.addColorStop(1, css(col, 0));
              ctx.save(); ctx.translate(p[0], p[1]); ctx.scale(1, th / len); ctx.translate(-p[0], -p[1]);
              ctx.fillStyle = g; ctx.fillRect(p[0] - len, p[1] - len, len * 2, len * 2); ctx.restore();
            }
            ctx.restore();
          },
        });
      },
    };
  }

  /* ---------------- cranes (mid layer: mirrored in the water, faded by the fog) ---------------- */
  function craneSegs(c, G) {
    const x = c.x, zs = G.rails[0], zl = G.rails[1], S = [];
    const seg = (a, b, w, k) => S.push({ a, b, w, k: k || 0 });
    const half = 7.5, yB = 30, yP = 14;
    // legs and sill beams
    for (const zz of [zs, zl]) {
      for (const sx of [-1, 1]) seg([x + sx * half, 0.8, zz], [x + sx * half, yB, zz], 1.3);
      seg([x - half, yP, zz], [x + half, yP, zz], 1.1);
      seg([x - half, yB - 1.2, zz], [x + half, yB - 1.2, zz], 0.9);
    }
    for (const sx of [-1, 1]) {
      seg([x + sx * half, 1.2, zs], [x + sx * half, 1.2, zl], 1.0);   // the bogie sill
      seg([x + sx * half, yP, zs], [x + sx * half, yP, zl], 0.8);
      seg([x + sx * half, yP, zl], [x + sx * half, yB - 1, zs], 0.45);  // a brace
    }
    // the boom: two lattice girders out over the water (lowered) or raised
    const raise = clamp(c.boom || 0, 0, 1) * 1.3;
    const out = 40, back = 15;
    const tip = [zs + out * Math.cos(raise), yB + out * Math.sin(raise)];
    for (const sx of [-1, 1]) {
      const bx = x + sx * 2.6;
      seg([bx, yB, zl - back], [bx, yB, zs], 0.7); seg([bx, yB + 1.8, zl - back], [bx, yB + 1.8, zs], 0.5);
      seg([bx, yB, zs], [bx, tip[1], tip[0]], 0.65);
      seg([bx, yB + 1.8, zs], [bx, tip[1] + 1.8 * Math.cos(raise), tip[0] - 1.8 * Math.sin(raise)], 0.45);
      // lattice webbing
      const n1 = 10;
      for (let i = 0; i < n1; i++) { const z0 = zl - back + (zs - zl + back) * i / n1, z1 = zl - back + (zs - zl + back) * (i + 1) / n1; seg([bx, yB, z0], [bx, yB + 1.8, z1], 0.18, 1); }
      const n2 = 12;
      for (let i = 0; i < n2; i++) {
        const u0 = i / n2, u1 = (i + 1) / n2;
        const p0 = [zs + (tip[0] - zs) * u0, yB + (tip[1] - yB) * u0], p1 = [zs + (tip[0] - zs) * u1, yB + (tip[1] - yB) * u1];
        seg([bx, p0[1], p0[0]], [bx, p1[1] + 1.8 * Math.cos(raise), p1[0] - 1.8 * Math.sin(raise)], 0.16, 1);
      }
    }
    // the A-frame, its stays, the machinery house and the trolley
    const ap = [x, yB + 17, zs - 3];
    for (const sx of [-1, 1]) {
      seg([x + sx * 3.2, yB + 1.8, zs + 0.5], ap, 0.7);
      seg([x + sx * 3.2, yB + 1.8, zl - 1], ap, 0.6);
      seg(ap, [x + sx * 2.6, tip[1] + 1.8, tip[0]], 0.22);
      seg(ap, [x + sx * 2.6, yB + 1.8 + (tip[1] - yB) * 0.55, zs + (tip[0] - zs) * 0.55], 0.18);
      seg(ap, [x + sx * 2.6, yB + 1.8, zl - back], 0.24);
    }
    const house = { x0: x - 3.4, x1: x + 3.4, y0: yB + 1.8, y1: yB + 5.6, z0: zl - back + 1, z1: zl - back + 8 };
    const trolleyZ = c.trolley === undefined ? zs + 9 : c.trolley;
    return { S, house, ap, tip, trolleyZ, yB, half };
  }
  function drawCrane(ctx, cam, st, mirror, c, G, t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const K = craneSegs(c, G);
    const hk = st.hazeK ? clamp(st.hazeK(c.x, (G.rails[0] + G.rails[1]) / 2) * 1.05, 0, 0.94) : 0;
    const base = mix(st.shade(c.col || '#7a3a2e', 0.9), st.pal.haze, hk);
    const web = mix(base, st.pal.haze, 0.25);
    const rimC = css(st.pal.rim, (1 - hk) * st.rimA * 0.45);
    ctx.lineCap = 'butt';
    for (const s of K.S) {
      const a = cam.pk(s.a[0], s.a[1], s.a[2], mirror), b = cam.pk(s.b[0], s.b[1], s.b[2], mirror);
      if (a[2] < 1 || b[2] < 1) continue;
      ctx.strokeStyle = css(s.k ? web : base, s.k ? 0.85 : 1);
      ctx.lineWidth = Math.max(0.5, s.w * Math.min(a[3], b[3]));
      ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      if (!mirror && !s.k && st.rimA > 0.01) {
        ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.5, s.w * Math.min(a[3], b[3]) * 0.3);
        const o2 = s.w * 0.4;
        ctx.beginPath(); ctx.moveTo(a[0], a[1] - o2 * a[3]); ctx.lineTo(b[0], b[1] - o2 * b[3]); ctx.stroke();
      }
    }
    // the machinery house and the trolley cabin: boxes painted flat with a lit top edge
    const box = (x0, x1, y0, y1, z0, z1, col) => {
      const pts = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]].map((p) => cam.pk(p[0], p[1], p[2], mirror));
      if (pts.some((p) => p[2] < 1)) return;
      const hull = FILM.hull(pts);
      ctx.fillStyle = css(col); ctx.beginPath(); hull.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
      if (!mirror) { const a = pts[3], b = pts[2]; ctx.strokeStyle = rimC; ctx.lineWidth = Math.max(0.6, 0.3 * a[3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    };
    const H = K.house;
    box(H.x0, H.x1, H.y0, H.y1, H.z0, H.z1, mix(st.shade(c.house || '#b8b4a8', 0.8), st.pal.haze, hk));
    const tz = K.trolleyZ, ty = K.yB + (K.tip[1] - K.yB) * clamp((tz - G.rails[0]) / Math.max(K.tip[0] - G.rails[0], 1), 0, 1);
    box(c.x - 1.6, c.x + 1.6, ty - 3.4, ty - 0.4, tz - 1.4, tz + 1.4, mix(st.shade('#9a9488', 0.8), st.pal.haze, hk));
    // hoist ropes and the spreader
    const r0 = cam.pk(c.x, ty - 3.4, tz, mirror), r1 = cam.pk(c.x, ty - 3.4 - (c.drop || 12), tz, mirror);
    if (r0[2] > 1) {
      ctx.strokeStyle = css(base, 0.8); ctx.lineWidth = Math.max(0.4, 0.06 * r0[3]);
      for (const dx of [-0.8, 0.8]) { const a = cam.pk(c.x + dx, ty - 3.4, tz, mirror), b = cam.pk(c.x + dx * 1.4, ty - 3.4 - (c.drop || 12), tz, mirror); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.lineWidth = Math.max(0.6, 0.35 * r1[3]); const s0 = cam.pk(c.x - 3, ty - 3.4 - (c.drop || 12), tz, mirror), s1 = cam.pk(c.x + 3, ty - 3.4 - (c.drop || 12), tz, mirror);
      ctx.beginPath(); ctx.moveTo(s0[0], s0[1]); ctx.lineTo(s1[0], s1[1]); ctx.stroke();
    }
    // lights: the red warning light on the apex, floodlights under the boom (glows only)
    const P = window.FX && window.FX.P;
    if (P) {
      ctx.save(); ctx.globalCompositeOperation = 'lighter';
      const ap = cam.pk(K.ap[0], K.ap[1] + 0.8, K.ap[2], mirror);
      const blink = 0.55 + 0.45 * Math.sin(t * 2.4 + c.x * 0.1);
      if (ap[2] > 1) { P.glow(ctx, ap[0], ap[1], Math.max(5, 2.4 * ap[3]), [1, 0.12, 0.08], 0.85 * blink * (1 - hk * 0.6), 0.25); }
      if (c.lights !== false) for (const u of [0.0, 0.35, 0.7]) {
        const z = G.rails[0] + (K.tip[0] - G.rails[0]) * u, y = K.yB + (K.tip[1] - K.yB) * u - 0.4;
        for (const sx of [-1, 1]) {
          const p = cam.pk(c.x + sx * 2.6, y, z, mirror);
          if (p[2] > 1) P.glow(ctx, p[0], p[1], Math.max(3, 1.4 * p[3]), [1, 0.86, 0.62], 0.6 * (1 - hk * 0.6), 0.25);
        }
      }
      ctx.restore();
    }
  }

  /* bollards along the coping */
  function drawBollard(ctx, cam, st, x, z) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const a = cam.pk(x, 0, z), b = cam.pk(x, 0.55, z);
    if (a[2] < 0.5) return;
    const r = 0.2 * a[3], rc = 0.3 * b[3];
    const body = css(st.shade('#2e2c30', 0.9)), rim = css(st.pal.rim);
    const Lt = st.lightAt(x, 0.4, z);
    SE.Paint.rim(ctx, (c) => {
      c.beginPath(); c.moveTo(a[0] - r, a[1]); c.lineTo(b[0] - r * 0.9, b[1] + 0.1 * b[3]); c.lineTo(b[0] - rc, b[1] + 0.02 * b[3]);
      c.ellipse(b[0], b[1], rc, rc * 0.32, 0, Math.PI, TAU); c.lineTo(b[0] + r * 0.9, b[1] + 0.1 * b[3]); c.lineTo(a[0] + r, a[1]);
      c.ellipse(a[0], a[1], r, r * 0.3, 0, 0, Math.PI); c.closePath();
    }, body, rim, Lt.lx * 1.4, -Lt.ly * 1.4, st.rimA * 0.8);
  }

  /* the default yard: blocks of two stacks with 3.2 m aisles between them, length along z */
  function defaultYard(seed) {
    const out = [], tiersA = [3, 2, 4, 3, 1, 3, 2, 4, 2, 3, 3, 1, 4, 2];
    const marksA = ['HALVOR', null, 'ORIEL', null, null, 'KESTREL', null, 'NORDA', null, null, 'ORIEL', null];
    let k = 0;
    for (const row of [{ z: 5.7, n: 7 }, { z: -6.8, n: 7 }]) {
      for (let b = 0; b < row.n; b++) {
        const cx = -16.4 + b * 8.2;
        for (const sx of [-1, 1]) {
          const i = k++;
          out.push({ x: cx + sx * 1.25, z: row.z, yaw: Math.PI / 2, tiers: tiersA[(i + seed) % tiersA.length], seed: 31 + i * 7 + seed,
            marks: marksA[(i * 5 + seed) % marksA.length], doors: row.z > 0 ? -1 : 1, wear: 0.35 + 0.5 * ((i * 37 + seed * 11) % 10) / 10, sort: 'far' });
        }
      }
    }
    return out;
  }

  LIB.registerSet('docks-night', {
    label: 'Docks at night',
    about: 'A container port at night in fog: stacks of containers, gantry cranes against the glowing cloud, the quay edge and black water with long sodium streaks, high masts with cones of lit fog, puddles that mirror everything.',
    deps: { props: ['container'] },
    params: { zq: 30, wd: 1.9, zFar: 520, rails: [28.4, 16.4], yardEdge: 12.2, wet: 0.75, haze: 0.0085, scatter: 0.014, seed: 2, bollards: 9,
      masts: [{ x: -22, z: 14.2 }, { x: 4.3, z: 16.2 }, { x: 39, z: 14.2 }, { x: 70, z: 14.2 }],
      cranes: [{ x: -30, col: '#7a3a2e' }, { x: 30, col: '#3a4e6a' }, { x: 74, col: '#7a3a2e', boom: 1 }, { x: 118, col: '#8a8476' }] },
    catalog: {
      set: {},
      establish: { x: -3.2, y: 1.85, z: 19.6, yaw: 1.76, F: 820, py: 380 },
      stage: { x: 4.3, z: 8.5, cam: { x: 4.05, y: 1.3, z: 1.0, yaw: 0.02, F: 900, py: 360 } },
      costumes: ['street'],
    },
    create(set, spec) {
      const G = { zq: set.zq, rails: set.rails };
      const masts = set.masts || [];
      const effects = window.FX ? masts.map((m, i) => mastFx(m, i)) : [];
      if (window.FX) for (const c of set.cranes || []) if (c.lights !== false) {
        const LC = window.FX.lin(c.floodCol || '#ffd49a', c.floodK || 1.1), p = [c.x, 26.5, set.zq + 2.5];
        effects.push({ kind: 'crane-flood', lights(t, C, out) { out.push({ p, c: LC, r: c.floodR || 15 }); } });
      }
      const yard = set.yard || defaultYard(set.seed | 0);
      const cranes = set.cranes || [];
      const bollX = [];
      if (set.bollards > 0) for (let x = -120; x <= 160; x += set.bollards) bollX.push(x + 2.3);
      const inst = {
        glsl: WORLD,
        ground: () => 0,
        effects,
        /* the yard's stacks join the scene's props (depth-sorted with the figures, mirrored in the puddles) */
        build(W) {
          for (const s of yard) W.props.push(LIB.makeProp(Object.assign({ prop: 'container' }, s)));
        },
        mid(add, st, cam, W, fi) {
          const t = st.sceneT;
          for (const c of cranes) add(c.x, (set.rails[0] + set.rails[1]) / 2 + 6, (ctx, mirror) => drawCrane(ctx, cam, st, mirror, c, G, t), true);
        },
        near(add, st, cam) {
          for (const x of bollX) add(x, set.zq - 0.3, (ctx) => drawBollard(ctx, cam, st, x, set.zq - 0.3), 1);
        },
        wind: () => [0.35, 0, 0.15],
        /* shadows fall toward the lens from the glow behind the action; faint on the wet concrete */
        shadow: { elev: 0.62, dir: [0, 0, -1], alpha: 0.24, blur: 2.2, contactAlpha: 0.6, contactBlur: 1.6, color: '#06050a' },
        light(camera, info) {
          const pal = info.grade ? info.grade(Object.assign({}, PALC)) : PALC;
          const sceneT = info.sceneT;
          const fx = Math.sin(camera.yaw), fz = Math.cos(camera.yaw), rx = Math.cos(camera.yaw), rz = -Math.sin(camera.yaw);
          const kd = [fx + rx * 0.18, 0.5, fz + rz * 0.18], kl = Math.hypot(kd[0], kd[1], kd[2]);
          const sunDir = [kd[0] / kl, kd[1] / kl, kd[2] / kl];
          const sc = camera.toCam(camera.x + sunDir[0] * 1e4, camera.y + sunDir[1] * 1e4, camera.z + sunDir[2] * 1e4);
          const sunXY = [camera.px + camera.F * sc[0] / sc[2], camera.py - camera.F * (sc[1] - camera.y) / sc[2]];
          { const l = Math.hypot(sunDir[0], sunDir[2]) || 1; inst.shadow.dir = [-sunDir[0] / l, 0, -sunDir[2] / l]; }
          const amb = SE.toLin(pal.amb), veil = pal.veil;
          const st = { pal, elev: 0.5, sunVis: 0, sunK: 0.3, sunXY, sunDir, sceneT, shot: info.shot, filmT: info.t, rimA: 0.78, shaderTime: sceneT,
            windAt: (x, z, tt) => 0.3 + 0.1 * Math.sin(tt * 0.7 + x * 0.12) + 0.1 * (SE.noise1(tt * 0.4 + x * 0.05) - 0.5) };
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
            uDSkyTop: lin(pal.skyTop), uDSkyLow: lin(pal.skyLow), uDGlow: lin(pal.glowC), uDCloud: lin(pal.cloudL),
            uDConc: lin(pal.conc), uDConc2: lin(pal.conc2), uDPaint: lin(pal.paint), uDRail: lin(pal.rail), uDWater: lin(pal.water),
            uDAmbG: lin(pal.ambG), uDHaze: lin(pal.haze), uDShore: lin(pal.shore, 1.6),
            uDGeo: [set.zq, set.wd, set.zFar, set.wet], uDFog: [set.haze, set.seed, set.scatter, 0], uDRails: [set.rails[0], set.rails[1], set.yardEdge, 0],
            uBloomThresh: 0.85, uRayLen: 0.5, uRayDecay: 0.95, uRayCol: [0, 0, 0],
            uExposure: 1.0, uBloomK: 0.55, uSat: 1.02, uVignette: 0.44, uFlare: 0, uFlareCol: [0, 0, 0],
            uShadowTint: [0.88, 0.9, 1.12], uHighTint: [1.05, 1.0, 0.94],
          };
          return st;
        },
      };
      return inst;
    },
  });
})();
