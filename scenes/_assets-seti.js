/* SETI asset review: 18 independent stills, not a film. Match showcase.json.
   Each frame pins p=1 and one informative time/state. No narration or audio.
   Review with index.html?scene=_assets-seti then renderFrame(0..17). */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const FRAMES = [
    ['hrDiagram', { mode: 'diagram', highlight: 'sun' }],
    ['hrDiagram', { mode: 'classes', highlight: 'G' }],
    ['transit', { phase: 0.5, radiusRatio: 0.15, highlight: 'dip' }],
    ['transit', { phase: 0.05, radiusRatio: 0.15, highlight: 'planet' }],
    ['radialVelocity', { phase: 0, highlight: 'spectrum' }],
    ['radialVelocity', { phase: 0.5, highlight: 'spectrum' }],
    ['directImaging', { suppress: 1, highlight: 'planet' }],
    ['habitableZone', { highlight: 'A' }],
    ['planetTypes', { group: 'small', highlight: 'miniNeptune' }],
    ['planetTypes', { group: 'large', highlight: 'hotJupiter' }],
    ['drake', { values: { R: 1, fp: 0.5, ne: 1, fl: 0.1, fi: 0.1, fc: 0.1, L: 1000 }, highlight: 'L' }],
    ['drake', { values: { R: 1, fp: 0.5, ne: 1, fl: 0.1, fi: 0.1, fc: 0.1, L: 100000 }, highlight: 'L' }],
    ['radioTelescope', { signal: 1, highlight: 'feed' }],
    ['waterHole', { highlight: 'H' }],
    ['wowSignal', { highlight: 'peak' }],
    ['messages', { mode: 'arecibo', highlight: 'grid' }],
    ['messages', { mode: 'carried', highlight: 'record' }],
    ['fermi', {}],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: FRAMES.length / 24,
    draw(ctx, t, frame) {
      const i = Math.max(0, Math.min(FRAMES.length - 1, Math.floor(Number.isFinite(frame) ? frame : 0)));
      const [name, opts] = FRAMES[i], time = 2.4;
      F.ground(ctx, 1280, 720, time, { motes: { n: 35, seed: 713, alpha: 0.35 } });
      EX[name].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({ p: 1, t: time, labels: true }, opts));
    },
  };
})();
