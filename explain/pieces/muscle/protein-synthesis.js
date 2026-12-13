/* EXPLAIN.proteinSynthesis.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'response'|'daily',hours:0..6,highlight:'mps'|'meal'|'daily',series})
   response: qualitative meal-associated MPS response, NOT a dose-response curve.
   series may replace [[hours,relativeRate],...]. 20-40 g is a common study range,
   never an absorption limit, universal optimum or prescription.
   daily: three illustrative meal events, no per-meal targets or daily dose model.
   t animates the cursor (hours overrides) and symbolic delivery, not real time. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const response = () => [[0, 0.22], [0.5, 0.3], [1, 0.57], [1.5, 0.8], [2, 0.84], [3, 0.62], [4, 0.35], [5, 0.24], [6, 0.22]];
  function meal(ctx, x, y, p, t, hi) { return P.part(ctx, "meal", 'group', () => {
    H.part(ctx, p, 0, 1, x, y, () => {
      H.ellipse(ctx, x, y, 82, 28, C.blueLt);
      H.ellipse(ctx, x, y - 5, 68, 23, C.tealDk);
      for (let j = 0; j < 3; j++) H.box(ctx, x - 45 + j * 32, y - 29 + (j % 2) * 6, 26, 26, hi ? C.coral : C.tealLt, 9);
      for (let j = 0; j < 5; j++) {
        const u = F.mod(t * 0.22 + j / 5, 1);
        H.ellipse(ctx, x + 100 + u * 65, y - 15 + Math.sin(u * 5 + j) * 6, 3, 3, C.amber, 1 - u);
      }
    });
  }); }
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, t = o.t, daily = o.view === 'daily';
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Protein and muscle protein synthesis',p:P.progress(o.p)});
    if (daily ? 'Total daily protein matters most; meals contribute to that total' : 'A protein-rich meal can raise muscle protein synthesis (MPS)') K.text(ctx,{...H.subInk,
      text:daily ? 'Total daily protein matters most; meals contribute to that total' : 'A protein-rich meal can raise muscle protein synthesis (MPS)',p:K.progress(o.p,{i:1,n:3})});
})));
    if (!daily) {
      meal(ctx, 176, 223, p, t, K.hot(o.highlight,{id:'meal',arrays:'map'}));
      P.leaf(ctx, "label-protein-rich-meal", 'label', () => (H.cardName(ctx, o, 174, 209, 60, 162, 'Protein-rich meal', null, C.tealLt)));
      {
        P.leaf(ctx, "label-20-40-g-common-study-range", 'label', () => ((o.labels && K.text(ctx,{...H.ink,text:'~20–40 g: common study range',x:460,y:182,p:K.number(P.progress(p),{min:0,max:1})}))));
        P.leaf(ctx, "label-response-varies-with-person-and-meal", 'label', () => ((o.labels && K.text(ctx,{...H.ink,text:'Response varies with person and meal',x:460,y:230,p:K.number(P.progress(p),{min:0,max:1}),color: C.textDim}))));
        P.leaf(ctx, "label-relative-mps-rate-schematic", 'label', () => (K.text(ctx,{...H.ink,text:o.labels === false ? 'Relative MPS rate' : 'Relative MPS rate — schematic',x:100,y:292,p:K.number(P.progress(p),{min:0,max:1}),color: C.textDim})));
      }
      H.chart(ctx, { x: 100, y: 315, w: 1060, h: 180 }, Object.assign({}, o, {
        series: [{ id: 'mps', color: C.tealLt, points: Array.isArray(o.series) ? o.series : response() }],
        xDomain: [0, 6], yDomain: [0, 1], xTicks: [0, 1, 2, 3, 4, 5, 6].map(h => ({ value: h, label: String(h) })),
        xLabel: 'Hours after a meal', cursor: F.clamp(K.number(o.hours,{fallback:t}), 0, 6)
      }));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['Total daily protein matters most; this is not an absorption limit.', 'Simplified curve; dose, age, body size and exercise affect response.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    } else {
      [235, 640, 1045].forEach((x, i) => { return P.part(ctx, 'meal', 'group', () => {
        meal(ctx, x, 273, P.progress(F.stagger(p, i, 3)), t + i, K.hot(o.highlight,{id:'meal',arrays:'map'}));
        P.leaf(ctx, "label-meal-1-meal-2-meal-3-i", 'label', () => (H.cardName(ctx, o, x, 252, x - 90, 188, ['Meal 1', 'Meal 2', 'Meal 3'][i], null, C.tealLt, i, 3)));
        F.arrow(ctx, [[x, 318], [x, 385], [640, 443]], P.progress(F.stagger(p, i + 1, 4)), { color: C.blueLt, width: 3 });
      }); });
      P.leaf(ctx, 'daily', 'group', () => (H.part(ctx, p, 3, 4, 640, 493, () => {
        H.box(ctx, 330, 446, 620, 117, C.tealDk, 30);
        {
          [
      {id:"label-total-daily-protein",text:'Total daily protein',y:496,size:42},
      {id:"label-across-all-foods-and-meals",text:'Across all foods and meals',y:543}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:640,p:P.progress(1),align:'center',...caption})));
        }
        if (K.hot(o.highlight,{id:'daily',arrays:'map'})) H.line(ctx, [[365, 567], [915, 567]], C.coral, 5);
      })));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['Simplified three-meal example; it is not a required eating schedule.', 'Daily intake is central; meal distribution and food quality also matter.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    }
    });
  }
  K.register('proteinSynthesis',{draw,response});
})();
