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
/* Bare review B: same frames as assets/bio2/showcase.json; every piece call forces labels:false. Claude renders. */
/* BIO2 asset review, NOT a film. Render one still per frame 0..17.
   Every state is explicitly frozen; adjacent frames are separate review cards.
   No audio or narration. assets/bio22/showcase.json is the matching index. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const cards = [
    ['naturalSelection', { stage: 1, highlight: 'selection' }],
    ['naturalSelection', { stage: 3, highlight: 'inheritance' }],
    ['phylogeny', { mode: 'primates', highlight: 'ancestor' }],
    ['phylogeny', { mode: 'dinosaurs', highlight: 'birds' }],
    ['genetics', { mode: 'mono', highlight: 'recessive' }],
    ['genetics', { mode: 'di', highlight: 'both' }],
    ['cellDivision', { mode: 'compare', division: 1, highlight: 'meiosis' }],
    ['cellDivision', { mode: 'crossover', exchange: 1, highlight: 'exchange' }],
    ['foodWeb', { highlight: 'grass' }],
    ['energyPyramid', { efficiency: 0.1, highlight: '2' }],
    ['bacterium', { highlight: 'dna' }],
    ['virus', { envelope: true, genome: 'RNA', highlight: 'capsid' }],
    ['fungus', { kind: 'yeast', bud: 0.65, highlight: 'nucleus' }],
    ['fungus', { kind: 'hypha', highlight: 'septum' }],
    ['adaptiveImmune', { mode: 'response', response: 1, highlight: 'helper' }],
    ['adaptiveImmune', { mode: 'vaccine', response: 1, highlight: 'memoryB' }],
    ['antibioticResistance', { treatment: 1, highlight: 'selection' }],
    ['antibioticResistance', { treatment: 2, highlight: 'inheritance' }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: cards.length / 24,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(cards.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const card = cards[index], stillTime = 2.25;
      F.ground(ctx, 1280, 720, stillTime, { motes: { seed: 22, n: 34 } });
      EX[card[0]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({}, Object.assign({ p: 1, labels: true, t: stillTime }, card[1]), {labels:false}));
    },
    info() { return { kind: 'asset review; no film', frames: cards.length, pieces: cards.map((c) => c[0]) }; },
  };
})();

})(window);
