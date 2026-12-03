/* EXPLAIN.iron.draw(ctx,V,o): two qualitative interaction panels.
   Common p,t,alpha,labels,highlight,title,subtitle,note; highlights 'vitaminC',
   'teaCoffee'. comparisons: two {id,title,example,input,modifier,outcome,color?}.
   Each panel has two food symbols and a direction arrow; no particles counted,
   no claimed percentage or bar measuring absorption. Reusable for interactions
   in other topics by replacing comparisons and ALL surrounding text. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.veganKit, C = window.FLAT.C;
  const COMPARISONS = [
    { id: 'vitaminC', title: 'Iron + vitamin C', example: 'e.g. lentils + pepper', input: 'lentils', modifier: 'pepper', outcome: 'Absorption increases', color: C.tealLt },
    { id: 'teaCoffee', title: 'Iron + tea / coffee', example: 'Polyphenols can reduce it', input: 'lentils', modifier: 'cup', outcome: 'Absorption decreases', color: C.coral },
  ];
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Iron: what shares the meal matters', 'Plant foods supply non-heme iron; absorption varies.')));
      const data = Array.isArray(o.comparisons) && o.comparisons.length === 2 ? o.comparisons : COMPARISONS;
      data.forEach((entry, i) => { return window.EXPLAIN.parts.part(ctx, (entry || COMPARISONS[i]).id, 'row', () => {
        const d = entry || COMPARISONS[i], x = 48 + i * 616, p = H.step(o, i + 1, 7), light = H.highlight(o, d.id);
        window.EXPLAIN.parts.leaf(ctx, "panel", 'mark', () => (H.panel(ctx, x, 160, 568, 454, p, light)));
        {
          window.EXPLAIN.parts.leaf(ctx, "label-title", 'label', () => (H.label(ctx, d.title, x + 32, 214, p, { size: 38 })));
          window.EXPLAIN.parts.leaf(ctx, "label-example", 'label', () => (H.label(ctx, d.example, x + 32, 267, p, { color: C.textDim, weight: 400 })));
          window.EXPLAIN.parts.leaf(ctx, "label-caption", 'label', () => (H.label(ctx, '+', x + 284, 361, H.step(o, i + 2, 7), { size: 48, align: 'center' })));
        }
        window.EXPLAIN.parts.leaf(ctx, "icon-symbol", 'mark', () => (H.icon(ctx, d.input, x + 148, 355, 137, H.step(o, i + 2, 7), o.t)));
        window.EXPLAIN.parts.leaf(ctx, "icon-symbol", 'mark', () => (H.icon(ctx, d.modifier, x + 420, 355, 132, H.step(o, i + 3, 7), H.num(o.t) + 0.7, light)));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[x + 284, 399], [x + 140, 443], [x + 92, 479]], H.step(o, i + 4, 7), o.t, { color: d.color || C.amber })));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.callout(ctx, o, { x: x + 92, y: 486, lx: x + 120, ly: 554, text: d.outcome, color: d.color || C.tealLt, p: H.step(o, i + 5, 7) })));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-qualitative-meal-effects-no-absorption-percentage-shown", 'label', () => (H.note(ctx, o, 'Qualitative meal effects; no absorption percentage shown.')));
    });
  }
  EX.iron = { draw, COMPARISONS }; window.EXPLAIN.parts.attach(EX.iron,'iron',2); EX.pieces.iron = EX.iron;
})();
