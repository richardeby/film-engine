/* Hardware asset review: 18 independent stills, NOT a film.
   Frame descriptions are mirrored in assets/hardware/showcase.json (no fetch).
   All assets are built at p=1; explicit times and states make each still useful.
   Load via index.html?scene=_assets-hardware; Claude renders the frames. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.hardwareHelpers;
  const FRAMES = [
    ['cpu', { detail: 'package', highlight: 'l3' }],
    ['cpu', { detail: 'core', highlight: ['alu', 'registers'] }],
    ['instructionCycle', { phase: 0.25, t: 1.5 }],
    ['instructionCycle', { phase: 0.97, t: 5.82, highlight: 'registers' }],
    ['memoryHierarchy', { highlight: 'ram' }],
    ['transistor', { on: false }],
    ['transistor', { on: true, t: 3.8, highlight: 'channel' }],
    ['logicGates', { mode: 'overview', a: 1, b: 0 }],
    ['logicGates', { mode: 'single', kind: 'NAND', a: 1, b: 1 }],
    ['halfAdder', { a: 1, b: 1, highlight: 'carry' }],
    ['binary', { value: 42, highlight: 'low' }],
    ['binary', { value: 175, highlight: ['high', 'low'] }],
    ['motherboard', { highlight: ['socket', 'ram', 'm2'] }],
    ['computeCompare', { t: 1.8, workload: 'both' }],
    ['storage', { t: 2.2, charged: true }],
    ['storage', { t: 3.6, charged: false, highlight: 'head' }],
    ['boot', { firmware: 'uefi', step: 1 }],
    ['boot', { firmware: 'bios', step: 2 }],
    ['hwDataCenter', { t: 1.25 }],
    ['hwDataCenter', { t: 3.5 }],
    ['hwDataCenter', { t: 3.5, parts: { 'Cooling tower': { highlight: 1 } } }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: FRAMES.length / 24,
    draw(ctx, t, frame) {
      const i = H.int(frame, 0, FRAMES.length - 1), [name, opts] = FRAMES[i];
      const time = opts.t === undefined ? 2.4 : opts.t;
      F.ground(ctx, 1280, 720, time, { motes: { n: 40, seed: 37 } });
      EX[name].draw(ctx, F.view(640, 360, 1), Object.assign({ p: 1, t: time, labels: true }, opts));
      F.vignette(ctx, 1280, 720, 0.3);
    },
  };
})();
