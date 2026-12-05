/* scenes/musicvideo/moves/heartbeat.js [FIGURE move, Codex, 2026-12-04]: A double thump over the heart.
   Two beats; contact on beat 1 and its half beat (u 0, 0.25), then recover. opts: seed (lean size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('heartbeat', {
    about: 'a right fist thumps the heart twice while the body leans into each beat',
    beats: 2, accent: [0], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3707);
      const hit = U.pulse(u, 0, 0.12) + U.pulse(u, 0.25, 0.12);
      const p = F.stand({dip: 0.01 + 0.006 * hit});
      p.spine.lean = 0.025 + 0.065 * a * hit; p.head.nod = 0.035 + 0.09 * hit;
      p.armL.swing = 0.025; p.armL.bend = 0.22; p.armL.hand = 'open'; p.breath = 0.4;
      const R = F.solve(p), hint = [-0.4, -1, 0.9];
      let target = V.addk(V.addk(V.addk(R.neck, R.spineUp, -0.105), R.chestRight, -0.045), R.chestFwd, 0.09 + 0.075 * (1 - hit));
      const arm = F.ik(R.armR.sh, target, F.BONES.upper, F.BONES.fore + F.HAND, hint);
      p.armR.ik = V.addk(arm.mid, V.norm(V.sub(arm.end, arm.mid)), F.BONES.fore);
      p.armR.from = 'floor'; p.armR.elbow = hint; p.armR.hand = 'fist';
      return p;
    },
  });
})();
