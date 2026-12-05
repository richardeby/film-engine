/* scenes/musicvideo/moves/freeze.js [FIGURE move, 2026-12-04]: FREEZE (the startle). From AP.pkgD's walker freezing
   on "threat" (amygdala-alarm.js): caught mid-step, one foot off the floor, the hips drop, the trunk pulls back, the
   hands come up, the head snaps toward the threat; held with a tremble and quick shallow breaths, then let go.
   One cycle = snap in (u 0 -> 0.07), hold (to 0.76), release (to 1): it starts and ends standing, so it loops.
   For a freeze that stays, clamp the phase inside `hold` and pass opts.t (seconds) so the tremble keeps going.
   opts: side (+1 the threat is to its right, -1 left), t, seed.
   Fixed 2026-12-04 (Codex): The snap began with nonzero speed at the loop seam; ease its first instant from rest, preserving the snap endpoint. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES, TAU = U.TAU;
  F.define('freeze', {
    about: 'the startle: caught mid-step, hands up, held with a tremble, then let go',
    beats: 8, accent: [0], hold: [0.1, 0.76], views: ['side', '3q'],
    pose(u, o) {
      const side = o.side || 1, t = o.t === undefined ? u * 3.47 : o.t;   // seconds, for the tremble
      const k = u < 0.07 ? U.ease.out((u / 0.07) * (1 - (1 - U.clamp(u / (0.07 * 0.15))) ** 2)) : u < 0.76 ? 1 : 1 - U.ease.inOut((u - 0.76) / 0.24);
      const held = U.seg(u, 0.07, 0.12) * (1 - U.seg(u, 0.72, 0.8));
      const base = F.stand({ width: 0.075 });
      const fz = F.stand({ width: 0.075 });
      fz.root.y = F.STAND - 0.045; fz.root.x = -0.025; fz.root.z = -0.012;
      fz.hips.roll = 0.03;
      fz.spine.lean = -0.1; fz.spine.bend = -0.06; fz.shrug = 1;
      fz.head.nod = -0.14; fz.head.turn = 0.32 * side;
      const tr = 0.004 * held * Math.sin(TAU * 7.3 * t), tr2 = 0.003 * held * Math.sin(TAU * 9.1 * t + 1);
      fz.armR.ik = [0.16 + tr, -0.07 + tr2, 0.09]; fz.armR.elbow = [-0.2, -1, 0.5];
      fz.armL.ik = [0.14 - tr2, -0.03 + tr, -0.05]; fz.armL.elbow = [-0.2, -1, -0.5];
      fz.breath = 0.55 + 0.25 * Math.sin(TAU * 2.4 * t);                // fast, shallow
      const p = F.blend(base, fz, k);
      // the right foot is caught mid-step: it lifts first, then drifts forward (and comes straight down on release),
      // so it never scuffs the floor; the left foot stays planted where it was
      p.legR.ik = [0.075 * U.smooth(k), B.ankle + 0.058 * Math.sin(Math.PI / 2 * U.clamp(k * 1.2)), 0.075 + 0.01 * k];
      p.legR.foot = 0.35 * k;
      return p;
    },
  });
})();
