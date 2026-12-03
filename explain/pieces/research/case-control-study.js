/* EXPLAIN.caseControlStudy.draw(ctx,V,{p,t,labels,highlight,exposure,title}).
   highlight: cases|controls|lookBack. Controls represent the source population;
   arrows show investigation of prior exposure, not reversal of causal time. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('caseControlStudy', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Case-control study', 'Select by outcome; compare earlier exposure')));
    window.EXPLAIN.parts.part(ctx, String('lookBack'), 'card', () => (H.card(ctx, S, 'lookBack', 65, 195, 350, 115, H.str(S.exposure, 'Prior exposure?'), 2, 3)));
    window.EXPLAIN.parts.part(ctx, String('lookBack'), 'card', () => (H.card(ctx, S, 'lookBack', 65, 425, 350, 115, H.str(S.exposure, 'Prior exposure?'), 2, 3, C.indigo)));
    window.EXPLAIN.parts.part(ctx, String('cases'), 'card', () => (H.card(ctx, S, 'cases', 820, 195, 380, 115, 'Cases\nWith the outcome', 0, 3)));
    window.EXPLAIN.parts.part(ctx, String('controls'), 'card', () => (H.card(ctx, S, 'controls', 820, 425, 380, 115, 'Controls\nFrom the source', 1, 3, C.indigo)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('lookBack'), 'edge', () => (H.arrow(ctx, S, 'lookBack', [[800, 250], [435, 250]], 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'edge-' + String('lookBack'), 'edge', () => (H.arrow(ctx, S, 'lookBack', [[800, 480], [435, 480]], 2, 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('lookBack'), 'label', () => (H.call(ctx, S, 'lookBack', 620, 250, 465, 358, 'Look back', 'compare exposure')));
    window.EXPLAIN.parts.leaf(ctx, "label-controls-should-represent-the-population-that-produced-cases", 'label', () => (H.note(ctx, S, 'Controls should represent the population that produced cases.\nCase/control counts alone do not give population risk.')));
  });
})();
