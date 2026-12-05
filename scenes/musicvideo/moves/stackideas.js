/* scenes/musicvideo/moves/stackideas.js [FIGURE move, Codex, 2026-12-04]: Place four imaginary blocks.
   Waist, chest, shoulder, then beside head on 1-4; rise on fixed toe contacts. opts: seed (nod size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const KEYS = [[0, -0.23], [0.06, -0.23], [0.19, -0.095], [0.25, -0.12], [0.31, -0.12],
    [0.44, 0.035], [0.5, 0.01], [0.56, 0.01], [0.69, 0.175], [0.75, 0.15], [0.80, 0.15],
    [0.94, -0.205], [1, -0.23]].map(([u, y]) => ({u, y, stop: true}));
  F.define('stackideas', {
    about: 'place four imaginary blocks higher and higher, rising onto the toes',
    beats: 4, accent: [0, 0.25, 0.5, 0.75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 3706);
      const y = U.track(KEYS, u, 'y'), height = U.clamp((y + 0.23) / 0.38);
      const pitch = 0.30 * U.smooth(height), p = F.stand({toe: 0, dip: 0.014});
      p.legL.ik = F.footAt(F.BONES.ball, -0.075, pitch, 'ball');
      p.legR.ik = F.footAt(F.BONES.ball, 0.075, pitch, 'ball');
      p.legL.foot = p.legR.foot = pitch;
      p.root.x = 0.018 * height; p.root.y += 0.85 * (p.legR.ik[1] - F.ANKLE);
      p.spine.lean = 0.035 * (1 - height); p.head.nod = 0.09 * (1 - height) - 0.08 * height + 0.045 * a * U.dip(u, 4);
      p.breath = 0.4;
      for (const [key, side] of [['armL', -1], ['armR', 1]]) {
        // At the top the palms flank the head, leaving its silhouette clear.
        p[key].ik = [0.12 - 0.15 * height, y, side * (0.16 + 0.11 * height)];
        p[key].elbow = [-0.4, -1, side * 1.2]; p[key].hand = 'open'; p[key].fingers = [1, 0, 0];
      }
      return p;
    },
  });
})();
