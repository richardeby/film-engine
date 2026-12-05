/* FIGURE pair, batch 21, 2026-12-04. B begins seated on the floor, feet
   tucked ahead. A crouches to clasp, pulls back as B rises, then helps B sit.
   The shared right-palm path drives both roles throughout the supported rise. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('helpup', {
    about: 'clasp right hands, pull a seated partner up, hold and help them sit',
    beats: 8, accent: [0.125, 0.5, 0.625, 0.875], views: ['side', '3q'],
    pair: { gap: 0.50 },
    meet: [{ a: 'palmR', b: 'palmR', from: 0.125, to: 0.875, off: 0.024, tol: 0.002, why: 'right-hand clasp through the rise and controlled return' }],
    pose(u, o) {
      const b = o.role === 'b', gap = F.pairGap('helpup', o);
      const rise = U.smooth(U.seg(u, 0.25, 0.5)) * (1 - U.smooth(U.seg(u, 0.65, 0.875)));
      const grip = U.smooth(U.seg(u, 0.015, 0.125)) * (1 - U.smooth(U.seg(u, 0.88, 0.99)));
      const p = F.stand({ z: -0.04, width: 0.075, stagger: b ? 0 : 0.14, dip: 0.02 });
      if (b) {
        p.root.x = -0.04 + 0.12 * rise; p.root.y = 0.105 + 0.37 * rise;
        p.legR.ik = [0.14, F.ANKLE, 0.035]; p.legL.ik = [0.14, F.ANKLE, -0.115];
        p.spine.lean = 0.16 + 0.23 * Math.sin(Math.PI * rise);
        p.head.nod = 0.12 - 0.1 * rise;
        Object.assign(p.armL, { swing: 0.35 + 0.15 * rise, spread: 0.25, bend: 0.85, hand: 'open' });
      } else {
        p.root.x = -0.025 - 0.025 * rise; p.root.y = 0.345 + 0.135 * rise;
        p.spine.lean = 0.65 * (1 - rise) - 0.04 * rise;
        p.head.nod = 0.2 * (1 - rise); p.head.tilt = -0.03 * rise;
        Object.assign(p.armL, { swing: -0.10 - 0.25 * rise, spread: 0.15, bend: 0.5, hand: 'open' });
      }
      p.breath = 0.45 + 0.2 * Math.sin(Math.PI * rise);
      Object.assign(p.armR, { swing: b ? 0.55 : 0.12, bend: b ? 1.0 : 0.4, hand: 'open', elbow: [-0.4, -0.8, 0.6], w: grip });
      if (grip > 0) F.reach(p, 'armR', [gap / 2, 0.40 + 0.25 * rise, 0.012], 'palm');
      return p;
    },
  });
})();
