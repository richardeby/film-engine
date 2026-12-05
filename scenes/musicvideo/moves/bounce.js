/* scenes/musicvideo/moves/bounce.js [FIGURE move, Codex, 2026-12-04]: THE BASIC GROOVE.
   Two beats: knees give on both, deeper on beat 1; chest, loose arms and head follow in that order.
   Feet stay planted. opts: depth (0..2, default 1), seed (small amplitude and follow-through variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('bounce', {
    about: 'a loose knee groove with the chest and head following each dip',
    beats: 2, accent: [0, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = U.clamp(o.depth === undefined ? 1 : o.depth, 0, 2) *
        (o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 101));
      const lag = o.seed === undefined ? 0.025 : 0.023 + 0.004 * U.hash(o.seed, 102);
      const groove = (t) => U.dip(t, 2) * (0.88 + 0.12 * Math.cos(TAU * t));
      const dip = groove(u), chest = groove(u - lag), arms = groove(u - lag * 1.5);
      const p = F.stand({ width: 0.08, dip: 0.008 + 0.032 * a * dip });
      p.spine.lean = 0.015 + 0.15 * a * chest;
      p.spine.bend = 0.08 * a * chest;
      p.hips.yaw = 0.025 * a * Math.sin(TAU * u);
      p.spine.twist = -0.04 * a * Math.sin(TAU * u);
      p.shrug = 0.3 * a * U.pulse(U.fract(u * 2), 2 * lag, 0.28);
      p.head.nod = 0.015 + 0.36 * a * groove(u - 2 * lag);
      p.breath = 0.35 + 0.12 * a * (1 - chest);
      p.armR.swing = -0.32 + 0.24 * a * arms;
      p.armL.swing = -0.3 + 0.21 * a * arms;
      p.armR.bend = 0.9 + 0.1 * a * arms;
      p.armL.bend = 0.95 + 0.08 * a * arms;
      p.armR.spread = p.armL.spread = 0.13;
      p.armR.hand = p.armL.hand = 'open';
      return p;
    },
  });
})();
