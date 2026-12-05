/* scenes/musicvideo/moves/framehands.js [FIGURE move, Codex, 2026-12-04]: Frame a picture in open hands.
   A half step back lands on 3 as the frame widens; return before the seam. opts: seed (frame width). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const arc = (a, b, w) => [U.lerp(a, b, U.smooth(w)), F.ANKLE + 0.05 * Math.sin(Math.PI * w) ** 2, 0.075];
  F.define('framehands', {
    about: 'frame a shot with angled palms and step half back to widen the picture',
    beats: 4, accent: [0.5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.98 + 0.04 * U.hash(o.seed, 3705);
      const wide = u < 0.5 ? U.smooth(U.seg(u, 0.30, 0.5)) : 1 - U.smooth(U.seg(u, 0.73, 0.94));
      const p = F.stand({toe: 0, dip: 0.014 + 0.006 * wide});
      p.legR.ik = u < 0.32 ? [0, F.ANKLE, 0.075] : u < 0.5 ? arc(0, -0.13, (u - 0.32) / 0.18) :
        u < 0.75 ? [-0.13, F.ANKLE, 0.075] : u < 0.94 ? arc(-0.13, 0, (u - 0.75) / 0.19) : [0, F.ANKLE, 0.075];
      p.root.x = -0.045 * wide; p.root.z = -0.009 * wide;
      p.spine.lean = 0.035 - 0.055 * wide; p.head.tilt = 0.07 * a; p.head.nod = 0.025;
      p.breath = 0.4;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].ik = [0.14 - 0.04 * wide, -0.065 + 0.07 * wide, side * (0.19 + 0.08 * a * wide)];
        p[key].hand = 'open'; p[key].fingers = [0, 1, side * 0.65]; p[key].elbow = [-0.4, -1, side * 0.9];
      }
      return p;
    },
  });
})();
