/* scenes/musicvideo/moves/hype.js [FIGURE move, Codex, 2026-12-04]: THE HYPE MAN.
   Two beats: right fist punches beside its ear on beat 1, left on beat 2, returning low and loose.
   Tall rebounds, knee give, a forward chest and hard nod drive both pumps; hips counter the shoulders.
   opts: seed (small amplitude and head follow-through variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('hype', {
    about: 'alternating fists pump above the shoulders with a deep full body groove',
    beats: 2, accent: [0, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 701);
      const lag = o.seed === undefined ? 0.018 : 0.016 + 0.004 * U.hash(o.seed, 702);
      const right = U.pulse(u, 0, 0.32), left = U.pulse(u, 0.5, 0.32), dip = U.dip(u, 2);
      const side = Math.cos(TAU * u);
      const p = F.stand({ width: 0.095, dip: 0.008 + 0.032 * a * dip });
      p.root.x = -0.012 * dip; p.root.z = 0.014 * side;
      p.hips.yaw = 0.075 * a * side; p.hips.roll = -0.035 * side;
      p.spine.twist = -0.15 * a * side; p.spine.side = 0.045 * side;
      p.spine.lean = 0.04 + 0.10 * a * U.dip(u - lag, 2);
      p.spine.bend = 0.035 * dip;
      p.head.nod = 0.04 + 0.33 * a * U.dip(u - lag, 2);
      p.shrug = 0.17 * U.dip(u + 0.035, 2); p.breath = 0.5 + 0.2 * dip;
      p.armR.ik = [0.1 - 0.11 * right, -0.24 + 0.36 * right, 0.17 + 0.035 * right];
      p.armL.ik = [0.1 - 0.11 * left, -0.24 + 0.36 * left, -0.17 - 0.035 * left];
      p.armR.elbow = [-0.3, -1, 1.4]; p.armL.elbow = [-0.3, -1, -1.4];
      p.armR.hand = p.armL.hand = 'fist';
      return p;
    },
  });
})();
