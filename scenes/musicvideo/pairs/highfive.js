/* scenes/musicvideo/pairs/highfive.js [FIGURE pair move, Claude, 2026-12-04]: A HIGH FIVE. One bar (4 beats):
     beat 1       apart, a bounce
     beat 2       the wind-up: the right hand rises beside the head, the elbow cocked back, the trunk winding away and
                  the knees loading
     beat 3       the SLAP, ON the beat (u = 0.5), overhead between them: the hand arrives at speed and stops dead
     after        the follow-through: the hands spring back and drop, the trunks follow the swing in, then settle
   Symmetric: A and B do the same in their own frames, each standing a little to its own left, so the right palms meet
   head-on at the stage centre (each palm's centre SLAP_X short of it: they touch, they don't pass). opts: seed, gap */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  const GAP = 0.44, SIDE = 0.05;
  const Y_HI = 1.04;          // the slap's height (the heads' tops are at about 0.96)
  const SLAP_X = 0.012;       // each palm's centre stops this short of the stage centre
  /* the palm's path (the person's floor frame), as a loop of keys. Before u = 0.14 and after 0.8 the arm is FK (w = 0),
     so those keys only shape the ends of the blend */
  const path = (gap) => {
    const hit = [gap / 2 - SLAP_X, Y_HI, 0];
    return [
      { u: 0, x: 0.06, y: 0.5, z: 0.16 },
      { u: 0.2, x: 0.02, y: 0.84, z: 0.2 },
      { u: 0.36, x: -0.05, y: 1.0, z: 0.2, stop: true },            // cocked up, back and out, above the head
      { u: 0.5, x: hit[0], y: hit[1], z: hit[2], hit: true },        // the slap: arrive at speed, stop dead
      { u: 0.525, x: hit[0], y: hit[1], z: hit[2], stop: true },     // held together for a moment (2-3 frames)
      { u: 0.6, x: hit[0], y: 0.88, z: 0.04 },                       // the hands drop together, apart a little
      { u: 0.72, x: 0.13, y: 0.7, z: 0.12 },
      { u: 0.82, x: 0.06, y: 0.6, z: 0.16 },
      { u: 1, x: 0.06, y: 0.5, z: 0.16 },
    ];
  };
  F.define('highfive', {
    about: 'wind up, the slap ON beat 3 overhead, follow through and drop',
    beats: 4,
    accent: [0.5],
    views: ['side', '3q'],
    pair: { gap: GAP },
    meet: [{ a: 'palmR', b: 'palmR', from: 0.5, to: 0.525, tol: 0.035, why: 'the slap, ON beat 3, held a moment' }],
    pose(u, o) {
      const gap = F.pairGap('highfive', o), seed = (o.seed || 0) * 3 + (F.pairRole(o) === 'b' ? 7 : 0);
      const keys = path(gap);
      const up = U.smooth(U.seg(u, 0.12, 0.3)) * (1 - U.smooth(U.seg(u, 0.58, 0.82)));
      const wind = U.smooth(U.seg(u, 0.18, 0.36)) * (1 - U.smooth(U.seg(u, 0.4, 0.5)));   // cocked
      const slap = U.pulse(u, 0.5, 0.12);                                                     // the swing's peak
      const p = F.stand({ width: 0.08, stagger: 0.04, z: -SIDE, dip: 0.006 * U.dip(u, 4) + 0.02 * wind });
      p.root.x = 0.015 * slap;
      p.spine.lean = 0.02 - 0.05 * wind + 0.1 * slap;
      p.spine.twist = 0.16 * wind - 0.12 * slap;
      p.spine.side = -0.07 * up;
      p.hips.yaw = 0.05 * wind - 0.05 * slap;
      p.breath = 0.35 + 0.35 * wind + 0.2 * slap;
      p.head.nod = 0.04 - 0.22 * up + 0.08 * U.pulse(u, 0.6, 0.08);   // looks up at the hands, a jolt after the slap
      p.head.tilt = 0.05 * Math.sin(TAU * u + seed);
      // the slapping hand: the palm follows the path exactly once the arm is up
      p.armR.hand = 'open';
      p.armR.elbow = [-0.45, -0.1, 1];
      p.armR.w = up;
      if (up > 0) F.reach(p, 'armR', [U.track(keys, u, 'x'), U.track(keys, u, 'y'), U.track(keys, u, 'z')], 'palm');
      // the free arm swings back for balance on the wind-up and forward on the slap
      Object.assign(p.armL, { swing: 0.05 - 0.25 * wind + 0.2 * slap, spread: 0.12 + 0.15 * up, bend: 0.3 + 0.2 * slap, hand: 'open' });
      return p;
    },
  });
})();
