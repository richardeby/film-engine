/* scenes/musicvideo/moves/fanself.js [FIGURE move, Codex, 2026-12-04]: Fan beside the
   right cheek, tug the collar with the left, breathe heavily and sag. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('fanself', {
    about: 'fan beside the cheek, pull the collar and sag through a heavy breath',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['3q', 'front'],
    pose(u, o) {
      const fan = Math.sin(U.TAU * 8 * u), breath = U.dip(u, 1);
      const p = F.stand({ width: 0.085, dip: 0.016 + 0.022 * (1 - breath) });
      p.root.z = -0.022; p.spine.lean = 0.035 + 0.09 * (1 - breath);
      p.spine.bend = 0.07 * (1 - breath); p.head.nod = -0.26;
      p.head.tilt = -0.1; p.shrug = 0.12 * breath; p.breath = 0.1 + 0.8 * breath;
      p.armR.ik = [0.065 + 0.025 * fan, 0.075, 0.27 + 0.035 * fan];
      p.armR.elbow = [-0.5, -0.7, 1.2]; p.armR.hand = 'open';
      p.armR.fingers = [-0.4 * fan, 1, -0.2];
      p.armL.ik = [0.085 + 0.02 * U.dip(u, 2), -0.055, -0.035];
      p.armL.elbow = [-0.4, -1, -0.8]; p.armL.hand = 'fist';
      p.head.turn = -0.07 - 0.06 * U.hash(o.seed || 0, 12009); return p;
    },
  });
})();
