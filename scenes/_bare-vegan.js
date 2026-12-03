/* Bare review: same frame list as assets/vegan/showcase.json. */
/* [vegan-lab] Review ONLY: 12 independent, fully built stills, one per frame.
   No narration, audio, film timeline or biological animation-time claims.
   Each sample freezes a useful t and emphasis; see assets/vegan/showcase.json.
   Render frames 0..11 using the existing reviewer workflow. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN;
  const V = { ox: 0, oy: 0, s: 1 };
  const samples = [
    ['plantProtein', { mode: 'foods', highlight: 'lentils', t: 3.2 }],
    ['plantProtein', { mode: 'complement', highlight: 'pool', t: 4.1 }],
    ['vitaminB12', { highlight: ['fortified', 'supplement'], t: 3.7 }],
    ['omega3', { highlight: 'conversion', t: 2.4 }],
    ['omega3', { highlight: 'algae', t: 4.3 }],
    ['iron', { highlight: ['vitaminC', 'teaCoffee'], t: 3.8 }],
    ['veganMicronutrients', { page: 0, highlight: 'calcium', t: 3.4 }],
    ['veganMicronutrients', { page: 1, highlight: 'iodine', t: 4.2 }],
    ['veganPlate', { highlight: 'produce', t: 3.6 }],
    ['strengthProtein', { mode: 'meals', highlight: 'lunch', t: 3.5 }],
    ['strengthProtein', { mode: 'chart', highlight: 'dinner', t: 4.4 }],
    ['nutrientChecklist', { highlight: 'b12', t: 3.9 }],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: samples.length / 24,
    draw(ctx, t, frame) {
      const n = Number.isFinite(frame) ? Math.max(0, Math.min(samples.length - 1, Math.floor(frame))) : 0;
      const [name, options] = samples[n];
      F.ground(ctx, 1280, 720, options.t, { motes: { n: 40, seed: 53 } });
      EX[name].draw(ctx, V, Object.assign({}, Object.assign({ p: 1, labels: true }, options), { labels: false }));
      F.vignette(ctx, 1280, 720, 0.25);
    },
  };
})();
