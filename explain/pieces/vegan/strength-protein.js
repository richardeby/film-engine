/* EXPLAIN.strengthProtein.draw(ctx,V,o): reusable meal totals and day chart.
   Common p,t,alpha,labels,highlight,title,subtitle,note. mode 'meals' (default)
   or 'chart'; meals: up to FOUR {id,label,foods:[{label,grams}]} (3 foods/card).
   grams = protein grams, not food weight; food weight belongs in label.
   weightKg (default 70) only computes example g/kg, never sets an intake target.
   Highlight ids: breakfast,lunch,snack,dinner (or custom meal ids).
   total(meals), mealTotal(meal) expose arithmetic; all values remain estimates.
   Default is protein anchors, not a complete calorie/micronutrient meal plan. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.veganKit, C = window.FLAT.C;
  const MEALS = [
    { id: 'breakfast', label: 'Breakfast', foods: [{ label: 'Oats, 80 g dry', grams: 10 }, { label: 'Soy drink, 250 mL', grams: 8 }, { label: 'Peanut butter, 32 g', grams: 8 }] },
    { id: 'lunch', label: 'Lunch', foods: [{ label: 'Lentils, 198 g cooked', grams: 18 }, { label: 'Quinoa, 185 g cooked', grams: 8 }] },
    { id: 'snack', label: 'Snack', foods: [{ label: 'Soy drink, 500 mL', grams: 16 }, { label: 'Pumpkin seeds, 28 g', grams: 8 }] },
    { id: 'dinner', label: 'Dinner', foods: [{ label: 'Firm tofu, 150 g', grams: 26 }, { label: 'Brown rice, 195 g cooked', grams: 5 }] },
  ];
  function foods(meal) { return Array.isArray(meal && meal.foods) ? meal.foods.filter(Boolean).slice(0, 3) : []; }
  function mealTotal(meal) { return foods(meal).reduce((s, f) => s + Math.max(0, H.num(f.grams)), 0); }
  function total(meals = MEALS) { return (Array.isArray(meals) ? meals : []).filter(Boolean).slice(0, 4).reduce((s, m) => s + mealTotal(m), 0); }
  function draw(ctx, V, o = {}) {
    H.begin(ctx, V, o, () => {
      const meals = (Array.isArray(o.meals) ? o.meals : MEALS).filter(Boolean).slice(0, 4), sum = total(meals);
      if (o.mode === 'chart') {
        window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Protein spread across the day', 'One strength-training example; needs vary by person.')));
        const scaleMax = Math.max(40, ...meals.map(mealTotal));
        H.bars(ctx, meals.map(m => ({ id: m.id, label: m.label, value: mealTotal(m) })), Object.assign({}, o, { x: 330, y: 217, w: 680, row: 92, max: scaleMax, unit: 'g' }));
        {
          window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx, '0', 330, 165, H.step(o, 1, 7), { color: C.textDim })));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, scaleMax + ' g', 1010, 165, H.step(o, 1, 7), { align: 'right', color: C.textDim })));
          const weight = Math.max(1, H.num(o.weightKg, 70));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.visible(o) && H.label(ctx, '~' + sum + ' g / day', 48, 618, H.step(o, 5, 7), { size: 44, color: C.tealLt }))));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((H.visible(o) && H.label(ctx, weight + ' kg example: ~' + (sum / weight).toFixed(2) + ' g/kg', 570, 618, H.step(o, 6, 7), { size: 38 }))));
        }
        window.EXPLAIN.parts.leaf(ctx, "label-protein-anchors-only-add-produce-and-enough-total-energy", 'label', () => (H.note(ctx, o, 'Protein anchors only; add produce and enough total energy.')));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'A practical protein day for training', 'Example portions; grams shown are protein, not food weight.')));
        meals.forEach((m, i) => { return window.EXPLAIN.parts.part(ctx, m.id, 'card', () => {
          const x = 48 + (i % 2) * 616, y = 150 + Math.floor(i / 2) * 249, p = H.step(o, i + 1, 7);
          window.EXPLAIN.parts.leaf(ctx, m.id, 'mark', () => (H.panel(ctx, x, y, 568, 230, p, H.highlight(o, m.id))));
          {
            window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx, o, { x: x + 33, y: y + 40, lx: x + 70, ly: y + 45, text: m.label || m.id, p })));
            window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, '~' + mealTotal(m) + ' g', x + 535, y + 45, p, { align: 'right', size: 40, color: C.tealLt })));
            foods(m).forEach((f, j) => { return window.EXPLAIN.parts.part(ctx, "foods" + '-' + (j + 1), 'row', () => {
              window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, f.label || '', x + 32, y + 107 + j * 48, p, { weight: 400 })));
              window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx, String(Math.max(0, H.num(f.grams))), x + 535, y + 107 + j * 48, p, { align: 'right', color: C.tealLt })));
            }); });
          }
        }); });
        window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, '~' + sum + ' g from listed foods; brands and preparation vary.')));
      }
    });
  }
  EX.strengthProtein = { draw, MEALS, foods, mealTotal, total }; window.EXPLAIN.parts.attach(EX.strengthProtein,'strengthProtein',2); EX.pieces.strengthProtein = EX.strengthProtein;
})();
