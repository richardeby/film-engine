/* scenes/musicvideo/moves/timeoutt.js [FIGURE move, Codex, 2026-12-04]: Make a T at chest height on 1.
   Right fingers upright, left hand across their top; hold then release. opts: seed (head emphasis). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('timeoutt', {
    about: 'make a clear time out T with flat hands at the chest, hold, then release',
    beats: 4, accent: [0], hold: [0.06, 0.48], travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3711);
      const t = u < 0.48 ? 1 : u < 0.75 ? 1 - U.smooth(U.seg(u, 0.48, 0.75)) : U.smooth(U.seg(u, 0.85, 1));
      const p = F.stand({dip: 0.012 + 0.004 * t});
      p.spine.lean = 0.035 * t; p.head.nod = 0.07 * a * t; p.breath = 0.4;
      p.armR.ik = [0.04 + 0.14 * t, -0.275 + 0.13 * t, 0.13 - 0.115 * t];
      p.armL.ik = [0.04 + 0.14 * t, -0.275 + 0.203 * t, -0.13 + 0.103 * t];
      p.armR.elbow = [-0.4, -1, 0.85]; p.armL.elbow = [-0.4, -1, -0.85];
      p.armR.hand = p.armL.hand = 'open';
      p.armR.fingers = [0, 1, 0]; p.armL.fingers = [0, -(1 - t), t];
      return p;
    },
  });
})();
