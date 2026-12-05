/* scenes/musicvideo/moves/shy.js [FIGURE move, Codex, 2026-12-04]: Four beats of inward
   shoulders and low clasped hands, a ball-pivot fidget and a fleeting glance away. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('shy', {
    about: 'clasp the hands low, twist a toe and steal a small glance up and away',
    beats: 4, accent: [0.5], hold: null, travel: 0, views: ['3q', 'front'],
    pose(u, o) {
      const sway = Math.sin(U.TAU * u), glance = U.pulse(u, 0.5, 0.18);
      const yaw = 0.25 * Math.sin(U.TAU * 2 * u), pitch = 0.28;
      const p = F.stand({ width: 0.065, toe: 0, dip: 0.02 });
      p.root.z = -0.018 + 0.009 * sway; p.spine.side = 0.025 * sway;
      p.legR.ik = F.footAt(F.BONES.ball + 0.035, 0.07, pitch, 'ball', yaw);
      p.legR.foot = pitch; p.legR.yaw = yaw;
      p.spine.lean = 0.07; p.spine.bend = 0.13; p.spine.twist = -0.09 + 0.025 * sway;
      p.shrug = 0.3; p.head.nod = 0.38 - 0.4 * glance;
      p.head.turn = -0.15 - 0.4 * glance; p.head.tilt = 0.14 + 0.025 * U.hash(o.seed || 0, 12007);
      p.breath = 0.25 + 0.08 * sway;
      p.armL.ik = [0.085, -0.245, -0.023]; p.armR.ik = [0.09, -0.25, 0.023];
      p.armL.elbow = [-0.35, -1, -0.6]; p.armR.elbow = [-0.35, -1, 0.6];
      p.armL.hand = p.armR.hand = 'open'; return p;
    },
  });
})();
