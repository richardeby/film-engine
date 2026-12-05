/* scenes/musicvideo/moves/cheerwild.js [FIGURE move, Codex, 2026-12-04]: Two big hops,
   waving open hands overhead; cup beside the mouth on alternating beats. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('cheerwild', {
    about: 'jump and shake open hands overhead, then cup one beside a shout',
    beats: 2, accent: [0, 0.5], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const v = U.fract(u * 2), w = U.seg(v, 0.12, 0.86);
      const air = Math.sin(Math.PI * w) ** 2, lift = 0.1 * air * (0.97 + 0.06 * U.hash(o.seed || 0, 12012));
      const pitch = 0.5 * air, shout = U.pulse(u, 0.5, 0.19);
      const shake = Math.sin(U.TAU * 12 * u);
      const p = F.stand({ width: 0.095, toe: 0, dip: 0.015 + 0.045 * U.dip(u, 2) });
      const ankle = F.footAt(F.BONES.ball, 0, pitch, 'ball');
      p.root.y += lift + ankle[1] - F.ANKLE;
      for (const [s, side] of [['L', -1], ['R', 1]]) {
        p['leg' + s].foot = pitch; p['leg' + s].ik = [ankle[0], ankle[1] + lift, side * 0.095];
        p['arm' + s].ik = [0.005, 0.2 + side * 0.025 * Math.sin(U.TAU * 2 * u), side * (0.225 + 0.025 * shake)];
        p['arm' + s].elbow = [-0.35, -0.1, side * 1.3]; p['arm' + s].hand = 'open';
        p['arm' + s].fingers = [0.3 * shake, 1, side * 0.4];
      }
      p.armR.ik = [0.005 - 0.015 * shout, U.lerp(p.armR.ik[1], 0.065, shout), U.lerp(p.armR.ik[2], 0.225, shout)];
      p.spine.lean = -0.06 + 0.1 * shout; p.spine.side = 0.035 * Math.sin(U.TAU * u);
      p.head.nod = -0.18; p.head.turn = -0.12 * shout; p.shrug = 0.25; p.breath = 0.7;
      return p;
    },
  });
})();
