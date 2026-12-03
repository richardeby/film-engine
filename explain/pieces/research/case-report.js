/* EXPLAIN.caseReport.draw(ctx,V,{p,t,labels,highlight,events,title}).
   events: three short timeline labels; highlight:case|observation|followup.
   A descriptive single-case record, no treatment efficacy inferred. */
(function () {
  'use strict';
  const H = EXPLAIN.research, C = FLAT.C;
  H.register('caseReport', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Case report', 'Describe one case in detail')));
    window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (H.people(ctx, S, 155, 260, 1, 1, C.tealLt, [], 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('case'), 'label', () => (H.call(ctx, S, 'case', 155, 390, 75, 510, 'One case')));
    const d = ['Presentation', 'Observation', 'Follow-up'], e = H.arr(S.events, d), keys = ['case', 'observation', 'followup'];
    for (let i = 0; i < 3; i++) {
      const x = 340 + i * 295;
      window.EXPLAIN.parts.part(ctx, String(keys[i]), 'card', () => (H.card(ctx, S, keys[i], x, 280, 260, 150, H.str(e[i], d[i]), i, 3, i % 2 ? C.indigo : C.tealDk)));
      if (i < 2) window.EXPLAIN.parts.part(ctx, 'edge-' + String(keys[i]), 'edge', () => (H.arrow(ctx, S, keys[i], [[x + 260, 355], [x + 288, 355]], i, 3)));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-can-suggest-new-questions-or-rare-phenomena-without-a-compar", 'label', () => (H.note(ctx, S, 'Can suggest new questions or rare phenomena.\nWithout a comparison, it cannot establish treatment effects.')));
  });
})();
