/* scenes/musicvideo/moves/charleston.js [FIGURE move, Codex, 2026-12-04]: Four-beat solo
   Charleston: right steps back/forward, left kicks forward/back on 2/4, ball swivels. opts: seed (arm size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, T = U.TAU;
  function right(u) {
    const t = U.fract(u + .16);
    if (t < .16) return U.lerp(.075, -.075, U.smooth(U.seg(t / .16, .16, .84)));
    if (t < .5) return -.075;
    if (t < .66) return U.lerp(-.075, .075, U.smooth(U.seg((t - .5) / .16, .16, .84)));
    return .075;
  }
  F.define('charleston', {
    about: 'lively inward and outward swivels with forward and backward kicks',
    beats: 4, accent: [0, .25, .5, .75], hold: null, travel: 0, views: ['3q', 'side'],
    pose(u, o) {
      const a = .97 + .06 * U.hash(o.seed || 0, 1807), swivel = .3 * Math.cos(T * 2 * u);
      const p = F.stand({toe: 0, dip: .029 + .014 * U.dip(u, 4)});
      const t = U.fract(u + .16), w = t < .16 ? t / .16 : t >= .5 && t < .66 ? (t - .5) / .16 : 0;
      const rLift = .07 * Math.sin(Math.PI * w) ** 2;
      const f = U.pulse(u, .25, .19), b = U.pulse(u, .75, .19), lift = f + b;
      for (const [side, s] of [['L', -1], ['R', 1]]) {
        const yaw = s * swivel, leg = p['leg' + side]; leg.foot = .26; leg.yaw = yaw;
        const x = side === 'R' ? right(u) : .21 * Math.pow(f,1.5) - .19 * Math.pow(b,1.5);
        leg.ik = F.footAt(F.BONES.ball + x, s * .08, .26, 'ball', yaw);
        leg.ik[1] += side === 'R' ? rLift : .145 * lift;
      }
      p.root.x = .018; p.root.z = .025 * lift;
      p.hips.yaw = .06 * Math.sin(T * u); p.spine.twist = -.12 * Math.sin(T * u);
      p.spine.lean = .035 + .05 * b; p.head.nod = .07 + .09 * U.dip(u, 4);
      for (const [side, s] of [['R', 1], ['L', -1]]) Object.assign(p['arm' + side], {
        swing: -.15 + s * .53 * a * Math.sin(T * u), bend: .45, spread: .22, hand: 'open'});
      p.breath = .48; return p;
    }
  });
})();
