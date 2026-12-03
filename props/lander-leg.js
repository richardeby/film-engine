/* ============================================================================
   PROP: lander-leg  -  the lower corner of a lander: a dish footpad on the
   ground (with its bent contact probe), a main strut with a bright shock
   sleeve, two side struts, and the gold-foil descent stage above with its
   black skirt and the engine bell underneath. About 3.6 m tall; big, long shadow.
   Local frame: the footpad sits at x = +1.5; the stage block runs off toward -x.
   Options: yaw, seed, foil (foil colour), metal, dark.
   Placed: {prop:'lander-leg', x, z, yaw}  (x, z = the local origin, under the stage corner).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, mix } = SE;
  const TAU = Math.PI * 2;

  const wdir = (P, n) => { const X = P.pose.X, Y = P.pose.Y, Z = P.pose.Z; return [X[0] * n[0] + Y[0] * n[1] + Z[0] * n[2], X[1] * n[0] + Y[1] * n[1] + Z[1] * n[2], X[2] * n[0] + Y[2] * n[1] + Z[2] * n[2]]; };
  function paintBox(P, b, col, k) {
    const ctx = P.ctx, st = P.st;
    const [x0, x1, y0, y1, z0, z1] = b;
    const C = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    const F = [{ n: [0, 0, -1], q: [0, 1, 2, 3] }, { n: [0, 0, 1], q: [5, 4, 7, 6] }, { n: [-1, 0, 0], q: [4, 0, 3, 7] }, { n: [1, 0, 0], q: [1, 5, 6, 2] }, { n: [0, 1, 0], q: [3, 2, 6, 7] }, { n: [0, -1, 0], q: [4, 5, 1, 0] }];
    const S = C.map((c) => P.p(c[0], c[1], c[2]));
    const cam = P.cam, faces = [];
    for (const f of F) {
      const m = f.q.map((i) => C[i]).reduce((a, c) => [a[0] + c[0] / 4, a[1] + c[1] / 4, a[2] + c[2] / 4], [0, 0, 0]);
      const w = P.w(m[0], m[1], m[2]), n = wdir(P, f.n);
      if (n[0] * (cam.x - w[0]) + n[1] * (cam.y - w[1]) + n[2] * (cam.z - w[2]) <= 0) continue;
      let c = st.shade(col, k * (f.n[1] < -0.5 ? 0.55 : 1));
      c = mix(c, st.pal.upper, 0.3 * P.skyLit(f.n));
      c = mix(c, mix(col, st.pal.rim, 0.4), clamp(P.lit(f.n) * 2.2, 0, 0.75));
      faces.push({ pts: f.q.map((i) => S[i]), fill: css(c), n: f.n, q: f.q });
    }
    const hull = FILM.hull(S);
    const hp = (c2) => { c2.beginPath(); hull.forEach((s, i) => (i ? c2.lineTo(s[0], s[1]) : c2.moveTo(s[0], s[1]))); c2.closePath(); };
    const drawFaces = () => { for (const f of faces) { ctx.fillStyle = f.fill; ctx.beginPath(); f.pts.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill(); ctx.strokeStyle = f.fill; ctx.lineWidth = 0.8; ctx.stroke(); } };
    const Lt = P.light, ox = Lt.lx * P.rw, oy = (P.mirror ? Lt.ly : -Lt.ly) * P.rw;
    ctx.save(); hp(ctx); ctx.clip();
    drawFaces();
    if (P.rimA > 0.003) { ctx.globalAlpha = P.rimA; ctx.fillStyle = P.rimC; hp(ctx); ctx.fill(); ctx.globalAlpha = 1; ctx.translate(-ox, -oy); drawFaces(); }
    ctx.restore();
    return { C, S, faces, hp };
  }
  function tube(P, a, b, r0, r1, col, k, rimK) {
    const A = P.p(a[0], a[1], a[2]), M = P.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), B = P.p(b[0], b[1], b[2]);
    const poly = FIG.chaikin(FIG.ribbon([A, M, B], [r0 * A[3] + 0.4, (r0 + r1) / 2 * M[3] + 0.4, r1 * B[3] + 0.4], 1, 1), 1);
    P.fill(FIG.pathOf([poly]), col, k, rimK);
  }
  const ring = (cx, cy, cz, r, n) => { const q = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; q.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]); } return q; };

  /* geometry (local metres) */
  const PAD = [1.5, 0, 0.0], PAD_R = 0.46, PAD_H = 0.17;
  const BLOCK = [-3.4, 0.55, 1.85, 3.6, -1.6, 1.6];
  const STRUT = [[1.46, 0.2, 0.0], [0.35, 2.45, 0.0]];
  const KNEE = [1.12, 0.92, 0.0];
  const SIDE = [[-0.25, 1.9, 0.78], [-0.25, 1.9, -0.78]];
  const BELL = { x: -1.5, z: 0.0, y0: 1.85, y1: 1.3, r0: 0.38, r1: 0.62 };

  LIB.registerProp('lander-leg', {
    label: 'Lander leg',
    about: 'The lower corner of a lander: footpad, struts, gold-foil descent stage, engine bell. Big; long shadow.',
    defaults: { yaw: 0.35, seed: 11, foil: '#b98430', metal: '#8e8a84', dark: '#24232a' },
    center: [0.0, 1.6, 0.0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st;
      const r = SE.rng(o.seed);
      // the engine bell under the stage (behind the struts from most angles)
      const bt = ring(BELL.x, BELL.y0, BELL.z, BELL.r0, 20), bb = ring(BELL.x, BELL.y1, BELL.z, BELL.r1, 20);
      const bellS = FILM.hull(bt.concat(bb).map((q) => P.p(q[0], q[1], q[2])));
      P.fill((c) => { c.beginPath(); bellS.forEach((s, i) => (i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1]))); c.closePath(); }, o.dark, 1.1);
      const lip = bb.map((q) => P.p(q[0], q[1], q[2]));
      ctx.strokeStyle = css(st.shade(o.metal, 0.9), 0.8); ctx.lineWidth = Math.max(0.7, 0.02 * P.k);
      ctx.beginPath(); lip.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.stroke();
      // struts first: the stage block hides their upper ends
      for (const s of SIDE) tube(P, KNEE, s, 0.034, 0.034, o.metal, 0.8, 0.7);
      tube(P, STRUT[0], STRUT[1], 0.075, 0.09, o.foil, 0.85, 0.8);
      const sl = [STRUT[0][0] + (STRUT[1][0] - STRUT[0][0]) * 0.6, STRUT[0][1] + (STRUT[1][1] - STRUT[0][1]) * 0.6, 0];
      tube(P, sl, STRUT[1], 0.095, 0.1, o.metal, 1.0, 0.8);
      // the descent stage: gold foil above a black skirt
      const blk = paintBox(P, BLOCK, o.foil, 0.9);
      const skirt = [BLOCK[0], BLOCK[1], BLOCK[2], BLOCK[2] + 0.22, BLOCK[4], BLOCK[5]];
      paintBox(P, [skirt[0] - 0.02, skirt[1] + 0.02, skirt[2], skirt[3], skirt[4] - 0.02, skirt[5] + 0.02], o.dark, 1.0);
      // crinkled foil: soft facets, crinkle ridges (a bright edge beside a dark fold), hot glints toward the sun
      ctx.save(); blk.hp(ctx); ctx.clip();
      const hot = mix(mix(o.foil, '#ffe2a0', 0.55), st.pal.rim, 0.35);
      for (const f of blk.faces) {
        if (f.n[1] < -0.5) continue;
        const q = f.q.map((i) => blk.C[i]);
        const at = (u, v) => [q[0][0] + (q[1][0] - q[0][0]) * u + (q[3][0] - q[0][0]) * v, q[0][1] + (q[1][1] - q[0][1]) * u + (q[3][1] - q[0][1]) * v, q[0][2] + (q[1][2] - q[0][2]) * u + (q[3][2] - q[0][2]) * v];
        const lit = clamp(P.lit(f.n) * 2.5 + 0.2, 0, 1);
        for (let i = 0; i < 56; i++) {
          const u = r(), v = 0.1 + r() * 0.9, sz = 0.035 + r() * 0.09, a = r() * TAU, pts = [];
          for (let k = 0; k < 4; k++) { const aa = a + k * TAU / 4 + (r() - 0.5) * 0.7, rr = sz * (0.6 + r() * 0.7); pts.push(at(clamp(u + Math.cos(aa) * rr, 0, 1), clamp(v + Math.sin(aa) * rr * 1.7, 0, 1))); }
          const light = r() < 0.42;
          ctx.fillStyle = css(light ? hot : st.shade('#3a2208', 0.7), light ? 0.08 + 0.22 * lit : 0.26);
          P.path(pts)(ctx); ctx.fill();
        }
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        for (let i = 0; i < 46; i++) {
          const u = r(), v = 0.12 + r() * 0.85, a = r() * TAU, L = 0.02 + r() * 0.045;
          const pts = [at(u, v), at(clamp(u + Math.cos(a) * L, 0, 1), clamp(v + Math.sin(a) * L * 1.6, 0, 1)), at(clamp(u + Math.cos(a + 0.9) * L * 1.7, 0, 1), clamp(v + Math.sin(a + 0.9) * L * 2.4, 0, 1))].map((w) => P.p(w[0], w[1], w[2]));
          const lw = Math.max(0.6, (0.012 + r() * 0.012) * pts[0][3]);
          ctx.lineWidth = lw * 1.4; ctx.strokeStyle = css(st.shade('#2a1806', 0.6), 0.45);
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]); ctx.lineTo(pts[2][0], pts[2][1]); ctx.stroke();
          ctx.lineWidth = lw * 0.8; ctx.strokeStyle = css(hot, 0.16 + 0.38 * lit);
          ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1] - lw); ctx.lineTo(pts[1][0], pts[1][1] - lw); ctx.lineTo(pts[2][0], pts[2][1] - lw); ctx.stroke();
        }
        ctx.fillStyle = css(mix(st.pal.rim, '#ffffff', 0.35));
        for (let i = 0; i < 12; i++) {
          const u = r(), v = 0.55 + 0.45 * Math.pow(r(), 0.5), p0 = at(u, v), A = P.p(p0[0], p0[1], p0[2]);
          ctx.globalAlpha = P.rimA * lit * (0.35 + 0.5 * r());
          ctx.beginPath(); ctx.ellipse(A[0], A[1], 0.04 * A[3] + 0.6, 0.016 * A[3] + 0.5, r() * 0.6, 0, TAU); ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      ctx.restore();
      // the footpad: a shallow dish with a lit lip, its probe bent along the ground
      P.line([PAD[0] + 0.1, 0.03, PAD[2] + 0.2], [PAD[0] + 0.55, 0.015, PAD[2] + 0.95], 0.012, o.metal, 0.9);
      const top = ring(PAD[0], PAD_H, PAD[2], PAD_R, 28), bot = ring(PAD[0], 0.01, PAD[2], PAD_R * 0.66, 28);
      const padS = FILM.hull(top.concat(bot).map((q) => P.p(q[0], q[1], q[2])));
      const g = P.p(PAD[0], 0, PAD[2]);
      ctx.fillStyle = css(st.shade('#121018', 0.6), 0.55);
      ctx.beginPath(); ctx.ellipse(g[0], g[1], PAD_R * 0.9 * g[3], Math.max(1, PAD_R * 0.25 * g[3]), 0, 0, TAU); ctx.fill();
      P.fill((c) => { c.beginPath(); padS.forEach((s, i) => (i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1]))); c.closePath(); }, o.metal, 0.9);
      const lipS = top.map((q) => P.p(q[0], q[1], q[2]));
      ctx.fillStyle = css(mix(st.shade(o.metal, 0.7), st.pal.upper, 0.35));
      ctx.beginPath(); lipS.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = P.rimC; ctx.globalAlpha = P.rimA * 0.8; ctx.lineWidth = Math.max(0.6, 0.012 * P.k);
      ctx.beginPath(); lipS.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.stroke();
      ctx.globalAlpha = 1;
    },
    shadow(G, o) {
      const [x0, x1, y0, y1, z0, z1] = BLOCK;
      G.hull([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]);
      G.hull(ring(BELL.x, BELL.y0, BELL.z, BELL.r0, 12).concat(ring(BELL.x, BELL.y1, BELL.z, BELL.r1, 12)));
      G.line(STRUT[0], STRUT[1], 0.16);
      for (const s of SIDE) G.line(KNEE, s, 0.07);
      G.hull(ring(PAD[0], PAD_H, PAD[2], PAD_R, 16).concat(ring(PAD[0], 0, PAD[2], PAD_R * 0.66, 12)));
    },
    catalog: {
      set: 'moon-surface', at: { x: 1.4, z: 9.0 }, o: { yaw: 0.35 },
      cam: { x: 2.4, y: 1.2, z: 2.6, yaw: -0.08, F: 1000, py: 300 },
    },
  });
})();
