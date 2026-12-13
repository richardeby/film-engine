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
  const {veganKit:H,kit:K,parts:P}=window.EXPLAIN, C = window.FLAT.C;
  const MEALS = [
    { id: 'breakfast', label: 'Breakfast', foods: [{ label: 'Oats, 80 g dry', grams: 10 }, { label: 'Soy drink, 250 mL', grams: 8 }, { label: 'Peanut butter, 32 g', grams: 8 }] },
    { id: 'lunch', label: 'Lunch', foods: [{ label: 'Lentils, 198 g cooked', grams: 18 }, { label: 'Quinoa, 185 g cooked', grams: 8 }] },
    { id: 'snack', label: 'Snack', foods: [{ label: 'Soy drink, 500 mL', grams: 16 }, { label: 'Pumpkin seeds, 28 g', grams: 8 }] },
    { id: 'dinner', label: 'Dinner', foods: [{ label: 'Firm tofu, 150 g', grams: 26 }, { label: 'Brown rice, 195 g cooked', grams: 5 }] },
  ];
  function foods(meal) { return Array.isArray(meal && meal.foods) ? meal.foods.filter(Boolean).slice(0, 3) : []; }
  function mealTotal(meal) { return foods(meal).reduce((s, f) => s + Math.max(0, K.number(f.grams)), 0); }
  function total(meals = MEALS) { return (Array.isArray(meals) ? meals : []).filter(Boolean).slice(0, 4).reduce((s, m) => s + mealTotal(m), 0); }
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
      const meals = (Array.isArray(o.meals) ? o.meals : MEALS).filter(Boolean).slice(0, 4), sum = total(meals);
      if (o.mode === 'chart') {
        K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    const {title='Protein spread across the day',
      subtitle='One strength-training example; needs vary by person.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
        const scaleMax = Math.max(40, ...meals.map(mealTotal));
        H.bars(ctx, meals.map(m => ({ id: m.id, label: m.label, value: mealTotal(m) })), Object.assign({}, o, { x: 330, y: 217, w: 680, row: 92, max: scaleMax, unit: 'g' }));
        {
          [
      {id:"label-label",text:'0',x:330},
      {id:"label",text:scaleMax + ' g',x:1010,align:'right'}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,y:165,p:K.progress(o.p,H.timing[7][1]),color:C.textDim,...caption})));
          const weight = Math.max(1, K.number(o.weightKg,{fallback:70}));
          K.scope(ctx,H.labelPart,()=> ((o.labels && K.text(ctx,{...H.ink,text:'~' + sum + ' g / day',x:48,y:618,p:K.progress(o.p,H.timing[7][5]),size: 44,color: C.tealLt}))));
          K.scope(ctx,H.labelPart,()=> ((o.labels && K.text(ctx,{...H.ink,text:weight + ' kg example: ~' + (sum / weight).toFixed(2) + ' g/kg',x:570,y:618,p:K.progress(o.p,H.timing[7][6]),size: 38}))));
        }
        P.leaf(ctx, "label-protein-anchors-only-add-produce-and-enough-total-energy", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    const {note='Protein anchors only; add produce and enough total energy.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
      } else {
        K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    const {title='A practical protein day for training',
      subtitle='Example portions; grams shown are protein, not food weight.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.titleInk,text:title,p:K.progress(o.p,H.timing[8][0])});
    if (subtitle) K.text(ctx,{...H.subInk,text:subtitle,p:K.progress(o.p,H.timing[8][1])});
})));
        meals.forEach((m, i) => { return P.part(ctx, m.id, 'card', () => {
          const x = 48 + (i % 2) * 616, y = 150 + Math.floor(i / 2) * 249, p = K.progress(o.p,H.timing[7][i + 1]);
          H.panel(ctx, x, y, 568, 230, p, K.hot(o.highlight,{id:m.id}));
          {
            K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx, o, { x: x + 33, y: y + 40, lx: x + 70, ly: y + 45, text: m.label || m.id, p })));
            K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:'~' + mealTotal(m) + ' g',x:x + 535,y:y + 45,p:P.progress(p),align: 'right',size: 40,color: C.tealLt})));
            foods(m).forEach((f, j) => { return P.part(ctx, "foods" + '-' + (j + 1), 'row', () => {
              K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:f.label || '',x:x + 32,y:y + 107 + j * 48,p:P.progress(p),weight: 400})));
              K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:String(Math.max(0, K.number(f.grams))),x:x + 535,y:y + 107 + j * 48,p:P.progress(p),align: 'right',color: C.tealLt})));
            }); });
          }
        }); });
        P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    const {note='~' + sum + ' g from listed foods; brands and preparation vary.'}=o;
    if (!o.labels) return;
    K.text(ctx,{...H.noteInk,text:note,p:K.progress(o.p,H.timing[8][7])});
})));
      }
    });
  }
  K.register('strengthProtein',{draw,MEALS,foods,mealTotal,total});
})();
