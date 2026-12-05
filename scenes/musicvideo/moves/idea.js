/* scenes/musicvideo/moves/idea.js [FIGURE move, Codex, 2026-12-04]: THE IDEA MOMENT.
   Point up beside the head ON beat 1 while straightening onto fixed balls of the feet.
   Hold with breath, settle, and anticipate again. opts: seed, t (seconds for held life). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const upperDown = V.norm([0.05, -0.98, 0.15]), upperUp = V.norm([0.025, 0.015, 0.155]);
  F.define('idea', {
    about: 'a finger shoots up beside the head as the body rises onto its toes',
    beats: 4, accent: [0], hold: [0.08, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 2101);
      const end = o.seed === undefined ? 0.76 : 0.755 + 0.01 * U.hash(o.seed, 2102);
      const k = u < 0.5 ? 1 : u < end ? 1 - U.smooth(U.seg(u, 0.5, end)) : U.smooth(U.seg(u, 0.84, 1));
      const life = Math.sin(TAU * (o.t === undefined ? u : o.t * 0.7));
      const prep = U.pulse(u, 0.82, 0.075), hit = U.pulse(u, 0, 0.08);
      const p = F.stand({ toe: 0, dip: 0.009 + 0.012 * prep });
      const pitch = 0.42 * a * k;
      p.legR.ik = F.footAt(F.BONES.ball, 0.075, pitch, 'ball'); p.legR.foot = pitch;
      p.legL.ik = F.footAt(F.BONES.ball, -0.075, pitch, 'ball'); p.legL.foot = pitch;
      p.root.y += 0.019 * a * k + 0.003 * hit; p.root.x = 0.012 * k;
      p.spine.lean = 0.035 * (1 - k) - (0.035 + 0.008 * life) * k; p.spine.bend = -0.035 * k;
      p.head.nod = -0.16 * k; p.head.tilt = 0.045 * k;
      p.breath = 0.35 + k * (0.3 + 0.06 * life);
      p.armL.hand = 'open'; p.armL.bend = 0.25;
      const R = F.solve(p);
      // Author both bone directions: the forearm arcs forward on its way up, avoiding
      // the elbow pole reversal that a straight low-to-high wrist interpolation causes.
      const upper = V.mul(V.norm(V.lerp(upperDown, upperUp, k)), F.BONES.upper);
      const angle = U.lerp(0.28, Math.PI, k);
      const fore = V.mul([Math.sin(angle), -Math.cos(angle), 0], F.BONES.fore);
      p.armR.from = 'floor';
      p.armR.ik = V.add(R.armR.sh, V.add(upper, fore));
      p.armR.elbow = upper;
      // Open during the fast middle of the descent; never point at the floor at rest.
      p.armR.hand = k > 0.55 ? 'point' : 'open';
      return p;
    },
  });
})();
