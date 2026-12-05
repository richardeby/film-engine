/* FIGURE pair, batch 21, 2026-12-04. Step in, jump, chests touch ON beat 3,
   recoil, land apart and celebrate. Contact distance comes from both real torso
   surfaces, including build. Heads lean back and the airborne legs stay apart. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const step = u => U.smooth(U.seg(u, 0.03, 0.25)) * (1 - U.smooth(U.seg(u, 0.64, 0.75)));
  F.define('chestbump', {
    about: 'step in, jump chest to chest ON beat 3, land apart and celebrate',
    beats: 4, accent: [0.25, 0.5, 0.75], views: ['side', '3q'],
    pair: { gap: 0.58 },
    meet: [{ a: 'chest', b: 'chest', from: 0.5, to: 0.5, tol: 0.002, why: 'sternums meet at the airborne impact ON beat 3' }],
    pose(u, o) {
      const gap = F.pairGap('chestbump', o);
      const air = u < 0.5 ? U.smooth(U.seg(u, 0.28, 0.5)) : 1 - U.smooth(U.seg(u, 0.5, 0.75));
      const impact = U.pulse(u, 0.5, 0.22), k = step(u);
      const cheer = U.pulse(u, 0.83, 0.15);
      const p = F.stand({ width: 0.105, toe: 0.05, dip: 0.035 });
      p.root.y = 0.47 - 0.045 * U.pulse(u, 0.25, 0.07) + 0.16 * air - 0.035 * U.pulse(u, 0.75, 0.06);
      p.spine.lean = 0.28 * impact; p.spine.bend = -0.40 * impact;
      p.head.nod = -0.20 * impact; p.breath = 0.45 + 0.3 * impact;
      const r = F.solve(p), ca = F.pairJoint(r, 'chest', F.pairBuild(o, 'self'));
      const cb = F.pairJoint(r, 'chest', F.pairBuild(o, 'partner'));
      const contactX = (gap - ca[0] - cb[0]) / 2;
      p.root.x = 0.035 * k + (contactX - 0.035) * impact;
      for (const [leg, s] of [['legR', 1], ['legL', -1]]) {
        // One right-foot step lands on beat 2. Both feet then tuck behind in
        // flight and return to their original, separated anchors on beat 4.
        const t = U.seg(u, 0.03, 0.25), advance = s > 0 ? 0.07 * k : 0;
        const lift = s > 0 && u > 0.03 && u < 0.25 ? 0.055 * Math.pow(Math.sin(Math.PI * t), 2) : 0;
        p[leg].ik = [advance + (p.root.x - advance - 0.20) * air, F.ANKLE + 0.20 * air + lift, s * 0.105];
      }
      for (const [a, s] of [['armL', -1], ['armR', 1]]) Object.assign(p[a], {
        swing: -0.65 * impact, spread: 0.22, bend: 0.25, hand: 'fist',
        ik: [0.01, 0.14, s * 0.25], w: cheer, elbow: [-0.5, -0.2, s],
      });
      return p;
    },
  });
})();
