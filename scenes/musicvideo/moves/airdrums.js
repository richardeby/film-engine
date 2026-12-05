/* scenes/musicvideo/moves/airdrums.js [FIGURE move, Codex, 2026-12-04]: Snare, toms and crash, with an eighth-note fourth-beat fill and heel-pivot kick. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v;
  const K = [
    {u: 0, x: .20, y: -.18, z: .14}, {u: .125, x: .14, y: .04, z: .23},
    {u: .25, x: .22, y: -.12, z: .22}, {u: .375, x: .10, y: .16, z: .25},
    {u: .5, x: .16, y: .12, z: .29}, {u: .625, x: .12, y: .03, z: .23},
    {u: .75, x: .23, y: -.13, z: .19}, {u: .8125, x: .13, y: .025, z: .22},
    {u: .875, x: .21, y: -.15, z: .14}, {u: .9375, x: .14, y: .015, z: .18},
    {u: 1, x: .20, y: -.18, z: .14}
  ].map(k => ({...k, stop: true}));
  F.define('airdrums', {
    about: 'snare, toms and a side crash with a kick tap and a fourth beat fill',
    beats: 4, accent: [0, .25, .5, .75], hold: null, views: ['front', 'front-3q'], travel: 0,
    pose(u, o) {
      const p = F.stand({width: .1, toe: 0, dip: .012 + .021 * U.dip(u, 4)});
      const toeUp = -.26 * Math.sin(Math.PI * 4 * u) ** 2;
      p.legR.foot = toeUp; p.legR.ik = F.footAt(-F.BONES.heel, .1, toeUp, 'heel');
      p.spine.lean = .06; p.spine.twist = .045 * Math.sin(U.TAU * u);
      p.head.nod = -.04 + (.32 + .025 * U.hash(o.seed || 0, 802)) * U.dip(u, 4);
      for (const [side, sign] of [['R', 1], ['L', -1]]) {
        const t = side === 'R' ? u : U.fract(u + .25);
        p['arm' + side].ik = [U.track(K, t, 'x'), U.track(K, t, 'y'), sign * U.track(K, t, 'z')];
        p['arm' + side].elbow = [-.55, -.8, sign]; p['arm' + side].hand = 'fist';
      }
      const r = F.solve(p);
      p.props = ['R', 'L'].map(side => {
        const t = side === 'R' ? u : U.fract(u + .25), h = r['arm' + side].hand;
        const axis = V.norm([1, -.3 + .95 * Math.sin(Math.PI * 4 * t) ** 2, 0]);
        return {piece:"objDrumstick",at:'hand'+side,o:{component:"support",geometry:{"support":{type: 'stick', a: V.addk(h, axis, -.025), b: V.addk(h, axis, .13), r: .006, col: '#f4c47b'}}}};
      });
      p.meta = {grips: {R: r.armR.hand, L: r.armL.hand}}; return p;
    }
  });
})();
