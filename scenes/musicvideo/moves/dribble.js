/* scenes/musicvideo/moves/dribble.js [FIGURE move, Codex, 2026-12-04]: A basketball meets the palm on each beat, bounces on the eighth, crosses left on three and back on four. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, radius = .06;
  function grip(p, r, side, at) {
    const h = [-.55, -.9, side === 'R' ? .8 : -.8], key = 'arm' + side;
    const q = F.ik(r[key].sh, at, F.BONES.upper, F.BONES.fore + F.HAND, V.rotY(h, r.yawC));
    Object.assign(p[key], {ik: V.addk(at, V.norm(V.sub(q.mid, at)), F.HAND), from: 'floor', elbow: h, hand: 'open', fingers: [1, -.4, 0]});
  }
  F.define('dribble', {
    about: 'dribble low with eyes up, cross left on beat three and return right',
    beats: 4, accent: [0, .25, .5, .75], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const v = U.fract(u * 4), t = v < .5 ? v : v - 1;
      const cross = U.smooth(U.seg(u, .25, .5)) * (1 - U.smooth(U.seg(u, .5, .75)));
      const at = [.28, radius + .44 * (1 - 4 * t * t), .20 - .4 * cross];
      const p = F.stand({width: .145, toe: .08, dip: .075 + .012 * U.dip(u, 4)});
      p.root.z = .018 * (1 - 2 * cross); p.spine.lean = .20; p.head.nod = -.19;
      p.breath = .45 + .025 * U.hash(o.seed || 0, 811);
      const left = U.pulse(u, .5, .20), y = .56 - .065 * Math.sin(Math.PI * v) ** 2;
      const R = V.lerp([.28, y, .20], [.12, .52, .20], left);
      const L = V.lerp([.12, .52, -.20], [.28, y, -.20], left), r = F.solve(p);
      grip(p, r, 'R', R); grip(p, r, 'L', L);
      p.props = [{piece:"objBall",at:"handR",o:{component:"body",geometry:{"body":{type: 'ball', at, r: radius, col: '#eb914b', hi: '#ffd390'}}}}];
      p.meta = {grips: {R, L}, ball: at, radius, contact: v < 1e-8 ? (Math.abs(u - .5) < 1e-8 ? 'L' : 'R') : null};
      return p;
    }
  });
})();
