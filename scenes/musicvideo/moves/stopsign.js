/* scenes/musicvideo/moves/stopsign.js [FIGURE move, Codex, 2026-12-04]: A firm palm-out stop on 1.
   Hold through beat 2, lower on 3, prepare before the seam. opts: seed (small head emphasis). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('stopsign', {
    about: 'plant firmly and thrust one open palm forward, hold, then lower it',
    beats: 4, accent: [0], hold: [0.06, 0.45], travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3710);
      const stop = u < 0.45 ? 1 : u < 0.72 ? 1 - U.smooth(U.seg(u, 0.45, 0.72)) : U.smooth(U.seg(u, 0.85, 1));
      const p = F.stand({width: 0.09, stagger: 0.035, dip: 0.015 + 0.006 * stop});
      p.root.x = -0.008 * stop; p.spine.lean = -0.04 * stop;
      p.head.nod = 0.055 * a * stop; p.breath = 0.4;
      p.armR.ik = [0.035 + 0.225 * stop, -0.275 + 0.23 * stop, 0.13 + 0.045 * stop];
      p.armR.elbow = [-0.4, -1, 0.7]; p.armR.hand = 'open'; p.armR.fingers = [0, 1, 0];
      p.armL.swing = -0.025; p.armL.bend = 0.15; p.armL.hand = 'open';
      return p;
    },
  });
})();
