/* scenes/musicvideo/moves/laugh.js [FIGURE move, Codex, 2026-12-04]: LAUGHING HARD.
   Throw the body back ON 1, fold over a hand on the belly ON 3; shoulders shake on eighths.
   A solved belly target follows the leaning spine without entering the torso. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  F.define('laugh', {
    about: 'laughing back then folding over the belly, shoulders shaking on eighths',
    beats: 4, accent: [0, 0.5], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3601);
      const phase = u + 0.3 * (a - 1) * Math.sin(TAU * u);
      const fold = 0.5 - 0.5 * Math.cos(TAU * phase), shake = U.dip(u, 8);
      const p = F.stand({ dip: 0.012 + 0.025 * fold + 0.006 * shake });
      p.spine.lean = a * (-0.2 + 0.53 * fold); p.spine.bend = 0.15 * fold;
      p.head.nod = -0.3 + 0.62 * fold; p.head.tilt = 0.04 * Math.sin(TAU * 2 * u);
      p.shrug = 0.15 + 0.7 * shake; p.breath = 0.4 + 0.2 * shake;
      p.armL.swing = 0.04 + 0.08 * fold; p.armL.spread = 0.2; p.armL.bend = 0.3; p.armL.hand = 'open';
      const R = F.solve(p), hand = V.add(V.addk(R.waist, R.spineUp, 0.025), V.mul(R.chestFwd, 0.115));
      const rest = V.add(R.armR.sh, [0.085, -0.27, 0.08]);
      const target = V.lerp(rest, hand, U.smooth(fold)), hint = [-0.5, -0.6, 1];
      const arm = F.ik(R.armR.sh, target, F.BONES.upper, F.BONES.fore + F.HAND, hint);
      p.armR.from = 'floor'; p.armR.ik = V.addk(arm.mid, V.norm(V.sub(arm.end, arm.mid)), F.BONES.fore);
      p.armR.elbow = hint; p.armR.hand = 'open'; p.armR.fingers = [0, 0.25, -1];
      return p;
    },
  });
})();
