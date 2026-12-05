/* FIGURE pair, batch 21, 2026-12-04. A board behind the pair (stage -z).
   A points without touching it. B follows the explanation and asks once. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('teachpoint', {
    about: 'explain at a board behind the pair; the student nods and asks once',
    beats: 8, accent: [0, 0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.64 }, meet: [],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('teachpoint', o);
      const explain = 0.5 + 0.5 * Math.cos(U.TAU * u), ask = U.smooth(U.seg(u, 0.48, 0.625)) * (1 - U.smooth(U.seg(u, 0.75, 0.88)));
      const p = F.stand({ dip: 0.015, stagger: 0.035 });
      p.root.z += 0.009 * Math.sin(U.TAU * u); p.breath = 0.35;
      p.head.turn = b ? 0.65 * explain : -0.55 * explain;
      p.head.nod = 0.06 + (b ? 0.09 : 0.04) * U.dip(u, 8);
      p.spine.twist = (b ? 0.10 : -0.22) * explain;
      if (!b) {
        p.armL.hand = 'point'; p.armL.elbow = [-0.2, -0.7, -1];
        F.reach(p, 'armL', [0.17 + 0.035 * U.dip(u, 4), 0.80, -0.23], 'palm');
        p.armR.ik = [0.17, -0.14 + 0.035 * U.dip(u, 8), 0.13]; p.armR.hand = 'open';
        p.props = [
          { type: 'box', at: [gap / 2, 0.76, -0.37], size: [0.70, 0.43, 0.035], col: '#225e68', top: '#368895' },
          { type: 'bar', a: [0.06, 0, -0.39], b: [0.06, 0.68, -0.39], r: 0.012, col: '#405b70' },
          { type: 'bar', a: [gap - 0.06, 0, -0.39], b: [gap - 0.06, 0.68, -0.39], r: 0.012, col: '#405b70' },
        ];
      } else {
        Object.assign(p.armL, { swing: 0.04, spread: 0.10, bend: 0.22, hand: 'open' });
        p.armR.ik = [0.09, -0.23 + 0.43 * ask, 0.18]; p.armR.elbow = [-0.3, -0.5, 1];
        p.armR.hand = 'open'; p.armR.fingers = [0, 1, 0];
      }
      return p;
    },
  });
})();
