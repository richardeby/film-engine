/* ============================================================================
   PROP: sample-case  -  a metal case with a lid seam, two latches and a top
   handle. Mainly held (the handle sits in the hand and the case hangs upright
   below it); it can also be set down.
   Local frame: the case stands on y = 0, x along its long side, z its thickness.
   Options: w, h, d (metres), col (metal), seam (lid band), yaw.
   Placed: {prop:'sample-case', x, z, yaw}.  Held: {prop:'sample-case', hand: 1}.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, mix } = SE;
  const TAU = Math.PI * 2;

  /* world direction of a local normal */
  const wdir = (P, n) => { const X = P.pose.X, Y = P.pose.Y, Z = P.pose.Z; return [X[0] * n[0] + Y[0] * n[1] + Z[0] * n[2], X[1] * n[0] + Y[1] * n[1] + Z[1] * n[2], X[2] * n[0] + Y[2] * n[1] + Z[2] * n[2]]; };
  /* a box painted as faces (lit per face) with one rim crescent round its silhouette */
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
      let c = st.shade(col, k);
      c = mix(c, st.pal.upper, 0.35 * P.skyLit(f.n));
      c = mix(c, mix(col, st.pal.rim, 0.45), clamp(P.lit(f.n) * 2.4, 0, 0.8));
      faces.push({ pts: f.q.map((i) => S[i]), fill: css(c), n: f.n });
    }
    const hull = FILM.hull(S);
    const hp = (c2) => { c2.beginPath(); hull.forEach((s, i) => (i ? c2.lineTo(s[0], s[1]) : c2.moveTo(s[0], s[1]))); c2.closePath(); };
    const drawFaces = () => { for (const f of faces) { ctx.fillStyle = f.fill; ctx.beginPath(); f.pts.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill(); ctx.strokeStyle = f.fill; ctx.lineWidth = 0.8; ctx.stroke(); } };
    const Lt = P.light, ox = Lt.lx * P.rw, oy = (P.mirror ? Lt.ly : -Lt.ly) * P.rw;
    ctx.save(); hp(ctx); ctx.clip();
    drawFaces();
    if (P.rimA > 0.003) { ctx.globalAlpha = P.rimA; ctx.fillStyle = P.rimC; hp(ctx); ctx.fill(); ctx.globalAlpha = 1; ctx.translate(-ox, -oy); drawFaces(); }
    ctx.restore();
    return { S, faces, hull };
  }

  LIB.registerProp('sample-case', {
    label: 'Sample case',
    about: 'A metal case with a lid seam, latches and a top handle; carried in one hand or set down.',
    defaults: { w: 0.46, h: 0.3, d: 0.15, col: '#b4b0a6', seam: '#3a3a40' },
    center: [0, 0.17, 0],
    grip: [0, 0.37, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st;
      const hw = o.w / 2, hd = o.d / 2;
      if (!P.held) {
        const g = P.p(0, 0, 0);
        ctx.fillStyle = css(st.shade('#14121a', 0.6), 0.5);
        ctx.beginPath(); ctx.ellipse(g[0], g[1], hw * g[3] * 1.05, Math.max(1, hd * g[3] * 0.9), 0, 0, TAU); ctx.fill();
      }
      // the handle (behind the lid when seen from below, so drawn first)
      const ha = P.p(-0.085, o.h, 0), hb = P.p(0.085, o.h, 0), ht = P.p(0, o.h + 0.085, 0);
      ctx.strokeStyle = css(st.shade('#2a2a30', 0.9)); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(1, 0.02 * P.k);
      ctx.beginPath(); ctx.moveTo(ha[0], ha[1]); ctx.quadraticCurveTo(ht[0] - (hb[0] - ha[0]) * 0.1, ht[1] - (ha[1] - ht[1]) * 0.6, hb[0], hb[1]); ctx.stroke();
      ctx.globalAlpha = P.rimA * 0.8; ctx.strokeStyle = P.rimC; ctx.lineWidth = Math.max(0.6, 0.006 * P.k);
      ctx.beginPath(); ctx.moveTo(ha[0], ha[1] - 0.006 * P.k); ctx.quadraticCurveTo(ht[0], ht[1] - (ha[1] - ht[1]) * 0.6 - 0.006 * P.k, hb[0], hb[1] - 0.006 * P.k); ctx.stroke();
      ctx.globalAlpha = 1;
      // body and lid (the lid is a little wider: a lip)
      const body = paintBox(P, [-hw, hw, 0, o.h * 0.74, -hd, hd], o.col, 0.95);
      paintBox(P, [-hw - 0.008, hw + 0.008, o.h * 0.72, o.h, -hd - 0.008, hd + 0.008], o.col, 1.0);
      // seam, latches and a brushed sheen on the faces we see
      const front = body.faces.find((f) => Math.abs(f.n[2]) > 0.5);
      if (front) {
        const zf = front.n[2] * (hd + 0.009);
        P.line([-hw, o.h * 0.725, zf], [hw, o.h * 0.725, zf], 0.012, o.seam, 0.9);
        for (const lx of [-hw * 0.6, hw * 0.6]) {
          const a = P.p(lx - 0.025, o.h * 0.79, zf), b = P.p(lx + 0.025, o.h * 0.64, zf);
          ctx.fillStyle = css(st.shade(o.seam, 1.1)); ctx.fillRect(Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.abs(b[0] - a[0]) + 0.6, Math.abs(b[1] - a[1]) + 0.6);
        }
        ctx.globalAlpha = 0.18; ctx.strokeStyle = css(mix(o.col, st.pal.upper, 0.4)); ctx.lineWidth = Math.max(0.5, 0.004 * P.k);
        for (let i = 1; i < 6; i++) { const y = o.h * 0.68 * i / 6; const a = P.p(-hw * 0.95, y, zf * 1.01), b = P.p(hw * 0.95, y + 0.01, zf * 1.01); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
        ctx.globalAlpha = 1;
      }
    },
    shadow(G, o) {
      const hw = o.w / 2, hd = o.d / 2;
      G.hull([[-hw, 0, -hd], [hw, 0, -hd], [hw, 0, hd], [-hw, 0, hd], [-hw, o.h, -hd], [hw, o.h, -hd], [hw, o.h, hd], [-hw, o.h, hd]]);
    },
    catalog: {
      set: 'moon-surface', at: { x: 0.0, z: 6.0 }, o: { hand: 1 },
      held: { costume: 'space-suit', hand: 1, th: -0.95 },
      cam: { x: 0.35, y: 1.15, z: 2.3, yaw: 0.0, F: 1250, py: 330 },
    },
  });
})();
