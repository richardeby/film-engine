/* scenes/musicvideo/moves/headinhands.js [FIGURE move, Codex, 2026-12-04]: DESPAIR.
   The face drops into two palms ON 1; breathe in the hold and lift away on 4.
   One solve locates the head; extended-forearm IK keeps each palm outside it. opts: seed, t. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('headinhands', {
    about: 'the face drops into both palms, breathes there, then slowly lifts',
    beats: 4, accent: [0], hold: [0.08, 0.7], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3101);
      const k = u < 0.7 ? 1 : u < 0.86 ? 1 - U.smooth(U.seg(u, 0.7, 0.86)) : U.smooth(U.seg(u, 1 - 0.11 * a, 1));
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.4));
      const p = F.stand({ dip: 0.008 + 0.018 * k });
      p.spine.lean = 0.13 * k; p.spine.bend = (0.22 * a + 0.015 * life) * k;
      p.head.nod = 0.52 * k; p.shrug = 0.32 * k;
      p.breath = 0.3 + 0.07 * life * k;
      const R = F.solve(p);
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        const contact = V.add(V.addk(R.head, R.headFwd, 0.116), [0, 0, side * 0.045]);
        const rest = V.add(R[key].sh, [0.065, -0.295, side * 0.03]);
        const hand = V.lerp(rest, contact, k), hint = [-0.25, -1, side * 0.6];
        const arm = F.ik(R[key].sh, hand, F.BONES.upper, F.BONES.fore + F.HAND, hint);
        p[key].from = 'floor'; p[key].ik = V.addk(arm.mid, V.norm(V.sub(arm.end, arm.mid)), F.BONES.fore);
        p[key].elbow = hint; p[key].hand = 'open'; p[key].fingers = [0, 1, side * 0.15];
      }
      return p;
    },
  });
})();
