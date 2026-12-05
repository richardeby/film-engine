/* scenes/musicvideo/moves/deadlift.js [FIGURE move, 2026-12-04]: THE DEADLIFT REP. From AP.v2c's lifter (maze-print.js):
   hold the lockout, lower under control, the plates touch the floor, pull, and LOCK OUT ON THE BEAT (u = 0 = 1).
   The hips hinge back, the back stays flat, the arms hang straight to the bar, and the bar travels straight up and
   down over the middle of the foot. Feet planted. In the maze the reps came every 2 beats (opts.beats = 2).
   opts: plate (the plates' colour), plateR (0.128 units), bar (its colour). Props: the barbell (a bar and 2 plates). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES;
  /* the bar's height through the rep: 1 locked out .. 0 plates on the floor (the lift curve of maze-print.js) */
  const lift = (u) => (u < 0.1 ? 1 : u < 0.5 ? 1 - U.ease.inOut((u - 0.1) / 0.4) : u < 0.58 ? 0 : U.ease.inOut((u - 0.58) / 0.42));
  const XB = 0.035, GRIP = 0.16, REACH = B.upper + B.fore - 0.003;
  F.define('deadlift', {
    about: 'one rep a cycle: lower, touch, pull, and lock out ON the beat; flat back, bar over the mid-foot',
    beats: 4, accent: [0], views: ['side', '3q'],
    pose(u, o) {
      const h = lift(u), PR = o.plateR || 0.13;
      const p = F.stand({ width: 0.085, toe: 0.14 });
      // the hinge: at the floor the hips sit above the knees, the back flat at about 70 degrees, the shins near upright
      p.root.x = U.lerp(-0.2, -0.025, U.ease.out2(h));
      p.root.y = U.lerp(0.36, F.STAND - 0.004, U.ease.out(h));
      p.spine.lean = U.lerp(1.2, 0.03, U.smooth(h));
      p.spine.bend = 0.04 * (1 - h);
      p.head.nod = -0.42 * (1 - h) + 0.02;                     // the neck stays long: eyes a little ahead
      p.breath = 0.3 + 0.5 * h;
      p.shrug = 0.25 * U.pulse(u, 0.03, 0.06);                  // a small shrug at the lockout
      // the bar hangs from straight arms over the mid-foot; it can't go lower than the plates resting on the floor.
      // (IK places the wrist; the fist's centre is FIGURE.HAND below it when the arm hangs)
      const R0 = F.solve(p), sh = R0.armR.sh, dz = GRIP - sh[2];
      const wy = Math.max(PR + F.HAND, sh[1] - Math.sqrt(Math.max(0, REACH * REACH - Math.pow(XB - sh[0], 2) - dz * dz)));
      const yb = wy - F.HAND;
      p.armR.ik = [XB, wy, GRIP]; p.armR.from = 'floor'; p.armR.elbow = [-0.4, -0.2, 1];
      p.armL.ik = [XB, wy, -GRIP]; p.armL.from = 'floor'; p.armL.elbow = [-0.4, -0.2, -1];
      const plate = o.plate || '#ff6f61';
      p.props = [
        {piece:'objBarbell', at:'handL', o:{component:'bar', geometry:{'bar':{ type: 'bar', a: [XB, yb, -0.36], b: [XB, yb, 0.36], r: 0.011, col: o.bar || '#d8d0e8' }}}},
        {piece:'objBarbell', at:'handL', o:{component:'plate-left', geometry:{'plate-left':{ type: 'plate', at: [XB, yb, -0.26], axis: [0, 0, 1], r: PR, col: plate, th: 0.04 }}}},
        {piece:'objBarbell', at:'handR', o:{component:'plate-right', geometry:{'plate-right':{ type: 'plate', at: [XB, yb, 0.26], axis: [0, 0, 1], r: PR, col: plate, th: 0.04 }}}},
      ];
      return p;
    },
  });
})();
