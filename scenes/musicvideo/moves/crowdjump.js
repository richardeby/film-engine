/* scenes/musicvideo/moves/crowdjump.js [FIGURE move, Codex, 2026-12-04]: Two vertical jumps with beat-locked apex fist pumps and eased, stationary landings. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('crowdjump', {
    about: 'jump on every beat with a fist at the apex and a soft landing in place',
    beats: 2, accent: [0, .5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const v = U.fract(2 * u), air = U.pulse(v, 0, .32), a = .97 + .06 * U.hash(o.seed || 0, 807);
      const prep = U.pulse(v, .62, .14), land = U.pulse(v, .36, .13);
      const p = F.stand({width: .08, toe: 0, dip: .012 + .05 * prep + .04 * land});
      const lift = .135 * a * air;
      p.root.y += lift; p.legL.ik[1] += lift; p.legR.ik[1] += lift;
      p.armR.ik = [0, .04 + .20 * air, .21]; p.armR.elbow = [-.6, -.3, 1.3]; p.armR.hand = 'fist';
      p.armL.swing = -.3 + .8 * air; p.armL.bend = .7; p.armL.spread = .28; p.armL.hand = 'fist';
      p.spine.lean = .12 * prep + .07 * land - .06 * air;
      p.head.nod = .15 * prep - .15 * air; p.breath = .5 + .2 * air;
      return p;
    }
  });
})();
