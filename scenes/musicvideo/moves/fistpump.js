/* scenes/musicvideo/moves/fistpump.js [FIGURE move, Codex, 2026-12-04]: ONE-ARM FIST PUMP.
   Two beats: right fist snaps above the head ON each beat, then returns more slowly to the shoulder.
   Left hand rests on the hip. opts: hop (true: a brief eased hop over beat 1, landing on the same
   spots), seed (small body amplitude and pump recovery variation). Feet stay flat during flight. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('fistpump', {
    about: 'the right fist snaps overhead on each beat, with an optional first beat hop',
    beats: 2, accent: [0, 0.5], views: ['3q', 'side'], travel: 0,
    pose(u, o) {
      const a = o.seed === undefined ? 1 : 0.96 + 0.08 * U.hash(o.seed, 801);
      const recovery = o.seed === undefined ? 0.52 : 0.50 + 0.04 * U.hash(o.seed, 802);
      const v = U.fract(u * 2);
      const hit = v < recovery ? 1 - U.ease.sine(v / recovery) : v > 0.78 ? U.ease.sine((v - 0.78) / 0.22) : 0;
      const p = F.stand({ width: 0.085, toe: 0, dip: 0.008 + 0.032 * a * U.dip(u, 2) });
      if (o.hop) {
        // Zero height and speed at both ends of this wrapped flight; x/z never change.
        const d = U.fract(u + 0.5) - 0.5;
        const lift = Math.abs(d) < 0.14 ? 0.055 * a * Math.pow(Math.cos(Math.PI * d / 0.28), 2) : 0;
        p.root.y += lift - 0.018 * U.pulse(u, 0.82, 0.08) - 0.016 * U.pulse(u, 0.17, 0.07);
        p.legL.ik[1] += lift; p.legR.ik[1] += lift;
      }
      p.hips.yaw = 0.04 * hit; p.spine.twist = -0.08 * hit;
      p.spine.lean = 0.035 - 0.095 * hit; p.spine.bend = -0.025 * hit;
      p.spine.side = 0.035 * hit;
      p.head.nod = 0.04 - 0.18 * hit;
      p.shrug = 0.16 * U.pulse(v, 0.91, 0.14); p.breath = 0.4 + 0.35 * hit;
      p.armR.ik = [-0.015, -0.025 + 0.27 * hit, 0.21];
      p.armR.elbow = [-0.3, -1 + 0.8 * hit, 1.5]; p.armR.hand = 'fist';
      p.armL.from = 'hip'; p.armL.ik = [0.005, 0.045, -0.105];
      p.armL.elbow = [-0.15, -0.4, -1.8]; p.armL.hand = 'open';
      return p;
    },
  });
})();
