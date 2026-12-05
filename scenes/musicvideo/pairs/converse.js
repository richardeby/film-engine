/* FIGURE pair, batch 21, 2026-12-04. Friendly two-beat turns; the listener
   nods and laughs while shifting weight over fixed feet. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('converse', {
    about: 'open-handed conversation, listening nods and a little shared laugh',
    beats: 8, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.72 }, meet: [],
    pose(u, o) {
      const b = o.role === 'b', v = U.fract(u + (b ? 0.25 : 0));
      const talk = 0.5 + 0.5 * Math.tanh(4 * Math.sin(T * 2 * v));
      const laugh = U.pulse(u, 0.75, 0.11), nod = U.dip(v, 8);
      const p = F.stand({ stagger: 0.045, dip: 0.015 + 0.005 * nod });
      p.root.z = 0.018 * Math.sin(T * v); p.spine.side = -0.035 * Math.sin(T * v);
      p.spine.lean = 0.03 + 0.025 * talk - 0.05 * laugh;
      p.head.nod = 0.025 + 0.10 * nod * (1 - talk) - 0.10 * laugh;
      p.head.tilt = 0.05 * Math.sin(T * v); p.shrug = 0.15 * laugh;
      p.breath = 0.35 + 0.25 * laugh;
      for (const [arm, s] of [['armR', 1], ['armL', -1]]) {
        p[arm].ik = [0.10 + 0.09 * talk + 0.02 * talk * Math.sin(T * 4 * v + s), -0.24 + 0.12 * talk + 0.025 * nod, s * (0.12 + 0.035 * talk)];
        p[arm].elbow = [-0.4, -0.8, s]; p[arm].hand = 'open';
        p[arm].fingers = [1, 0.35, s * 0.2];
      }
      return p;
    },
  });
})();
