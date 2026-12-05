/* scenes/musicvideo/moves/lawnmower.js [FIGURE move, Codex, 2026-12-04]: Four beats:
   crouch and reach, pull the starter on beat 2, then shake as it starts, recover. opts: seed (shake size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  F.define('lawnmower', {
    about: 'crouch to a starter cord, yank up and back, then shake as it starts',
    beats: 4, accent: [.25, .5, .75], hold: null, travel: 0, views: ['3q', 'side'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1804);
      const pull = U.smooth(U.seg(u, .08, .25)) * (1 - U.smooth(U.seg(u, .32, .48)));
      const run = U.smooth(U.seg(u, .34, .5)) * (1 - U.smooth(U.seg(u, .8, 1)));
      const shake = Math.sin(T * 12 * u) * run * a;
      const p = F.stand({width: .11, stagger: .08, toe: 0, dip: .075 - .053 * pull - .035 * run});
      p.root.x = -.025 * pull; p.root.z = .012 * shake;
      p.spine.lean = .34 - .31 * pull - .18 * run + .025 * shake;
      p.spine.twist = -.23 * pull + .035 * shake; p.hips.yaw = .07 * pull;
      p.armL.ik = [.23, -.16, -.11]; p.armL.elbow = [-.4, -.8, -1]; p.armL.hand = 'fist';
      p.armR.ik = [.19 - .39 * pull, -.22 + .22 * pull, .13 + .035 * pull];
      p.armR.elbow = [0, 0, 1]; p.armR.hand = 'fist';
      p.head.nod = .3 * (1 - pull) - .04 * pull + .035 * shake;
      p.shrug = .1 + .12 * run + .065 * shake; p.breath = .35 + .2 * pull;
      return p;
    }
  });
})();
