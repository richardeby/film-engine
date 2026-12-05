/* scenes/musicvideo/moves/beckon.js [FIGURE move, Codex, 2026-12-04]: COME HERE.
   The forward upper arm stays steady while an open forearm curls inward twice per beat.
   A head tilt and a slight backward chest invite the viewer. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('beckon', {
    about: 'an open hand curls toward the chest twice a beat to say come here',
    beats: 2, accent: [0, 0.5], hold: null, views: ['side', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1301);
      const lag = o.seed === undefined ? 0.02 : 0.018 + 0.004 * U.hash(o.seed, 1302);
      const curl = U.dip(u, 4);
      const p = F.stand({ dip: 0.008 + 0.005 * U.dip(u, 2) });
      p.spine.lean = -0.045 - 0.025 * U.dip(u - lag, 2);
      p.head.tilt = 0.14; p.head.nod = 0.04 + 0.07 * U.dip(u, 2);
      p.root.x = -0.008; p.breath = 0.4 + 0.08 * Math.sin(TAU * u);
      p.armR.swing = 0.75; p.armR.spread = 0.22;
      p.armR.bend = 1.06 + 0.88 * a * curl; p.armR.hand = 'open';
      p.armL.swing = 0.025; p.armL.bend = 0.25; p.armL.hand = 'open';
      return p;
    },
  });
})();
