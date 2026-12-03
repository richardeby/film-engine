/* Moves lab, group 1c: throw, go prone, crawl, rise from prone (soldier with a slung rifle). */
(function () {
  'use strict';
  const M = MOVES;
  const A = STAGE.who('A', -2.6, 9.2, 0.0, 'soldier', { items: [PROPS.rifle()],
    perf: M.seq(
      M.idle({ dur: 0.4 }),
      M.throwAt({ at: [3.6, 9.9], what: 'grenade', label: 'throwAt' }),
      M.idle({ dur: 0.3, keep: true }),
      M.goProne({ label: 'goProne' }),
      M.crawl({ dist: 1.5, speed: 0.38, label: 'crawl' }),
      M.riseFromProne({ label: 'riseFromProne' }),
      M.idle({ dur: 1.5 }),
    ) });
  window.SCENE = STAGE.film({ duration: 12.0, cast: [A], cam: { lag: 0.35, lead: 0.6 }, zMid: 9.3 });
})();
