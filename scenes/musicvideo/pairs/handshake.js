/* scenes/musicvideo/pairs/handshake.js [FIGURE pair move, Claude, 2026-12-04]: A HANDSHAKE. Two bars (8 beats):
     beats 1-2   apart, relaxed; a nod hello on beat 1
     beats 3-4   both reach in: the right hands rise and travel to the middle, the trunks lean in, the right shoulders
                 come forward
     beat 5      the GRIP, ON the second bar's downbeat (u = 0.5)
     beats 6-8   three pumps: the clasped hands go down ON beats 6, 7 and 8 (u = 0.625, 0.75, 0.875), the knees giving
     then        the release: the hands part and drop back to the sides by the next downbeat
   The move is symmetric: A and B do the same thing in their own frames, each standing a little to its own left so the
   right hands meet straight ahead. The two open palms meet palm to palm at the stage centre, ZP either side of it (the
   hands' thickness), so the contact is exact for both. opts: seed (the free arm and the head vary), gap (0.53) */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const GAP = 0.53;      // anchor to anchor
  const SIDE = 0.04;     // each stands this far to its own left
  const Y0 = 0.6;        // the grip's height
  const ZP = 0.0125;     // each palm's centre sits this far to its own right of the stage centre line
  const PUMP = 0.05;     // how far the clasped hands go down on each pump
  /* the pumps' depth (0..1) at b beats after the grip: one beat down to the first, then down ON every beat, up between */
  const pumpAt = (b) => (b <= 0 || b >= 3.5 ? 0 : b < 1 ? 0.5 - 0.5 * Math.cos(Math.PI * b) : 0.5 + 0.5 * Math.cos(TAU * (b - 1)));
  F.define('handshake', {
    about: 'reach in, grip ON the downbeat, three pumps on the beats, release',
    beats: 8,
    accent: [0.5, 0.625, 0.75, 0.875],
    views: ['side', '3q'],
    pair: { gap: GAP },
    meet: [{ a: 'palmR', b: 'palmR', from: 0.5, to: 0.875, tol: 0.035, why: 'the grip and the three pumps' }],
    pose(u, o) {
      const gap = F.pairGap('handshake', o), seed = (o.seed || 0) * 3 + (F.pairRole(o) === 'b' ? 11 : 0);
      const reach = U.smooth(U.seg(u, 0.27, 0.5));            // the hand travels in over beats 3-4
      const rel = U.smooth(U.seg(u, 0.885, 0.995));           // and back to the side after the third pump
      const hold = reach * (1 - rel), g = pumpAt(u * 8 - 4);
      const p = F.stand({ width: 0.08, stagger: 0.05, z: -SIDE, dip: 0.006 * U.dip(u, 8) + 0.012 * g });
      p.root.x = 0.018 * hold;
      p.spine.lean = 0.03 + 0.08 * hold + 0.02 * g;
      p.spine.twist = -0.13 * hold;
      p.hips.yaw = -0.04 * hold;
      p.breath = 0.35 + 0.15 * hold;
      p.head.nod = 0.04 + 0.16 * U.pulse(u, 0.02, 0.07) + 0.05 * g;
      p.head.tilt = 0.04 * Math.sin(TAU * u + seed);
      // the right hand: from hanging (FK) to the grip point, eased by w; the palm lands exactly on the point
      const pt = [gap / 2, Y0 - PUMP * g, ZP];
      p.armR.hand = 'open';
      p.armR.elbow = [-0.35, -0.8, 0.45];
      p.armR.w = hold;
      if (hold > 0) F.reach(p, 'armR', pt, 'palm');
      // the free arm hangs and sways a little with the body
      Object.assign(p.armL, { swing: 0.04 + 0.04 * hold + 0.02 * U.loopNoise(u, 2, seed), spread: 0.1, bend: 0.25 + 0.05 * U.loopNoise(u, 1, seed + 5), hand: 'open' });
      return p;
    },
  });
})();
