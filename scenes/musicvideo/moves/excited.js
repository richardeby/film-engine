/* scenes/musicvideo/moves/excited.js [FIGURE move, Codex, 2026-12-04]: Toe bounces and
   eighth-note claps, interrupted by a two-fist jump peaking on 1. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('excited', {
    about: 'spring on the toes with quick claps and a big two fist jump on one',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['3q', 'front'],
    pose(u, o) {
      const a = 0.97 + 0.06 * U.hash(o.seed || 0, 12002);
      const jump = U.pulse(u, 0, 0.12), up = U.pulse(u, 0, 0.18);
      const clap = Math.pow(U.dip(u, 8), 2), bounce = U.dip(u, 4);
      const pitch = 0.18 + 0.24 * (1 - bounce) + 0.3 * jump;
      const p = F.stand({ width: 0.075, toe: 0, dip: 0.013 + 0.025 * bounce + 0.035 * U.pulse(u, 0.83, 0.08) });
      const ankle = F.footAt(F.BONES.ball, 0, pitch, 'ball');
      const lift = 0.14 * a * jump;
      p.root.y += ankle[1] - F.ANKLE + lift;
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['leg' + s].foot = pitch; p['leg' + s].ik = [ankle[0], ankle[1] + lift, side * 0.075];
        p['arm' + s].ik = [U.lerp(0.19 + 0.025 * clap, 0.005, up), U.lerp(-0.13 + 0.035 * clap, 0.235, up), side * (U.lerp(0.14 - 0.11 * clap, 0.215, up) + 0.16 * Math.sin(Math.PI * up))];
        p['arm' + s].elbow = [-1, -0.5, side * 0.7];
        p['arm' + s].hand = up > 0.35 ? 'fist' : 'open';
      }
      p.shrug = 0.45; p.spine.lean = 0.04 - 0.09 * up;
      p.head.nod = 0.07 * bounce - 0.22 * up; p.breath = 0.6;
      return p;
    },
  });
})();
