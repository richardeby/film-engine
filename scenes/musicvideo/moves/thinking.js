/* scenes/musicvideo/moves/thinking.js [FIGURE move, Codex, 2026-12-04]: THINKING IT OVER.
   The right fist sits below the chin; the left hand supports its elbow across the body.
   Slow sway and nod, with little taps on beats 1 and 3. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('thinking', {
    about: 'a fist under the chin and the other hand supporting its elbow',
    beats: 4, accent: [0, 0.5], hold: null, views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 2001);
      const lag = o.seed === undefined ? 0.06 : 0.055 + 0.01 * U.hash(o.seed, 2002);
      const tap = U.pulse(u, 0, 0.09) + U.pulse(u, 0.5, 0.09);
      const p = F.stand({ dip: 0.009 + 0.003 * U.dip(u, 2) });
      p.root.z = 0.018 * a * Math.sin(TAU * u);
      p.spine.side = -0.025 * Math.sin(TAU * u); p.spine.lean = 0.025;
      p.head.nod = 0.1 + 0.07 * a * Math.cos(TAU * (u - lag)); p.head.tilt = 0.16 * a;
      p.head.turn = -0.12; p.breath = 0.35 + 0.08 * Math.sin(TAU * u);
      const R = F.solve(p), hintR = [-0.3, -1, 0.45], hintL = [-0.3, -1, -0.6];
      const hand = V.add(R.head, [0.035, -0.112 + 0.006 * tap, 0.018]);
      const right = F.ik(R.armR.sh, hand, F.BONES.upper, F.BONES.fore + F.HAND, hintR);
      p.armR.from = 'floor'; p.armR.ik = V.addk(right.mid, V.norm(V.sub(right.end, right.mid)), F.BONES.fore);
      p.armR.elbow = hintR; p.armR.hand = 'fist';
      const support = V.add(right.mid, [0.006, -0.025, -0.012]);
      const left = F.ik(R.armL.sh, support, F.BONES.upper, F.BONES.fore + F.HAND, hintL);
      p.armL.from = 'floor'; p.armL.ik = V.addk(left.mid, V.norm(V.sub(left.end, left.mid)), F.BONES.fore);
      p.armL.elbow = hintL; p.armL.hand = 'open';
      return p;
    },
  });
})();
