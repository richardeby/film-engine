/* FIGURE pair, batch 21, 2026-12-04. Attention and right-hand salute.
   A short eased snap finishes ON beat 1; the flat fingers sit beside the brow. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('salute', {
    about: 'come to attention, snap right hands to the brow ON beat 1 and hold',
    beats: 4, accent: [0], hold: [0, 0.4], views: ['side', '3q'],
    pair: { gap: 0.68 }, meet: [],
    pose(u, o) {
      const k = u < 0.4 ? 1 : u < 0.48 ? 1 - U.smooth(U.seg(u, 0.4, 0.48)) : U.smooth(U.seg(u, 0.92, 1));
      const p = F.stand({ width: 0.055, toe: 0, dip: 0.005 });
      p.breath = 0.35 + 0.04 * Math.cos(U.TAU * u); p.head.nod = -0.025 * k;
      Object.assign(p.armL, { swing: 0, spread: 0.04, bend: 0.05, hand: 'open', fingers: [0, -1, 0] });
      Object.assign(p.armR, { swing: 0, spread: 0.04, bend: 0.05, hand: 'open', w: k, elbow: [-0.1, -0.35, 1], fingers: [0, 0.12, -1] });
      if (k > 0) F.reach(p, 'armR', [0.065, 0.922, 0.10], 'palm');
      return p;
    },
  });
})();
