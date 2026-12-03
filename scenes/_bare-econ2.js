/* Bare review: same frame list as assets/econ2/showcase.json. */
/* [econ2] Review page, NOT a film: render frames 0..14 as separate stills.
   One asset/state per frame. Frozen t makes each state immediately legible.
   Frame labels are mirrored in assets/econ2/showcase.json. No narration. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, V = { ox: 0, oy: 0, s: 1 };
  const shots = [
    ['budget', { highlight: 2 }],
    ['credit', { mode: 'growth', highlight: 'interest' }],
    ['credit', { mode: 'payoff', highlight: 'minimum' }],
    ['savings', {}],
    ['savings', { earlyStop: 35, lateStart: 55 }],
    ['market', { mode: 'shares', highlight: 'exchange' }],
    ['market', { mode: 'index', highlight: 'index' }],
    ['gameTheory', { highlight: 'equilibrium' }],
    ['gameTheory', { highlight: 'selected', selected: [0, 0] }],
    ['supplyChain', { highlight: 'bottleneck' }],
    ['supplyChain', { capacities: [12, 10, 10, 8, 9], highlight: 'bottleneck' }],
    ['tax', { highlight: 'marginal' }],
    ['tax', { mode: 'increment', highlight: 'marginal' }],
    ['moneyCreation', { mode: 'lending', highlight: 'reserves' }],
    ['moneyCreation', { mode: 'centralBank', highlight: 'purchase' }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: shots.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(shots.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const shot = shots[i], time = 2.4;
      F.ground(ctx, 1280, 720, time, { motes: { n: 36, seed: 42, alpha: .45 } });
      EX[shot[0]].draw(ctx, V, Object.assign({}, Object.assign({ p: 1, t: time, labels: true }, shot[1]), { labels: false }));
    },
  };
})();
