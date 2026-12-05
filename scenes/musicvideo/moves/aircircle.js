/* scenes/musicvideo/moves/aircircle.js [FIGURE move, Codex, 2026-12-04]: Trace a circle over beats 1-3.
   The pointing hand jabs its centre on 4 and arcs back to start. opts: seed (small circle size variation). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('aircircle', {
    about: 'draw a broad circle beside the chest and jab its centre on four',
    beats: 4, accent: [0.75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.97 + 0.06 * U.hash(o.seed, 3704);
      const r = 0.11 * a, p = F.stand({dip: 0.012});
      let y, z, x = 0.15;
      if (u <= 0.625) {
        const angle = U.TAU * U.smooth(u / 0.625);
        y = -0.10 + r * Math.sin(angle); z = 0.14 + r * Math.cos(angle);
      } else if (u < 0.75) {
        const k = U.smooth((u - 0.625) / 0.125);
        y = -0.10; z = 0.14 + r * (1 - k); x += 0.085 * k;
      } else {
        const k = U.smooth((u - 0.75) / 0.25);
        y = -0.10 - 0.025 * Math.sin(Math.PI * k); z = 0.14 + r * k; x += 0.085 * (1 - k);
      }
      const jab = U.pulse(u, 0.75, 0.12);
      p.armR.ik = [x, y, z]; p.armR.elbow = [-0.4, -1, 0.8];
      p.armR.hand = 'point'; p.armR.fingers = [1, 0, 0];
      p.armL.swing = 0.03; p.armL.bend = 0.22; p.armL.hand = 'open';
      p.spine.lean = 0.025 + 0.045 * jab; p.spine.side = 0.025 * (z - 0.14) / r;
      p.head.turn = 0.13; p.head.nod = 0.04 + 0.08 * jab; p.breath = 0.4;
      return p;
    },
  });
})();
