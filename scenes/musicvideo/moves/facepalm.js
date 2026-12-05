/* scenes/musicvideo/moves/facepalm.js [FIGURE move, Codex, 2026-12-04]: THE FACEPALM.
   The palm meets the bowed forehead ON beat 1, holds with a slow head shake, and drops on 4.
   Solve the head once, then aim the hand outside its surface. opts: seed, t (held life). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('facepalm', {
    about: 'a slumped forehead meets an open palm, shakes slowly, then lets go',
    beats: 4, accent: [0], hold: [0.1, 0.7], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 1901);
      const start = o.seed === undefined ? 0.91 : 0.908 + 0.004 * U.hash(o.seed, 1902);
      const k = u < 0.7 ? 1 : u < 0.86 ? 1 - U.smooth(U.seg(u, 0.7, 0.86)) : U.smooth(U.seg(u, start, 1));
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.45));
      const p = F.stand({ dip: 0.01 + 0.012 * k });
      p.spine.lean = 0.1 * k; p.spine.bend = 0.12 * a * k;
      p.head.nod = (0.39 * a + 0.035 * U.pulse(u, 0, 0.075)) * k;
      p.head.turn = 0.13 * life * k; p.head.tilt = -0.035 * k;
      p.breath = 0.25 + 0.05 * life * k;
      p.armL.swing = 0.015; p.armL.bend = 0.17; p.armL.hand = 'open';
      const R = F.solve(p);
      const contact = V.addk(V.addk(R.head, R.headFwd, 0.109), R.headUp, 0.028);
      const rest = V.add(R.armR.sh, [0.065, -0.30, 0.025]);
      const hand = V.lerp(rest, contact, k), hint = [-0.3, -1, 0.7];
      // Treat wrist-to-hand as extra forearm length to place the hand centre exactly.
      const arm = F.ik(R.armR.sh, hand, F.BONES.upper, F.BONES.fore + F.HAND, hint);
      p.armR.from = 'floor'; p.armR.ik = V.addk(arm.mid, V.norm(V.sub(arm.end, arm.mid)), F.BONES.fore);
      p.armR.elbow = hint; p.armR.hand = 'open';
      return p;
    },
  });
})();
