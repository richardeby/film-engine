/* FIGURE pair, batch 21, 2026-12-04. The deepest mutual bow lands on the
   loop downbeat, holds, rises and prepares the next bow. Gap clears both heads. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const bow = u => u < 0.25 ? 1 : u < 0.5 ? 1 - U.smooth(U.seg(u, 0.25, 0.5)) : U.smooth(U.seg(u, 0.75, 1));
  F.define('bowtoeach', {
    about: 'a formal mutual bow ON beat 1, hold, rise and prepare again',
    beats: 4, accent: [0], hold: [0, 0.25], views: ['side', '3q'],
    pair: { gap: 0.92 }, meet: [],
    pose(u, o) {
      const k = bow(u), p = F.stand({ width: 0.055, toe: 0, dip: 0.012 + 0.008 * k });
      p.root.x = -0.035 * k; p.spine.lean = 0.78 * k;
      p.head.nod = 0.05 + 0.18 * k; p.breath = 0.3;
      for (const a of ['armL', 'armR']) Object.assign(p[a], { swing: 0.22 * k, spread: 0.06, bend: 0.08, hand: 'open', fingers: [0, -1, 0] });
      return p;
    },
  });
})();
