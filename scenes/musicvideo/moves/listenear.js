/* scenes/musicvideo/moves/listenear.js [FIGURE move, Codex, 2026-12-04]: Cup beside the right ear.
   Lean toward the speaker on beat 2; the left palm invites more, then relax. opts: seed (head tilt). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('listenear', {
    about: 'cup a hand beside the ear and lean in while the other palm asks for more',
    beats: 4, accent: [0.25], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3709);
      const listen = U.smooth(U.seg(u, 0, 0.25)) * (1 - U.smooth(U.seg(u, 0.58, 0.88)));
      const invite = U.smooth(U.seg(u, 0.12, 0.38)) * (1 - U.smooth(U.seg(u, 0.58, 0.88)));
      const p = F.stand({dip: 0.012});
      p.root.z = 0.014 * listen; p.spine.side = 0.075 * listen; p.spine.lean = 0.055 * listen;
      p.head.turn = 0.32 * listen; p.head.tilt = 0.13 * a * listen; p.head.nod = 0.035;
      p.armR.ik = [0.035 - 0.07 * listen + 0.09 * Math.sin(Math.PI * listen), -0.275 + 0.35 * listen, 0.13 + 0.075 * listen];
      p.armR.elbow = [-0.45, -0.8, 1.2]; p.armR.hand = 'open'; p.armR.fingers = [0, 1, -0.25];
      p.armL.ik = [0.045 + 0.09 * invite, -0.275 + 0.15 * invite, -0.13 - 0.11 * invite];
      p.armL.elbow = [-0.4, -1, -0.9]; p.armL.hand = 'open';
      p.armL.fingers = [invite, -(1 - invite), 0]; p.breath = 0.4;
      return p;
    },
  });
})();
