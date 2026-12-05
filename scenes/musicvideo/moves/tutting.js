/* scenes/musicvideo/moves/tutting.js [FIGURE move, Codex, 2026-12-04]: Four held angular
   arm shapes arriving on each beat; shoulder-relative geometry makes true right angles. opts: seed (hip groove). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, H = Math.PI / 2;
  // Upper-arm and forearm angles in the downward/outward plane: all held elbows are 90 degrees.
  const SHAPES = [[0,H,0,H], [H,0,H,0], [.9,.9+H,0,H], [0,H,.9,.9+H], [0,H,0,H]];
  F.define('tutting', {
    about: 'crisp right angle arm boxes snap on the beat and hold below the face',
    beats: 4, accent: [0, .25, .5, .75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1808), t = u * 4, i = Math.floor(t);
      const k = U.smooth(U.seg(t - i, .67, 1));
      const p = F.stand({width: .085, dip: .018 + .009 * U.dip(u, 4)});
      p.root.z = .016 * a * Math.cos(U.TAU * u); p.head.nod = .04;
      p.breath = .4;
      const R = F.solve(p);
      for (const [side, sign, j] of [['L', -1, 0], ['R', 1, 2]]) {
        const q = U.lerp(SHAPES[i][j], SHAPES[i+1][j], k);
        const r = U.lerp(SHAPES[i][j+1], SHAPES[i+1][j+1], k);
        const upper = [0, -Math.cos(q), sign * Math.sin(q)];
        const fore = [0, -Math.cos(r), sign * Math.sin(r)];
        // A small forward plane tilt clears the torso without changing the right angles.
        const tilt = v => [-.25 * v[1], Math.sqrt(1 - .25 ** 2) * v[1], v[2]];
        const e = tilt(upper), f = tilt(fore), sh = R['arm' + side].sh;
        Object.assign(p['arm' + side], {from: 'floor', ik: V.addk(V.addk(sh, e, F.BONES.upper), f, F.BONES.fore),
          elbow: e, hand: 'open', fingers: [0, -f[2] * sign, sign * f[1]]});
      }
      return p;
    }
  });
})();
