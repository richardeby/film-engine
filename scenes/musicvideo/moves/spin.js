/* scenes/musicvideo/moves/spin.js [FIGURE move, Claude, 2026-12-04]: A FULL SPIN on the ball of the right foot. It is
   the worked example of root.yaw, the whole-body turn (FIGURE.md section 6.1). One cycle is 4 beats:
     beat 1     the prep: the weight moves over the right foot, a small plie, the arms open, the chest winds up against
                the turn
     beats 2-3  the spin: the left foot lifts to the right knee, the right heel rises and the foot pivots on its ball
                (the ball never moves), the arms pull in, and root.yaw runs 0 -> 2 pi, eased. The pelvis circles so the
                right hip stays over the ball. The head SPOTS: it holds on the front as long as the neck allows, whips
                round, and finds the front again
     beat 4     the landing ON the beat: the left foot comes down where it lifted from, the heel lowers, the arms open
                up and out (the "ta-da"), then everything settles back to the stand
   opts: turns (1 or 2 full turns, default 1), dir (+1 turns right on the right foot; -1 turns left on the left foot),
   seed (a little variety in the arms and the plie) */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, V = U.v, TAU = U.TAU;
  const B = F.BONES, W = 0.075;                     // F.stand's half stance
  const PIV = [B.ball, W];                          // the right foot's ball on the floor (x, z): the pivot
  const HIP = B.hipW;                               // the right hip joint sits this far right of the pelvis centre
  const MAXT = 1.05;                                // how far the head turns from the chest while spotting
  /* where the pelvis goes so the right hip stays over the ball, for a body facing yaw */
  const spinRoot = (yaw) => { const h = V.rotY([0, 0, HIP], yaw); return [PIV[0] - h[0], PIV[1] - h[2]]; };
  /* the head's turn while spotting the front (floor +x) in a body facing yaw: follow, whip through the middle, follow */
  const spot = (yaw) => {
    const y = ((yaw % TAU) + TAU) % TAU;
    if (y <= MAXT) return -y;
    if (y >= TAU - MAXT) return TAU - y;
    return U.lerp(-MAXT, MAXT, U.smooth(U.seg(y, Math.PI - 0.45, Math.PI + 0.45)));
  };
  const BASE = { swing: 0.05, spread: 0.1, bend: 0.22 }, OPEN = { swing: 0.45, spread: 1.15, bend: 0.3 }, TADA = { swing: 2.3, spread: 0.85, bend: 0.12 };
  const mixArm = (a, b, t) => ({ swing: U.lerp(a.swing, b.swing, t), spread: U.lerp(a.spread, b.spread, t), bend: U.lerp(a.bend, b.bend, t) });

  function spinRight(u, o) {
    const turns = o.turns === 2 ? 2 : 1, sv = o.seed ? (U.hash(o.seed, 61) - 0.5) * 0.1 : 0;
    const prep = U.smooth(U.seg(u, 0.04, 0.2));                         // weight over the right foot, arms open
    const lift = U.smooth(U.seg(u, 0.2, 0.28)) * (1 - U.smooth(U.seg(u, 0.69, 0.75)));   // left foot up, heel up
    const turn = U.ease.inOut(U.seg(u, 0.28, 0.69));                    // 0 -> 1 through the spin
    const back = U.smooth(U.seg(u, 0.8, 0.98));                         // back to the stand
    const tada = U.smooth(U.seg(u, 0.68, 0.76)) * (1 - U.smooth(U.seg(u, 0.86, 0.99)));
    const openK = prep * (1 - U.smooth(U.seg(u, 0.66, 0.72)));
    const yaw = TAU * turns * turn;
    const p = F.stand({ toe: 0 });
    // the pelvis: over the right foot for the spin (circling with the turn), a plie before the rise and on the landing
    const sr = spinRoot(yaw), shift = prep * (1 - back);
    p.root.x = sr[0] * shift; p.root.z = sr[1] * shift;
    p.root.yaw = yaw;
    p.root.y = F.STAND - (0.035 + sv * 0.1) * U.bump(u, 0.16, 0.08) - 0.025 * U.bump(u, 0.765, 0.05) + 0.012 * lift;
    // the right foot pivots on its ball: the contact stays put while the heel rises and the foot turns with the body
    p.legR.ik = F.footAt(PIV[0], PIV[1], 0.55 * lift, 'ball', yaw);
    p.legR.yaw = yaw;
    // the left foot: planted where it stands, lifted to the right knee (FK, so it turns with the body) for the spin
    p.legL.w = 1 - lift;
    Object.assign(p.legL, { swing: 0.8, spread: 0.35, bend: 1.9, foot: 0.5 * lift });
    // the arms: open for the prep, pulled in for the spin (IK in the chest frame), up and out for the ta-da
    const fk = mixArm(mixArm(BASE, OPEN, openK), TADA, tada);
    for (const [k, side] of [['armL', -1], ['armR', 1]]) {
      Object.assign(p[k], fk, { hand: 'open', spread: fk.spread + sv * side * 0.2 });
      p[k].ik = [0.18, -0.09, side * 0.06]; p[k].w = lift; p[k].elbow = [-0.2, -0.4, side];
    }
    // the trunk winds up against the turn, unwinds into it, and lifts proud on the ta-da; the head spots the front
    p.spine.twist = -0.35 * openK * (1 - lift);
    p.spine.lean = 0.08 * U.bump(u, 0.16, 0.08) - 0.07 * tada;
    p.head.turn = lift > 0 ? spot(yaw) * U.smooth(U.seg(lift, 0, 0.6)) : 0;
    p.head.nod = -0.12 * tada;
    p.breath = 0.3 + 0.5 * tada;
    return p;
  }

  F.define('spin', {
    about: 'a full turn on the ball of one foot, spotting the head, landing ON beat 4',
    beats: 4,
    accent: [0.75],
    views: ['3q', 'front'],
    pose(u, o) {
      const p = spinRight(u, o);
      return o.dir === -1 ? F.mirror(p) : p;
    },
  });
})();
