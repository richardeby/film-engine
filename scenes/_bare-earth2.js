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
/* Bare review B: same frames as assets/earth2/showcase.json; every piece call forces labels:false. Claude renders. */
/* Earth2 asset review, NOT a film. Render stills 0–15; each frame selects a
   deliberate moment with full labels. Labels match assets/earth2/showcase.json.
   No narration, cues, asynchronous resources, random state or film data. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const frames = [
    ['atmosphere', { mode: 'layers', highlight: 'ozone', t: 2 }],
    ['atmosphere', { mode: 'temperature', highlight: 'temperature', t: 2 }],
    ['keeling', { mode: 'history', highlight: 'co2', t: 2 }],
    ['keeling', { mode: 'season', highlight: 'season', t: 2 }],
    ['iceAges', { mode: 'record', highlight: 'ice', t: 2 }],
    ['iceAges', { mode: 'orbits', highlight: 'obliquity', t: 2 }],
    ['hurricane', { mode: 'structure', hemisphere: 'north', highlight: 'eyewall', t: 2 }],
    ['hurricane', { mode: 'categories', category: 3, highlight: 'fuel', t: 2 }],
    ['supercell', { tornado: 0, highlight: 'updraft', t: 2 }],
    ['supercell', { tornado: 1, highlight: 'tornado', t: 2.5 }],
    ['tsunami', { mode: 'source', highlight: 'fault', t: 2 }],
    ['tsunami', { mode: 'shoaling', travel: 0.82, highlight: 'shallow', t: 2 }],
    ['ozone', { mode: 'chemistry', release: 1, highlight: 'chlorine', t: 2 }],
    ['ozone', { mode: 'recovery', highlight: 'protocol', t: 2 }],
    ['temperature', { mode: 'averages', highlight: 'second', t: 2 }],
    ['temperature', { mode: 'annual', highlight: 'annual', t: 2 }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    draw(ctx, t, frame) {
      const i = Math.floor(F.clamp(Number.isFinite(frame) ? frame : 0, 0, frames.length - 1));
      const spec = frames[i];
      F.ground(ctx, 1280, 720, spec[1].t, { motes: { n: 34, seed: 220, alpha: 0.45 } });
      EX[spec[0]].draw(ctx, F.view(640, 360, 1), Object.assign({}, Object.assign({ p: 1, labels: true }, spec[1]), {labels:false}));
    },
  };
})();

})(window);
