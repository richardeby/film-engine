/* scenes/musicvideo/moves/cheer.js [FIGURE move, 2026-12-04]: CHEER, ARMS UP. From AP.pkgA's cheer (intro.js) and the
   crowd's busts (hook-spike.js): both arms up in a V, the knees dipping ON every beat, the fists punching higher on
   the beat (the right arm on beat 1, the left on beat 2), the hips swaying. opts.hop (0..1) makes the dip a jump:
   the feet leave the floor between beats and land on the next. opts: hop, seed, up (0..1 how high the arms are, 1). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, B = F.BONES, TAU = U.TAU;
  F.define('cheer', {
    about: 'arms up in a V, a dip (or a hop) on every beat, the fists punching on the beat',
    beats: 2, accent: [0, 0.5], views: ['3q', 'front', 'side'],
    pose(u, o) {
      const hop = U.clamp(o.hop || 0), up = o.up === undefined ? 1 : U.clamp(o.up), s = (o.seed || 0) * 2.1;
      const v = U.fract(u * 2);                                    // the phase inside this beat (0 = the beat)
      const dip = 0.5 + 0.5 * Math.cos(TAU * v);                   // knees most bent ON the beat
      const air = hop > 0 && v > 0.16 && v < 0.84 ? Math.sin(Math.PI * (v - 0.16) / 0.68) : 0;
      const p = F.stand({ width: 0.085, dip: 0.04 * dip * (1 - 0.5 * hop) });
      const lift = 0.075 * hop * air;
      p.root.y += lift;
      for (const k of ['legL', 'legR']) { p[k].ik = [p[k].ik[0], p[k].ik[1] + lift * 0.92, p[k].ik[2]]; p[k].foot = 0.35 * hop * air; }
      // the arms: a V overhead; each fist punches up on its beat
      const r = 0.5 + 0.5 * Math.cos(TAU * u);                     // 1 on beat 1 (right), 0 on beat 2 (left)
      const kick = U.pulse(v, 0.03, 0.2);                          // the punch, peaking just after each beat
      const hR = 0.18 + 0.03 * r + 0.03 * kick * r, hL = 0.18 + 0.03 * (1 - r) + 0.03 * kick * (1 - r);
      const out = 0.17 + 0.015 * Math.sin(TAU * u + s);
      p.armR.ik = [0.06, U.lerp(-0.2, hR, up), U.lerp(0.13, out, up)]; p.armR.elbow = [-0.25, 0.05, 1];
      p.armL.ik = [0.06, U.lerp(-0.2, hL, up), U.lerp(-0.13, -out, up)]; p.armL.elbow = [-0.25, 0.05, -1];
      p.hips.roll = 0.03 * Math.sin(TAU * u + s); p.hips.yaw = 0.05 * Math.sin(TAU * u + s);
      p.spine.side = -0.035 * Math.sin(TAU * u + s); p.spine.lean = -0.05 - 0.02 * dip;
      p.breath = 0.6 + 0.3 * dip;
      p.head.nod = -0.16 - 0.06 * kick; p.head.tilt = 0.06 * Math.sin(TAU * u + s);
      return p;
    },
  });
})();
