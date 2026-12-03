/* Moves lab, group 3a: the falls. Four people, one after another: fall backward, fall to the
   knees, collapse, fall forward (a trip). Locked-off wide-medium camera. */
(function () {
  'use strict';
  const M = MOVES;
  const z = 9.3;
  const B = STAGE.who('B', -3.4, z, Math.PI, 'civ', { perf: M.seq(M.idle({ dur: 0.5 }), M.fall({ dir: 'backward', label: 'fall-backward' }), M.idle({ dur: 9, keep: true, sway: 0 })) });
  const K = STAGE.who('K', -1.2, z + 0.2, 0, 'civ2', { perf: M.seq(M.idle({ dur: 2.3 }), M.fall({ dir: 'knees', label: 'fall-knees' }), M.idle({ dur: 9, keep: true, sway: 0 })) });
  const C = STAGE.who('C', 0.8, z, 0, 'civ3', { perf: M.seq(M.idle({ dur: 4.1 }), M.collapse({ side: 1, label: 'collapse' }), M.idle({ dur: 9, keep: true, sway: 0 })) });
  const F = STAGE.who('F', 2.7, z + 0.2, 0, 'scout', { perf: M.seq(M.idle({ dur: 5.9 }), M.fall({ dir: 'forward', label: 'fall-forward' }), M.idle({ dur: 9, keep: true, sway: 0 })) });
  window.SCENE = STAGE.film({ duration: 8.4, cast: [B, K, C, F], cam: { x: 0.5, dz: 7.8, py: 330 }, zMid: z });
})();
