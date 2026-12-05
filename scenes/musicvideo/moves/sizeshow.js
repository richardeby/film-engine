/* scenes/musicvideo/moves/sizeshow.js [FIGURE move, Codex, 2026-12-04]: Show big on 1 and small on 3.
   Four-beat loop with planted feet and a little weight transfer. opts: seed (small width variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('sizeshow', {
    about: 'open wide for this big, then bring the palms close for this small',
    beats: 4, accent: [0, 0.5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3701);
      const wide = 0.5 + 0.5 * Math.cos(U.TAU * u), hit = U.dip(u, 2);
      const p = F.stand({dip: 0.009 + 0.006 * hit});
      p.root.z = 0.012 * (2 * wide - 1); p.spine.side = -0.025 * (2 * wide - 1);
      p.spine.lean = 0.025 + 0.025 * (1 - wide); p.head.nod = 0.025 + 0.07 * hit;
      p.breath = 0.4;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].ik = [0.16 - 0.055 * wide, -0.13 + 0.055 * wide, side * (0.055 + 0.245 * a * wide)];
        p[key].elbow = [-0.35, -1, side * 0.8];
        p[key].hand = 'open'; p[key].fingers = [0, 1, 0];
      }
      return p;
    },
  });
})();
