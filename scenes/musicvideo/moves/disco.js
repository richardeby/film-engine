/* scenes/musicvideo/moves/disco.js [FIGURE move, Codex, 2026-12-04]: Two-beat disco point:
   high right on 1, low across the left hip on 2, with a hip sway. opts: seed (small groove variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('disco', {
    about: 'a high disco point sweeps down across the hips with a proud hip sway',
    beats: 2, accent: [0, .5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1801), c = Math.cos(T * u), k = (1 + c) / 2;
      const p = F.stand({width: .095, dip: .014 + .017 * U.dip(u, 2)});
      p.root.z = .024 * c; p.hips.roll = -.055 * c;
      p.hips.yaw = .12 * c; p.spine.twist = -.16 * c; p.spine.side = -.065 * c;
      // The diagonal travels below the head until it is safely outside the face silhouette.
      p.armR.ik = [.07 - .08 * k, -.24 + .43 * U.smooth(U.seg(k,.2,1)),
        -.055 + .33 * U.smooth(U.seg(k,0,.6))];
      p.armR.elbow = [-.3, -.8, 1]; p.armR.hand = 'point';
      p.armR.fingers = [.08, -.8 + 1.7 * k, -.6 + 1.4 * k];
      p.armL.ik = [.025, -.245, -.12]; p.armL.elbow = [-.4, -.2, -1.5]; p.armL.hand = 'open';
      p.head.turn = .12 * c; p.head.nod = -.08 * k + .06 * (1 - k);
      p.breath = .45 + .12 * a * k; return p;
    }
  });
})();
