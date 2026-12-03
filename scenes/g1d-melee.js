/* Moves lab, group 1d: punch combo, dodge, kick (two fighters). */
(function () {
  'use strict';
  const M = MOVES;
  const A = STAGE.who('A', -0.75, 9.3, 0.0, 'guard', { body: { height: 1.78, bulk: 1.1 },
    perf: M.seq(
      M.idle({ dur: 0.5, pose: M.P.guard(FIG.body({ height: 1.78, bulk: 1.1 })) }),
      M.punchCombo({ at: 'B', seq: ['jab', 'cross', 'hook'], label: 'punchCombo' }),
      M.idle({ dur: 0.3, keep: true }),
      M.kick({ at: 'B', height: 0.95, label: 'kick' }),
      M.idle({ dur: 1.5, keep: true }),
    ) });
  const B = STAGE.who('B', 0.75, 9.3, Math.PI, 'scout', {
    perf: M.seq(
      M.idle({ dur: 1.42, pose: M.P.guard(FIG.body({ height: 1.74 })) }),
      M.dodge({ dir: 'back', from: 'A', t: 1.08, label: 'dodge-back' }),
      M.dodge({ dir: 'duck', from: 'A', t: 1.5, label: 'dodge-duck' }),
      M.idle({ dur: 0.4, keep: true }),
      M.dodge({ dir: 'back', from: 'A', t: 2.95, label: 'dodge-kick' }),
      M.idle({ dur: 2, keep: true }),
    ) });
  window.SCENE = STAGE.film({ duration: 5.6, cast: [A, B], cam: { lag: 0.4, dz: 5.6 }, zMid: 9.3 });
})();
