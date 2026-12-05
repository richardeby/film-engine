/* scenes/musicvideo/moves/shootball.js [FIGURE move, Codex, 2026-12-04]: Dip, rise, release at the beat-two apex, hold a gooseneck and receive the next ball. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, radius = .06;
  const K = [
    {u: 0, x: .20, y: .66, z: .12}, {u: .09, x: .20, y: .59, z: .12},
    {u: .17, x: .18, y: .85, z: .15}, {u: .25, x: .14, y: 1.095, z: .15},
    {u: .43, x: .20, y: 1.01, z: .15}, {u: .57, x: .20, y: 1.01, z: .15},
    {u: .76, x: .20, y: .66, z: .12}, {u: 1, x: .20, y: .66, z: .12}
  ].map(k => ({...k, stop: true}));
  const centre = u => ['x', 'y', 'z'].map(f => U.track(K, u, f));
  const release = centre(.25), home = centre(.9);
  function ball(u) {
    if (u <= .25 || u >= .9) return centre(u);
    if (u < .53) {
      const t = (u - .25) / .28;
      return [U.lerp(release[0], 2.8, t), release[1] + 2.2 * t - 1.1 * t * t, .15];
    }
    if (u < .68) {
      const t = U.smooth((u - .53) / .15);
      return [2.8 + .25 * Math.sin(Math.PI * t), U.lerp(release[1] + 1.1, 1.25, t), U.lerp(.15, .12, t)];
    }
    const t = U.smooth((u - .68) / .22);
    return [U.lerp(2.8, home[0], t), U.lerp(1.25, home[1], t) + .45 * t * (1 - t), .12];
  }
  function grip(p, r, side, at) {
    const h = [-.65, -.8, side === 'R' ? 1 : -1], key = 'arm' + side;
    const q = F.ik(r[key].sh, at, F.BONES.upper, F.BONES.fore + F.HAND, V.rotY(h, r.yawC));
    Object.assign(p[key], {ik: V.addk(at, V.norm(V.sub(q.mid, at)), F.HAND), from: 'floor', elbow: h, hand: 'open'});
  }
  F.define('shootball', {
    about: 'dip into a jump shot, release at the apex and hold the shooting wrist',
    beats: 4, accent: [.25], hold: null, views: ['side', 'back-3q'], travel: 0,
    pose(u, o) {
      const flight = u > .14 && u < .36 ? Math.sin(Math.PI * (u - .14) / .22) ** 2 : 0;
      const p = F.stand({width: .085, toe: 0, dip: .012 + .075 * U.bump(u, .085, .065) + .045 * U.bump(u, .40, .06)});
      const lift = .12 * flight;
      p.root.y += lift; p.legL.ik[1] += lift; p.legR.ik[1] += lift;
      p.spine.lean = .035 * U.bump(u, .085, .08); p.head.nod = -.18;
      p.breath = .45 + .03 * U.hash(o.seed || 0, 810);
      const c = centre(u), R = V.add(c, [0, -radius, 0]);
      const away = U.smooth(U.seg(u, .25, .38)) * (1 - U.smooth(U.seg(u, .65, .79)));
      const L = V.lerp(V.add(c, [0, 0, -radius]), [.15, .66, -.16], away);
      const r = F.solve(p); grip(p, r, 'R', R); grip(p, r, 'L', L);
      const goose = U.smooth(U.seg(u, .25, .32)) * (1 - U.smooth(U.seg(u, .61, .76)));
      p.armR.fingers = [goose, 1 - 2 * goose, 0]; p.armL.fingers = [0, .3, 1];
      const at = ball(u); p.props = [{piece:'objBall',at:'handR',o:{component:'body',geometry:{'body':{type: 'ball', at, r: radius, col: '#eb914b', hi: '#ffd390'}}}}];
      p.meta = {grips: {R, L}, ball: at, radius, held: u <= .25 || u >= .9, release: .25, flight};
      return p;
    }
  });
})();
