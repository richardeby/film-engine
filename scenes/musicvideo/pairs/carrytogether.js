/* FIGURE pair, batch 21, 2026-12-04. A long level box, owned only by A.
   Both palms wrap each end; four alternating in-place footfalls carry the load.
   Cross-end contacts certify A's grips as well as the prop-to-B surface offsets. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const HALF = 0.22, Z = 0.105, Y = 0.64;
  F.define('carrytogether', {
    about: 'four careful steps carrying one long level box with both hands each',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.82 },
    meet: [
      { a: 'prop0', b: 'palmR', from: 0, to: 1, off: Math.hypot(HALF, Z), tol: 0.002, why: 'B right palm on the box end' },
      { a: 'prop0', b: 'palmL', from: 0, to: 1, off: Math.hypot(HALF, Z), tol: 0.002, why: 'B left palm on the box end' },
      { a: 'palmR', b: 'palmL', from: 0, to: 1, off: 2 * HALF, tol: 0.002, why: 'opposite near-side grips at the two ends' },
      { a: 'palmL', b: 'palmR', from: 0, to: 1, off: 2 * HALF, tol: 0.002, why: 'opposite far-side grips at the two ends' },
    ],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('carrytogether', o);
      const p = F.stand({ width: 0.075, dip: 0.025, toe: 0.06 });
      for (const [leg, ph] of [['legR', 0], ['legL', 0.5]]) {
        const t = U.fract(2 * u + ph), k = t < 0.5 ? Math.pow(Math.sin(Math.PI * t * 2), 2) : 0;
        p[leg].ik[1] += 0.065 * k;
      }
      p.root.z = -0.018 * Math.sin(U.TAU * 2 * u); p.spine.lean = 0.05;
      p.head.nod = 0.08 + 0.035 * U.dip(u, 4); p.breath = 0.45;
      for (const [arm, s] of [['armR', 1], ['armL', -1]]) {
        p[arm].hand = 'open'; p[arm].elbow = [-0.4, -0.8, s];
        F.reach(p, arm, [gap / 2 - HALF, Y, s * Z], 'palm');
      }
      if (!b) p.props = [{piece:"objBox",at:"handR",o:{component:"body",geometry:{["body"]:{ type: 'box', at: [gap / 2, Y, 0], size: [2 * HALF, 0.18, 0.18], col: o.col || '#dd954d', top: '#f3b967' }}}}];
      return p;
    },
  });
})();
