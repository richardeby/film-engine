/* Story asset review ONLY: one asset (or two modes of one asset) per frame.
   Stills 0..17; no narration, no film timeline. Keep assets/story/showcase.json
   in the same order. All states are fully built; t is an explicit sample time. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, V = { ox: 0, oy: 0, s: 1 };
  const frames = [
    ['freytag', { highlight: 'climax' }],
    ['threeAct', { highlight: ['confrontation', 'beat2'] }],
    ['heroJourney', { highlight: 'stage3', cursor: .5 }],
    ['kishotenketsu', { highlight: 'ten' }],
    ['tensionCurve', { highlight: 'cycle1', cursor: .42 }],
    ['tensionCurve', { highlight: 'stakes', cursor: .81 }],
    ['characterArcs', { highlight: ['positive', 'negative', 'flat'] }],
    ['wantNeed', { highlight: 'choice' }],
    ['pointOfView', { modes: ['first', 'limited'], highlight: 'limited' }],
    ['pointOfView', { modes: ['omniscient', 'second'], highlight: 'omniscient' }],
    ['sceneSequel', { highlight: 'disaster' }],
    ['sceneSequel', { highlight: 'decision', t: 4.3 }],
    ['conflicts', { types: ['person', 'self', 'nature'], highlight: 'self' }],
    ['conflicts', { types: ['society', 'technology', 'fate'], highlight: 'society' }],
    ['showTell', { example: 'cold', highlight: 'detail' }],
    ['showTell', { example: 'nervous', highlight: 'detail' }],
    ['worldWeb', { activeEdge: 1, highlight: ['economy', 'politics'] }],
    ['worldWeb', { activeEdge: 5, highlight: ['politics', 'economy'], t: 4.7 }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(frames.length - 1, Number.isFinite(frame) ? Math.floor(frame) : 0));
      const [name, options] = frames[i], sample = Object.assign({ p: 1, t: 2.4, labels: true }, options);
      F.ground(ctx, 1280, 720, sample.t, { motes: { n: 42, seed: 71 } });
      EX[name].draw(ctx, V, sample);
      F.vignette(ctx, 1280, 720, .25);
    },
  };
})();
