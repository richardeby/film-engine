/* scenes/musicvideo/moves/idle.js [FIGURE move, 2026-12-04]: IDLE AND BREATHE. From AP.pkgA's stand (intro.js):
   standing easy, one slow breath per cycle (2 bars), the weight easing from foot to foot, the head never quite still.
   Feet planted (IK). opts: seed (a number: crowds vary the sway), calm (0..1, default 1: less sway when lower). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('idle', {
    about: 'standing easy: a slow breath every 2 bars, the weight easing foot to foot',
    beats: 8, accent: [0], views: ['side', '3q', 'front'],
    pose(u, o) {
      const s = (o.seed || 0) * 1.7, amp = o.calm === undefined ? 1 : 0.5 + 0.5 * o.calm;
      const br = 0.5 - 0.5 * Math.cos(TAU * u);                 // 0 breathed out (u = 0) .. 1 breathed in (u = 0.5)
      const sway = Math.sin(TAU * u + s);                         // the weight over the right foot (+) or the left
      const p = F.stand({ width: 0.075, dip: 0.004 * (1 - br) });
      p.root.z = 0.012 * sway * amp;
      p.root.x = 0.004 * Math.sin(TAU * u * 2 + s);
      p.hips.roll = -0.03 * sway * amp;                           // the hip over the free leg drops
      p.hips.yaw = 0.02 * Math.sin(TAU * u + s + 1) * amp;
      p.spine.side = 0.02 * sway * amp;                           // the trunk leans back over the middle
      p.spine.lean = 0.015 + 0.012 * Math.sin(TAU * u * 2 + s);
      p.breath = br;
      p.head.nod = 0.03 + 0.03 * Math.sin(TAU * u + 1.2 + s);
      p.head.turn = 0.1 * U.loopNoise(u, 1, 3 + (o.seed || 0)) * amp;
      p.head.tilt = 0.03 * Math.sin(TAU * u * 2 + s);
      for (const [k, sg] of [['armL', -1], ['armR', 1]]) {
        p[k].swing = 0.05 + 0.03 * Math.sin(TAU * u + s + (sg > 0 ? 0.6 : 0));
        p[k].spread = 0.1 + 0.025 * br + 0.01 * sg * sway;
        p[k].bend = 0.24 + 0.05 * br;
      }
      return p;
    },
  });
})();
