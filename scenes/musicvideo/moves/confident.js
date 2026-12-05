/* scenes/musicvideo/moves/confident.js [FIGURE move, Codex, 2026-12-04]: CONFIDENT.
   Fists on the sides of the hips, elbows out, proud chest and a small beat-one nod.
   A slow weight shift stays over two planted feet. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('confident', {
    about: 'hands on hips, chest proud, a knowing nod and an easy weight shift',
    beats: 4, accent: [0], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3501);
      const sway = Math.sin(TAU * u), nod = U.pulse(u, 0, 0.12 * a);
      const p = F.stand({ width: 0.09, dip: 0.009 + 0.004 * nod });
      p.root.z = 0.022 * a * sway; p.hips.roll = -0.025 * sway;
      p.spine.lean = -0.075; p.spine.bend = -0.035; p.spine.side = -0.025 * sway;
      p.head.nod = -0.18 + 0.3 * a * nod; p.head.turn = 0.12 * sway;
      p.breath = 0.7 + 0.12 * Math.sin(TAU * (u - 0.1));
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].from = 'hip'; p[key].ik = [0.035, 0.06, side * 0.14];
        p[key].elbow = [-0.2, -0.3, side]; p[key].hand = 'fist';
      }
      return p;
    },
  });
})();
