/* scenes/musicvideo/moves/surprise.js [FIGURE move, Codex, 2026-12-04]: SURPRISED.
   Open hands fly up and the right foot lands back ON beat 1. Hold, then return forward.
   The step uses eased endpoints and a squared-sine lift. opts: seed, t (held tremble). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const arc = (a, b, w) => [U.lerp(a, b, U.smooth(w)), F.ANKLE + 0.055 * Math.pow(Math.sin(Math.PI * w), 2), 0.075];
  F.define('surprise', {
    about: 'open hands fly up, the body recoils into a back step, then recovers',
    beats: 4, accent: [0], hold: [0.1, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 2201);
      const start = o.seed === undefined ? 0.84 : 0.836 + 0.008 * U.hash(o.seed, 2202);
      const k = u < 0.5 ? 1 : u < 0.78 ? 1 - U.smooth(U.seg(u, 0.5, 0.78)) : U.smooth(U.seg(u, start, 1));
      const t = o.t === undefined ? u : o.t;
      const life = Math.sin(TAU * 3 * t), breath = Math.sin(TAU * 2 * t);
      const p = F.stand({ toe: 0, dip: 0.01 + 0.016 * k + 0.006 * U.pulse(u, 0, 0.08) });
      p.legR.ik = u < 0.54 ? [-0.12, F.ANKLE, 0.075] : u < 0.76 ? arc(-0.12, 0, (u - 0.54) / 0.22) :
        u < start ? [0, F.ANKLE, 0.075] : arc(0, -0.12, (u - start) / (1 - start));
      p.root.x = -0.04 * k; p.root.z = -0.008 * k;
      p.spine.lean = -0.16 * a * k; p.spine.bend = -0.045 * k;
      p.shrug = 0.4 * k; p.breath = 0.35 + k * (0.12 + 0.08 * breath);
      p.head.nod = -0.15 * k; p.head.tilt = -0.045 * k;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        // Widen and lower the raised palms so neither projects over the face in three-quarter.
        p[key].ik = [0.065 - 0.03 * k, -0.275 + 0.22 * k + 0.002 * life * k, side * (0.12 + 0.18 * k)];
        p[key].elbow = [-0.35, -1, side * 0.9]; p[key].hand = 'open';
      }
      return p;
    },
  });
})();
