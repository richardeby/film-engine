/* EXPLAIN.veganMicronutrients.draw(ctx,V,o): two reusable nutrient/source cards.
   Common p,t,alpha,labels,highlight,title,subtitle,note. page: 0 (Ca,D) or 1 (I,Zn).
   items overrides the page with up to TWO {id,name,icon,sources:[3 strings],
   caution:[2 strings]}; highlights use item ids. Source text is not a dose.
   Source rows <=27 characters recommended, at 36px. See FACTS-VEGAN.md. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.veganKit, C = window.FLAT.C;
  const ITEMS = [
    { id: 'calcium', name: 'Calcium', icon: 'tofu', sources: ['Fortified plant milk', 'Calcium-set tofu', 'Kale / bok choy'], caution: ['Check fortification', 'and tofu coagulant.'] },
    { id: 'vitaminD', name: 'Vitamin D', icon: 'bottle', sources: ['Fortified foods', 'Vegan D2 or lichen D3', 'Check product labels'], caution: ['Sun exposure is variable;', 'food alone may fall short.'] },
    { id: 'iodine', name: 'Iodine', icon: 'salt', sources: ['Iodized salt', 'Supplement if needed', 'Check the iodine amount'], caution: ['Seaweed content varies;', 'kelp can supply too much.'] },
    { id: 'zinc', name: 'Zinc', icon: 'seeds', sources: ['Beans, tofu, tempeh', 'Nuts, seeds, whole grains', 'Fortified cereals'], caution: ['Phytate can reduce', 'zinc absorption.'] },
  ];
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Build reliable nutrient sources', 'Examples to plan around; fortification varies by product.')));
      const data = Array.isArray(o.items) ? o.items.filter(Boolean).slice(0, 2) : ITEMS.slice(o.page === 1 ? 2 : 0, o.page === 1 ? 4 : 2);
      data.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const x = 48 + i * 616, p = H.step(o, i + 1, 7), light = H.highlight(o, d.id);
        window.EXPLAIN.parts.leaf(ctx, "panel", 'mark', () => (H.panel(ctx, x, 156, 568, 460, p, light)));
        window.EXPLAIN.parts.leaf(ctx, "icon-symbol", 'mark', () => (H.icon(ctx, d.icon, x + 90, 238, 118, p, H.num(o.t) + i, light)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: x + 129, y: 254, lx: x + 180, ly: 224, text: d.name || d.id, size: 42, p })));
        {
          (Array.isArray(d.sources) ? d.sources : []).slice(0, 3).forEach((s, j) => window.EXPLAIN.parts.part(ctx, 'row-' + "array-is-array-d-sources-d-sources-slice-0-3" + '-' + j, 'group', () => (H.label(ctx, s, x + 36, 342 + j * 54, H.step(o, j + 2, 7)))));
          (H.visible(o) && Array.isArray(d.caution) ? d.caution : []).slice(0, 2).forEach((s, j) => window.EXPLAIN.parts.part(ctx, 'row-' + "array-is-array-d-caution-d-caution-slice-0-2" + '-' + j, 'group', () => (H.label(ctx, s, x + 36, 538 + j * 46, H.step(o, j + 5, 7), { color: C.textDim, weight: 400 }))));
        }
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-source-choices-not-a-personal-supplement-prescription", 'label', () => (H.note(ctx, o, 'Source choices, not a personal supplement prescription.')));
    });
  }
  EX.veganMicronutrients = { draw, ITEMS }; window.EXPLAIN.parts.attach(EX.veganMicronutrients,'veganMicronutrients',2); EX.pieces.veganMicronutrients = EX.veganMicronutrients;
})();
