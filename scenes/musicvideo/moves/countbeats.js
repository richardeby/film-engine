/* scenes/musicvideo/moves/countbeats.js [FIGURE move, Codex, 2026-12-04]: Count three points, then open out.
   Right fist meets the open left palm on 1, 2, 3; both hands open on 4. opts: seed (nod size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('countbeats', {
    about: 'tap three points into the left palm, then open both hands to explain',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3703);
      const tap = U.pulse(u, 0, 0.105) + U.pulse(u, 0.25, 0.105) + U.pulse(u, 0.5, 0.105);
      const open = U.pulse(u, 0.75, 0.19), p = F.stand({dip: 0.01 + 0.005 * tap});
      p.spine.lean = 0.025 + 0.025 * tap; p.head.nod = 0.03 + 0.12 * a * tap;
      p.root.z = -0.008 * (1 - open); p.breath = 0.4;
      p.armL.ik = [0.16 - 0.035 * open, -0.15 + 0.035 * open, -0.075 - 0.17 * open];
      p.armL.elbow = [-0.3, -1, -0.7]; p.armL.hand = 'open'; p.armL.fingers = [open, 0, 1 - open];
      const R = F.solve(p);
      const palm = V.addk(R.armL.wrist, R.armL.fingers, F.BONES.hand * 1.5);
      const strike = V.add(palm, [0, 0.035 + 0.095 * (1 - tap), 0]);
      const outward = V.add(R.neck, [0.125, -0.115, 0.245]);
      const target = V.lerp(strike, outward, open), hint = [-0.3, -1, 0.8];
      const arm = F.ik(R.armR.sh, target, F.BONES.upper, F.BONES.fore + F.HAND, hint);
      p.armR.ik = V.addk(arm.mid, V.norm(V.sub(arm.end, arm.mid)), F.BONES.fore);
      p.armR.from = 'floor'; p.armR.elbow = hint;
      p.armR.hand = open > 0.32 ? 'open' : 'fist'; p.armR.fingers = [1, 0, 0];
      return p;
    },
  });
})();
