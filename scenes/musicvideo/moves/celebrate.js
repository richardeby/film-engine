/* scenes/musicvideo/moves/celebrate.js [FIGURE move, Codex, 2026-12-04]: THE BIG WIN.
   Anticipate across the seam, jump ON 1, absorb in place, pump on 2 and 3, settle on 4.
   Both ankle targets lift vertically and return to their exact starting spots. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('celebrate', {
    about: 'a big victory jump, two overhead fist pumps, and a happy settle',
    beats: 4, accent: [0, 0.25, 0.5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3001);
      const jump = U.pulse(u, 0, 0.115 * a), prep = U.pulse(u, 0.85, 0.065);
      const land = U.pulse(u, 0.14, 0.065);
      const raised = u < 0.58 ? 1 : u < 0.78 ? 1 - U.smooth(U.seg(u, 0.58, 0.78)) : U.smooth(U.seg(u, 0.87, 0.99));
      const pump = U.pulse(u, 0.25, 0.09 * a) + U.pulse(u, 0.5, 0.09 * a);
      const p = F.stand({ toe: 0, dip: 0.008 + 0.045 * prep + 0.04 * land + 0.009 * pump });
      const lift = 0.115 * a * jump;
      p.root.y += lift;
      p.legL.ik[1] += lift; p.legR.ik[1] += lift;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        p[key].ik = [0.025, U.lerp(-0.275, 0.14 + 0.065 * pump + 0.055 * jump, raised), side * U.lerp(0.12, 0.235, raised)];
        p[key].elbow = [-1, -0.2, side * 0.5]; p[key].hand = 'fist';
      }
      p.spine.lean = 0.12 * prep + 0.07 * land - 0.065 * raised;
      p.head.nod = 0.18 * prep + 0.12 * land - 0.2 * raised - 0.06 * pump;
      p.shrug = 0.18 * raised; p.breath = 0.35 + 0.4 * raised;
      return p;
    },
  });
})();
