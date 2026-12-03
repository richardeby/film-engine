/* EXPLAIN.proteinSynthesis.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'response'|'daily',hours:0..6,highlight:'mps'|'meal'|'daily',series})
   response: qualitative meal-associated MPS response, NOT a dose-response curve.
   series may replace [[hours,relativeRate],...]. 20-40 g is a common study range,
   never an absorption limit, universal optimum or prescription.
   daily: three illustrative meal events, no per-meal targets or daily dose model.
   t animates the cursor (hours overrides) and symbolic delivery, not real time. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  const response = () => [[0, 0.22], [0.5, 0.3], [1, 0.57], [1.5, 0.8], [2, 0.84], [3, 0.62], [4, 0.35], [5, 0.24], [6, 0.22]];
  function meal(ctx, x, y, p, t, hi) { return window.EXPLAIN.parts.part(ctx, "meal", 'group', () => {
    window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.part(ctx, p, 0, 1, x, y, () => {
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x, y, 82, 28, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x, y - 5, 68, 23, C.tealDk)));
      for (let j = 0; j < 3; j++) window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, x - 45 + j * 32, y - 29 + (j % 2) * 6, 26, 26, hi ? C.coral : C.tealLt, 9)));
      for (let j = 0; j < 5; j++) {
        const u = F.mod(t * 0.22 + j / 5, 1);
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x + 100 + u * 65, y - 15 + Math.sin(u * 5 + j) * 6, 3, 3, C.amber, 1 - u)));
      }
    })));
  }); }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o), daily = o.view === 'daily';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Protein and muscle protein synthesis', daily ? 'Total daily protein matters most; meals contribute to that total' : 'A protein-rich meal can raise muscle protein synthesis (MPS)', o)));
    if (!daily) {
      meal(ctx, 176, 223, p, t, H.selected(o, 'meal'));
      window.EXPLAIN.parts.leaf(ctx, "label-protein-rich-meal", 'label', () => (H.cardName(ctx, o, 174, 209, 60, 162, 'Protein-rich meal', null, C.tealLt)));
      {
        window.EXPLAIN.parts.leaf(ctx, "label-20-40-g-common-study-range", 'label', () => ((o.labels && H.text(ctx, '~20–40 g: common study range', 460, 182, p))));
        window.EXPLAIN.parts.leaf(ctx, "label-response-varies-with-person-and-meal", 'label', () => ((o.labels && H.text(ctx, 'Response varies with person and meal', 460, 230, p, { color: C.textDim }))));
        window.EXPLAIN.parts.leaf(ctx, "label-relative-mps-rate-schematic", 'label', () => (H.text(ctx, (o.labels === false ? 'Relative MPS rate' : 'Relative MPS rate — schematic'), 100, 292, p, { color: C.textDim })));
      }
      H.chart(ctx, { x: 100, y: 315, w: 1060, h: 180 }, Object.assign({}, o, {
        series: [{ id: 'mps', color: C.tealLt, points: Array.isArray(o.series) ? o.series : response() }],
        xDomain: [0, 6], yDomain: [0, 1], xTicks: [0, 1, 2, 3, 4, 5, 6].map(h => ({ value: h, label: String(h) })),
        xLabel: 'Hours after a meal', cursor: F.clamp(H.num(o.hours, t), 0, 6)
      }));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['Total daily protein matters most; this is not an absorption limit.', 'Simplified curve; dose, age, body size and exercise affect response.'], o)));
    } else {
      [235, 640, 1045].forEach((x, i) => { return window.EXPLAIN.parts.part(ctx, 'meal', 'group', () => {
        meal(ctx, x, 273, window.EXPLAIN.parts.progress(F.stagger(p, i, 3)), t + i, H.selected(o, 'meal'));
        window.EXPLAIN.parts.leaf(ctx, "label-meal-1-meal-2-meal-3-i", 'label', () => (H.cardName(ctx, o, x, 252, x - 90, 188, ['Meal 1', 'Meal 2', 'Meal 3'][i], null, C.tealLt, i, 3)));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[x, 318], [x, 385], [640, 443]], window.EXPLAIN.parts.progress(F.stagger(p, i + 1, 4)), { color: C.blueLt, width: 3 })));
      }); });
      window.EXPLAIN.parts.leaf(ctx, 'daily', 'group', () => (H.part(ctx, p, 3, 4, 640, 493, () => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, 330, 446, 620, 117, C.tealDk, 30)));
        {
          window.EXPLAIN.parts.leaf(ctx, "label-total-daily-protein", 'label', () => (H.text(ctx, 'Total daily protein', 640, 496, 1, { align: 'center', size: 42 })));
          window.EXPLAIN.parts.leaf(ctx, "label-across-all-foods-and-meals", 'label', () => ((H.text(ctx, 'Across all foods and meals', 640, 543, 1, { align: 'center' }))));
        }
        if (H.selected(o, 'daily')) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[365, 567], [915, 567]], C.coral, 5)));
      })));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['Simplified three-meal example; it is not a required eating schedule.', 'Daily intake is central; meal distribution and food quality also matter.'], o)));
    }
    H.end(ctx);
  }
  EX.proteinSynthesis = { draw, response };
  window.EXPLAIN.parts.attach(EX.proteinSynthesis,'proteinSynthesis',2); EX.pieces.proteinSynthesis = EX.proteinSynthesis;
})();
