/* scenes/musicvideo/moves/headnod.js [FIGURE move, Codex, 2026-12-04]: THE RAP LISTENER'S NOD.
   Two beats: quick chin-down arrival ON each beat, slower recovery; beat 1 is harder.
   Shoulders anticipate, knees give, one hand rests at the belly and the other arm hangs loose.
   opts: hard (0..2, default 1), seed (small amplitude and recovery timing variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('headnod', {
    about: 'a sharp nod on each beat with an easy return and a shoulder anticipation',
    beats: 2, accent: [0, 0.5], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = U.clamp(o.hard === undefined ? 1 : o.hard, 0, 2) *
        (o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 601));
      const recovery = o.seed === undefined ? 0.64 : 0.62 + 0.04 * U.hash(o.seed, 602);
      const v = U.fract(u * 2);
      const hit = v < recovery ? 1 - U.ease.sine(v / recovery) : v > 0.84 ? U.ease.sine((v - 0.84) / 0.16) : 0;
      const strength = 0.85 + 0.15 * Math.cos(TAU * u);
      const p = F.stand({ width: 0.08, stagger: 0.025, dip: 0.008 + 0.026 * a * U.dip(u, 2) });
      p.head.nod = 0.01 + 0.39 * a * strength * hit;
      p.shrug = 0.4 * a * U.pulse(v, 0.9, 0.1);
      p.spine.lean = 0.015 + 0.07 * a * hit;
      p.spine.bend = 0.065 * a * U.dip(u - 0.025, 2);
      p.hips.yaw = 0.035; p.spine.twist = -0.055;
      p.head.turn = 0.045;
      p.armR.from = 'hip'; p.armR.ik = [0.11, 0.055, 0.065];
      p.armR.elbow = [-0.3, -1, 0.5]; p.armR.hand = 'open';
      p.armL.swing = 0.015 + 0.045 * a * U.dip(u - 0.04, 2);
      p.armL.bend = 0.22; p.armL.spread = 0.13; p.armL.hand = 'open';
      p.breath = 0.35;
      return p;
    },
  });
})();
