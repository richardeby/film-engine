/* Moves lab, group 2a: talk, listen, point, wave, beckon. Two people face each other in profile. */
(function () {
  'use strict';
  const M = MOVES;
  const A = STAGE.who('A', -0.62, 9.2, 0, 'civ', { body: { height: 1.76, bulk: 1.05 },
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.talk({ dur: 3.4, to: 'B', energy: 1.0, label: 'talk' }),
      M.point({ at: [4.5, 0.8, 13.5], dur: 1.1, label: 'point' }),
      M.idle({ dur: 1.9, pose: MOVES.drama.relax(FIG.body({ height: 1.76, bulk: 1.05 })) }),
      M.wave({ dur: 1.7, at: [6, 1.6, 12], hand: 'r', swing: 'fwd', label: 'wave' }),
      M.idle({ dur: 1.0 }),
    ) });
  const B = STAGE.who('B', 0.62, 9.2, Math.PI, 'civ2', { body: { height: 1.7, bulk: 0.95 },
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.listen({ dur: 3.6, to: 'A', arms: 'clasped', label: 'listen' }),
      M.idle({ dur: 1.4, keep: true }),
      M.beckon({ reps: 3, at: 'A', hand: 'l', label: 'beckon' }),
      M.idle({ dur: 2.5 }),
    ) });
  window.SCENE = STAGE.film({ duration: 9.6, cast: [A, B], cam: { lag: 0.4 }, zMid: 9.2 });
})();
