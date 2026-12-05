/* scenes/musicvideo/moves/cabbagepatch.js [FIGURE move, Codex, 2026-12-04]: Two-beat cabbage
   patch: paired fists stir a broad circle below the chest, hips rocking underneath. opts: seed (groove size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('cabbagepatch', {
    about: 'paired fists stir big circles while the hips rock and knees bounce',
    beats: 2, accent: [0, .5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1806), c = Math.cos(T * u), s = Math.sin(T * u);
      const p = F.stand({width: .095, dip: .018 + .023 * U.dip(u, 2)});
      p.root.z = .026 * c; p.hips.yaw = .1 * c; p.spine.twist = -.19 * c;
      p.spine.side = .065 * c; p.spine.lean = .045 + .055 * (1 + s) / 2;
      for (const [side, sign] of [['L', -1], ['R', 1]]) Object.assign(p['arm' + side], {
        ik: [.18 + .055 * s, -.115 + .035 * s, .095 * a * c + sign * .043],
        elbow: [-.6, -.9, sign], hand: 'fist'});
      p.head.nod = .06 + .1 * U.dip(u - .02, 2); p.head.tilt = -.05 * c; p.breath = .45;
      return p;
    }
  });
})();
