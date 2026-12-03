/* EXPLAIN.cohortStudy.draw(ctx,V,{p,t,labels,highlight,exposure,outcome,title}).
   highlight: exposed|unexposed|follow|outcome. Short custom exposure/outcome labels.
   Conceptual follow-up, no rates inferred from icon counts; prospective example. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('cohortStudy', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Cohort study', 'Group by exposure; observe outcomes over time')));
    window.EXPLAIN.parts.part(ctx, String('exposed'), 'card', () => (H.card(ctx, S, 'exposed', 65, 190, 300, 100, H.str(S.exposure, 'Exposed'), 0, 4)));
    window.EXPLAIN.parts.part(ctx, String('unexposed'), 'card', () => (H.card(ctx, S, 'unexposed', 65, 400, 300, 100, 'Not exposed', 1, 4, C.indigo)));
    window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.people(ctx, S, 410, 205, 5, 5, C.tealLt))); window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.people(ctx, S, 410, 415, 5, 5, C.blueLt)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('follow'), 'edge', () => (H.arrow(ctx, S, 'follow', [[625, 240], [870, 240]], 2, 4)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('follow'), 'edge', () => (H.arrow(ctx, S, 'follow', [[625, 450], [870, 450]], 2, 4)));
    window.EXPLAIN.parts.part(ctx, String('outcome'), 'card', () => (H.card(ctx, S, 'outcome', 890, 190, 310, 100, H.str(S.outcome, 'Outcome?'), 3, 4)));
    window.EXPLAIN.parts.part(ctx, String('outcome'), 'card', () => (H.card(ctx, S, 'outcome', 890, 400, 310, 100, H.str(S.outcome, 'Outcome?'), 3, 4, C.indigo)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('follow'), 'label', () => (H.call(ctx, S, 'follow', 720, 240, 620, 350, 'Follow over time')));
    window.EXPLAIN.parts.leaf(ctx, "label-can-compare-incidence-confounding-may-remain-simplified-pros", 'label', () => (H.note(ctx, S, 'Can compare incidence; confounding may remain.\nSimplified prospective example; cohorts can use past records.')));
  });
})();
