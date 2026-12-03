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
      EX[name].draw(ctx, { ox: 0, oy: 0, s: 1 }, { p: 1, t: 1.75, labels: true, ...options });
    }
  };
})();
