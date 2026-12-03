/* Moves lab, group 3e: climb a ladder leaning on a tall wall (seen from behind, the 2D-game read). */
(function () {
  'use strict';
  const M = MOVES;
  const z = 9.3;
  const wall = STAGE.box({ x: 0.4, z: z + 0.95, w: 3.2, d: 0.5, h: 2.9, col: '#5e4c44', course: 0.36, depthBias: 0.6 });
  const ladder = MOVES.places.ladder({ x: 0.2, z: z + 0.25, h: 2.85, lean: 0.43, depthBias: 0.2 });
  const D = STAGE.who('D', -0.75, z - 0.2, 0, 'civ', { perf: M.seq(
    M.idle({ dur: 0.3 }),
    M.climbLadder({ ladder, rungs: 5, label: 'climbLadder' }),
    M.idle({ dur: 2, keep: true, sway: 0 })) });
  window.SCENE = STAGE.film({ duration: 7.6, cast: [D], props: [wall, ladder], cam: { dz: 6.4, lag: 0.5, y: 1.7, py: 300, x: 0.0 }, zMid: z });
})();
