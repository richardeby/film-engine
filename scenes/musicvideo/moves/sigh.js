/* scenes/musicvideo/moves/sigh.js [FIGURE move, Codex, 2026-12-04]: A LONG SIGH.
   Fill over beats 1-2, release ON 3, let the shoulders and chin sink through 4.
   The shoulders settle ahead of the long exhale; rounded spine and soft knees lower them below rest. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('sigh', {
    about: 'a deep breath in, then a long sigh as the shoulders and head fall',
    beats: 4, accent: [0.5], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3301);
      const inhale = u < 0.5 ? U.smooth(Math.pow(u * 2, a)) : 1 - U.smooth(Math.pow((u - 0.5) * 2, a));
      const rise = u < 0.5 ? inhale : 1 - U.smooth(U.seg(u, 0.5, 0.8));
      const p = F.stand({ dip: 0.006 + 0.022 * (1 - rise) });
      p.breath = inhale; p.shrug = 0.8 * rise;
      p.spine.lean = 0.07 - 0.16 * rise; p.spine.bend = 0.22 - 0.25 * rise;
      p.head.nod = a * (0.3 - 0.55 * rise);
      p.armL.swing = p.armR.swing = 0.01 + 0.02 * rise;
      p.armL.bend = p.armR.bend = 0.12 + 0.13 * rise;
      p.armL.spread = p.armR.spread = 0.1 + 0.18 * rise;
      p.armL.hand = p.armR.hand = 'open';
      return p;
    },
  });
})();
