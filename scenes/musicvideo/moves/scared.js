/* scenes/musicvideo/moves/scared.js [FIGURE move, Codex, 2026-12-04]: Recoil on 1,
   cower with crossed forearms, tremble and peek, then cautiously unfold. opts: seed, t (held life). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('scared', {
    about: 'shrink back behind crossed forearms, tremble, peek out and retreat',
    beats: 4, accent: [0], hold: [0.08, 0.55], travel: 0, views: ['3q', 'side'],
    pose(u, o) {
      const a = 0.97 + 0.06 * U.hash(o.seed || 0, 12001);
      const k = u < 0.55 ? 1 : u < 0.82 ? 1 - U.smooth(U.seg(u, 0.55, 0.82)) : U.smooth(U.seg(u, 0.86, 1));
      const t = o.t === undefined ? u : o.t * 0.4;
      const shake = Math.sin(TAU * 16 * t) * k, peek = U.pulse(t, 0.375, 0.12) * k;
      const p = F.stand({ width: 0.085, dip: 0.012 + 0.105 * k });
      p.root.x = -0.055 * k; p.root.z = 0.003 * shake;
      p.spine.lean = -0.18 * k; p.spine.bend = 0.32 * k;
      p.spine.twist = 0.07 * k + 0.014 * shake; p.shrug = 0.85 * k;
      p.head.nod = (0.48 - 0.56 * peek) * k; p.head.turn = -0.2 * k;
      p.breath = 0.25 + 0.07 * Math.sin(TAU * 4 * t) * k;
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['arm' + s].ik = [0.07 + 0.065 * k, -0.27 + (side === 1 ? 0.225 : 0.19) * k + 0.002 * shake, side * (0.12 - 0.20 * k)];
        p['arm' + s].elbow = [-0.25, -0.7, side * 1.5];
        p['arm' + s].hand = 'open'; p['arm' + s].fingers = [0, 0.7 * a, -side];
      }
      return p;
    },
  });
})();
