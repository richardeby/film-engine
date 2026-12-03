/* Research asset review contact sheet, NOT a film. One still per frame.
   Frame labels match assets/research/showcase.json. All p=1, t fixed per frame;
   changing the order of frame requests cannot change the piece's state. */
(function () {
  'use strict';
  const F = FLAT, EX = EXPLAIN;
  const frames = [
    ['methodCycle', { highlight: 'test' }],
    ['randomizedTrial', { highlight: 'randomize' }],
    ['randomizedTrial', { mode: 'blinding', highlight: 'blind' }],
    ['cohortStudy', { highlight: 'follow' }],
    ['caseControlStudy', { highlight: 'lookBack' }],
    ['crossSectionalStudy', { highlight: 'snapshot' }],
    ['caseReport', { highlight: 'observation' }],
    ['evidencePyramid', { highlight: 'synthesis' }],
    ['sampling', { draw: 1, highlight: 'sample' }],
    ['sampling', { draw: 0.48, highlight: 'chance' }],
    ['sampleUncertainty', { highlight: { 2: 1 } }],
    ['distribution', { highlight: 'mean' }],
    ['confidenceIntervals', { highlight: 'miss' }],
    ['effectSignificance', { highlight: { 0: 1 } }],
    ['pValue', { z: 2, highlight: 'tails' }],
    ['confounding', { highlight: 'association' }],
    ['scatterPlot', { r: 0.8 }],
    ['scatterPlot', { r: -0.8 }],
    ['selectionBias', { highlight: 'selection' }],
    ['survivorshipBias', { mode: 'observed', highlight: 'returns' }],
    ['survivorshipBias', { mode: 'missing', highlight: 'inference' }],
    ['confirmationBias', { mode: 'selective', highlight: 'challenge' }],
    ['confirmationBias', { mode: 'balanced', highlight: 'review' }],
    ['publicationBias', { mode: 'all' }],
    ['publicationBias', { mode: 'selected', highlight: 'published' }],
    ['peerReview', { mode: 'journal', highlight: 'revise' }],
    ['peerReview', { mode: 'open', highlight: 'replicate' }],
    ['paperAnatomy', { highlight: 'methods' }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: frames.length / 24,
    // Metadata is also useful to non-browser checks; no file fetch at runtime.
    researchFrames: frames,
    draw(ctx, t, frame) {
      const k = Math.max(0, Math.min(frames.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const item = frames[k], at = 2.25 + k * 0.071;
      F.ground(ctx, 1280, 720, at, { motes: { n: 28, seed: 19 } });
      EX[item[0]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: at, labels: true }, item[1]));
    },
  };
})();
