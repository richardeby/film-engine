/* ============================================================================
   PROP: banner  -  a carried war banner: a tall pole with a crossbar and a
   swallow-tailed cloth that streams and waves; the cloth glows where the low
   sun comes through it.
   Local frame: held, the grip is the origin and the pole stands upright (a
   little forward); placed, the pole is planted in the earth.
   Options: pole (m), gripAt (m from the foot), w, h (cloth), col, dev, devKind
            'chevron' | 'cross' | 'pale', tails (true/false), wood, wave (0..1.5).
   Held: FILM.hold('banner', {hand: 1}). Placed: {prop:'banner', x, z, yaw}.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, mix, smooth } = SE;
  const TAU = Math.PI * 2;
  function tube(P, a, b, r0, r1, col, k, rimK) {
    const A = P.p(a[0], a[1], a[2]), M = P.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), B = P.p(b[0], b[1], b[2]);
    const poly = FIG.chaikin(FIG.ribbon([A, M, B], [r0 * A[3] + 0.45, (r0 + r1) / 2 * M[3] + 0.45, r1 * B[3] + 0.45], 1, 1), 1);
    P.fill(FIG.pathOf([poly]), col, k, rimK);
  }
  LIB.registerProp('banner', {
    label: 'Carried banner',
    about: 'A war banner on a tall pole with a crossbar: a swallow-tailed cloth that waves and glows against the low sun.',
    defaults: { pole: 3.4, gripAt: 1.2, w: 0.8, h: 1.15, col: '#8a1e22', dev: '#e0c070', devKind: 'chevron', tails: true, wood: '#4a3424', wave: 1.0, seed: 2 },
    center: [0, 1.4, 0],
    grip: [0, 0, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st, t = P.t + o.seed * 1.7;
      const foot = P.held ? -o.gripAt : 0, top = foot + o.pole, lean = 0.06;
      const at = (y) => [0, y, (y - foot) * lean];
      tube(P, at(foot), at(top), 0.02, 0.016, o.wood, 0.9, 0.6);
      const bar = top - 0.08;
      const b0 = at(bar);
      tube(P, [b0[0] - 0.04, bar, b0[2]], [b0[0] + o.w + 0.04, bar, b0[2]], 0.012, 0.012, o.wood, 0.9, 0.6);
      const fin = P.p(...at(top + 0.06));
      P.fill((c) => { c.beginPath(); c.moveTo(fin[0], fin[1] - 0.1 * fin[3]); c.lineTo(fin[0] - 0.03 * fin[3], fin[1]); c.lineTo(fin[0] + 0.03 * fin[3], fin[1]); c.closePath(); }, '#9a9ca2', 1.1, 0.8);
      // the cloth: hangs from the bar, waves run down and across it
      const N = 10, M = 6, Wv = o.wave;
      const S = (u, v) => {
        const z = b0[2] + Wv * (0.09 * Math.sin(v * 4.2 - t * 3.4 + u * 2.0) * (0.3 + v) + 0.05 * Math.sin(u * 7.0 - t * 5.0) * v);
        const x = b0[0] + 0.03 + o.w * u * (1 - 0.04 * v) + Wv * 0.04 * Math.sin(t * 2.0 + v * 3.0) * v;
        return [x, bar - 0.02 - o.h * v, z];
      };
      const outline = [];
      for (let i = 0; i <= N; i++) outline.push(S(i / N, 0));
      if (o.tails) { outline.push(S(1, 0.86)); outline.push(S(0.78, 1.0)); outline.push(S(0.5, 0.74)); outline.push(S(0.22, 1.0)); outline.push(S(0, 0.86)); }
      else { for (let i = N; i >= 0; i--) outline.push(S(i / N, 1)); }
      const sil = P.path(outline);
      P.fill(sil, o.col, 0.95, 0.9);
      // light through the cloth when the sun is behind it, strips turned to the light glow more
      const c = P.w(o.w / 2, bar - o.h / 2, 0), cam = P.cam;
      const vd = [c[0] - cam.x, c[1] - cam.y, c[2] - cam.z], vl = Math.hypot(vd[0], vd[1], vd[2]) || 1;
      const sd = st.sunDir, back = (vd[0] * sd[0] + vd[1] * sd[1] + vd[2] * sd[2]) / vl;
      const glowK = smooth(-0.1, 0.85, back) * (0.35 + 0.65 * (st.sunVis === undefined ? 1 : st.sunVis));
      const glowCol = mix(mix(o.col, '#ff6a2a', 0.35), st.pal.rim, 0.2);
      ctx.save(); sil(ctx); ctx.clip();
      for (let j = 0; j < M; j++) {
        const v0 = j / M, v1 = (j + 1) / M;
        const za = S(0.5, v0)[2], zb = S(0.5, v1)[2];
        const face = clamp(0.55 + (zb - za) * 9.0, 0, 1);
        const quad = [S(-0.05, v0), S(1.05, v0), S(1.05, v1 + 0.02), S(-0.05, v1 + 0.02)];
        ctx.globalAlpha = glowK * (0.25 + 0.5 * face); ctx.fillStyle = css(glowCol); P.path(quad)(ctx); ctx.fill();
        if (face < 0.4) { ctx.globalAlpha = (0.4 - face) * 0.9; ctx.fillStyle = css(st.shade(o.col, 0.5)); P.path(quad)(ctx); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
      // the device
      const dc = css(mix(st.shade(o.dev, 1.0), mix(SE.hex(o.dev), st.pal.rim, 0.25), 0.35 + 0.4 * glowK));
      ctx.fillStyle = dc;
      if (o.devKind === 'chevron') { P.path([S(0.0, 0.62), S(0.5, 0.3), S(1.0, 0.62), S(1.0, 0.48), S(0.5, 0.16), S(0.0, 0.48)])(ctx); ctx.fill(); }
      else if (o.devKind === 'cross') { P.path([S(0.42, 0), S(0.58, 0), S(0.58, 0.8), S(0.42, 0.8)])(ctx); ctx.fill(); P.path([S(0, 0.3), S(1, 0.3), S(1, 0.42), S(0, 0.42)])(ctx); ctx.fill(); }
      else { P.path([S(0.38, 0), S(0.62, 0), S(0.62, 0.9), S(0.38, 0.9)])(ctx); ctx.fill(); }
      // folds down its length
      ctx.strokeStyle = css(st.shade(o.col, 0.45), 0.45); ctx.lineCap = 'round'; ctx.lineWidth = Math.max(0.6, 0.012 * P.k);
      for (const u of [0.3, 0.62, 0.85]) { const a = P.p(...S(u, 0.05)), b = P.p(...S(u - 0.04, 0.78)); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.restore();
      ctx.globalAlpha = P.rimA * 0.7; ctx.strokeStyle = P.rimC; ctx.lineWidth = Math.max(0.6, 0.008 * P.k);
      const h0 = P.p(...S(0, 0)), h1 = P.p(...S(1, 0));
      ctx.beginPath(); ctx.moveTo(h0[0], h0[1]); ctx.lineTo(h1[0], h1[1]); ctx.stroke(); ctx.globalAlpha = 1;
      void TAU;
    },
    shadow(G, o) { G.line([0, 0, 0], [0, o.pole, 0], 0.04); G.hull([[0, o.pole - 0.1, 0], [o.w, o.pole - 0.1, 0], [o.w, o.pole - 0.1 - o.h, 0], [0, o.pole - 0.1 - o.h, 0]]); },
    catalog: { set: 'battlefield', at: { x: 0.0, z: 7.0 }, o: { yaw: -0.3 }, cam: { x: 0.6, y: 1.7, z: 2.6, yaw: 0.0, F: 820, py: 330 } },
  });
})();
