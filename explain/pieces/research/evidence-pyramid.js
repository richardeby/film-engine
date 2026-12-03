/* EXPLAIN.evidencePyramid.draw(ctx,V,{p,t,labels,highlight,title}).
   highlight:synthesis|trial|cohort|caseControl|descriptive. Fixed labels to avoid
   implying a universal ranking; a conventional therapy-question teaching model. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  H.register('evidencePyramid', function (ctx, S) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'Evidence pyramid — simplified', 'A conventional guide for treatment-effect questions')));
    const labels = ['Systematic reviews', 'Randomised trials', 'Cohort studies', 'Case-control studies', 'Descriptive reports'], keys = ['synthesis', 'trial', 'cohort', 'caseControl', 'descriptive'];
    for (let i = 0; i < 5; i++) H.item(ctx, S, i, 5, 295, 190 + i * 81, q => {
      const y = 150 + i * 81, a = 20 + i * 44, b = a + 44;
      ctx.fillStyle = H.on(S, keys[i]) ? C.coral : i % 2 ? C.blue : C.teal;
      ctx.beginPath(); F.line(ctx, [[295 - a, y], [295 + a, y], [295 + b, y + 71], [295 - b, y + 71]]); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      window.EXPLAIN.parts.part(ctx, 'label-' + String(keys[i]), 'label', () => (H.nameCall(ctx, Object.assign({}, S, { p: q }), keys[i], 295 + b - 10, y + 43, 635, y + 42, labels[i])));
    });
    window.EXPLAIN.parts.leaf(ctx, "label-quality-and-relevance-matter-at-every-level-a-review-inherit", 'label', () => (H.note(ctx, S, 'Quality and relevance matter at every level.\nA review inherits limits of its studies; no universal ranking.')));
  });
})();
