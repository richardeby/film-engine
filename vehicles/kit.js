/* ============================================================================
   VEHICLES KIT (VK): painted 3D vehicles for the engine (v2)
   ----------------------------------------------------------------------------
   A vehicle is a list of PARTS: small 3D meshes (boxes, extruded side profiles,
   cylinders, lofts, rods) built once in the vehicle's local frame
       f forward, u up, r right (metres; u = 0 is the ground under the wheels at rest)
   Each part hangs on a named FRAME (body, wheel0, rotor ...) that the module
   computes per frame from the motion state. Painting follows the figures:
   every visible part is a flat gouache mass (each face lit by ambient, sky and
   sun), then the rim-lit crescent on its silhouette, parts sorted back to front
   by camera depth. Cast shadows, contact shadows and particles (dust, exhaust,
   spray) use the engine's own light state, so vehicles sit in the same light as
   the figures and the beach. Everything is a pure function of the scene frame.
   ========================================================================== */
(function (SE) {
  'use strict';
  const { clamp, lerp, smooth, mix, css } = SE;
  const TAU = Math.PI * 2;
  const VK = {};

  /* ---------------- vectors and frames ---------------- */
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const madd = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = (a) => Math.hypot(a[0], a[1], a[2]);
  const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  VK.V = { add, sub, mul, madd, dot, cross, len, norm };
  /* frame {o, F, U, R}: local [f, u, r] -> o + F f + U u + R r */
  const ap = (fr, p) => [fr.o[0] + fr.F[0] * p[0] + fr.U[0] * p[1] + fr.R[0] * p[2], fr.o[1] + fr.F[1] * p[0] + fr.U[1] * p[1] + fr.R[1] * p[2], fr.o[2] + fr.F[2] * p[0] + fr.U[2] * p[1] + fr.R[2] * p[2]];
  const ad = (fr, d) => [fr.F[0] * d[0] + fr.U[0] * d[1] + fr.R[0] * d[2], fr.F[1] * d[0] + fr.U[1] * d[1] + fr.R[1] * d[2], fr.F[2] * d[0] + fr.U[2] * d[1] + fr.R[2] * d[2]];
  VK.ap = ap; VK.ad = ad;
  VK.ID = () => ({ o: [0, 0, 0], F: [1, 0, 0], U: [0, 1, 0], R: [0, 0, 1] });
  VK.compose = (P, C) => ({ o: ap(P, C.o), F: ad(P, C.F), U: ad(P, C.U), R: ad(P, C.R) });
  /* turn a frame about one of its own axes. 'R': U toward F (a wheel rolling forward);
     'U': F toward -R (steer / yaw left); 'F': U toward R (roll, right side down) */
  VK.rot = function (fr, ax, a) {
    if (!a) return fr;
    const c = Math.cos(a), s = Math.sin(a);
    if (ax === 'R') return { o: fr.o, F: sub(mul(fr.F, c), mul(fr.U, s)), U: add(mul(fr.U, c), mul(fr.F, s)), R: fr.R };
    if (ax === 'U') return { o: fr.o, F: sub(mul(fr.F, c), mul(fr.R, s)), U: fr.U, R: add(mul(fr.R, c), mul(fr.F, s)) };
    return { o: fr.o, F: fr.F, U: add(mul(fr.U, c), mul(fr.R, s)), R: sub(mul(fr.R, c), mul(fr.U, s)) };
  };
  /* heading th as in the figures (F = [cos th, 0, sin th]); pitch > 0 nose up; roll > 0 right side down */
  VK.pose = function (o, th, pitch, roll) {
    let fr = { o: o.slice(), F: [Math.cos(th), 0, Math.sin(th)], U: [0, 1, 0], R: [Math.sin(th), 0, -Math.cos(th)] };
    fr = VK.rot(fr, 'R', -(pitch || 0));
    return VK.rot(fr, 'F', roll || 0);
  };
  VK.at = (fr, o) => ({ o: ap(fr, o), F: fr.F, U: fr.U, R: fr.R });   // same axes, moved to local point o

  /* ---------------- parts and primitives (local coordinates) ---------------- */
  /* part options: on (frame name), col (albedo), rimK, sky (top light), veil (bottom dark), bias (depth),
     detail(ctx, Q, D) painted after the part, hide(S), noShadow */
  VK.part = (name, o) => Object.assign({ name, f: [], on: 'body', col: '#808080', rimK: 1, sky: 0.14, veil: 0.22, bias: 0, k: 1 }, o || {});
  function newell(p) {
    let nx = 0, ny = 0, nz = 0;
    for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1]); }
    return norm([nx, ny, nz]);
  }
  const cen = (p) => { const c = [0, 0, 0]; for (const q of p) { c[0] += q[0]; c[1] += q[1]; c[2] += q[2]; } return mul(c, 1 / p.length); };
  VK.cen = cen;
  /* a face: points [[f,u,r]...]; its normal points away from `inside` (or along `out`) */
  VK.face = function (P, pts, inside, o) {
    let n = newell(pts);
    const c = cen(pts);
    const out = o && o.out ? o.out : inside ? sub(c, inside) : null;
    if (out && dot(n, out) < 0) n = mul(n, -1);
    const F = Object.assign({ p: pts, n }, o || {});
    delete F.out;
    P.f.push(F);
    return F;
  };
  /* box centred at c, sizes L (f), H (u), W (r). Options: tf/tw top length/width scale, ts top shift in f,
     faces: per-face options by name {top, bottom, front, back, left, right} */
  VK.box = function (P, c, L, H, W, o) {
    o = o || {};
    const l = L / 2, h = H / 2, w = W / 2, tl = l * (o.tf || 1), tw = w * (o.tw || 1), ts = o.ts || 0, bl = l * (o.bf || 1);
    const b = [[-bl, -h, -w], [bl, -h, -w], [bl, -h, w], [-bl, -h, w]].map((q) => add(c, q));
    const t = [[-tl + ts, h, -tw], [tl + ts, h, -tw], [tl + ts, h, tw], [-tl + ts, h, tw]].map((q) => add(c, q));
    const fo = o.faces || {};
    const mk = (nm, pts, out) => { if (fo[nm] === false) return; VK.face(P, pts, c, Object.assign({ out, tag: nm }, fo[nm] || {})); };
    mk('bottom', [b[0], b[1], b[2], b[3]], [0, -1, 0]);
    mk('top', [t[0], t[1], t[2], t[3]], [0, 1, 0]);
    mk('front', [b[1], b[2], t[2], t[1]], [1, 0, 0]);
    mk('back', [b[0], b[3], t[3], t[0]], [-1, 0, 0]);
    mk('right', [b[2], b[3], t[3], t[2]], [0, 0, 1]);
    mk('left', [b[0], b[1], t[1], t[0]], [0, 0, -1]);
    return P;
  };
  /* a side profile [[f,u]...] extruded across r0..r1 (a slab). inset(f,u) pulls the caps in (tumblehome) */
  VK.slab = function (P, prof, r0, r1, o) {
    o = o || {};
    let A = 0; for (let i = 0; i < prof.length; i++) { const a = prof[i], b = prof[(i + 1) % prof.length]; A += a[0] * b[1] - b[0] * a[1]; }
    const ccw = A > 0;
    const ins = o.inset || (() => 0);
    const L = prof.map((q) => [q[0], q[1], r0 + ins(q[0], q[1])]), R = prof.map((q) => [q[0], q[1], r1 - ins(q[0], q[1])]);
    if (o.caps !== false) {
      if (o.cap0 !== false) VK.face(P, L, null, Object.assign({ out: [0, 0, -1], tag: 'cap0' }, o.capOpt || {}));
      if (o.cap1 !== false) VK.face(P, R, null, Object.assign({ out: [0, 0, 1], tag: 'cap1' }, o.capOpt || {}));
    }
    for (let i = 0; i < prof.length; i++) {
      const j = (i + 1) % prof.length, a = prof[i], b = prof[j];
      const df = b[0] - a[0], du = b[1] - a[1];
      const out = ccw ? [du, -df, 0] : [-du, df, 0];
      const fo = o.edge ? o.edge(i, a, b, out) : null;
      if (fo === false) continue;
      VK.face(P, [L[i], L[j], R[j], R[i]], null, Object.assign({ out, tag: 'edge' + i }, fo || {}));
    }
    return P;
  };
  /* a planform [[f,r]...] (wings, decks, plates) extruded from u0 to u1; thick(f,r) may thin the edges */
  VK.plate = function (P, plan, u0, u1, o) {
    o = o || {};
    let A = 0; for (let i = 0; i < plan.length; i++) { const a = plan[i], b = plan[(i + 1) % plan.length]; A += a[0] * b[1] - b[0] * a[1]; }
    const ccw = A > 0;
    const dz = o.dihedral || 0;   // rise of the tip per metre of span
    const B = plan.map((q) => [q[0], u0 + Math.abs(q[1]) * dz, q[1]]), T = plan.map((q) => [q[0], u1 + Math.abs(q[1]) * dz, q[1]]);
    VK.face(P, B, null, Object.assign({ out: [0, -1, 0], tag: 'bottom' }, o.bottom || {}));
    VK.face(P, T, null, Object.assign({ out: [0, 1, 0], tag: 'top' }, o.top || {}));
    for (let i = 0; i < plan.length; i++) {
      const j = (i + 1) % plan.length, a = plan[i], b = plan[j];
      const df = b[0] - a[0], dr = b[1] - a[1];
      const out = ccw ? [dr, 0, -df] : [-dr, 0, df];
      VK.face(P, [B[i], B[j], T[j], T[i]], null, { out, tag: 'edge' + i });
    }
    return P;
  };
  /* cylinder: centre c, axis 'f' | 'u' | 'r', radius (or [r0, r1]), half length, n sides */
  VK.cyl = function (P, c, axis, rad, half, n, o) {
    o = o || {};
    const r0 = Array.isArray(rad) ? rad[0] : rad, r1 = Array.isArray(rad) ? rad[1] : rad;
    const pt = (a, h, r) => {
      const x = Math.cos(a) * r, y = Math.sin(a) * r;
      if (axis === 'f') return add(c, [h, x, y]);
      if (axis === 'u') return add(c, [x, h, y]);
      return add(c, [x, y, h]);
    };
    const A = [], B = [];
    for (let i = 0; i < n; i++) { const a = (i + (o.phase || 0)) / n * TAU; A.push(pt(a, -half, r0)); B.push(pt(a, half, r1)); }
    if (o.caps !== false) {
      const ax = axis === 'f' ? [1, 0, 0] : axis === 'u' ? [0, 1, 0] : [0, 0, 1];
      if (o.cap0 !== false) VK.face(P, A.slice(), null, Object.assign({ out: mul(ax, -1), tag: 'cap0' }, o.capOpt0 || o.capOpt || {}));
      if (o.cap1 !== false) VK.face(P, B.slice(), null, Object.assign({ out: ax, tag: 'cap1' }, o.capOpt1 || o.capOpt || {}));
    }
    if (o.sides !== false) for (let i = 0; i < n; i++) { const j = (i + 1) % n; VK.face(P, [A[i], A[j], B[j], B[i]], c, Object.assign({ tag: 'side' }, o.sideOpt || {})); }
    return P;
  };
  /* elliptical ring of m points at f, centred (cu, cr), radii (ru, rr); squ > 1 squares it off (superellipse) */
  VK.ring = function (f, cu, cr, ru, rr, m, squ, flatBottom) {
    const out = [];
    for (let i = 0; i < m; i++) {
      const a = i / m * TAU; let s = Math.sin(a), c = Math.cos(a);
      if (squ && squ !== 2) { s = Math.sign(s) * Math.pow(Math.abs(s), 2 / squ); c = Math.sign(c) * Math.pow(Math.abs(c), 2 / squ); }
      let u = cu + ru * s;
      if (flatBottom !== undefined) u = Math.max(u, flatBottom);
      out.push([f, u, cr + rr * c]);
    }
    return out;
  };
  /* loft through rings (same point count); caps at the ends unless cap0/cap1 false; two-sided option */
  VK.loft = function (P, rings, o) {
    o = o || {};
    const m = rings[0].length;
    for (let k = 0; k < rings.length - 1; k++) {
      const A = rings[k], B = rings[k + 1], mid = cen(A.concat(B));
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % m;
        const fo = o.quad ? o.quad(k, i) : null;
        if (fo === false) continue;
        VK.face(P, [A[i], A[j], B[j], B[i]], mid, Object.assign({ tag: 'skin' }, fo || {}));
      }
    }
    if (o.cap0 !== false) VK.face(P, rings[0].slice(), cen(rings[1]), Object.assign({ tag: 'cap0' }, o.capOpt0 || {}));
    if (o.cap1 !== false) VK.face(P, rings[rings.length - 1].slice(), cen(rings[rings.length - 2]), Object.assign({ tag: 'cap1' }, o.capOpt1 || {}));
    return P;
  };
  /* a grid of points (rows x cols of [f,u,r]) -> quads with their own normals (cloth, sails, flags) */
  VK.gridFaces = function (G, opt) {
    const out = [];
    for (let i = 0; i < G.length - 1; i++) for (let j = 0; j < G[i].length - 1; j++) {
      const p = [G[i][j], G[i][j + 1], G[i + 1][j + 1], G[i + 1][j]];
      out.push(Object.assign({ p, n: newell(p), two: true, gi: i, gj: j }, opt || {}));
    }
    return out;
  };
  /* a rod (bar, mast, antenna, rope): a polyline with widths (m), painted as a ribbon */
  VK.rod = (name, pts, w, o) => Object.assign(VK.part(name, o), { kind: 'rod', pts, w: Array.isArray(w) ? w : pts ? pts.map(() => w) : [w, w, w, w, w, w, w, w] });

  /* ---------------- a road wheel: tyre + hub disc with lug nuts (smear to a ring at speed) ---------------- */
  /* adds two parts on frame 'wheel<i>'; side = +1 for a right-side wheel (hub faces +r) */
  VK.wheel = function (parts, i, o) {
    o = Object.assign({ R: 0.33, half: 0.1, tyre: '#26232a', hub: '#9a9a9a', hubR: 0.6, hubK: 0.9, lugs: 5, side: 1, n: 20 }, o);
    const t = VK.part('tyre' + i, { on: 'wheel' + i, col: o.tyre, rimK: 0.55, sky: 0.08, veil: 0.12, depthAt: [0, 0, 0] });
    VK.cyl(t, [0, 0, 0], 'r', o.R, o.half, o.n, { capOpt: { col: '#1e1c22' } });
    parts.push(t);
    const out = o.side;
    const hr = o.R * o.hubR;
    const hub = VK.part('hub' + i, {
      on: 'wheel' + i, col: o.hub, k: o.hubK, rimK: 0.3, sky: 0.08, veil: 0.1, bias: -0.002, metal: !!o.metal, depthAt: [0, 0, o.side * (o.half + 0.01)],
      detail(ctx, Q, D) {
        const w = Math.abs(D.o.S.v || 0) / o.R, blur = smooth(5, 14, w), k = D.k;
        const z = out * (o.half + 0.012);
        if (o.lugs) {
          ctx.fillStyle = css(D.st.shade('#141414', 1), 0.85 * (1 - blur));
          for (let j = 0; j < o.lugs; j++) { const a = j / o.lugs * TAU; const q = Q(Math.cos(a) * hr * 0.55, Math.sin(a) * hr * 0.55, z); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(0.6, 0.016 * k), 0, TAU); ctx.fill(); }
        }
        if (o.spokes) {
          ctx.strokeStyle = css(D.st.shade('#141414', 1), 0.6 * (1 - blur)); ctx.lineWidth = Math.max(0.6, 0.02 * k);
          for (let j = 0; j < o.spokes; j++) { const a = j / o.spokes * TAU; const p0 = Q(Math.cos(a) * hr * 0.25, Math.sin(a) * hr * 0.25, z), p1 = Q(Math.cos(a) * hr * 0.92, Math.sin(a) * hr * 0.92, z); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }
        }
        if (blur > 0.01) {
          const ring = []; for (let j = 0; j < 20; j++) { const a = j / 20 * TAU; ring.push(Q(Math.cos(a) * hr * 0.55, Math.sin(a) * hr * 0.55, z)); }
          ctx.strokeStyle = css(D.st.shade('#141414', 1), 0.4 * blur); ctx.lineWidth = Math.max(0.7, 0.03 * k);
          ctx.beginPath(); tracePoly(ctx, ring); ctx.stroke();
        }
        const c = Q(0, 0, z); const ring2 = []; for (let j = 0; j < 12; j++) { const a = j / 12 * TAU; ring2.push(Q(Math.cos(a) * hr * 0.22, Math.sin(a) * hr * 0.22, z)); }
        ctx.fillStyle = css(D.st.shade(o.hub, 0.55), 0.9); ctx.beginPath(); tracePoly(ctx, ring2); ctx.fill();
      },
    });
    VK.cyl(hub, [0, 0, out * 0.01], 'r', hr, o.half, 16, { cap0: out < 0, cap1: out > 0, sides: false });
    parts.push(hub);
  };
  /* wheel frames for a wheeled sim state: root frame, wheels [{f, r, R, steer}] -> frames wheel0.. */
  VK.wheelFrames = function (F, root, S, wheels) {
    wheels.forEach((wh, i) => {
      const c = ap(root, [wh.f, 0, wh.r]); c[1] = S.gy[i] + wh.R;
      let fr = { o: c, F: root.F, U: root.U, R: root.R };
      if (wh.steer) fr = VK.rot(fr, 'U', S.steer * (wh.steer === -1 ? -1 : 1));
      F['wheel' + i] = VK.rot(fr, 'R', S.spin[i]);
    });
    return F;
  };

  /* ---------------- a seated figure (the engine's own rig) on a vehicle's attachment points ---------------- */
  /* o: { on, seat:[f,u,r], feet:[[f,u,r] L, R], grips:[[f,u,r] L, R] | null, lean (torso pitch), bend, nod, turn,
          body:{height, bulk}, look:{...}, bias, kneeOut }   ->  a custom part drawn with FIG.draw */
  VK.rider = function (name, o) {
    const B = FIG.body(o.body || { height: 1.74, bulk: 1.05 });
    const look = Object.assign({ top: '#3c3a36', legs: '#2c2a30', feet: '#1a181c', skin: '#7a5038', hair: '#141012', hairStyle: 'hood', hood: '#2a2a2e', sleeves: 'long' }, o.look || {});
    const skel = (fr, S) => {
      const seat = ap(fr, o.seat);
      const th = Math.atan2(fr.F[2], fr.F[0]);
      const R0 = [Math.sin(th), 0, -Math.cos(th)];
      const roll = Math.asin(clamp(dot(fr.U, R0), -1, 1)), pitch = Math.asin(clamp(fr.F[1], -1, 1));
      const P = FIG.rest(B);
      Object.assign(P, { x: seat[0], z: seat[2], gy: seat[1], ph: 0.075 * B.H / 1.72, th, pf: 0, ps: 0, pitch: (o.lean || 0) - pitch * 0.5, roll, bend: o.bend || 0.1, nod: o.nod || 0, turn: o.turn || 0, side: o.side || 0 });
      if (o.pose) o.pose(P, S);
      if (o.grips) {
        P.lIK = 1; P.rIK = 1; P.lT = ap(fr, o.grips[0]); P.rT = ap(fr, o.grips[1]);
        P.lHint = norm(add(mul(fr.R, -0.8), [0, -0.5, 0])); P.rHint = norm(add(mul(fr.R, 0.8), [0, -0.5, 0]));
      } else { P.lFlex = 0.5; P.rFlex = 0.5; P.lElb = 1.2; P.rElb = 1.2; }
      const feet = (o.feetFn && S ? o.feetFn(S) : o.feet).map((q, i) => {
        const w = ap(fr, q);
        return { ankle: [w[0], w[1] + B.ankleH, w[2]], th, pitch: 0, planted: false, kneeHint: add(mul(fr.U, 0.9), mul(fr.R, (i ? 1 : -1) * (o.kneeOut || 0.15))) };
      });
      return FIG.skeleton(B, P, feet);
    };
    return VK.part(name, {
      kind: 'custom', on: o.on || 'body', depthAt: o.seat, bias: o.bias || 0, B, look,
      skel,
      draw(ctx, cam, st, mirror, fr, oo) {
        const S = skel(fr, oo.S);
        const Lf = { shade: st.shade, rim: st.pal.rim, rimA: st.rimA * (1 - (oo.L && oo.L.night ? oo.L.night * 0.6 : 0)), sunXY: st.sunXY, upper: st.pal.upper };
        FIG.draw(ctx, cam, S, look, B, Lf, mirror, []);
        const h = cam.pk(S.head[0], S.head[1], S.head[2], mirror), p = cam.pk(S.legs[0].ankle[0], S.legs[0].ankle[1], S.legs[0].ankle[2], mirror);
        return [Math.min(h[0], p[0]) - 20, h[1] - 20, Math.max(h[0], p[0]) + 20, p[1]];
      },
      castShadow(ctx, cam, sd, tanE, fr, oo, ground) { FIG.drawShadow(ctx, cam, skel(fr, oo.S), B, sd, tanE, ground); },
    });
  };

  /* ---------------- light ---------------- */
  const linCache = new Map();
  const toLin = (c) => { const key = typeof c === 'string' ? c : c.join(','); let v = linCache.get(key); if (!v) { v = SE.toLin(c); linCache.set(key, v); } return v; };
  VK.toLin = toLin;
  /* the palette keys the kit reads, with fallbacks for a set whose palette lacks some of them (the
     vehicles were written on the shore set, which has them all; the same palette object comes back
     when nothing is missing, so such sets are unchanged) */
  const PAL_KEYS = ['amb', 'upper', 'low', 'sunG', 'rim', 'veil', 'glow', 'horizon', 'horizonSun', 'smokeSun'];
  VK.palOf = function (pal) {
    pal = pal || {};
    if (PAL_KEYS.every((k) => pal[k])) return pal;
    const o = Object.assign({}, pal);
    o.upper = o.upper || o.horizon || o.low || [0.42, 0.44, 0.52];
    o.horizon = o.horizon || o.low || o.mist || o.upper;
    o.low = o.low || o.horizon;
    o.horizonSun = o.horizonSun || o.lowSun || o.horizon;
    o.rim = o.rim || o.sun || [1, 0.82, 0.62];
    o.sunG = o.sunG || o.sun || o.rim;
    o.veil = o.veil || SE.mix(o.upper, [0, 0, 0], 0.5);
    o.amb = o.amb || SE.mix(o.upper, o.veil, 0.5);
    o.glow = o.glow || o.rim;
    o.smokeSun = o.smokeSun || o.rim;
    return o;
  };
  /* per frame light context, from the engine's light state */
  VK.light = function (st, cam, o) {
    o = o || {};
    const pal = VK.palOf(st.pal);
    const L = {
      st, cam, amb: SE.toLin(pal.amb), up: SE.toLin(pal.upper), low: SE.toLin(pal.low), sunG: SE.toLin(pal.sunG), rim: css(pal.rim), rimRGB: pal.rim,
      veil: pal.veil, sd: st.sunDir, sunK: st.sunK, upperCss: pal.upper, glow: pal.glow,
      night: o.night || 0, pal,
    };
    /* albedo (hex or rgb), world normal, brightness k -> sRGB triple */
    L.col = function (alb, n, k, x, z) {
      const a = toLin(alb);
      const ny = n[1], up = Math.max(ny, 0), dn = Math.max(-ny, 0);
      const sdot = Math.max(0, n[0] * L.sd[0] + n[1] * L.sd[1] + n[2] * L.sd[2]);
      k = k === undefined ? 1 : k;
      const c = [0, 0, 0];
      for (let i = 0; i < 3; i++) c[i] = a[i] * k * (L.amb[i] * 1.3 * (1 - 0.38 * dn) + L.up[i] * 0.62 * up + L.sunG[i] * L.sunK * 1.5 * sdot);
      let s = mix(SE.toSRGB(c), L.veil, 0.10);
      if (x !== undefined) { const hz = st.hazeK(x, z); if (hz > 0.002) s = mix(s, st.hazeColXZ(x, z), hz); }
      return s;
    };
    /* polished metal (chrome, bright trim): mostly the sky it faces */
    L.metal = function (alb, n, k, x, z) {
      const up = clamp(n[1] * 1.4 + 0.45, 0, 1);
      const sky = mix(mix(pal.horizon, pal.low, 0.5), pal.upper, up);
      return mix(L.col(alb, n, (k || 1) * 0.8, x, z), sky, 0.55);
    };
    /* glass: dark interior, reflecting the sky band it faces */
    L.glass = function (n, tint, x, z) {
      const up = clamp(n[1] * 1.6 + 0.25, 0, 1);
      const sky = mix(pal.low, pal.upper, up);
      const base = st.shade(tint || '#20222e', 0.9);
      let s = mix(base, sky, 0.22 + 0.36 * up);
      if (x !== undefined) { const hz = st.hazeK(x, z); if (hz > 0.002) s = mix(s, st.hazeColXZ(x, z), hz); }
      return s;
    };
    return L;
  };

  /* ---------------- projection helpers ---------------- */
  function clipY(poly, y0) {   // keep the part of a world polygon above y = y0
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      const ia = a[1] >= y0, ib = b[1] >= y0;
      if (ia) out.push(a);
      if (ia !== ib) { const t = (y0 - a[1]) / (b[1] - a[1]); out.push([a[0] + (b[0] - a[0]) * t, y0, a[2] + (b[2] - a[2]) * t]); }
    }
    return out;
  }
  VK.clipY = clipY;
  function area2(p) { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; }
  function tracePoly(c, q) { if (area2(q) > 0) q = q.slice().reverse(); c.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) c.lineTo(q[i][0], q[i][1]); c.closePath(); }
  VK.tracePoly = tracePoly;

  /* ---------------- painting ---------------- */
  /* parts: list; frames: {name: world frame}; o: {clipY, light (L), haze:[x,z], dirt, wear, lightsOn, S (state), mirror}
     returns the screen bbox of everything painted */
  VK.paint = function (ctx, cam, st, mirror, parts, frames, o) {
    const L = o.L;
    const camPos = [cam.x, mirror ? -cam.y : cam.y, cam.z];
    const items = [];
    const bb = [1e9, 1e9, -1e9, -1e9];
    const hx = o.haze ? o.haze[0] : undefined, hz = o.haze ? o.haze[1] : undefined;
    for (const P of parts) {
      if (P.hide && P.hide(o.S, o)) continue;
      const fr = frames[P.on]; if (!fr) continue;
      if (P.kind === 'custom') {   // drawn by its own function, sorted at P.depthAt (local point)
        const q = ap(fr, P.depthAt || [0, 0, 0]); const d = cam.toCam(q[0], q[1], q[2])[2];
        if (d < 0.3) continue;
        items.push({ P, custom: true, fr, d: d + (typeof P.bias === 'function' ? P.bias(cam, fr, mirror) : P.bias) });
        continue;
      }
      if (P.kind === 'rod') {
        const w = (P.ptsFn ? P.ptsFn(o.S, o) : P.pts).map((q) => ap(fr, q));
        if (o.clipY !== undefined && w.every((q) => q[1] < o.clipY)) continue;
        const sp = w.map((q) => cam.pk(q[0], q[1], q[2], mirror));
        if (sp.some((q) => q[2] < 0.2)) continue;
        const d = sp.reduce((s, q) => s + q[2], 0) / sp.length;
        items.push({ P, rod: true, sp, w: P.wFn ? P.wFn(o.S, o) : P.w, d: d + (typeof P.bias === 'function' ? P.bias(cam, fr, mirror) : P.bias), wc: cen(w) });
        continue;
      }
      const faces = [];
      let bad = false;
      for (const F of (P.facesFn ? P.facesFn(o.S, o) : P.f)) {
        if (F.hide && F.hide(o.S, o)) continue;
        let w = F.p.map((q) => ap(fr, q));
        if (o.clipY !== undefined && !P.noClip) { w = clipY(w, o.clipY); if (w.length < 3) continue; }
        let n = ad(fr, F.n);
        const c = cen(w);
        const facing = dot(n, sub(camPos, c));
        if (facing <= 0) { if (!F.two && !P.two) continue; n = mul(n, -1); }
        const sp = w.map((q) => cam.pk(q[0], q[1], q[2], mirror));
        if (sp.some((q) => q[2] < 0.2)) { bad = true; break; }
        let d = 0; for (const q of sp) d += q[2]; d /= sp.length;
        faces.push({ F, sp, n, d, wc: c });
      }
      if (bad || !faces.length) continue;
      let d = 0; for (const f of faces) d += f.d; d /= faces.length;
      if (P.depthAt) { const q = ap(fr, P.depthAt); d = cam.toCam(q[0], q[1], q[2])[2]; }
      items.push({ P, faces, d: d + (typeof P.bias === 'function' ? P.bias(cam, fr, mirror) : P.bias) });
    }
    items.sort((a, b) => b.d - a.d);
    for (const it of items) {
      let r;
      if (it.custom) { ctx.save(); r = it.P.draw(ctx, cam, st, mirror, it.fr, o, L); ctx.restore(); }
      else r = it.rod ? paintRod(ctx, cam, st, mirror, it, L, o, hx, hz) : paintPart(ctx, cam, st, mirror, it, L, o, hx, hz, frames);
      if (r) { bb[0] = Math.min(bb[0], r[0]); bb[1] = Math.min(bb[1], r[1]); bb[2] = Math.max(bb[2], r[2]); bb[3] = Math.max(bb[3], r[3]); }
    }
    return bb;
  };

  function rimParams(cam, st, mirror, sx, sy, k, sizePx, rimK, L) {
    let lx = st.sunXY[0] - sx, ly = st.sunXY[1] - sy;
    if (mirror) ly = -(st.sunXY[1] - (2 * cam.py - sy));
    const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
    const rw = clamp(0.022 * k, 0.8, 3.2);
    const prox = 0.65 + 0.35 * Math.exp(-ll / 700);
    const ra = clamp(st.rimA * prox * rimK * (1 - (L.night || 0) * 0.8), 0, 1) * lerp(0.45, 1, smooth(30, 220, sizePx));
    return { ox: lx * rw, oy: ly * rw, ra };
  }

  function paintPart(ctx, cam, st, mirror, it, L, o, hx, hz, frames) {
    const { P, faces } = it;
    faces.sort((a, b) => b.d - a.d);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, kk = 0;
    for (const f of faces) {
      for (const q of f.sp) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; kk = Math.max(kk, q[3]); }
      const F = f.F;
      let c;
      const em = F.emit && o.lightsOn ? (typeof F.emit === 'function' ? F.emit(o.S, o) : F.emit) : null;
      if (em) c = em;
      else if (F.glass) c = L.glass(f.n, F.tint, hx, hz);
      else if (F.metal || P.metal) c = L.metal(F.col || P.col, f.n, (F.k || 1) * (P.k || 1), hx, hz);
      else c = L.col(F.col || P.col, f.n, (F.k || 1) * (P.k || 1), hx, hz);
      if (F.wash) c = mix(c, F.wash[0], F.wash[1]);
      if (P.translucent) {   // canvas lit from behind glows: the sun on the far side of the face from the camera
        const back = -(f.n[0] * L.sd[0] + f.n[1] * L.sd[1] + f.n[2] * L.sd[2]);
        if (back > 0) c = mix(c, mix(L.pal.smokeSun, L.pal.rim, 0.5), clamp(back * P.translucent * L.sunK, 0, 0.85));
      }
      f.css = css(c);
    }
    if (x1 - x0 < 0.3 && y1 - y0 < 0.3) return null;
    const path = (c) => { c.beginPath(); for (const f of faces) tracePoly(c, f.sp); };
    const fill = (c) => {
      c.lineJoin = 'round';
      for (const f of faces) {
        c.fillStyle = f.css; c.strokeStyle = f.css; c.lineWidth = P.seam === undefined ? 0.9 : P.seam;
        c.beginPath(); tracePoly(c, f.sp); c.fill(); if (c.lineWidth > 0) c.stroke();
      }
    };
    const size = Math.max(x1 - x0, y1 - y0);
    const rp = rimParams(cam, st, mirror, (x0 + x1) / 2, (y0 + y1) / 2, kk, size, P.rimK, L);
    ctx.save();
    path(ctx); ctx.clip();
    if (P.alpha !== undefined) ctx.globalAlpha = P.alpha;
    fill(ctx);
    ctx.globalAlpha = 1;
    if (rp.ra > 0.003 && P.alpha === undefined) {
      ctx.globalAlpha = rp.ra; ctx.fillStyle = L.rim; path(ctx); ctx.fill(); ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(-rp.ox, -rp.oy); fill(ctx); ctx.restore();
    }
    // sky light on the top, the ground veil at the bottom (as on the figures and rocks)
    const hgt = y1 - y0;
    if (P.sky > 0 && hgt > 2) {
      const g = ctx.createLinearGradient(0, y0, 0, y0 + hgt * 0.6);
      g.addColorStop(0, css(L.st.pal.upper, P.sky)); g.addColorStop(1, css(L.st.pal.upper, 0));
      ctx.fillStyle = g; ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, hgt + 4);
    }
    if (P.veil > 0 && hgt > 2) {
      const g = ctx.createLinearGradient(0, y0 + hgt * 0.35, 0, y1);
      g.addColorStop(0, css(L.veil, 0)); g.addColorStop(1, css(L.veil, P.veil));
      ctx.fillStyle = g; ctx.fillRect(x0 - 2, y0 - 2, x1 - x0 + 4, hgt + 4);
    }
    if (P.dirt && o.wear > 0) P.dirt(ctx, o, x0, y0, x1, y1);
    if (P.detail) {
      const fr = frames[P.on];
      const Q = (f, u, r) => { const w = ap(fr, [f, u, r]); return cam.pk(w[0], w[1], w[2], mirror); };
      P.detail(ctx, Q, { L, st, cam, mirror, o, fr, k: kk, faces, rp, x0, y0, x1, y1 });
    }
    ctx.restore();
    return [x0, y0, x1, y1];
  }

  function paintRod(ctx, cam, st, mirror, it, L, o, hx, hz) {
    const { P, sp } = it;
    const ws = sp.map((q, j) => Math.max(0.45, (it.w[j] !== undefined ? it.w[j] : it.w[it.w.length - 1]) * 0.5 * q[3]));
    let poly = FIG.ribbon(sp, ws, P.cap === undefined ? 1 : P.cap, P.cap === undefined ? 1 : P.cap);
    const c = css(L.col(P.col, [0, 0.25, -1], P.k || 1, hx, hz));
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const q of sp) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    if (P.alpha !== undefined) ctx.globalAlpha = P.alpha;
    const thin = Math.max(...ws) < 1.1;
    if (thin) {   // hairline: a plain stroke reads better than a ribbon
      ctx.strokeStyle = c; ctx.lineWidth = Math.max(0.6, ws[0] * 2); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(sp[0][0], sp[0][1]); for (let i = 1; i < sp.length; i++) ctx.lineTo(sp[i][0], sp[i][1]); ctx.stroke();
    } else {
      const rp = rimParams(cam, st, mirror, (x0 + x1) / 2, (y0 + y1) / 2, sp[0][3], Math.max(x1 - x0, y1 - y0), P.rimK, L);
      SE.Paint.rim(ctx, (cc) => { cc.beginPath(); tracePoly(cc, poly); }, c, L.rim, rp.ox, rp.oy, rp.ra);
    }
    ctx.globalAlpha = 1;
    return [x0, y0, x1, y1];
  }

  /* ---------------- shadows ---------------- */
  /* cast shadow: every part's points pushed down the sun direction onto the ground, hull per part */
  VK.castShadow = function (ctx, cam, sd, tanE, parts, frames, ground, o) {
    o = o || {};
    ctx.fillStyle = '#000';
    for (const P of parts) {
      if (P.noShadow || (P.hide && P.hide(o.S, o))) continue;
      const fr = frames[P.on]; if (!fr) continue;
      if (P.kind === 'custom') { if (P.castShadow) { ctx.save(); P.castShadow(ctx, cam, sd, tanE, fr, o, ground); ctx.restore(); ctx.fillStyle = '#000'; } continue; }
      const pts = [];
      const push = (q) => { const w = ap(fr, q); const gy = ground(w[0], w[2]); const h = Math.max(w[1] - gy, 0) / tanE; const s = cam.pk(w[0] + sd[0] * h, gy, w[2] + sd[2] * h, false); if (s[2] > 0.3) pts.push(s); };
      if (P.kind === 'rod') {
        const q = (P.ptsFn ? P.ptsFn(o.S, o) : P.pts).map((p) => { const w = ap(fr, p); const gy = ground(w[0], w[2]); const h = Math.max(w[1] - gy, 0) / tanE; return cam.pk(w[0] + sd[0] * h, gy, w[2] + sd[2] * h, false); });
        if (q.some((s) => s[2] < 0.3)) continue;
        ctx.strokeStyle = '#000'; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, P.w[0] * q[0][3] * 1.2);
        ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) ctx.lineTo(q[i][0], q[i][1]); ctx.stroke();
        continue;
      }
      for (const F of (P.facesFn ? P.facesFn(o.S, o) : P.f)) for (const q of F.p) push(q);
      if (pts.length < 3) continue;
      const h = FILM.hull(pts);
      ctx.beginPath(); ctx.moveTo(h[0][0], h[0][1]); for (const q of h) ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill();
    }
  };
  /* contact shadow: a soft dark footprint (world quad on the ground) */
  VK.footprint = function (ctx, cam, fr, f0, f1, r0, r1, ground, alpha, blurM) {
    const pts = [[f0, r0], [f1, r0], [f1, r1], [f0, r1]].map(([f, r]) => { const w = ap(fr, [f, 0, r]); return cam.pk(w[0], ground(w[0], w[2]), w[2], false); });
    if (pts.some((q) => q[2] < 0.3)) return;
    ctx.save();
    ctx.filter = `blur(${Math.max(1, (blurM || 0.25) * pts[0][3]).toFixed(1)}px)`;
    ctx.globalAlpha = alpha; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (const q of pts) ctx.lineTo(q[0], q[1]); ctx.closePath(); ctx.fill();
    ctx.restore();
  };
  VK.contactBlob = function (ctx, cam, w, ground, r, alpha) {
    const gy = ground(w[0], w[2]); const q = cam.pk(w[0], gy, w[2], false); if (q[2] < 0.3) return;
    ctx.globalAlpha = alpha; ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(q[0], q[1], r * q[3], Math.max(1, r * q[3] * 0.3), 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  };

  /* ---------------- particles (dust, exhaust, spray): stateless emitters ---------------- */
  /* o: { t, dt, life, seed, src(te) -> null | {p:[x,y,z], v:[vx,vy,vz], a (0..1)}, r0, grow, rise, drag,
          a0, col (hex), lit (hex: backlit colour), wind:[wx,wz], keep(p, age) -> bool (depth split), hard } */
  VK.puffs = function (ctx, cam, st, mirror, o) {
    const n1 = Math.floor(o.t / o.dt), n0 = Math.max(0, Math.ceil((o.t - o.life) / o.dt));
    const pal = VK.palOf(st.pal);   // fallbacks for smokeSun and veil (the same object when the set has them)
    for (let i = n0; i <= n1; i++) {
      const te = i * o.dt, age = o.t - te;
      if (age < 0 || age > o.life) continue;
      const S = o.src(te, i); if (!S || S.a <= 0.002) continue;
      const hsh = Math.sin(i * 91.7 + (o.seed || 0) * 13.1) * 43758.5; const rnd = hsh - Math.floor(hsh);
      const h2 = Math.sin(i * 47.3 + (o.seed || 0) * 7.7) * 24634.6; const rnd2 = h2 - Math.floor(h2);
      const dr = o.drag || 1.5, kd = (1 - Math.exp(-dr * age)) / dr;
      const wx = o.wind ? o.wind[0] : -0.3, wz = o.wind ? o.wind[1] : 0.05;
      const tx = (SE.noise2(te * 0.7 + (o.seed || 0), age * 0.6) - 0.5) * (o.turb || 0.5) * age;
      const tz = (SE.noise2(te * 0.5 + 9 + (o.seed || 0), age * 0.6) - 0.5) * (o.turb || 0.5) * age;
      const rise = (o.rise || 0) * age / (1 + age * (o.riseFall || 0.3));
      const p = [S.p[0] + S.v[0] * kd + wx * age + tx, S.p[1] + S.v[1] * kd + rise + (o.sink ? -o.sink * age * age : 0), S.p[2] + S.v[2] * kd + wz * age + tz];
      if (o.floor !== undefined) p[1] = Math.max(p[1], o.floor);
      if (o.keep && !o.keep(p, age)) continue;
      const q = cam.pk(p[0], p[1], p[2], mirror); if (q[2] < 0.3) continue;
      const rad = (o.r0 + o.grow * Math.sqrt(age) + (o.growLin || 0) * age) * q[3] * (0.75 + rnd * 0.5) * (S.size || 1);
      const a = o.a0 * S.a * smooth(0, o.fadeIn || 0.12, age) * Math.pow(1 - age / o.life, o.fadePow || 1.4);
      if (a < 0.003) continue;
      const dsun = Math.hypot(q[0] - st.sunXY[0], (mirror ? 2 * cam.py - q[1] : q[1]) - st.sunXY[1]);
      const glowK = clamp(Math.exp(-dsun / (o.glowR || 520)) * st.sunVis * 1.5, 0, 1);
      let col = mix(st.shade(o.col, o.k || 1.15), o.lit || pal.smokeSun, glowK * (o.glow === undefined ? 0.85 : o.glow));
      col = mix(col, st.hazeColXZ(p[0], p[2]), st.hazeK(p[0], p[2]) * 0.6);
      if (S.col) col = mix(col, S.col, S.colK || 0.5);
      const px = q[0] + (rnd2 - 0.5) * rad * 0.3, py = q[1];
      if (o.billow) {   // gouache billow: a shadowed body, then the lit cap toward the sun
        let lx = st.sunXY[0] - px, ly = st.sunXY[1] - py; const ll = Math.hypot(lx, ly) || 1; lx /= ll; ly /= ll;
        const shc = mix(st.shade(o.col, (o.k || 1.15) * 0.72), pal.veil, 0.25);
        SE.Paint.blob(ctx, px - lx * rad * 0.18, py - ly * rad * 0.18, rad * 1.02, shc, a * 0.9, o.hard || 0.62);
        SE.Paint.blob(ctx, px + lx * rad * 0.16, py + ly * rad * 0.16, rad * 0.8, col, a * (0.75 + 0.5 * glowK), o.hard || 0.62);
      } else SE.Paint.blob(ctx, px, py, rad, col, a, o.hard || 0.5);
    }
  };

  /* ---------------- motion: a path driven at a speed profile ---------------- */
  /* Catmull-Rom through [[x,z]...] sampled every `step` m -> [{x, z, s}] */
  VK.samplePath = function (pts, step) {
    const out = [{ x: pts[0][0], z: pts[0][1], s: 0 }];
    if (pts.length < 2) return out;
    const P = [pts[0]].concat(pts, [pts[pts.length - 1]]);
    for (let i = 1; i < P.length - 2; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1], d = P[i + 2];
      const seg = Math.hypot(c[0] - b[0], c[1] - b[1]);
      const n = Math.max(2, Math.ceil(seg / (step || 0.05)));
      for (let k = 1; k <= n; k++) {
        const u = k / n, u2 = u * u, u3 = u2 * u;
        const cr = (a0, a1, a2, a3) => 0.5 * ((2 * a1) + (-a0 + a2) * u + (2 * a0 - 5 * a1 + 4 * a2 - a3) * u2 + (-a0 + 3 * a1 - 3 * a2 + a3) * u3);
        const x = cr(a[0], b[0], c[0], d[0]), z = cr(a[1], b[1], c[1], d[1]);
        const L = out[out.length - 1];
        out.push({ x, z, s: L.s + Math.hypot(x - L.x, z - L.z) });
      }
    }
    return out;
  };
  VK.pathAt = function (path, s) {
    s = clamp(s, 0, path[path.length - 1].s);
    let lo = 0, hi = path.length - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (path[m].s <= s) lo = m; else hi = m; }
    const a = path[lo], b = path[hi], u = b.s > a.s ? (s - a.s) / (b.s - a.s) : 0;
    return [a.x + (b.x - a.x) * u, a.z + (b.z - a.z) * u];
  };
  /* legs: [{path:[[x,z]...], speed, accel, decel, stop:true, wait (s, after the leg), reverse}]; start {x, z, th}
     -> a motion function m(t) = {x, z, th, v, a, kappa, s, dir} sampled on a fixed 96 Hz grid */
  VK.drive = function (o, duration) {
    const DT = 1 / 96, N = Math.ceil((duration + 1) / DT);
    const legs = (o.legs || [{ path: o.path, speed: o.speed, accel: o.accel, decel: o.decel, stop: o.stop, t0: o.t0 }]).map((lg) => Object.assign({ speed: 6, accel: 2.5, decel: 4, stop: true, wait: 0 }, lg));
    let cur = [o.x, o.z];
    for (const lg of legs) { lg.pts = VK.samplePath([cur].concat(lg.path || []), 0.04); lg.L = lg.pts[lg.pts.length - 1].s; const e = lg.pts[lg.pts.length - 1]; cur = [e.x, e.z]; }
    const out = new Array(N + 1);
    let li = 0, s = 0, v = o.v0 || 0, waitLeft = 0, th = o.th !== undefined ? o.th : null;
    const t0 = o.t0 || 0;
    for (let i = 0; i <= N; i++) {
      const t = i * DT;
      const lg = legs[Math.min(li, legs.length - 1)];
      let a = 0;
      if (t < t0 && !(o.v0 > 0)) v = 0;
      else if (li >= legs.length) v = 0;
      else if (waitLeft > 0) { v = 0; waitLeft -= DT; if (waitLeft <= 0) { li++; s = 0; } }
      else {
        const rem = lg.L - s;
        let target = lg.speed;
        if (lg.stop && rem <= v * v / (2 * lg.decel) + 0.02) target = 0;
        if (lg.slow) for (const sl of lg.slow) if (s > sl[0] && s < sl[1]) target = Math.min(target, sl[2]);
        const dv = clamp(target - v, -lg.decel * DT, lg.accel * DT);
        a = dv / DT; v += dv;
        if (lg.stop && rem < 0.03 && v < 0.35) { v = 0; a = 0; s = lg.L; }
        s = Math.min(s + Math.max(v, 0) * DT, lg.L);
        if (s >= lg.L - 1e-4) {
          if (lg.stop) v = 0;
          if (lg.wait > 0) waitLeft = lg.wait;
          else { li++; s = 0; }
        }
      }
      const L2 = legs[Math.min(li, legs.length - 1)];
      const sNow = li >= legs.length ? L2.L : s;
      const p = VK.pathAt(L2.pts, sNow);
      const ahead = VK.pathAt(L2.pts, sNow + 0.25), behind = VK.pathAt(L2.pts, sNow - 0.25);
      let hd = Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]) > 0.05 ? Math.atan2(ahead[1] - behind[1], ahead[0] - behind[0]) : th;
      if (hd === null) hd = 0;
      if (L2.reverse) hd += Math.PI;
      th = th === null ? hd : th + FIG.V.angDiff(th, hd);
      out[i] = { t, x: p[0], z: p[1], th, v: li >= legs.length ? 0 : v * (L2.reverse ? -1 : 1), a, s: sNow };
    }
    // curvature from the heading change per metre (smoothed)
    for (let i = 0; i <= N; i++) {
      const a = out[Math.max(0, i - 6)], b = out[Math.min(N, i + 6)];
      const ds = Math.hypot(b.x - a.x, b.z - a.z);
      out[i].kappa = ds > 0.02 ? FIG.V.angDiff(a.th, b.th) / ds : 0;
    }
    let odo = 0;
    for (let i = 0; i <= N; i++) { if (i) odo += Math.hypot(out[i].x - out[i - 1].x, out[i].z - out[i - 1].z) * Math.sign(out[i].v || 1); out[i].odo = odo; }
    return (t) => { const f = clamp(t / DT, 0, N), i = Math.floor(f), u = f - i, A = out[i], B = out[Math.min(N, i + 1)]; return { t, x: lerp(A.x, B.x, u), z: lerp(A.z, B.z, u), th: A.th + FIG.V.angDiff(A.th, B.th) * u, v: lerp(A.v, B.v, u), a: lerp(A.a, B.a, u), kappa: lerp(A.kappa, B.kappa, u), s: lerp(A.s, B.s, u), odo: lerp(A.odo, B.odo, u) }; };
  };

  /* terrain roughness: a bump field (m) for suspension */
  VK.bump = (x, z, sc) => ((SE.noise2(x * 1.3 * (sc || 1) + 3.1, z * 1.3 * (sc || 1)) - 0.5) * 0.7 + (SE.noise2(x * 3.7 * (sc || 1), z * 3.7 * (sc || 1) + 8.3) - 0.5) * 0.3);

  /* ---------------- wheeled vehicle: motion + suspension, simulated at 96 Hz ---------------- */
  /* o: { motion (VK.drive fn), wheels:[{f, r, R, steer}], wheelbase, track, hz, zeta, rough, ground(x,z),
          pitchK, rollK, lean (bikes: lean into turns instead of rolling out), idle } */
  VK.wheeledSim = function (o) {
    const ground = o.ground || (() => 0);
    const st = { h: 0, hv: 0, p: 0, pv: 0, r: 0, rv: 0, init: false, spin: o.wheels.map(() => 0), steer: 0, steerV: 0, prevOdo: 0 };
    const frames = [];
    const w = TAU * (o.hz || 1.6), z = o.zeta === undefined ? 0.35 : o.zeta;
    const wheelGY = (m, wh) => {
      const c = Math.cos(m.th), s = Math.sin(m.th);
      const x = m.x + c * wh.f + s * wh.r, zz = m.z + s * wh.f - c * wh.r;
      return ground(x, zz) + (o.rough || 0) * VK.bump(x, zz, o.bumpScale);
    };
    return {
      step(t, W, dt) {
        const m = o.motion(t);
        const gy = o.wheels.map((wh) => wheelGY(m, wh));
        const fr = o.wheels.map((wh, i) => (wh.f > 0 ? gy[i] : null)).filter((v) => v !== null), rr = o.wheels.map((wh, i) => (wh.f <= 0 ? gy[i] : null)).filter((v) => v !== null);
        const lf = o.wheels.map((wh, i) => (wh.r < 0 ? gy[i] : null)).filter((v) => v !== null), rt = o.wheels.map((wh, i) => (wh.r > 0 ? gy[i] : null)).filter((v) => v !== null);
        const avg = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0);
        const hT = avg(gy);
        const pT = Math.atan2(avg(fr) - avg(rr), o.wheelbase) + (o.pitchK || 0.012) * m.a;
        const latA = m.v * m.v * m.kappa;
        let rT = (o.track ? Math.atan2(avg(lf) - avg(rt), o.track) : 0) + (o.lean ? -Math.atan(latA / 9.81) : (o.rollK || 0.012) * latA);
        if (!st.init) { st.h = hT; st.p = pT; st.r = rT; st.init = true; }
        const idle = o.idle ? o.idle * (0.6 + 0.4 * smooth(0, 1, 1 - Math.abs(m.v) / 3)) : 0;
        const ww = o.lean ? TAU * 2.2 : w;
        for (const [k, tg, kv] of [['h', hT, 'hv'], ['p', pT, 'pv'], ['r', rT, 'rv']]) {
          const wk = k === 'r' && o.lean ? ww : w;
          const acc = wk * wk * (tg - st[k]) - 2 * z * wk * st[kv];
          st[kv] += acc * dt; st[k] += st[kv] * dt;
        }
        const dOdo = m.odo - st.prevOdo; st.prevOdo = m.odo;
        o.wheels.forEach((wh, i) => { st.spin[i] += dOdo / wh.R; });
        const steerT = clamp(Math.atan(o.wheelbase * m.kappa), -0.6, 0.6);
        const sa = 60 * (steerT - st.steer) - 12 * st.steerV; st.steerV += sa * dt; st.steer += st.steerV * dt;
        st.cur = { t, x: m.x, z: m.z, th: m.th, v: m.v, a: m.a, kappa: m.kappa, odo: m.odo, heave: st.h + idle * Math.sin(t * 2 * TAU * 11.3) * 0.004, pitch: st.p + idle * 0.0025 * Math.sin(t * TAU * 13.7), roll: st.r, steer: st.steer, spin: st.spin.slice(), gy, pv: st.pv, hv: st.hv };
        if (o.post) o.post(st.cur, m, dt, st);
      },
      store(fi) { frames[fi] = st.cur; },
      frames,
    };
  };

  /* ---------------- the prop: what FILM.make sees ---------------- */
  /* spec: { name, layer ('near' | 'mid'), parts, sim (step/store/frames), frames(S) -> {name: frame},
            ground, before(ctx, cam, st, mirror, S, D), after(...), contact(ctx, cam, S, D), seats: {name: [f,u,r]},
            seatOn: 'body', clipY (water line), cullR, opts }  */
  VK.prop = function (spec) {
    const P = {
      kind: 'vehicle', name: spec.name, layer: spec.layer || 'near', x: 0, z: 0, cullR: spec.cullR || 8, reflect: spec.reflect,
      reflectNear: spec.reflectNear, depthBias: spec.depthBias || 0, spec, S: null, F: null, bbox: null, seats: spec.seats || {},
      step(t, W, dt) { if (W) VK.W = W; if (spec.sim) spec.sim.step(t, W, dt); },
      store(fi) { if (spec.sim) spec.sim.store(fi); },
      state(fi) { const fr = spec.sim ? spec.sim.frames : null; if (!fr || !fr.length) return spec.stateAt ? spec.stateAt(fi) : null; return fr[clamp(fi, 0, fr.length - 1)] || fr[fr.length - 1]; },
      frame(fi, W, sceneT, cam) {
        this.S = this.state(fi); if (spec.stateAt && !spec.sim) this.S = spec.stateAt(fi, sceneT);
        if (this.S) this.S.sceneT = sceneT;
        this.F = this.S ? spec.frames(this.S) : null;
        if (this.F) { const o = this.F[spec.center || 'body'].o; this.x = o[0]; this.z = o[2]; this.y = o[1]; }
        this.fi = fi;
      },
      depth(cam) { return cam.toCam(this.x, 0, this.z)[2]; },
      /* engine-v3: the screen box and centre that effect light (engine/fx.js, FX.litDraw) needs, so a
         flash, an explosion or a fire lights the vehicle as it lights the figures */
      box(cam) {
        const fr = this.F && this.F[spec.center || 'body'], sz = this.size; if (!fr || !sz) return null;
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        for (const f of [-0.5, 0.5]) for (const r of [-0.5, 0.5]) for (const u of [-0.15, sz.H + 0.15]) {
          const p = [fr.o[0] + fr.F[0] * f * sz.L + fr.R[0] * r * sz.W + fr.U[0] * u, fr.o[1] + fr.F[1] * f * sz.L + fr.R[1] * r * sz.W + fr.U[1] * u, fr.o[2] + fr.F[2] * f * sz.L + fr.R[2] * r * sz.W + fr.U[2] * u];
          const q = cam.pk(p[0], p[1], p[2]); if (q[2] < 0.3) return null;
          x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0]); y1 = Math.max(y1, q[1]);
        }
        return [x0 - 10, y0 - 10, x1 + 10, y1 + 10];
      },
      litAt() { const H = this.size ? this.size.H : 1; return [this.x, (this.y || 0) + H * 0.45, this.z]; },
      draw(ctx, cam, st, mirror, fi, W) {
        if (!this.F) this.frame(fi, W, st.sceneT, cam);
        const S = this.S, F = this.F; if (!S) return;
        const L = VK.light(st, cam, { night: spec.night || 0 });
        const D = { L, st, cam, mirror, S, F, W, fi, opts: spec.opts || {}, prop: this };
        ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
        if (spec.before) spec.before(ctx, cam, st, mirror, S, D);
        const o = Object.assign({ L, S, haze: [this.x, this.z], clipY: spec.clipY, mirror }, spec.opts || {});
        const bb = VK.paint(ctx, cam, st, mirror, spec.parts, F, o);
        if (spec.after) spec.after(ctx, cam, st, mirror, S, D);
        if (!mirror) this.bbox = bb;
        if (spec.opts && spec.opts.showSeats && !mirror) {
          for (const nm in this.seats) {
            const a = this.attach(nm); const q = cam.pk(a.o[0], a.o[1], a.o[2]);
            ctx.strokeStyle = '#7fffd4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q[0], q[1], 5, 0, TAU); ctx.stroke();
            const f2 = cam.pk(a.o[0] + a.F[0] * 0.4, a.o[1] + a.F[1] * 0.4, a.o[2] + a.F[2] * 0.4);
            ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(f2[0], f2[1]); ctx.stroke();
            ctx.fillStyle = '#7fffd4'; ctx.font = '11px sans-serif'; ctx.fillText(nm, q[0] + 7, q[1] - 6);
          }
        }
        ctx.restore();
      },
      shadow(ctx, cam, sd, tanE, fi, W) {
        if (!this.F) return;
        VK.castShadow(ctx, cam, sd, tanE, spec.parts, this.F, spec.ground || (() => 0), { S: this.S });
      },
      contact(ctx, cam, fi, W) { if (spec.contact && this.F) spec.contact(ctx, cam, this.S, { F: this.F, W, fi, opts: spec.opts || {} }); },
      /* an attachment point (seat, door, hook) as a world frame at the current frame */
      attach(name, fi) {
        if (fi !== undefined && fi !== this.fi) this.frame(fi, null, fi / 24, null);
        const s = this.seats[name]; if (!s || !this.F) return null;
        const fr = this.F[s.on || spec.seatOn || 'body'];
        return VK.at(fr, s.p || s);
      },
    };
    if (spec.windAt) P.windAt = (w, x, z, t, W) => spec.windAt(w, x, z, t, W, P);
    return P;
  };

  /* engine-v3: a vehicle with no ground option drives on the set's own ground (W.ground; flat 0 on the beach) */
  VK.worldGround = (x, z) => (VK.W && VK.W.ground ? VK.W.ground(x, z) : 0);
  window.VK = VK;
  window.VEH = window.VEH || {};
})(window.SE);
