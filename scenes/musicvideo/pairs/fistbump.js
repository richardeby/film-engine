/* scenes/musicvideo/pairs/fistbump.js [FIGURE pair move, Claude, 2026-12-04]: A FIST BUMP, then a small "explode".
   One bar (4 beats):
     beats 1-2   apart, a bounce; the right fist comes up and in on beat 2
     beat 3      the BUMP, ON the beat (u = 0.5): knuckles to knuckles between them, arriving at speed and stopping dead
     after       the explode: both fists spring back and burst open (the hands open as they fly up and out), the trunks
                 rocking back; then the arms drop to the sides by the next downbeat
   Symmetric: A and B do the same in their own frames, each standing a little to its own left so the right forearms point
   at each other. The knuckles stop KNUCK_X short of the stage centre: they touch, they don't pass. opts: seed, gap */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const GAP = 0.56, SIDE = 0.06;
  const Y_B = 0.7;            // the bump's height (mid chest)
  const KNUCK_X = 0.004;      // each fist's knuckles stop this short of the stage centre
  const CLOSE_AT = 0.3;       // the hand closes into a fist here, as it rises (a hand shape switches at once: do it fast)
  const OPEN_AT = 0.535;      // and bursts open here, as it flies back
  /* the hand's path (the person's floor frame): its knuckles up to the bump, then its open palm on the explode. The arm
     is FK before u = 0.16 and after 0.92, so those keys only shape the blend */
  const path = (gap) => {
    const hit = [gap / 2 - KNUCK_X, Y_B, 0];
    return [
      { u: 0, x: 0.07, y: 0.48, z: 0.14 },
      { u: 0.25, x: 0.1, y: 0.62, z: 0.1 },
      { u: 0.4, x: hit[0] - 0.12, y: hit[1] - 0.005, z: 0.03 },      // drawn back, lined up
      { u: 0.5, x: hit[0], y: hit[1], z: hit[2], hit: true },          // the bump
      { u: 0.52, x: hit[0], y: hit[1], z: hit[2], stop: true },         // held a moment
      { u: 0.6, x: 0.08, y: 0.9, z: 0.2 },                              // the burst: back, up and out, opening
      { u: 0.68, x: 0.0, y: 0.99, z: 0.26, stop: true },                // flung up and out, above the shoulder
      { u: 0.9, x: 0.07, y: 0.55, z: 0.15 },
      { u: 1, x: 0.07, y: 0.48, z: 0.14 },
    ];
  };
  F.define('fistbump', {
    about: 'fists bump ON beat 3, then burst open and fly apart',
    beats: 4,
    accent: [0.5],
    views: ['side', '3q'],
    pair: { gap: GAP },
    meet: [{ a: 'knuckR', b: 'knuckR', from: 0.5, to: 0.52, tol: 0.035, why: 'the bump, ON beat 3' }],
    pose(u, o) {
      const gap = F.pairGap('fistbump', o), seed = (o.seed || 0) * 3 + (F.pairRole(o) === 'b' ? 5 : 0);
      const keys = path(gap);
      const up = U.smooth(U.seg(u, 0.16, 0.34)) * (1 - U.smooth(U.seg(u, 0.7, 0.92)));
      const lean = U.smooth(U.seg(u, 0.3, 0.5)) * (1 - U.smooth(U.seg(u, 0.52, 0.6)));       // into the bump
      const burst = U.smooth(U.seg(u, 0.52, 0.62)) * (1 - U.smooth(U.seg(u, 0.7, 0.95)));    // rocked back
      const open = u < CLOSE_AT || u >= OPEN_AT;          // open hanging and on the burst, a fist for the bump
      const p = F.stand({ width: 0.08, stagger: 0.04, z: -SIDE, dip: 0.008 * U.dip(u, 4) + 0.012 * lean });
      p.root.x = 0.012 * lean - 0.01 * burst;
      p.spine.lean = 0.03 + 0.07 * lean - 0.09 * burst;
      p.spine.twist = -0.12 * lean + 0.06 * burst;
      p.hips.yaw = -0.04 * lean;
      p.breath = 0.35 + 0.4 * burst;
      p.head.nod = 0.05 + 0.08 * lean - 0.2 * burst;
      p.head.tilt = 0.06 * Math.sin(TAU * u + seed) - 0.08 * burst;
      // the bumping hand: knuckles on the path up to the burst, then the open palm (the shape switches mid-flight)
      p.armR.hand = open ? 'open' : 'fist';
      p.armR.elbow = [-0.3, -1, 0.4 + 0.8 * burst];
      p.armR.w = up;
      const shimmer = 0.008 * burst * Math.sin(TAU * u * 12);          // the open hand shakes a little at the top
      if (up > 0) F.reach(p, 'armR', [U.track(keys, u, 'x'), U.track(keys, u, 'y') + shimmer, U.track(keys, u, 'z')], open ? 'palm' : 'knuck');
      // the free arm opens a little with the burst
      Object.assign(p.armL, { swing: 0.05 + 0.05 * lean, spread: 0.12 + 0.3 * burst, bend: 0.25 + 0.35 * burst, hand: 'open' });
      return p;
    },
  });
})();
