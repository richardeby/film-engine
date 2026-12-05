/* scenes/musicvideo/moves/weighoptions.js [FIGURE move, Codex, 2026-12-04]: Two imaginary scale pans.
   Right sinks on 1, left on 3, and the head follows the heavier side. opts: seed (small height variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('weighoptions', {
    about: 'weigh two choices in open palms, tilting toward the heavier one',
    beats: 4, accent: [0, 0.5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3702);
      const scale = Math.cos(U.TAU * u), p = F.stand({dip: 0.012});
      p.root.z = 0.012 * scale; p.spine.side = 0.035 * scale;
      p.head.tilt = 0.15 * a * scale; p.head.turn = 0.12 * scale;
      p.head.nod = 0.08; p.breath = 0.4;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].ik = [0.135, -0.135 - side * 0.085 * a * scale, side * 0.225];
        p[key].elbow = [-0.45, -1, side * 0.9];
        p[key].hand = 'open'; p[key].fingers = [1, 0, 0];
      }
      return p;
    },
  });
})();
