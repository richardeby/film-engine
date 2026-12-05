/* scenes/musicvideo/moves/shakeno.js [FIGURE move, Codex, 2026-12-04]: NO, STOP.
   Four side-to-side head cycles over two beats, chin lowered; a raised open right hand
   reinforces the refusal. opts: seed (turn amplitude and chest follow-through). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const upper = V.mul(V.norm([0.025, -0.15, 0.04]), F.BONES.upper);
  const fore = V.mul(V.norm([0.06, 0.13, 0.038]), F.BONES.fore);
  F.define('shakeno', {
    about: 'a firm side to side head shake with one open hand held up to stop',
    beats: 2, accent: [0, 0.5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1601);
      const lag = o.seed === undefined ? 0.015 : 0.013 + 0.004 * U.hash(o.seed, 1602);
      const p = F.stand({ dip: 0.008 + 0.004 * U.dip(u, 2) });
      p.head.turn = 0.55 * a * Math.cos(TAU * 4 * u); p.head.nod = 0.16;
      p.spine.twist = -0.08 * Math.cos(TAU * 4 * (u - lag));
      p.spine.lean = -0.035; p.root.z = 0.006 * Math.sin(TAU * u);
      p.breath = 0.35 + 0.06 * Math.sin(TAU * u);
      p.armL.swing = 0.025; p.armL.bend = 0.25; p.armL.hand = 'open';
      const R = F.solve(p);
      // Upright forearm, with the palm in front of its own shoulder rather than the sternum.
      p.armR.from = 'floor'; p.armR.ik = V.add(R.armR.sh, V.rotY(V.add(upper, fore), R.yawC));
      p.armR.elbow = upper; p.armR.hand = 'open';
      return p;
    },
  });
})();
