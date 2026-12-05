/* scenes/musicvideo/moves/golfswing.js [FIGURE move, Codex, 2026-12-04]: Two hands on one rigid club, a shoulder turn, beat-three impact and a toe-supported finish. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, length = .55;
  const K = [
    {u: 0, x: .22, y: .51, z: 0, ax: .45, ay: -.893, az: 0, turn: 0},
    {u: .10, x: .22, y: .51, z: 0, ax: .45, ay: -.893, az: 0, turn: 0},
    {u: .29, x: -.02, y: .84, z: .19, ax: -.35, ay: .9, az: .25, turn: .60},
    {u: .36, x: -.02, y: .84, z: .19, ax: -.35, ay: .9, az: .25, turn: .60},
    {u: .5, x: .22, y: .51, z: 0, ax: .45, ay: -.893, az: 0, turn: 0},
    {u: .65, x: .02, y: .82, z: -.17, ax: -.55, ay: .78, az: -.18, turn: -1.40},
    {u: .77, x: .02, y: .82, z: -.17, ax: -.55, ay: .78, az: -.18, turn: -1.40},
    {u: .97, x: .22, y: .51, z: 0, ax: .45, ay: -.893, az: 0, turn: 0},
    {u: 1, x: .22, y: .51, z: 0, ax: .45, ay: -.893, az: 0, turn: 0}
  ].map(k => ({...k, stop: k.u !== .5}));
  const get = (u, fields) => fields.map(f => U.track(K, u, f));
  const address = V.addk([.22, .51, 0], V.norm([.45, -.893, 0]), length);
  // Touch the rounded end of the club head, rather than burying the ball in it.
  const ballHome = [address[0], .016, -.0275 - Math.sqrt(.03 ** 2 - (address[1] - .016) ** 2)];
  function ball(u) {
    if (u <= .5 || u >= .97) return ballHome.slice();
    if (u < .7) { const t = (u - .5) / .2; return [ballHome[0], .016 + 1.8 * t - .7 * t * t, ballHome[2] - 3 * t]; }
    if (u < .82) { const t = U.smooth((u - .7) / .12); return [U.lerp(ballHome[0], 2.8, t), U.lerp(1.116, .016, t), U.lerp(ballHome[2] - 3, ballHome[2], t)]; }
    const t = U.smooth((u - .82) / .15); return [U.lerp(2.8, ballHome[0], t), .016, ballHome[2]];
  }
  function grip(p, r, side, at) {
    const h = [-.6, -.75, side === 'R' ? .9 : -.9], key = 'arm' + side;
    const q = F.ik(r[key].sh, at, F.BONES.upper, F.BONES.fore + F.HAND, V.rotY(h, r.yawC));
    Object.assign(p[key], {ik: V.addk(at, V.norm(V.sub(q.mid, at)), F.HAND), from: 'floor', elbow: h, hand: 'fist'});
  }
  F.define('golfswing', {
    about: 'turn into the backswing, strike on beat three and finish toward the target',
    beats: 4, accent: [.5], hold: null, views: ['front', '3q'], travel: 0,
    pose(u, o) {
      const turn = U.track(K, u, 'turn'), finish = U.smooth(U.seg(u, .5, .65)) * (1 - U.smooth(U.seg(u, .77, .97)));
      const p = F.stand({width: .14, toe: 0, dip: .03});
      p.root.yaw = turn * .72; p.spine.twist = turn * .28;
      p.root.z = -.025 * finish; p.spine.lean = .34 * (1 - finish);
      p.head.nod = .27 * (1 - finish) - .12 * finish; p.head.turn = -.2 * finish;
      p.breath = .45 + .025 * U.hash(o.seed || 0, 812);
      p.legL.yaw = 0; p.legR.yaw = 0;
      p.legR.foot = .55 * finish; p.legR.ik = F.footAt(F.BONES.ball, .14, p.legR.foot, 'ball', 0);
      const h = get(u, ['x', 'y', 'z']), axis = V.norm(get(u, ['ax', 'ay', 'az']));
      // Keep the grip and the butt of the shaft outside the ribs on the way up and down.
      h[2] += .10 * (U.bump(u, .195, .095) + U.bump(u, .43, .07));
      const R = V.addk(h, axis, .018), L = V.addk(h, axis, -.018), r = F.solve(p);
      grip(p, r, 'R', R); grip(p, r, 'L', L);
      const head = V.addk(h, axis, length), at = ball(u);
      p.props = [
        {piece:"objGolfClub",at:"handL",o:{component:"shaft",geometry:{"shaft":{type: 'stick', a: V.addk(h, axis, -.055), b: head, r: .006, col: '#a7c5d4'}}}},
        {piece:"objGolfClub",at:"handL",o:{component:"grip",geometry:{"grip":{type: 'stick', a: V.addk(h, axis, -.055), b: V.addk(h, axis, .055), r: .012, col: '#514778'}}}},
        {piece:"objGolfClub",at:[0,0,0],o:{component:"head",geometry:{"head":{type: 'block', at: head, axis: [0, 0, 1], len: .055, r: .014, col: '#859eae', face: '#d9e9ef'}}}},
        {piece:"objBall",at:[0,0,0],o:{component:"body",geometry:{"body":{type: 'ball', at, r: .016, col: '#f5f1d7'}}}}
      ];
      p.meta = {grips: {R, L}, clubHead: head, ball: at, radius: .016, strike: .5}; return p;
    }
  });
})();
