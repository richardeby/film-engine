/* scenes/musicvideo/moves/lookaround.js [FIGURE move, Codex, 2026-12-04]: LOOK AROUND.
   Look right ON 1, hold a beat, look left ON 3, return front, anticipate the next look.
   Root, hips, chest and head share the turn; explicit foot yaw keeps both soles planted. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const KEYS = [{u: 0, v: 1, stop: true}, {u: 0.25, v: 1, stop: true}, {u: 0.5, v: -1, stop: true},
    {u: 0.66, v: -1, stop: true}, {u: 0.8, v: 0, stop: true}, {u: 0.88, v: 0, stop: true}, {u: 1, v: 1, stop: true}];
  F.define('lookaround', {
    about: 'look one way and hold, look the other way, then find the front again',
    beats: 4, accent: [0, 0.5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3901);
      const phase = u + 0.1 * (a - 1) * Math.sin(U.TAU * 2 * u);
      const look = U.track(KEYS, phase, 'v') * a;
      const p = F.stand({ dip: 0.012 });
      p.root.yaw = 0.08 * look; p.hips.yaw = 0.25 * look; p.spine.twist = 0.35 * look;
      p.legL.yaw = -0.12; p.legR.yaw = 0.12;
      p.root.z = 0.018 * look; p.spine.side = 0.035 * look;
      p.head.turn = 0.9 * look; p.head.nod = -0.06;
      p.breath = 0.45 + 0.08 * Math.sin(U.TAU * u);
      for (const key of ['armL', 'armR']) {
        p[key].swing = 0.025; p[key].bend = 0.26; p[key].spread = 0.12; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
