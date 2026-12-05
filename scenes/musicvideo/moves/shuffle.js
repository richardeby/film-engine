/* scenes/musicvideo/moves/shuffle.js [FIGURE move, Codex, 2026-12-04]: Heel and ball T-step pivots under a running-man knee kick.
   Fixed 2026-12-04 (Codex): Swivels turned a nearly flat sole and kicks scuffed; clear the sole before yaw and forward travel. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('shuffle', {
    about: 'heel and ball swivels with a lifted knee kick and loose pumping arms',
    beats: 2, accent: [0, .5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 801), kick = U.dip(u, 2);
      const swivel = Math.sin(T * u) ** 2, heel = u < .5;
      const yaw = (heel ? -.48 : .38) * swivel * U.smooth(U.seg(Math.abs((heel ? -.28 : .35) * swivel), .02, .10)), pitch = (heel ? -.28 : .35) * swivel;
      const p = F.stand({width: .09, toe: 0, dip: .019 + .025 * a * kick});
      p.root.z = -.025; p.root.x = .012 * kick;
      p.legL.ik = F.footAt(heel ? -F.BONES.heel : F.BONES.ball, -.09, pitch, heel ? 'heel' : 'ball', yaw);
      p.legL.foot = pitch; p.legL.yaw = yaw;
      // Each kick returns to this exact spot with zero vertical and horizontal speed.
      p.legR.ik = [.19 * kick * U.smooth(U.seg(kick, 0, .08)), F.ANKLE + .15 * kick, .09];
      p.hips.yaw = .06 * Math.sin(T * u); p.spine.twist = -.09 * Math.sin(T * u);
      p.spine.lean = .035 + .055 * kick; p.head.nod = .04 + .18 * U.dip(u - .018, 2);
      for (const [side, sign] of [['R', 1], ['L', -1]]) {
        Object.assign(p['arm' + side], {swing: -.24 + sign * .33 * Math.cos(T * u), bend: .8,
          spread: .17, hand: 'open'});
      }
      p.breath = .45; return p;
    }
  });
})();
