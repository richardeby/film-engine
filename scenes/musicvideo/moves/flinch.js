/* scenes/musicvideo/moves/flinch.js [FIGURE move, 2026-12-04]: FLINCH. A sharp recoil from a hit or a flash, built
   from AP.pkgD's startle: the knees give, the trunk hunches and turns away, the head ducks, the forearms cross up in
   front of the face; a shudder, then a slow recovery. One cycle (a bar): the recoil lands ON the beat at u = 0
   (it peaks by u = 0.06), held to 0.38, recovered by 1, so it loops. opts: side (+1 the hit comes from its right),
   t (seconds, keeps the shudder alive when the phase is clamped in `hold`).
   Fixed 2026-12-04 (Codex): The snap began with nonzero speed at the loop seam; ease its first instant from rest, preserving the snap endpoint. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U, TAU = U.TAU;
  F.define('flinch', {
    about: 'a sharp recoil ON the beat: knees give, forearms up, head ducks and turns away; then recovers',
    beats: 4, accent: [0], hold: [0.06, 0.38], views: ['3q', 'side'],
    pose(u, o) {
      const side = o.side || 1, t = o.t === undefined ? u * 1.74 : o.t;
      const k = u < 0.06 ? U.ease.out((u / 0.06) * (1 - (1 - U.clamp(u / (0.06 * 0.15))) ** 2)) : u < 0.38 ? 1 : 1 - U.ease.inOut((u - 0.38) / 0.62);
      const shud = u > 0.06 && u < 0.5 ? 0.025 * Math.exp(-(u - 0.06) * 9) * Math.sin(TAU * 11 * t) : 0;
      const base = F.stand({ width: 0.08 });
      const f = F.stand({ width: 0.08, dip: 0.065 });
      f.root.x = -0.04;
      f.spine.lean = 0.22 + shud; f.spine.bend = 0.28; f.spine.twist = -0.3 * side; f.hips.yaw = -0.08 * side;
      f.shrug = 1; f.breath = 0.2;
      f.head.nod = 0.4; f.head.turn = -0.5 * side; f.head.tilt = 0.12 * side;
      f.armR.ik = [0.17, 0.11 + shud, -0.015 * side]; f.armR.elbow = [0.1, -1, 0.5];
      f.armL.ik = [0.15, 0.05 - shud, 0.045 * side]; f.armL.elbow = [0.1, -1, -0.5];
      return F.blend(base, f, k);
    },
  });
})();
