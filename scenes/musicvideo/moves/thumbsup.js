/* scenes/musicvideo/moves/thumbsup.js [FIGURE move, Codex, 2026-12-04]: THUMBS UP.
   Punch forward ON beat 1, with a nearly level forearm so the thumb points up. Nod,
   hold and breathe, then relax. opts: seed, t (seconds for life while held). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const upper = V.mul(V.norm([0.13, -0.085, 0.015]), F.BONES.upper);
  const fore = V.mul(V.norm([0.142, 0.035, 0.025]), F.BONES.fore);
  F.define('thumbsup', {
    about: 'a forward thumbs up and a small approving nod, held then relaxed',
    beats: 4, accent: [0], hold: [0.08, 0.45], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1701);
      const end = o.seed === undefined ? 0.73 : 0.725 + 0.01 * U.hash(o.seed, 1702);
      const k = u < 0.45 ? 1 : u < end ? 1 - U.smooth(U.seg(u, 0.45, end)) : U.smooth(U.seg(u, 0.86, 1));
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.7)), hit = U.pulse(u, 0, 0.09);
      const p = F.stand({ dip: 0.008 + 0.008 * hit });
      p.root.x = 0.014 * k; p.spine.lean = (0.08 * a + 0.01 * life) * k + 0.025 * hit;
      p.head.nod = 0.06 * k + 0.18 * a * hit; p.head.tilt = -0.025 * k;
      p.breath = 0.35 + k * (0.12 + 0.06 * life);
      p.armL.hand = 'open'; p.armL.bend = 0.25;
      const R = F.solve(p);
      p.armR.from = 'floor'; p.armR.ik = V.add(R.armR.sh, V.add(upper, fore));
      p.armR.elbow = upper; p.armR.w = k; p.armR.hand = 'thumb';
      return p;
    },
  });
})();
