/* scenes/musicvideo/moves/embarrassed.js [FIGURE move, Codex, 2026-12-04]: Rub behind
   the head, hunch into a sheepish bow and sway, wave the other hand low. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('embarrassed', {
    about: 'rub behind the head, bow sheepishly and wave off the attention',
    beats: 4, accent: [0.5], hold: null, travel: 0, views: ['3q', 'side'],
    pose(u, o) {
      const bow = U.pulse(u, 0.5, 0.3), sway = Math.sin(U.TAU * u);
      const p = F.stand({ dip: 0.017 + 0.025 * bow });
      p.root.z = 0.012 * sway; p.spine.side = 0.035 * sway;
      p.spine.lean = 0.07 + 0.18 * bow; p.spine.bend = 0.06 + 0.08 * bow;
      p.shrug = 0.48; p.head.nod = 0.17 + 0.28 * bow; p.head.tilt = -0.12;
      p.head.turn = -0.14; p.breath = 0.3 + 0.1 * sway;
      const R = F.solve(p), rub = 0.014 * Math.sin(U.TAU * 4 * u);
      const contact = V.add(V.addk(R.head, R.headFwd, -0.075), [0, -0.025 + rub, 0.055]);
      const hint = [-1, 0.1, 1.6];
      const q = F.ik(R.armR.sh, contact, F.BONES.upper, F.BONES.fore + F.HAND, hint);
      p.armR.ik = V.addk(q.mid, V.norm(V.sub(q.end, q.mid)), F.BONES.fore);
      p.armR.from = 'floor'; p.armR.elbow = hint; p.armR.hand = 'open';
      p.armR.fingers = [0, 0.6, -1];
      const wave = Math.sin(U.TAU * 4 * u) * (0.95 + 0.1 * U.hash(o.seed || 0, 12011));
      p.armL.ik = [0.14, -0.16 + 0.025 * wave, -0.21 - 0.03 * wave];
      p.armL.elbow = [-0.4, -0.8, -1]; p.armL.hand = 'open'; p.armL.fingers = [0, 1, -0.5];
      return p;
    },
  });
})();
