/* [moves2-lab] staging g4c: goProne, then crawlLow (side view, following camera). Old crawl for comparison: &old=1 */
(function () {
  'use strict';
  const M = MOVES;
  const old = /[?&]old=1/.test(location.search);
  const A = STAGE.who('A', -2.6, 9.2, 0.0, 'soldier', { items: [PROPS.rifle()],
    perf: M.seq(
      M.idle({ dur: 0.3 }),
      M.goProne({ label: 'goProne' }),
      old ? M.crawl({ dist: 1.5, speed: 0.38, label: 'crawl' }) : M.crawlLow({ dist: 1.75, speed: 0.34, label: 'crawlLow' }),
      M.idle({ dur: 1.0, keep: true }),
    ) });
  window.SCENE = STAGE.film({ duration: 8.5, cast: [A], cam: { lag: 0.35, lead: 0.6 }, zMid: 9.3 });
})();
