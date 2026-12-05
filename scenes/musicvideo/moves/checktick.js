/* scenes/musicvideo/moves/checktick.js [FIGURE move, Codex, 2026-12-04]: Tick high, middle, low on 1-3.
   Each tick has a short downstroke and long rising finish; fist pump on 4. opts: seed (nod size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const KEYS = [[0, 0.025, 0.28, 0.13], [0.055, 0.025, 0.28, 0.13],
    [0.13, -0.075, 0.14, 0.14], [0.18, -0.125, 0.18, 0.14], [0.25, -0.065, 0.28, 0.13],
    [0.305, -0.065, 0.28, 0.13], [0.38, -0.165, 0.14, 0.14], [0.43, -0.215, 0.18, 0.14],
    [0.5, -0.155, 0.28, 0.13], [0.55, -0.155, 0.28, 0.13], [0.64, -0.20, 0.20, 0.08],
    [0.75, 0.015, 0.23, 0.05], [0.80, 0.015, 0.23, 0.05],
    [0.88, -0.025, 0.14, 0.14], [0.93, -0.075, 0.18, 0.14], [1, 0.025, 0.28, 0.13]]
    .map(([u, y, z, x]) => ({u, y, z, x, stop: true}));
  F.define('checktick', {
    about: 'tick three points down a list in the air, then give a satisfied fist pump',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3712);
      const hit = U.dip(u, 4), p = F.stand({dip: 0.012 + 0.004 * hit});
      p.armR.ik = [U.track(KEYS, u, 'x'), U.track(KEYS, u, 'y'), U.track(KEYS, u, 'z')];
      p.armR.elbow = [-0.4, -1, 0.9]; p.armR.hand = u > 0.60 && u < 0.84 ? 'fist' : 'point';
      p.armR.fingers = [1, 0, 0];
      p.armL.swing = 0.02; p.armL.bend = 0.23; p.armL.hand = 'open';
      p.spine.lean = 0.025 + 0.02 * hit; p.head.nod = 0.03 + 0.11 * a * hit;
      p.head.turn = 0.10; p.breath = 0.4;
      return p;
    },
  });
})();
