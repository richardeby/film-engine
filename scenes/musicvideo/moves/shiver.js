/* scenes/musicvideo/moves/shiver.js [FIGURE move, Codex, 2026-12-04]: Hug the upper arms,
   rub and shake in a periodic shiver, stamp right on 2 and left on 4. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('shiver', {
    about: 'hug and rub the upper arms, shiver quickly and stamp out the cold',
    beats: 4, accent: [0.25, 0.75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = 0.95 + 0.1 * U.hash(o.seed || 0, 12008);
      const shake = Math.sin(U.TAU * 20 * u), rub = Math.sin(U.TAU * 4 * u);
      const p = F.stand({ width: 0.045, toe: 0, dip: 0.027 + 0.002 * shake });
      p.root.z = 0.002 * a * shake; p.spine.twist = 0.022 * shake;
      p.spine.lean = 0.09; p.spine.bend = 0.12; p.shrug = 0.8 + 0.08 * shake;
      p.head.nod = 0.22; p.head.tilt = 0.025 * shake; p.breath = 0.3;
      for (const [s, side, start, end] of [['R', 1, 0.08, 0.25], ['L', -1, 0.58, 0.75]]) {
        const w = U.seg(u, start, end), lift = 0.045 * Math.sin(Math.PI * w) ** 2;
        p['leg' + s].ik[1] += lift;
        p['leg' + s].knee = [1, 0, -side * 0.1];
        // Forward elbows wrap the forearms around the shirt; stagger the crossing.
        p['arm' + s].ik = [0.12 + side * 0.006, -0.075 + side * (0.014 + 0.005 * rub), -side * 0.085];
        p['arm' + s].elbow = [1, -0.7, side * 1.3];
        p['arm' + s].hand = 'open'; p['arm' + s].fingers = [0, -0.8, -side];
      }
      return p;
    },
  });
})();
