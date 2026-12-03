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
/* Bare review B: same frames as assets/muscle/showcase.json; every piece call forces labels:false. Claude renders. */
/* Muscle asset review, not a film. Render individual frames 0..15.
   Every frame uses p=1 and a fixed demonstration time. Frame names and options
   are also exposed as SCENE.review for offline manifest verification.
   Coordinates 1280x720; the caller can reuse any piece with a different V. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const review = [
    { piece: 'muscleHierarchy', label: 'Muscle → fascicle → fibre → myofibril → sarcomere: nested overview', options: { mode: 'overview', highlight: 'fibre', t: 1.4 } },
    { piece: 'muscleHierarchy', label: 'Sarcomere zoom endpoint: shortened spacing, fixed-length actin and myosin', options: { mode: 'zoom', level: 4, shorten: 1, highlight: 'z', t: 1.4 } },
    { piece: 'fibreTypes', label: 'Type I, IIa and IIx: relative shortening speed and fatigue resistance', options: { view: 'properties', shorten: 0, t: 1.4 } },
    { piece: 'fibreTypes', label: 'Fibre types: relative metabolic traits with schematic mitochondria', options: { view: 'metabolism', shorten: 0, highlight: 'IIa', t: 1.4 } },
    { piece: 'motorUnits', label: 'Low neural drive: the smaller example motor unit is recruited first', options: { drive: 0.3, highlight: 'small', t: 0.6 } },
    { piece: 'motorUnits', label: 'Higher neural drive: larger units join while the smaller units remain active', options: { drive: 1, highlight: 'large', t: 0.6 } },
    { piece: 'neuromuscularJunction', label: 'Junction sequence: acetylcholine released, muscle action potential entering T-tubule', options: { phase: 1.85, highlight: 'ap', t: 1.4 } },
    { piece: 'neuromuscularJunction', label: 'Junction sequence: SR calcium released, sarcomere shortened', options: { phase: 4, highlight: 'contraction', t: 1.4 } },
    { piece: 'energySystems', label: 'All energy systems overlap: early phosphocreatine emphasis at 10 seconds', options: { seconds: 10, highlight: 'pcr', t: 1.4 } },
    { piece: 'energySystems', label: 'All energy systems overlap: oxidative emphasis at two minutes, no hard cutoff', options: { seconds: 120, highlight: 'oxidative', t: 1.4 } },
    { piece: 'hypertrophy', label: 'Mechanical tension and illustrative muscle protein synthesis versus breakdown across a day', options: { view: 'balance', hour: 13.5, tension: 0.8, highlight: 'synthesis', t: 1.4 } },
    { piece: 'hypertrophy', label: 'Satellite cell activation, division and possible fusion into an existing muscle fibre', options: { view: 'cells', fusion: 1, highlight: 'nuclei', t: 1.4 } },
    { piece: 'proteinSynthesis', label: 'Protein-rich meal: illustrative MPS response and qualified 20–40 g study range', options: { view: 'response', hours: 2, highlight: 'mps', t: 1.4 } },
    { piece: 'proteinSynthesis', label: 'Protein across meals contributes to the daily total; no prescribed meal schedule', options: { view: 'daily', highlight: 'daily', t: 1.4 } },
    { piece: 'sorenessAdaptation', label: 'DOMS: typical onset, peak window and easing over several days', options: { repeated: false, hours: 48, highlight: 'first', t: 1.4 } },
    { piece: 'sorenessAdaptation', label: 'Repeated-bout effect: two schematic responses aligned to each bout onset', options: { repeated: true, hours: 48, highlight: 'repeat', t: 1.4 } }
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: review.length / 24, review,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(review.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const entry = review[index], options = Object.assign({ p: 1, labels: true }, entry.options);
      F.ground(ctx, 1280, 720, options.t, { motes: { n: 35, seed: 712 } });
      EX[entry.piece].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({}, options, {labels:false}));
    }
  };
})();

})(window);
