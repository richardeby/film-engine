/* EXPLAIN.confounding.draw(ctx,V,{p,t,labels,highlight,nodes,title}).
   nodes:{cause,left,right}; highlight:cause|left|right|association.
   Default is a conceptual ice-cream/drowning DAG, not a measured dataset.
   Solid arrows are proposed causal routes; dashed link is an association only. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('confounding', function (ctx, S) {
    const n = S.nodes && typeof S.nodes === 'object' ? S.nodes : {};
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Correlation can have a common cause', 'A confounder can create an association')));
    window.EXPLAIN.parts.part(ctx, String('cause'), 'card', () => (H.card(ctx, S, 'cause', 430, 160, 420, 110, H.str(n.cause, 'Summer heat'), 0, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('left'), 'edge', () => (H.arrow(ctx, S, 'left', [[490, 270], [285, 390]], 1, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('right'), 'edge', () => (H.arrow(ctx, S, 'right', [[790, 270], [995, 390]], 1, 3)));
    window.EXPLAIN.parts.part(ctx, String('left'), 'card', () => (H.card(ctx, S, 'left', 65, 410, 410, 115, H.str(n.left, 'Ice-cream sales'), 1, 3)));
    window.EXPLAIN.parts.part(ctx, String('right'), 'card', () => (H.card(ctx, S, 'right', 805, 410, 410, 115, H.str(n.right, 'Drownings'), 2, 3, C.indigo)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[490, 467], [790, 467]], H.on(S, 'association') ? C.coral : C.blueLt, 3, [10, 8])));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('association'), 'label', () => (H.call(ctx, S, 'association', 640, 467, 510, 555, 'Association')));
    window.EXPLAIN.parts.leaf(ctx, "label-conceptual-example-heat-also-changes-swimming-exposure-an-as", 'label', () => (H.note(ctx, S, 'Conceptual example: heat also changes swimming exposure.\nAn association alone does not establish a causal effect.')));
  });
})();
