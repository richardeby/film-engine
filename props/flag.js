/* ============================================================================
   PROP: flag  -  a banner on a pole with a horizontal top rod (no air: it hangs
   still, with the static ripple and creases of a rod that never fully opened).
   A fictional banner: deep red-orange cloth with a pale ring and bar.
   Local frame: the pole stands at x = 0, the banner hangs to +x, faces -z/+z.
   Options: h (pole height above ground, m), w (banner width), bh (banner height),
            col (cloth), mark (emblem), metal (pole), yaw, seed.
   Placed: {prop:'flag', x, z, yaw}.  Held: {prop:'flag', hand: 1} (grip on the pole).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, smooth, css, mix } = SE;
  const TAU = Math.PI * 2;

  /* a rim-lit tube between two local points (half-widths in metres) */
  function tube(P, a, b, r0, r1, col, k, rimK) {
    const A = P.p(a[0], a[1], a[2]), M = P.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), B = P.p(b[0], b[1], b[2]);
    const poly = FIG.chaikin(FIG.ribbon([A, M, B], [r0 * A[3] + 0.45, (r0 + r1) / 2 * M[3] + 0.45, r1 * B[3] + 0.45], 1, 1), 1);
    P.fill(FIG.pathOf([poly]), col, k, rimK);
  }

  LIB.registerProp('flag', {
    label: 'Flag on a pole',
    about: 'A still banner on a pole with a top rod (Apollo style, fictional emblem); placed, or held by the pole.',
    defaults: { h: 1.95, w: 0.92, bh: 0.6, col: '#a8361c', mark: '#e6dcc2', metal: '#8a8680', seed: 3 },
    center: [0.45, 1.45, 0],
    grip: [0, 0.62, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st;
      const top = o.h - 0.06, x0 = 0.035, x1 = o.w, yb = top - o.bh;
      // the banner surface: a static ripple across, a little sag at the free corner
      const ripple = (x, y) => (0.022 + 0.026 * x / o.w) * Math.sin(x * 10.5 + 0.6) + 0.012 * Math.sin(x * 23 + 1.9) * (top - y) / o.bh;
      const sag = (x, y) => -0.05 * Math.pow(x / o.w, 2) * (top - y) / o.bh;
      const S = (x, y) => [x, y + sag(x, y), ripple(x, y)];
      const N = 14;
      const xs = []; for (let i = 0; i <= N; i++) xs.push(x0 + (x1 - x0) * i / N);
      // contact with the ground
      if (!P.held) {
        const g = P.p(0, 0, 0);
        ctx.fillStyle = css(st.shade('#1a1820', 0.6), 0.55);
        ctx.beginPath(); ctx.ellipse(g[0], g[1], 0.07 * g[3] + 1, 0.02 * g[3] + 0.6, 0, 0, TAU); ctx.fill();
      }
      // pole and rod
      tube(P, [0, P.held ? 0 : -0.05, 0], [0, o.h, 0], 0.016, 0.013, o.metal, 0.8, 0.55);
      tube(P, [0, top, 0], [x1 + 0.03, top, 0], 0.011, 0.01, o.metal, 0.8, 0.55);
      const knob = P.p(0, o.h + 0.015, 0);
      P.fill((c) => { c.beginPath(); c.arc(knob[0], knob[1], 0.022 * knob[3] + 0.6, 0, TAU); }, o.metal, 1);
      // banner silhouette (top edge under the rod, free edge, hem, sleeve on the pole)
      const outline = [];
      for (const x of xs) outline.push(S(x, top - 0.01));
      for (let j = 1; j <= 4; j++) outline.push(S(x1, top - o.bh * j / 4));
      for (let i = N; i >= 0; i--) outline.push(S(xs[i], yb));
      const sil = P.path(outline);
      P.fill(sil, o.col, 0.95);
      // light through the cloth: it glows when the sun is behind it (it nearly always is in a backlit shot)
      const c = P.w(0.45, top - o.bh / 2, 0), cam = P.cam;
      const vd = [c[0] - cam.x, c[1] - cam.y, c[2] - cam.z], vl = Math.hypot(vd[0], vd[1], vd[2]) || 1;
      const sd = st.sunDir, back = (vd[0] * sd[0] + vd[1] * sd[1] + vd[2] * sd[2]) / vl;
      const sunVis = st.sunVis === undefined ? 1 : st.sunVis;
      const glowK = smooth(-0.1, 0.85, back) * (0.35 + 0.65 * sunVis);
      const glowCol = mix(mix(o.col, '#ff6a2a', 0.35), st.pal.rim, 0.22);
      ctx.save(); sil(ctx); ctx.clip();
      for (let i = 0; i < N; i++) {
        const xa = xs[i], xb = xs[i + 1], slope = (ripple(xb, top - o.bh * 0.5) - ripple(xa, top - o.bh * 0.5)) / (xb - xa);
        const face = clamp(0.55 + 0.9 * slope, 0, 1);            // strips turned toward the light glow more
        const quad = [S(xa, top + 0.02), S(xb, top + 0.02), S(xb, yb - 0.02), S(xa, yb - 0.02)];
        ctx.globalAlpha = glowK * (0.3 + 0.5 * face);
        ctx.fillStyle = css(glowCol); P.path(quad)(ctx); ctx.fill();
        if (face < 0.35) { ctx.globalAlpha = (0.35 - face) * 0.9; ctx.fillStyle = css(st.shade(o.col, 0.5)); P.path(quad)(ctx); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      // the emblem: a pale ring with a bar under it (fictional), painted on the cloth
      const ring = (r, cx, cy) => { const q = []; for (let k = 0; k < 28; k++) { const a = k / 28 * TAU; q.push(S(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.0)); } return q; };
      const cx = x0 + (x1 - x0) * 0.42, cy = top - o.bh * 0.44;
      ctx.fillStyle = css(mix(st.shade(o.mark, 0.95), mix(o.mark, st.pal.rim, 0.3), glowK * 0.55));
      P.path(ring(o.bh * 0.24, cx, cy))(ctx); ctx.fill();
      ctx.fillStyle = css(mix(st.shade(o.col, 0.9), glowCol, glowK * 0.6));
      P.path(ring(o.bh * 0.15, cx, cy))(ctx); ctx.fill();
      const bar = [S(cx - o.bh * 0.3, cy - o.bh * 0.33), S(cx + o.bh * 0.3, cy - o.bh * 0.33), S(cx + o.bh * 0.3, cy - o.bh * 0.39), S(cx - o.bh * 0.3, cy - o.bh * 0.39)];
      ctx.fillStyle = css(mix(st.shade(o.mark, 0.95), mix(o.mark, st.pal.rim, 0.3), glowK * 0.55));
      P.path(bar)(ctx); ctx.fill();
      // creases: soft dark folds down the slack part and one from the free top corner
      ctx.strokeStyle = css(st.shade(o.col, 0.45), 0.5); ctx.lineCap = 'round';
      ctx.lineWidth = Math.max(0.7, 0.012 * P.k);
      for (const u of [0.58, 0.74, 0.9]) {
        const a = P.p(...S(x0 + (x1 - x0) * u, top - 0.04)), b = P.p(...S(x0 + (x1 - x0) * (u - 0.05), yb + 0.05));
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2 + 0.02 * P.k, (a[1] + b[1]) / 2, b[0], b[1]); ctx.stroke();
      }
      const d0 = P.p(...S(x1 - 0.02, top - 0.03)), d1 = P.p(...S(x0 + (x1 - x0) * 0.55, top - o.bh * 0.62));
      ctx.beginPath(); ctx.moveTo(d0[0], d0[1]); ctx.quadraticCurveTo((d0[0] + d1[0]) / 2, (d0[1] + d1[1]) / 2 - 0.03 * P.k, d1[0], d1[1]); ctx.stroke();
      // the hem and the sleeve catch the rim light
      ctx.restore();
      ctx.globalAlpha = P.rimA * 0.7; ctx.strokeStyle = P.rimC; ctx.lineWidth = Math.max(0.6, 0.008 * P.k);
      const h0 = P.p(...S(x0, top - 0.005)), h1 = P.p(...S(x1, top - 0.005));
      ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(h1[0], h1[1]); ctx.stroke();
      ctx.globalAlpha = 1;
    },
    shadow(G, o) {
      const top = o.h - 0.06;
      G.line([0, 0, 0], [0, o.h, 0], 0.035);
      G.line([0, top, 0], [o.w, top, 0], 0.025);
      G.hull([[0.03, top, 0], [o.w, top, 0], [o.w, top - o.bh - 0.05, 0.02], [0.03, top - o.bh, 0]]);
    },
    catalog: {
      set: 'moon-surface', at: { x: 0.2, z: 7.0 }, o: { yaw: 0.25 },
      cam: { x: 0.8, y: 1.3, z: 2.4, yaw: 0.0, F: 1000, py: 290 },
    },
  });
})();
