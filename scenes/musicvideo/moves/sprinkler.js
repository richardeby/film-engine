/* scenes/musicvideo/moves/sprinkler.js [FIGURE move, Codex, 2026-12-04]: Four beats:
   three angular sprinkler ticks, then a broad return; left hand behind head. opts: seed (groove size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const ANGLES = [-.1, .28, .67, 1.04, -.1];
  function angle(u) {
    const t = u * 4, i = Math.floor(t), w = t - i;
    // Arrive at each beat, hold, then tick into the next one. The last beat sweeps back.
    return U.lerp(ANGLES[i], ANGLES[i + 1], U.smooth(U.seg(w, i === 3 ? .12 : .69, 1)));
  }
  F.define('sprinkler', {
    about: 'one elbow out behind the head while the straight arm ticks like a sprinkler',
    beats: 4, accent: [0, .25, .5, .75], hold: null, travel: 0, views: ['front', '3q'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1803), q = angle(u), p = F.stand({dip: .017 + .012 * U.dip(u, 4)});
      p.hips.yaw = -.09 * Math.sin(q); p.spine.twist = .08 * Math.sin(q);
      p.root.z = -.012 + .018 * Math.sin(q); p.spine.side = -.035 * a;
      p.armL.ik = [-.065, .105, -.145]; p.armL.elbow = [-.3, -.1, -1.5]; p.armL.hand = 'open';
      p.armL.fingers = [0, 1, .3];
      p.armR.ik = [.300 * Math.sin(q), -.045, .09 + .300 * Math.cos(q)];
      p.armR.elbow = [-.5, -.7, 1]; p.armR.hand = 'open';
      p.head.turn = .25 * Math.sin(q); p.head.nod = .05 + .05 * U.dip(u, 4); p.breath = .45;
      return p;
    }
  });
})();
