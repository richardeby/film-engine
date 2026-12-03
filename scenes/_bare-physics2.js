/* Bare scene B: scene captions omitted; both EXPLAIN access paths use the same facade. */
(function (realWindow) {
  'use strict';
  const realExplain = realWindow.EXPLAIN;
  const EXPLAIN = Object.create(realExplain);
  const pieces = Object.create(realExplain.pieces);
  for (const [name, api] of Object.entries(realExplain.pieces)) {
    if (typeof api.draw !== 'function') continue;
    const bare = Object.create(api);
    Object.defineProperty(bare, 'draw', {value: function (ctx, V, options, ...rest) {
      return api.draw(ctx, V, Object.assign({}, options, {labels:false}), ...rest);
    }});
    Object.defineProperty(EXPLAIN, name, {value:bare});
    Object.defineProperty(pieces, name, {value:bare});
  }
  Object.defineProperty(EXPLAIN, 'pieces', {value:pieces});
  const window = new Proxy(realWindow, {
    get(target, key) { return key === 'EXPLAIN' ? EXPLAIN : Reflect.get(target, key); },
    set(target, key, value) { return Reflect.set(target, key, value); }
  });
  // SCENE is published on the real window; captured identifiers stay local.
/* Bare review B: same frames as assets/physics2/showcase.json; every piece call forces labels:false. Claude renders. */
/* Physics2 still-review page, NOT a film. One or two chosen states per asset.
   assets/physics2/showcase.json supplies the matching frame descriptions.
   All builds complete; t is intentionally pinned per frame for reproducible
   review. Every piece can instead take a continuous timeline's p and t. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const frames = [
    ['lightClock', { beta: 0.6, phase: 0.5, highlight: 'path' }],
    ['lightClock', { beta: 0.6, phase: 1 }],
    ['lengthContraction', { beta: 0.6, restLength: 10, highlight: 'ends' }],
    ['massEnergy', { massKg: 0.001, highlight: 'energy' }],
    ['spacetime', { curvature: 1, phase: 0.65, highlight: 'path' }],
    ['gpsClocks', { highlight: 'net' }],
    ['doubleSlit', { distinguishability: 0, count: 350 }],
    ['doubleSlit', { distinguishability: 1, count: 350 }],
    ['energyLevels', { upper: 3, phase: 0.6, highlight: 'transition' }],
    ['energyLevels', { mode: 'spectrum', upper: 3 }],
    ['uncertainty', { squeeze: -0.8, highlight: 'position' }],
    ['uncertainty', { squeeze: 0.8, highlight: 'momentum' }],
    ['thermoLaws', { overview: 0 }],
    ['thermoLaws', { overview: 1 }],
    ['entropy', { particles: 8, leftCount: 8 }],
    ['entropy', { particles: 8, leftCount: 4, highlight: 'macrostate' }],
    ['heatEngine', { hotK: 600, coldK: 300, heatJ: 1000 }],
    ['heatEngine', { hotK: 600, coldK: 300, heatJ: 1000, efficiency: 0.3 }],
    ['schrodingerCat', { measured: false }],
    ['schrodingerCat', { measured: true, outcome: 'alive', highlight: 'record' }],
    ['qubit', { theta: Math.PI / 2, phi: Math.PI / 4, highlight: 'state' }],
    ['qubit', { theta: Math.PI / 2, phi: Math.PI / 4, measured: true, outcome: 1 }]
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    // Exposed for the non-browser validation and review tooling.
    assets: frames,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const entry = frames[i], time = 2.4;
      F.ground(ctx, 1280, 720, time, { motes: { n: 30, seed: 23, alpha: 0.45 } });
      EX[entry[0]].draw(ctx, F.view(640, 360, 1), Object.assign({}, Object.assign({ p: 1, t: time, labels: true }, entry[1]), {labels:false}));
      F.vignette(ctx, 1280, 720, 0.18);
    }
  };
})();

})(window);
