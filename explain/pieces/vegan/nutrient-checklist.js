/* EXPLAIN.nutrientChecklist.draw(ctx,V,o): a reusable 2-column planning list.
   Common p,t,alpha,labels,highlight,title,subtitle,note. items: <=8 {id,label,
   detail}; checked: {id:true} (default all false) or array of ids.
   prompt: {label,detail} replaces the spare-slot callout; false hides it.
   A check means a SOURCE HAS BEEN PLANNED, never lab-tested nutrient adequacy.
   Default seven watch nutrients. Entry order is down the left, then right.
   Each id supports independent highlights and externally driven checkbox state. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.veganKit, C = F.C;
  const ITEMS = [
    { id: 'b12', label: 'B12', detail: 'Fortified food / supplement' },
    { id: 'vitaminD', label: 'Vitamin D', detail: 'Fortified foods / vegan D' },
    { id: 'omega3', label: 'Omega-3', detail: 'ALA; consider algae oil' },
    { id: 'iron', label: 'Iron', detail: 'Iron foods + vitamin C' },
    { id: 'calcium', label: 'Calcium', detail: 'Calcium-set tofu / fortified' },
    { id: 'iodine', label: 'Iodine', detail: 'Reliable measured source' },
    { id: 'zinc', label: 'Zinc', detail: 'Beans, nuts, seeds, grains' },
  ];
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Nutrients to watch: plan a source', 'A planning checklist; checks do not prove nutritional adequacy.')));
      const list = (Array.isArray(o.items) ? o.items : ITEMS).filter(Boolean).slice(0, 8);
      list.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const x = 48 + (i >= 4 ? 616 : 0), y = 151 + (i % 4) * 120, p = H.step(o, i + 1, 9), light = H.highlight(o, d.id);
        window.EXPLAIN.parts.leaf(ctx, "panel", 'mark', () => (H.panel(ctx, x, y, 568, 104, p, light)));
        window.EXPLAIN.parts.leaf(ctx, "specimen", 'group', () => (H.pop(ctx, x + 51, y + 40, p, () => {
          ctx.strokeStyle = F.mixHex(C.tealLt, C.coral, light); ctx.lineWidth = 3;
          ctx.beginPath(); F.rrect(ctx, -17, -17, 34, 34, 8); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
          const checked = Array.isArray(o.checked) ? o.checked.includes(d.id) : !!(o.checked && o.checked[d.id]);
          if (checked) window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx, [[-9, 0], [-2, 7], [11, -8]], C.tealLt, 4)));
        })));
        {
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, d.label || d.id, x + 85, y + 42, p, { size: 38 })));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, d.detail || '', x + 32, y + 88, p, { color: C.textDim, weight: 400 })));
        }
      }); });
      if (H.visible(o) && list.length < 8 && o.prompt !== false) {
        const prompt = Object.assign({ label: 'Plan a source', detail: 'for each nutrient' }, o.prompt || {});
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.callout(ctx, o, { x: 712, y: 547, lx: 770, ly: 540, text: prompt.label, sub: prompt.detail, p: H.step(o, 8, 9) })));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-general-education-not-a-deficiency-test-or-personal-advice", 'label', () => (H.note(ctx, o, 'General education; not a deficiency test or personal advice.')));
    });
  }
  EX.nutrientChecklist = { draw, ITEMS }; window.EXPLAIN.parts.attach(EX.nutrientChecklist,'nutrientChecklist',2); EX.pieces.nutrientChecklist = EX.nutrientChecklist;
})();
