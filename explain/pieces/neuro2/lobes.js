/* EXPLAIN.lobes.draw(ctx,V,{p,t,labels,highlight,alpha})
   Four lobes in the established left lateral brain, anterior at left.
   highlight: frontal|parietal|temporal|occipital (or array/map).
   anchor(name,V) returns the labelled point in pack pixels through V. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.neuro2;
  const B = { ox: 360, oy: 190, s: 560 };
  const A = Object.fromEntries(['frontal','parietal','temporal','occipital'].map(k => [k, EX.brain.anchor(k, B)]));
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const pop = {}; Object.keys(A).forEach(k => { pop[k] = H.hot(o, k); });
    EX.brain.draw(ctx, B, { t: H.t(o), alpha: ctx.globalAlpha * F.ease.out(window.EXPLAIN.parts.build(H.g(o))), pop, stem: false });
    window.EXPLAIN.parts.link(ctx, "label", 'label', "frontal", () => (H.call(ctx, A.frontal, 60, 180, 'Frontal lobe', o, { i: 0, n: 4 })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "parietal", () => (H.call(ctx, A.parietal, 1220, 180, 'Parietal lobe', o, { side: 'left', i: 1, n: 4 })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "temporal", () => (H.call(ctx, A.temporal, 60, 575, 'Temporal lobe', o, { i: 2, n: 4 })));
    window.EXPLAIN.parts.link(ctx, "label", 'label', "occipital", () => (H.call(ctx, A.occipital, 1220, 575, 'Occipital lobe', o, { side: 'left', i: 3, n: 4 })));
    window.EXPLAIN.parts.leaf(ctx, "label-left-side-front-at-left-boundaries-simplified", 'label', () => (H.note(ctx, 'Left side; front at left. Boundaries simplified.', o)));
    H.end(ctx);
  }
  H.register('lobes', { draw, anchor: (name,V) => H.anchor(A[name] || A.frontal,V) });
})();
