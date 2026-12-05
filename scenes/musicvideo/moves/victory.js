/* scenes/musicvideo/moves/victory.js [FIGURE move, Codex, 2026-12-04]: Wide planted
   stance; fists arrive in a high V on 1, breathe proudly, lower and reload. opts: seed, t. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('victory', {
    about: 'shoot both fists into a proud wide V, hold tall and lower them',
    beats: 4, accent: [0], hold: [0.06, 0.55], travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const k = u < 0.55 ? 1 : u < 0.8 ? 1 - U.smooth(U.seg(u, 0.55, 0.8)) : U.smooth(U.seg(u, 0.85, 1));
      const life = Math.sin(o.t === undefined ? U.TAU * 2 * u : 2.5 * o.t);
      const a = 0.97 + 0.06 * U.hash(o.seed || 0, 12005);
      const p = F.stand({ width: 0.15, dip: 0.025 + 0.018 * (1 - k) });
      p.spine.lean = -0.09 * k; p.spine.bend = -0.045 * k;
      p.head.nod = -0.25 * a * k; p.breath = 0.35 + (0.3 + 0.09 * life) * k;
      p.shrug = 0.15 * k;
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['arm' + s].ik = [0.025 - 0.055 * k, -0.27 + 0.475 * k, side * (0.14 + 0.12 * k)];
        p['arm' + s].elbow = [-1, -0.6, side * 0.5]; p['arm' + s].hand = 'fist';
      }
      return p;
    },
  });
})();
