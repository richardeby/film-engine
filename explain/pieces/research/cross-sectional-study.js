/* EXPLAIN.crossSectionalStudy.draw(ctx,V,{p,t,labels,highlight,variables,title}).
   variables: two short labels. highlight:snapshot|exposure|outcome.
   One sampling window; no temporal ordering or causal conclusion implied. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('crossSectionalStudy', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Cross-sectional study', 'Measure a population sample in one time window')));
    window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.people(ctx, S, 120, 205, 24, 6, C.tealLt)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('snapshot'), 'edge', () => (H.arrow(ctx, S, 'snapshot', [[370, 340], [500, 340]], 1, 3)));
    window.EXPLAIN.parts.part(ctx, String('snapshot'), 'card', () => (H.card(ctx, S, 'snapshot', 520, 190, 230, 330, 'One\nsnapshot', 1, 3)));
    const v = H.arr(S.variables, ['Exposure', 'Outcome']);
    window.EXPLAIN.parts.part(ctx, String('exposure'), 'card', () => (H.card(ctx, S, 'exposure', 860, 200, 330, 120, H.str(v[0], 'Exposure'), 2, 3)));
    window.EXPLAIN.parts.part(ctx, String('outcome'), 'card', () => (H.card(ctx, S, 'outcome', 860, 400, 330, 120, H.str(v[1], 'Outcome'), 2, 3, C.indigo)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('exposure'), 'edge', () => (H.arrow(ctx, S, 'exposure', [[750, 300], [850, 260]], 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('outcome'), 'edge', () => (H.arrow(ctx, S, 'outcome', [[750, 410], [850, 460]], 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('snapshot'), 'label', () => (H.call(ctx, S, 'snapshot', 635, 520, 450, 570, 'At the same time')));
    window.EXPLAIN.parts.leaf(ctx, "label-can-estimate-prevalence-with-appropriate-sampling-usually-ca", 'label', () => (H.note(ctx, S, 'Can estimate prevalence with appropriate sampling.\nUsually cannot tell which came first.')));
  });
})();
