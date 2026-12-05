/* scenes/musicvideo/moves/phonesway.js [FIGURE move, Codex, 2026-12-04]: A lit phone held overhead in a slow ballad sway. Uses batch six's phone, without overwriting it. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  F.define('phonesway', {
    about: 'hold a glowing phone high and sway slowly with the music',
    beats: 4, accent: [0, .5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const s = Math.cos(U.TAU * u), a = .97 + .06 * U.hash(o.seed || 0, 808);
      const p = F.stand({width: .09, toe: 0, dip: .012 + .004 * s * s});
      p.root.z = .026 * s; p.spine.side = .12 * a * s; p.head.tilt = .08 * s; p.head.nod = -.06;
      p.armR.ik = [0, .22, .19 + .018 * s]; p.armR.elbow = [-1, -1, 1]; p.armR.hand = 'fist';
      p.armL.swing = -.08; p.armL.spread = .09; p.armL.bend = .2; p.armL.hand = 'open';
      p.breath = .4 + .05 * Math.sin(U.TAU * u);
      const r = F.solve(p), at = V.add(r.armR.hand, [0, .025, 0]);
      p.props = [{piece:'objPhone',at:'handR',o:{component:'body',geometry:{'body':{type: 'phone', at, right: [0, 0, 1], up: [0, 1, 0], col: '#7464c7'}}}},
        {piece:'objGlow',at:'handR',o:{component:'glow',geometry:{'glow':{type: 'glow', at: V.add(at, [.008, 0, 0]), r: .085, a: .65, col: '#d3f6ff', rim: false}}}}];
      p.meta = {grips: {R: r.armR.hand}}; return p;
    }
  });
})();
