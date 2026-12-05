/* scenes/musicvideo/moves/airguitar.js [FIGURE move, Codex, 2026-12-04]: A full windmill finishes on beat one, then three low strums; no instrument. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('airguitar', {
    about: 'a big windmill into beat one, low strums and a rocking wide stance',
    beats: 4, accent: [0, .25, .5, .75], hold: null, views: ['front', 'front-3q'], travel: 0,
    pose(u, o) {
      const dip = U.dip(u, 4), a = .97 + .06 * U.hash(o.seed || 0, 803);
      const p = F.stand({width: .14, toe: .15, dip: .026 + .027 * dip});
      p.spine.lean = -.16 - .025 * dip; p.spine.twist = .055 * Math.sin(U.TAU * u);
      p.root.z = .018 * Math.sin(U.TAU * u); p.head.nod = -.08 + .42 * a * dip;
      p.armL.ik = [.13, -.055 + .025 * Math.sin(U.TAU * u), -.29 - .025 * Math.sin(U.TAU * u)];
      p.armL.elbow = [-.3, -1, -1]; p.armL.hand = 'fist';
      let x = 0, y = -.24 + .12 * Math.sin(Math.PI * 4 * u) ** 2;
      if (u > .75) {
        const angle = -Math.PI / 2 + U.TAU * U.smooth((u - .75) / .25);
        x = .19 * Math.cos(angle); y = -.03 + .21 * Math.sin(angle);
      }
      p.armR.ik = [x, y, .245]; p.armR.elbow = [-1, -.35, 1.5]; p.armR.hand = 'fist';
      p.breath = .6; return p;
    }
  });
})();
