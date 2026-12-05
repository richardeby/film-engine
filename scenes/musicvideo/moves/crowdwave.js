/* scenes/musicvideo/moves/crowdwave.js [FIGURE move, Codex, 2026-12-04]: Open hands overhead, two beats across and two beats back, with the weight following. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('crowdwave', {
    about: 'both open hands wave overhead as the whole crowd sways side to side',
    beats: 4, accent: [0, .5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const s = Math.cos(U.TAU * u), a = .97 + .06 * U.hash(o.seed || 0, 806);
      const p = F.stand({width: .10, toe: 0, dip: .014 + .008 * s * s});
      p.root.z = .035 * s; p.spine.side = .17 * a * s; p.hips.roll = -.025 * s;
      p.head.tilt = .08 * s; p.head.nod = -.12; p.breath = .55;
      for (const [side, sign] of [['R', 1], ['L', -1]]) {
        Object.assign(p['arm' + side], {ik: [0, .215, sign * .19 + .018 * s],
          elbow: [0, -1, sign * 2], hand: 'open', fingers: [0, 1, .22 * s]});
      }
      return p;
    }
  });
})();
