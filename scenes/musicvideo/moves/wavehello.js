/* scenes/musicvideo/moves/wavehello.js [FIGURE move, Codex, 2026-12-04]: A FRIENDLY HELLO.
   Four forearm sweeps over two beats. The elbow stays fixed relative to the shoulder; the
   torso leans toward the raised open hand. opts: seed (amplitude and body follow-through). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const upper = V.mul(V.norm([-0.075, -0.015, 0.138]), F.BONES.upper);
  const sweepPlane = Math.sqrt(1 - 0.2 * 0.2);
  F.define('wavehello', {
    about: 'a friendly open hand waves beside the head from a steady elbow',
    beats: 2, accent: [0, 0.5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 1101);
      const lag = o.seed === undefined ? 0.03 : 0.028 + 0.004 * U.hash(o.seed, 1102);
      // Quarter-beat review samples now alternate between the sweep's extremes.
      const q = 0.48 * a * Math.cos(TAU * 4 * u);
      const p = F.stand({ dip: 0.008 + 0.006 * U.dip(u, 2) });
      p.root.z = 0.012; p.spine.side = 0.055 + 0.012 * Math.sin(TAU * (u - lag));
      p.spine.lean = 0.025; p.head.tilt = 0.14; p.head.nod = 0.035 + 0.045 * U.dip(u, 2);
      p.breath = 0.4 + 0.1 * Math.sin(TAU * u);
      p.armL.swing = 0.02; p.armL.bend = 0.25; p.armL.hand = 'open';
      const R = F.solve(p), el = V.add(R.armR.sh, upper);
      // Keep the hand behind the face in profile and outside it in front/three-quarter.
      const fore = V.mul([-0.2, sweepPlane * Math.cos(q), sweepPlane * Math.sin(q)], F.BONES.fore);
      p.armR.from = 'floor'; p.armR.ik = V.add(el, fore);
      p.armR.elbow = upper; p.armR.hand = 'open';
      return p;
    },
  });
})();
