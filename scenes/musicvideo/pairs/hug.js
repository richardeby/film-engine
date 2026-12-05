/* scenes/musicvideo/pairs/hug.js [FIGURE pair move, Claude, 2026-12-04]: A HUG with back pats. Two bars (8 beats):
     beats 1-3   step in: the right foot lands ON beat 2, the left ON beat 3, the arms opening wide on the way in and
                 closing round the partner as the second foot lands
     beats 4-6   the embrace: three pats ON beats 4, 5 and 6 (u = 0.375, 0.5, 0.625), the upper hand lifting off the
                 partner's back between them and landing on the beat; a little squeeze (the trunks lean in) on each
     beats 7-8   let go and step back: the left foot lands ON beat 7, the right ON the next downbeat
   A criss-cross hug: each one's RIGHT arm goes high, over the partner's left shoulder, the palm on the partner's upper
   back by the left shoulder blade ('bladeL'); each one's LEFT arm goes low, under the partner's right arm, the palm on
   the partner's side at the waist, just round towards the back ('flankR'). Symmetric, so A and B do the same in their
   own frames; each hand is aimed (FIGURE.reach) at a point on the partner's body taken from the partner's own pose at
   the same phase (FIGURE.torsoPoint, converted with FIGURE.partner), so contact is exact. The embrace's numbers come from
   a search against FIGURE.checkPair's clash measures (no arm sinks into the partner, the arms clear each other, also
   for builds up to 1.15). opts: seed, gap (0.56), builds ([A's, B's], from drawPair: the hands land on the partner's
   real surface) */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, B = F.BONES, TAU = U.TAU;
  const GAP = 0.56;
  const STEP = 0.14, SIDE = 0.019;          // each steps this far in, and to its own right (the heads pass each other)
  const LEAN = 0.19, TWIST = 0.177, YAW = 0.109;
  const W = 0.08, ST = 0.03;                // half stance, stagger (right foot ahead)
  const HI = F.PAIR_TRUNK.bladeL, LO = F.PAIR_TRUNK.flankR;    // [level, angle] on the partner
  const OFF = 0.024;                        // a resting palm's centre sits this far off the surface
  const PATS = [0.375, 0.5, 0.625], LIFT = 0.05, PAT_UP = 0.07;  // pats ON beats 4-6; the lift and how long it takes
  /* the stepping: [foot, from (0 apart / 1 in), u0, u1]: each foot flies over [u0, u1] and lands ON u1 */
  const STEPS = { legR: [[0, 0.02, 0.125], [1, 0.885, 1.0]], legL: [[0, 0.14, 0.25], [1, 0.76, 0.875]] };
  /* how far in a foot is (0 apart .. 1 in) and its lift (0..1) at phase u */
  const footAt = (leg, u) => {
    const [[, a0, a1], [, b0, b1]] = STEPS[leg];
    if (u < a0) return { k: 0, lift: 0 };
    if (u < a1) { const w = (u - a0) / (a1 - a0); return { k: U.ease.inOut(w), lift: Math.pow(Math.sin(Math.PI * w), 1.5) }; }
    if (u < b0) return { k: 1, lift: 0 };
    if (u < b1) { const w = (u - b0) / (b1 - b0); return { k: 1 - U.ease.inOut(w), lift: Math.pow(Math.sin(Math.PI * w), 1.5) }; }
    return { k: 0, lift: 0 };
  };
  /* the pat's lift (0..1): it peels off smoothly, then drops fast to land ON the beat (s^2 (1 - s), normalised) */
  const patLift = (u) => {
    for (const c of PATS) { const d = c - u; if (d > 0 && d < PAT_UP) { const s = 1 - d / PAT_UP; return 6.75 * s * s * (1 - s); } }
    return 0;
  };
  /* the arms: c is where each hand is on its path round the partner (0: off to the partner's side, clear of it; 1: on
     its back), w the IK weight (0: the arm's own FK swing). In: w rises first, the hand travels round as the second foot
     lands. Out: the hands peel off round the sides before the feet step back */
  const wrapC = (u) => U.smooth(U.seg(u, 0.16, 0.29)) * (1 - U.smooth(U.seg(u, 0.68, 0.77)));
  const armW = (u) => U.smooth(U.seg(u, 0.06, 0.18)) * (1 - U.smooth(U.seg(u, 0.76, 0.88)));
  const REACH = 0.335;                      // a target is kept this close to the shoulder (the palm's reach is 0.348)
  /* a hand's target on its path: [level, angle, off] on the partner, unwrapping (c -> 0) up and round to the side */
  const pathHi = (c, lift) => [HI[0] + 0.35 * (1 - c), HI[1] + 1.0 * (1 - c), OFF + 0.11 * (1 - c) + lift];
  const pathLo = (c) => [LO[0] + 0.25 * (1 - c), LO[1] - 0.9 * (1 - c), OFF + 0.09 * (1 - c)];
  /* one person's body at phase u (feet, trunk, head; the arms are added by pose): the same for A and B */
  function body(u) {
    const fR = footAt('legR', u), fL = footAt('legL', u), wr = wrapC(u), k = 0.5 * fR.k + 0.5 * fL.k;
    const p = F.stand({ width: W, stagger: ST });
    p.legR.ik = [ST / 2 + STEP * fR.k, B.ankle + 0.045 * fR.lift, W + SIDE * fR.k];
    p.legL.ik = [-ST / 2 + STEP * fL.k, B.ankle + 0.045 * fL.lift, -W + SIDE * fL.k];
    p.legR.foot = -0.12 * fR.lift; p.legL.foot = -0.12 * fL.lift;
    // the pelvis rides between the feet, dipping while a foot is in the air or the stance is split (the planted leg
    // stays in reach)
    const moving = Math.max(fR.lift, fL.lift, Math.abs(fR.k - fL.k));
    p.root.x = STEP * k;
    p.root.z = SIDE * k;
    const squeeze = PATS.reduce((s, c) => s + U.pulse(u, c, 0.05), 0) * wr;
    p.root.y = F.STAND - 0.03 * moving - 0.006 * squeeze;
    p.spine.lean = 0.03 + (LEAN - 0.03) * wr + 0.02 * squeeze;
    p.spine.twist = TWIST * wr; p.hips.yaw = YAW * wr;
    p.head.turn = 0.16 * wr; p.head.tilt = 0.12 * wr; p.head.nod = 0.05 + 0.08 * k;
    p.breath = 0.35 + 0.3 * wr + 0.15 * squeeze;
    return p;
  }
  /* the meet contacts: the upper palm on the partner's blade at each pat (until it lifts for the next), the lower palm
     on the partner's side all through the embrace; both ways round */
  const patWindows = PATS.map((c, i) => [c, i < PATS.length - 1 ? PATS[i + 1] - PAT_UP : 0.68]);   // the hands peel off from 0.68
  const MEET = [];
  for (const [f, t] of patWindows) {
    MEET.push({ a: 'palmR', b: 'bladeL+' + OFF, from: f, to: +t.toFixed(4), tol: 0.035, why: 'A pats B\'s back' });
    MEET.push({ a: 'bladeL+' + OFF, b: 'palmR', from: f, to: +t.toFixed(4), tol: 0.035, why: 'B pats A\'s back' });
  }
  MEET.push({ a: 'palmL', b: 'flankR+' + OFF, from: 0.29, to: 0.68, tol: 0.035, why: 'A\'s arm round B\'s waist' });
  MEET.push({ a: 'flankR+' + OFF, b: 'palmL', from: 0.29, to: 0.68, tol: 0.035, why: 'B\'s arm round A\'s waist' });
  F.define('hug', {
    about: 'step in, a criss-cross hug, three back pats ON the beats, step back',
    beats: 8,
    accent: [0.125, 0.25, 0.375, 0.5, 0.625, 0.875],
    views: ['side', '3q'],
    pair: { gap: GAP },
    meet: MEET,
    pose(u, o) {
      const gap = F.pairGap('hug', o), seed = (o.seed || 0) * 3 + (F.pairRole(o) === 'b' ? 9 : 0);
      const pb = F.pairBuild(o, 'partner');               // the partner's build: its surface is wider
      // the partner's body is the same pose in its own frame (the move is symmetric; arms never move a trunk), so one
      // solve gives both: R1 for my shoulders, R2 for the partner's surface
      const p = body(u), R1 = F.solve(p), R2 = R1;
      const c = wrapC(u), w = armW(u);
      // FK: the arms open wide on the way in (an inviting reach), and hang when apart; letting go, they just drop
      const open = U.smooth(U.seg(u, 0.0, 0.12)) * (1 - U.smooth(U.seg(u, 0.2, 0.3)));
      // the right arm opens high (it goes over the partner's shoulder), the left low and wide (it goes under), so the
      // two arms on each side of the pair pass at different heights
      Object.assign(p.armR, { swing: 0.06 + 1.05 * open, spread: 0.12 + 0.5 * open, bend: 0.25 + 0.45 * open, hand: 'open' });
      Object.assign(p.armL, { swing: 0.06 + 0.3 * open, spread: 0.12 + 0.85 * open, bend: 0.25 + 0.3 * open, hand: 'open' });
      p.armR.swing += 0.03 * U.loopNoise(u, 1, seed + 3); p.armL.swing += 0.03 * U.loopNoise(u, 1, seed);
      if (w > 0) {
        const near = (arm, q) => {                        // the target, kept within the arm's reach
          const sh = R1[arm].sh, d = V.sub(q, sh), l = V.len(d);
          return l > REACH ? V.addk(sh, d, REACH / l) : q;
        };
        const h = pathHi(c, LIFT * patLift(u)), l = pathLo(c);
        const hi = near('armR', F.partner(F.torsoPoint(R2, h[0], h[1], h[2], pb), gap));
        const lo = near('armL', F.partner(F.torsoPoint(R2, l[0], l[1], l[2], pb), gap));
        p.armR.elbow = [-0.196, 0.384, 0.943]; p.armL.elbow = [-0.031, -0.34, -0.857];
        p.armR.w = w; p.armL.w = w;
        F.reach(p, 'armR', hi, 'palm'); F.reach(p, 'armL', lo, 'palm');
      }
      return p;
    },
  });
})();
