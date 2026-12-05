/* scenes/musicvideo/moves/takebow.js [FIGURE move, Codex, 2026-12-04]: Hip hinge reaches the bow on beat one; hold, rise and open to the audience. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('takebow', {
    about: 'bow from the hips, hold, then rise and open both arms to the audience',
    beats: 4, accent: [0, .5], hold: [0, .20], views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const bow = u < .2 ? 1 : u < .46 ? 1 - U.smooth((u - .2) / .26) : U.smooth(U.seg(u, .76, 1));
      const open = U.smooth(U.seg(u, .30, .5)) * (1 - U.smooth(U.seg(u, .69, .88)));
      const p = F.stand({width: .075, toe: 0, dip: .012 + .012 * bow});
      p.root.x = -.045 * bow; p.spine.lean = .9 * bow; p.spine.bend = 0;
      p.head.nod = .3 * bow - .08 * open; p.breath = .42 + .025 * U.hash(o.seed || 0, 809);
      p.armR.ik = [U.lerp(-.07, .035, open), U.lerp(-.15, -.035, open), U.lerp(.025, .36, open)];
      p.armR.elbow = [-2, 1, 1]; p.armR.hand = 'open'; p.armR.fingers = [0, .15, -1];
      p.armL.ik = [.025, -.045, -.36]; p.armL.elbow = [-2, 1, -1]; p.armL.hand = 'open';
      p.armL.fingers = [0, .25, -1]; return p;
    }
  });
})();
