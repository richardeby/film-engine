/* EXPLAIN.vitaminB12.draw(ctx,V,o): a reusable two-source nutrient diagram.
   Common options p,t,alpha,labels,highlight,title,subtitle,note.
   nutrient (default 'B12'); sources: two {id,icon,label,detail}; benefits: two
   short strings. Highlights: source ids ('fortified','supplement'), 'nutrient'.
   Routes indicate sources, not a dose, absorption model or treatment schedule.
   For other topics replace ALL text fields including headings and note. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.veganKit, C = window.FLAT.C;
  const SOURCES = [
    { id: 'fortified', icon: 'carton', label: 'Fortified foods', detail: 'Check B12 on label' },
    { id: 'supplement', icon: 'bottle', label: 'Supplement', detail: 'Use a reliable schedule' },
  ];
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'B12 needs a reliable source', 'Supports nerves, DNA and red blood cell formation.')));
      const sources = Array.isArray(o.sources) && o.sources.length === 2 ? o.sources : SOURCES;
      sources.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx, d.id, 'edge', () => {
        d = d || SOURCES[i];
        const x = i ? 1160 : 120, p = H.step(o, i + 1, 7);
        window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.icon(ctx, d.icon, x, 275, 178, p, H.num(o.t) + i, H.highlight(o, d.id))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: x + (i ? -35 : 35), y: 335, lx: i ? 1090 : 190, ly: 430, side: i ? 'left' : 'right', text: d.label, sub: d.detail, p: H.step(o, i + 2, 7) })));
        window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => (H.route(ctx, [[i ? 1060 : 220, 265], [i ? 880 : 400, 244], [i ? 742 : 538, 276]], H.step(o, i + 3, 7), H.num(o.t) + i * 1.6)));
      }); });
      window.EXPLAIN.parts.leaf(ctx, 'nutrient', 'mark', () => (H.token(ctx, o.nutrient || 'B12', 640, 280, 88, H.step(o, 3, 7), { labels: H.visible(o), light: H.highlight(o, 'nutrient') })));
      const benefits = Array.isArray(o.benefits) && o.benefits.length === 2 ? o.benefits : ['Reliable source', 'Regular intake'];
const _scopeA1832 = window.EXPLAIN.parts.begin(ctx, "benefits", 'card', undefined); try {
      if (H.visible(o)) window.EXPLAIN.parts.leaf(ctx, 'nutrient', 'mark', () => (H.panel(ctx, 400, 535, 480, 108, H.step(o, 5, 7), H.highlight(o, 'nutrient'))));
      if (H.visible(o)) {
        window.EXPLAIN.parts.leaf(ctx, "label-benefits-0", 'label', () => (H.label(ctx, benefits[0], 640, 578, H.step(o, 5, 7), { align: 'center', color: C.tealLt })));
        window.EXPLAIN.parts.leaf(ctx, "label-benefits-1", 'label', () => (H.label(ctx, benefits[1], 640, 624, H.step(o, 6, 7), { align: 'center' })));
      }

} finally { window.EXPLAIN.parts.end(_scopeA1832); }
      window.EXPLAIN.parts.leaf(ctx, "label-unfortified-plant-foods-are-not-a-reliable-b12-source", 'label', () => (H.note(ctx, o, 'Unfortified plant foods are not a reliable B12 source.')));
    });
  }
  EX.vitaminB12 = { draw, SOURCES }; window.EXPLAIN.parts.attach(EX.vitaminB12,'vitaminB12',2); EX.pieces.vitaminB12 = EX.vitaminB12;
})();
