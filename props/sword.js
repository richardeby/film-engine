/* ============================================================================
   PROP: sword  -  an arming sword: a straight double-edged blade with a fuller,
   a bar crossguard, a leather grip and a round pommel.
   Local frame: the grip's centre is the origin when held; the blade runs along
   the axis ax = (0, cos aim, sin aim): aim 0 = point up, PI/2 = level forward.
   Options: aim (held pitch), blade (m), col (steel), grip (leather), guard (brass/iron),
            placed: 'stuck' (point down in the earth) | 'flat' (lying), yaw, seed.
   Placed: {prop:'sword', x, z, yaw, placed:'stuck'}.  Held: FILM.hold('sword', {hand: 1, aim: 0.3}).
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, css, mix } = SE;
  const TAU = Math.PI * 2;
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  function tube(P, a, b, r0, r1, col, k, rimK) {
    const A = P.p(a[0], a[1], a[2]), M = P.p((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), B = P.p(b[0], b[1], b[2]);
    const poly = FIG.chaikin(FIG.ribbon([A, M, B], [r0 * A[3] + 0.45, (r0 + r1) / 2 * M[3] + 0.45, r1 * B[3] + 0.45], 1, 1), 1);
    P.fill(FIG.pathOf([poly]), col, k, rimK);
  }
  function geo(P, o) {
    let a, g0;
    if (P.held) { a = o.aim; g0 = [0, 0, 0]; }
    else if (o.placed === 'flat') { a = Math.PI / 2; g0 = [0, 0.03, -0.35]; }
    else { a = Math.PI - 0.12; g0 = [0, o.blade * 0.7, -0.05]; }
    const ax = [0, Math.cos(a), Math.sin(a)];
    return { ax, g0, pom: add(g0, ax, -0.11), gu: add(g0, ax, 0.055), b0: add(g0, ax, 0.065), tip: add(g0, ax, 0.065 + o.blade) };
  }
  LIB.registerProp('sword', {
    label: 'Sword',
    about: 'An arming sword with a fuller, a bar crossguard and a round pommel; held raised or lowered, or stuck point-down in the earth.',
    defaults: { aim: 0.3, blade: 0.8, col: '#a4a6ae', grip: '#3a2418', guard: '#a88446', placed: 'stuck', seed: 1 },
    center: [0, 0.35, 0.1],
    grip: [0, 0, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st, G = geo(P, o);
      const cx = [1, 0, 0];
      // blade: tapered, its flat toward local -z/+z; a dark fuller and a bright edge toward the light
      const hw = 0.024, b0 = G.b0, tip = G.tip;
      const mid = add(b0, G.ax, o.blade * 0.82);
      const blade = [add(b0, cx, -hw), add(mid, cx, -hw * 0.8), tip, add(mid, cx, hw * 0.8), add(b0, cx, hw)];
      P.fill(P.path(blade), o.col, 1.15, 0.9);
      // sky catching the flat: a lighter plane on the side toward the light
      const lx = P.light.lx;
      const half = lx >= 0 ? [b0, add(mid, cx, hw * 0.8), tip, mid] : [b0, add(mid, cx, -hw * 0.8), tip, mid];
      ctx.globalAlpha = 0.4; ctx.fillStyle = css(mix(st.shade(o.col, 1.4), st.pal.rim, 0.25)); P.path(half)(ctx); ctx.fill(); ctx.globalAlpha = 1;
      P.line(add(b0, G.ax, 0.02), add(b0, G.ax, o.blade * 0.7), 0.007, P.shade(o.col, 0.6), 0.8);
      ctx.globalAlpha = P.rimA * 0.9; P.line(add(b0, cx, hw * (lx >= 0 ? 1 : -1)), add(mid, cx, hw * 0.8 * (lx >= 0 ? 1 : -1)), 0.004, P.rimC, P.rimA); ctx.globalAlpha = 1;
      // the crossguard, the grip and the pommel
      tube(P, add(G.gu, cx, -0.1), add(G.gu, cx, 0.1), 0.012, 0.012, o.guard, 1.0, 0.8);
      tube(P, add(G.g0, G.ax, -0.09), add(G.g0, G.ax, 0.045), 0.016, 0.014, o.grip, 0.9, 0.5);
      const pm = P.p(G.pom[0], G.pom[1], G.pom[2]);
      P.fill((c) => { c.beginPath(); c.arc(pm[0], pm[1], 0.026 * pm[3] + 0.6, 0, TAU); }, o.guard, 1.0, 0.8);
      if (!P.held && o.placed !== 'flat') {
        const g = P.p(0, 0, 0);
        ctx.fillStyle = css(st.shade('#2a2018', 0.8), 0.7); ctx.beginPath(); ctx.ellipse(g[0], g[1], 0.08 * g[3] + 1, 0.025 * g[3] + 0.6, 0, 0, TAU); ctx.fill();
      }
      void clamp;
    },
    shadow(G, o) { const g = geo({ held: false }, o); G.line(g.pom, g.tip, 0.03); },
    catalog: { set: 'battlefield', at: { x: 0.3, z: 6.5 }, o: { yaw: 0.4, placed: 'stuck' }, cam: { x: 0.6, y: 1.0, z: 4.6, yaw: 0.0, F: 1200, py: 330 } },
  });
})();
