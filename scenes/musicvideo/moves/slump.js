/* scenes/musicvideo/moves/slump.js [FIGURE move, Codex, 2026-12-04]: EXHAUSTED.
   Rounded back, dangling arms, weight on alternate feet every two beats; nod off and catch ON 1.
   The catch is smooth and the feet remain planted. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('slump', {
    about: 'a weary sway, hanging head and arms, a slow nod off and a catch',
    beats: 4, accent: [0], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3401);
      const sway = Math.cos(TAU * u), catchK = U.pulse(u, 0, 0.12 * a);
      const sleepy = 0.5 - 0.5 * Math.cos(TAU * u);
      const p = F.stand({ dip: 0.013 + 0.009 * sleepy });
      p.root.z = 0.025 * a * sway;
      p.spine.lean = 0.1; p.spine.bend = 0.25 + 0.07 * sleepy - 0.1 * catchK;
      p.spine.side = 0.04 * sway; p.hips.roll = -0.025 * sway;
      p.head.nod = 0.38 + 0.22 * sleepy - 0.3 * catchK; p.head.tilt = 0.09 * sway;
      p.shrug = 0.2 * catchK; p.breath = 0.22 + 0.1 * Math.sin(TAU * u);
      for (const key of ['armL', 'armR']) {
        p[key].swing = 0.015 + 0.035 * Math.sin(TAU * (u - 0.04));
        p[key].bend = 0.12; p[key].spread = 0.08; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
