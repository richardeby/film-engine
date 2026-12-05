/* scenes/musicvideo/moves/bodyroll.js [FIGURE move, Codex, 2026-12-04]: HEAD-TO-KNEES BODY ROLL.
   Two beats: the head/chest lead, waist follows, hips push forward into bent knees, then rise and reset.
   A continuous phase-lagged wave keeps both feet planted and reads strongly in profile.
   opts: seed (small amplitude and waist/arm lag variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('bodyroll', {
    about: 'a head and chest wave rolls down through the waist to the hips and knees',
    beats: 2, accent: [0], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 501);
      const lag = o.seed === undefined ? 0 : (U.hash(o.seed, 502) - 0.5) * 0.012;
      const chest = Math.cos(TAU * (u - 0.08)), waist = Math.cos(TAU * (u - 0.28 - lag));
      const hip = Math.cos(TAU * (u - 0.48)), knees = U.pulse(u, 0.58, 0.36);
      const p = F.stand({ width: 0.08, dip: 0.023 + 0.05 * a * knees });
      p.root.x = 0.078 * a * hip;
      p.spine.lean = 0.405 * a * waist;
      p.spine.bend = 0.48 * a * chest - 0.345 * a * waist;
      p.hips.yaw = 0.025 * Math.sin(TAU * u); p.spine.twist = -p.hips.yaw;
      p.head.nod = 0.04 + 0.36 * a * Math.cos(TAU * u);
      p.breath = 0.45 + 0.2 * chest;
      p.shrug = 0.1 * U.pulse(u, 0.12, 0.22);
      const arms = Math.cos(TAU * (u - 0.22 - lag));
      p.armR.swing = -0.12 + 0.36 * a * arms;
      p.armL.swing = -0.1 + 0.3 * a * arms;
      p.armR.bend = 0.36 + 0.13 * (1 - arms);
      p.armL.bend = 0.4 + 0.1 * (1 - arms);
      p.armR.spread = p.armL.spread = 0.16;
      p.armR.hand = p.armL.hand = 'open';
      return p;
    },
  });
})();
