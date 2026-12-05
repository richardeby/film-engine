/* scenes/musicvideo/moves/sad.js [FIGURE move, Codex, 2026-12-04]: SAD.
   Low shoulders, bowed head, loosely gathered hands before the hips, a heavy breath and one slow shake.
   Hip-frame wrists keep the hands in front of the pelvis as the upper back rounds. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('sad', {
    about: 'head bowed, hands gathered low, a heavy breath and a slow head shake',
    beats: 4, accent: [0], hold: null, views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3701);
      const sway = Math.sin(TAU * u), breath = 0.5 - 0.5 * Math.cos(TAU * u);
      const p = F.stand({ dip: 0.011 + 0.006 * (1 - breath) });
      p.root.z = 0.012 * sway; p.hips.roll = -0.014 * sway;
      p.spine.lean = 0.07; p.spine.bend = 0.18 + 0.035 * (1 - breath); p.spine.side = 0.025 * sway;
      p.head.nod = 0.4 * a + 0.035 * (1 - breath);
      p.head.turn = 0.42 * a * Math.sin(TAU * (u + 0.1 * (a - 1)));
      p.breath = 0.15 + 0.38 * breath;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].from = 'hip'; p[key].ik = [0.125, 0.012, side * 0.035];
        p[key].elbow = [-0.3, -1, side * 0.45]; p[key].hand = 'open';
        p[key].fingers = [0.2, -1, -side * 0.3];
      }
      return p;
    },
  });
})();
