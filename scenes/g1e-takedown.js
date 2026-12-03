/* Moves lab, group 1e: sneak up, rear takedown, drag the body away. */
(function () {
  'use strict';
  const M = MOVES;
  const td = M.takedown({ by: 'A', on: 'B', label: 'takedown' });
  const dr = M.dragBody({ by: 'A', body: 'B', dist: 2.0, label: 'dragBody' });
  const A = STAGE.who('A', -2.6, 9.3, 0.0, 'soldier', { items: [PROPS.rifle()],
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.sneak({ to: [0.05, 9.3], speed: 0.75, label: 'sneak-up' }),
      td.A,
      M.idle({ dur: 0.3, keep: true }),
      dr.A,
      M.idle({ dur: 1.5, keep: true }),
    ) });
  const B = STAGE.who('B', 0.6, 9.3, 0.0, 'guard', {
    perf: M.seq(
      M.idle({ dur: 30 }),
      td.B,
      M.idle({ dur: 30, keep: true }),
      dr.B,
      M.idle({ dur: 3, keep: true, sway: 0 }),
    ) });
  window.SCENE = STAGE.film({ duration: 13.0, cast: [A, B], cam: { lag: 0.35 }, zMid: 9.3 });
})();
