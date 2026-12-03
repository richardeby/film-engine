/* ============================================================================
   PROP: spear  -  an ash shaft with a leaf-shaped steel head and an iron butt
   cap; optional small pennon under the head.
   Local frame: held, the grip is the origin and the shaft runs along
   ax = (0, cos aim, sin aim): aim 0 = upright at the side, ~1.6 = levelled
   forward for the charge. Placed, it stands stuck in the earth leaning by lean.
   Options: len, gripAt (m from the butt), aim, lean (placed), wood, head, pennon (colour or null).
   Held: FILM.hold('spear', {hand: 1, aim: 1.6, from: 2.0}). Placed: {prop:'spear', x, z, yaw, lean}.
   ========================================================================== */
(function () {
  'use strict';
  const { css, mix } = SE;
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  function tube(P, a, b, r0, r1, col, k, rimK) {
    const A = P.p(a[0], a[1], a[2]), M = P.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), B = P.p(b[0], b[1], b[2]);
    const poly = FIG.chaikin(FIG.ribbon([A, M, B], [r0 * A[3] + 0.4, (r0 + r1) / 2 * M[3] + 0.4, r1 * B[3] + 0.4], 1, 1), 1);
    P.fill(FIG.pathOf([poly]), col, k, rimK);
  }
  function geo(P, o) {
    if (P.held) {
      const ax = [0, Math.cos(o.aim), Math.sin(o.aim)];
      return { ax, butt: add([0, 0, 0], ax, -o.gripAt), tip: add([0, 0, 0], ax, o.len - o.gripAt) };
    }
    const ax = [0, Math.cos(o.lean), Math.sin(o.lean)];
    return { ax, butt: [0, -0.15, 0], tip: add([0, -0.15, 0], ax, o.len) };
  }
  LIB.registerProp('spear', {
    label: 'Spear',
    about: 'An ash-shafted spear with a leaf-shaped head; held upright or levelled for a charge, or stuck leaning in the earth.',
    defaults: { len: 2.7, gripAt: 1.05, aim: 0.06, lean: 0.35, wood: '#6a4a30', head: '#9c9ea6', pennon: null, seed: 1 },
    center: [0, 0.6, 0.2],
    grip: [0, 0, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st, G = geo(P, o), ax = G.ax, cx = [1, 0, 0];
      const neck = add(G.tip, ax, -0.34);
      tube(P, G.butt, neck, 0.016, 0.014, o.wood, 0.95, 0.7);
      tube(P, G.butt, add(G.butt, ax, 0.07), 0.018, 0.018, '#3a3a3e', 0.9, 0.5);
      // the head: a leaf with a midrib; the side toward the light catches the sky
      const sw = add(G.tip, ax, -0.2), sock = add(G.tip, ax, -0.3);
      const leaf = [sock, add(sw, cx, -0.032), G.tip, add(sw, cx, 0.032)];
      P.fill(P.path(leaf), o.head, 1.2, 1.0);
      const lx = P.light.lx >= 0 ? 1 : -1;
      ctx.globalAlpha = 0.45; ctx.fillStyle = css(mix(st.shade(o.head, 1.5), st.pal.rim, 0.3)); P.path([sock, add(sw, cx, 0.032 * lx), G.tip])(ctx); ctx.fill(); ctx.globalAlpha = 1;
      P.line(sock, G.tip, 0.005, P.shade(o.head, 0.6), 0.7);
      tube(P, add(sock, ax, -0.06), sock, 0.019, 0.016, '#55555c', 0.9, 0.6);
      if (o.pennon) {
        // a small swallow-tailed pennon under the head, streaming with the wind and the run
        const t = P.t, top = add(sock, ax, -0.1), n = 7, upper = [], lower = [];
        for (let i = 0; i <= n; i++) {
          const u = i / n, wv = 0.05 * Math.sin(u * 6 - t * 9 + o.seed) * u;
          upper.push(add(add(top, [0, 0, -1], 0.42 * u), [0, 1, 0], wv + 0.0));
          lower.push(add(add(top, [0, 0, -1], 0.42 * u), [0, 1, 0], wv - 0.12 * (1 - 0.6 * u)));
        }
        const notch = add(add(top, [0, 0, -1], 0.3), [0, 1, 0], -0.05 + 0.05 * Math.sin(0.7 * 6 - t * 9 + o.seed) * 0.7);
        const shape = upper.concat([notch]).concat(lower.reverse());
        P.fill(P.path(shape), o.pennon, 1.0, 0.8);
      }
      if (!P.held) {
        const g = P.p(0, 0, 0);
        ctx.fillStyle = css(st.shade('#2a2018', 0.8), 0.7); ctx.beginPath(); ctx.ellipse(g[0], g[1], 0.09 * g[3] + 1, 0.028 * g[3] + 0.6, 0, 0, Math.PI * 2); ctx.fill();
      }
    },
    shadow(G, o) { const g = geo({ held: false }, o); G.line(g.butt, g.tip, 0.03); },
    catalog: { set: 'battlefield', at: { x: 0.2, z: 6.5 }, o: { yaw: 0.6, lean: 0.4, pennon: '#b8402e' }, cam: { x: 0.6, y: 1.3, z: 3.6, yaw: 0.0, F: 1000, py: 340 } },
  });
})();
