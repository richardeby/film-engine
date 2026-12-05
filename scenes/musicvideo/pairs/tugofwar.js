/* FIGURE pair, batch 21, 2026-12-04. A owns the taut rope and central marker.
   The horizontal rope shifts on each pull while split-stance feet stay fixed.
   Four surface contacts cover both grips at both ends of the rope. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const SPAN = 0.76, SEP = 0.07, Y = 0.61;
  F.define('tugofwar', {
    about: 'braced feet, two-handed rope pulls ON the beats and a shifting marker',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.90 },
    meet: [
      { a: 'prop0', b: 'handR', from: 0, to: 1, off: SPAN, tol: 0.002, why: 'B outer grip on the rope' },
      { a: 'prop0', b: 'handL', from: 0, to: 1, off: SPAN - SEP, tol: 0.002, why: 'B inner grip on the rope' },
      { a: 'handR', b: 'handR', from: 0, to: 1, off: SPAN, tol: 0.002, why: 'both outer grips hold the same rope' },
      { a: 'handL', b: 'handL', from: 0, to: 1, off: SPAN - 2 * SEP, tol: 0.002, why: 'both inner grips hold the same rope' },
    ],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('tugofwar', o);
      const shift = -0.035 * Math.cos(U.TAU * 2 * u), pull = (b ? -1 : 1) * Math.cos(U.TAU * 2 * u);
      const p = F.stand({ width: 0.085, stagger: 0.25, dip: 0.065, toe: 0.08 });
      p.root.x = -0.025 - 0.012 * pull; p.spine.lean = -0.24 - 0.08 * pull;
      p.spine.twist = -0.08; p.head.nod = 0.16; p.breath = 0.65; p.shrug = 0.2 + 0.1 * U.dip(u, 4);
      const start = gap / 2 - SPAN / 2 + shift, end = start + SPAN;
      for (const [arm, x] of [['armR', b ? end : start], ['armL', b ? end - SEP : start + SEP]]) {
        p[arm].hand = 'fist'; p[arm].elbow = [-0.4, -0.7, arm === 'armR' ? 1 : -1];
        F.reach(p, arm, b ? F.partner([x, Y, 0], gap) : [x, Y, 0], 'fist');
      }
      if (!b) p.props = [
        {piece:"objTugRope",at:"handR",o:{component:"support",geometry:{["support"]:{ type: 'bar', a: [start, Y, 0], b: [end, Y, 0], r: 0.012, col: '#d3b47d', shine: 0.25 }}}},
        {piece:'objTugRope',at:[0,0,0],o:{component:'support',geometry:{'support':{ type: 'bar', a: [gap / 2 + shift, Y - 0.04, 0], b: [gap / 2 + shift, Y + 0.025, 0], r: 0.015, col: '#e85f63' }}}},
      ];
      return p;
    },
  });
})();
