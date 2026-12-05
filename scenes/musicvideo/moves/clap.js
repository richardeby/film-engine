/* scenes/musicvideo/moves/clap.js [FIGURE move, 2026-12-04]: CLAP ON 2 AND 4. The worked example in FIGURE.md.
   One cycle = 2 beats from a downbeat: the hands meet ON the second beat (u = 0.5), so in a bar they clap on beats 2
   and 4. The knees give a little on every beat. opts: height (-0.11: the clap's height below the neck base), seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  F.define('clap', {
    about: 'claps on beats 2 and 4, a small bounce on every beat',
    beats: 2,                     // one cycle lasts 2 beats
    accent: [0.5],                // the clap lands half-way: beat 2 of the pair
    views: ['3q', 'front', 'side'],
    pose(u, o) {
      const p = F.stand({ dip: 0.018 * U.dip(u, 2) });             // planted feet; the knees give ON every beat
      // together: 0 apart .. 1 hands touching. In fast (accelerating) to land ON u = 0.5, out a little slower.
      const k = u < 0.3 ? 0 : u < 0.5 ? U.ease.in2((u - 0.3) / 0.2) : u < 0.74 ? 1 - U.ease.out2((u - 0.5) / 0.24) : 0;
      const y = (o.height === undefined ? -0.11 : o.height) + 0.04 * k;
      const z = U.lerp(0.15, 0.03, k);                              // the wrists' half-gap (the fists touch at 0.03)
      p.armR.ik = [0.2 + 0.03 * k, y, z]; p.armR.elbow = [-0.3, -0.8, 0.5];   // targets in the chest frame (default)
      p.armL.ik = [0.2 + 0.03 * k, y, -z]; p.armL.elbow = [-0.3, -0.8, -0.5];
      p.spine.lean = 0.04 + 0.03 * k;
      p.head.nod = 0.06 + 0.1 * k;
      p.breath = 0.4 + 0.2 * k;
      return p;
    },
  });
})();
