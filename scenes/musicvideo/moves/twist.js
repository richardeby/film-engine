/* scenes/musicvideo/moves/twist.js [FIGURE move, Codex, 2026-12-04]: Two beats of opposite
   hip and shoulder twists, fixed ball pivots and springy knees. opts: seed (small twist variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('twist', {
    about: 'ball pivots and bent knees twist under counter swinging shoulders',
    beats: 2, accent: [0, .5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1802), c = Math.cos(T * u), yaw = .38 * a * c;
      const p = F.stand({width: .085, toe: 0, dip: .025 + .025 * U.dip(u, 2)});
      p.root.x = .018; p.root.z = .018 * c; p.hips.yaw = .32 * a * c;
      p.spine.twist = -.65 * a * c; p.spine.side = -.045 * c; p.spine.lean = .045;
      for (const [side, s] of [['L', -1], ['R', 1]]) {
        const leg = p['leg' + side]; leg.foot = .3;
        leg.ik = F.footAt(F.BONES.ball, s * .085, .3, 'ball', yaw); leg.yaw = yaw;
        Object.assign(p['arm' + side], {ik: [.15 + s * .045 * c, -.15 + s * .025 * c, s * .14 - .065 * c],
          elbow: [-.6, -.8, s], hand: 'fist'});
      }
      p.head.turn = .18 * c; p.head.nod = .07 + .08 * U.dip(u, 2); p.breath = .4;
      return p;
    }
  });
})();
