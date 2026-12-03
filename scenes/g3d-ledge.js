/* Moves lab, group 3d: climb up onto a ledge (1.4 m), stand, jump down off the far side. */
(function () {
  'use strict';
  const M = MOVES;
  const z = 9.3;
  const ledge = STAGE.box({ x: 0.6, z: z + 0.15, w: 0.95, d: 2.4, h: 1.4, col: '#5e4c44', course: 0.35, depthBias: 0.35 });
  const L = STAGE.who('L', -0.85, z, 0, 'soldier', { perf: M.seq(
    M.idle({ dur: 0.3 }),
    M.climbLedge({ box: ledge, label: 'climbLedge' }),
    M.idle({ dur: 0.5, keep: true, sway: 0.2 }),
    M.jump({ dist: 1.25, height: 0.18, label: 'jump-down' }),
    M.idle({ dur: 2 })) });
  window.SCENE = STAGE.film({ duration: 7.6, cast: [L], props: [ledge], cam: { dz: 6.6, lag: 0.5, y: 1.55, py: 320 }, zMid: z });
})();
