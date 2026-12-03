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
/* Bare review B: same frames as assets/strings/showcase.json; every piece call forces labels:false. Claude renders. */
/* Strings review stills, not a film. Fixed local times; no narration or cues.
   One or two fully built states per asset. assets/strings/showcase.json is the
   frame index. String-theory notices are authored in each relevant piece. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const assets = [
    ['stringsForces', { mode: 'strengths', highlight: 'weak' }],
    ['stringsForces', { mode: 'carriers', highlight: 'gravity' }],
    ['stringsStandardModel', { mode: 'particles' }],
    ['stringsStandardModel', { mode: 'charges', highlight: 'higgs' }],
    ['stringsPlanck', { highlight: 'length' }],
    ['stringsModes', { kind: 'open', phase: 0.35, highlight: 'mode-b' }],
    ['stringsModes', { kind: 'closed', phase: 0.8 }],
    ['stringsDimensions', { compact: 0, highlight: 'circle-direction' }],
    ['stringsDimensions', { compact: 1, highlight: 'calabi-yau' }],
    ['stringsBranes', { mode: 'strings', highlight: 'open-string' }],
    ['stringsBranes', { mode: 'dimensions' }],
    ['stringsLandscape', { mode: 'landscape', highlight: 'vacuum-b' }],
    ['stringsLandscape', { mode: 'tests' }],
    ['stringsAlternatives', { mode: 'loops', highlight: 'link-7' }],
    ['stringsAlternatives', { mode: 'approaches' }]
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: assets.length / 24, assets,
    info: () => ({ kind: 'asset review stills', visualReview: 'pending', frames: assets.length }),
    draw(ctx, t, frame) {
      const i = F.clamp(Math.floor(Number.isFinite(frame) ? frame : 0), 0, assets.length - 1);
      const [name, options] = assets[i];
      F.ground(ctx, 1280, 720, 1.75, { pool: 0.25, motes: { n: 16, seed: 42, alpha: 0.4 } });
      EX[name].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({}, { p: 1, t: 1.75, labels: true, ...options }, {labels:false}));
    }
  };
})();

})(window);
