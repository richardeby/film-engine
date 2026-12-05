/* scenes/musicvideo/moves/nodyes.js [FIGURE move, Codex, 2026-12-04]: YES.
   Two chin-down nods per beat, soft knees, and hands loosely clasped at the belly.
   opts: seed (nod amplitude and the chest's small follow-through delay). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('nodyes', {
    about: 'two affirmative nods per beat with hands loosely clasped at the belly',
    beats: 2, accent: [0, 0.5], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1501);
      const lag = o.seed === undefined ? 0.012 : 0.01 + 0.004 * U.hash(o.seed, 1502);
      const nod = U.dip(u, 4), p = F.stand({ dip: 0.007 + 0.007 * nod });
      // A full +/-0.35 rad nod, with the chin down exactly on each beat/sub-beat.
      p.head.nod = 0.1 + 0.35 * a * Math.cos(TAU * 4 * u);
      p.spine.lean = 0.025 + 0.04 * U.dip(u - lag, 4);
      p.spine.bend = 0.015 * U.dip(u - lag, 4);
      p.breath = 0.35 + 0.06 * Math.sin(TAU * u);
      p.armR.ik = [0.12, -0.21, 0.025]; p.armL.ik = [0.12, -0.215, -0.025];
      p.armR.elbow = [-0.3, -1, 0.5]; p.armL.elbow = [-0.3, -1, -0.5];
      p.armR.hand = p.armL.hand = 'open';
      return p;
    },
  });
})();
