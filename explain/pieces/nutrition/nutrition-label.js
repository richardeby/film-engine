/* EXPLAIN.nutritionLabel.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'serving'|'dailyValue', servings:1|2|..., data:{...example fields}})
   .example is fictional. .dvPercent(amount,dv) is arithmetic, not a regulatory
   label-rounding engine. .consumed(data,servings) returns calorie/sugar totals.
   Teaching EXCERPT, not a compliant package label. Generic data supports
   another example; caller is responsible for its nutritional consistency.
   Field defaults: containerServings,serving,calories,fatG,totalSugarsG,
   addedSugarsG,sodiumMg. FDA adult/age-4+ DVs used: 78 g,50 g,2300 mg. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  const example={containerServings:2,serving:'1 cup (240 g)',calories:240,fatG:6,totalSugarsG:12,addedSugarsG:10,sodiumMg:460};
  const dvPercent=(amount,dv)=>dv>0?Math.round(Math.max(0,H.num(amount,0))/dv*100):0;
  const consumed=(data=example,servings=1)=>{const n=Math.max(0,H.num(servings,1));return {calories:Math.max(0,H.num(data.calories,240))*n,addedSugarsG:Math.max(0,H.num(data.addedSugarsG,10))*n};};
  function draw(ctx,V,o={}){
    const q=H.begin(ctx,V,o);if(!q)return;
    const d={...example,...(o.data&&typeof o.data==='object'?o.data:{})};
    ['containerServings','calories','fatG','totalSugarsG','addedSugarsG','sodiumMg'].forEach(k=>d[k]=Math.max(0,H.num(d[k],example[k])));
    if(typeof d.serving!=='string')d.serving=example.serving;
    const daily=o.mode==='dailyValue', n=Math.max(0,H.num(o.servings,1)), amount=consumed(d,n);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Reading a US Nutrition Facts label','Fictional example; selected rows, not a complete package label')));
    window.EXPLAIN.parts.leaf(ctx, "nutrition-label", 'card', () => (H.item(ctx,q,0,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,48,148,740,478,C.navy,C.blueLt,18)));
      {
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx,d.containerServings+' servings per container',76,191,p,36)));
        window.EXPLAIN.parts.leaf(ctx, "label-serving-size", 'label', () => (H.text(ctx,'Serving size',76,241,p,36)));
        window.EXPLAIN.parts.leaf(ctx, "label-serving", 'label', () => (H.text(ctx,d.serving,756,241,p,36,C.text,'right')));
        window.EXPLAIN.parts.leaf(ctx, "label-calories", 'label', () => (H.text(ctx,'Calories',76,309,p,44)));window.EXPLAIN.parts.leaf(ctx, "label-calories", 'label', () => (H.text(ctx,d.calories,756,309,p,52,C.text,'right')));
        window.EXPLAIN.parts.leaf(ctx, "label-daily-value", 'label', () => (H.text(ctx,(q.labels === false ? '% Daily Value' : '% Daily Value*'),756,368,p,36,C.textDim,'right')));
      }
      window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[76,260],[758,260]],C.blueLt,7,p,false)));
      window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[76,328],[758,328]],C.blueLt,4,p,false)));
    })));
    const rows=[
      ['fat','Total fat '+d.fatG+' g',dvPercent(d.fatG,78)+'%',414],
      ['sugars','Total sugars '+d.totalSugarsG+' g','',465],
      ['added','Includes '+d.addedSugarsG+' g added sugars',dvPercent(d.addedSugarsG,50)+'%',516],
      ['sodium','Sodium '+d.sodiumMg+' mg',dvPercent(d.sodiumMg,2300)+'%',580],
    ];
    rows.forEach((r,i)=>window.EXPLAIN.parts.link(ctx, 'row-' + r[0], 'row', "nutrition-label", () => (window.EXPLAIN.parts.leaf(ctx, "servings", 'card', () => (H.item(ctx,q,i+1,5,p=>{
      if(H.hot(q,r[0]))window.EXPLAIN.parts.leaf(ctx, r[0], 'mark', () => (H.box(ctx,66,r[3]-36,702,47,F.rgba(C.coral,0.15*H.hot(q,r[0])),F.rgba(C.coral,H.hot(q,r[0])),10)));
      {window.EXPLAIN.parts.leaf(ctx, "label-r-1", 'label', () => (H.text(ctx,r[1],76,r[3],p,36)));if(r[2])window.EXPLAIN.parts.leaf(ctx, "label-r-2", 'label', () => (H.text(ctx,r[2],756,r[3],p,36,C.text,'right')));}
      if(i!==3)window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[76,r[3]+15],[758,r[3]+15]],F.rgba(C.blueLt,0.3),2,p,false)));
    }))))));
    if(daily){
      window.EXPLAIN.parts.link(ctx, "label", 'label', "nutrition-label", () => (H.call(ctx,q,[780,368],851,191,'% Daily Value','Per serving',C.tealLt)));
      if(q.labels){
        window.EXPLAIN.parts.leaf(ctx, "label-5-or-less-low", 'label', () => (H.text(ctx,'5% or less: low',851,322,q.p,36)));
        window.EXPLAIN.parts.leaf(ctx, "label-20-or-more-high", 'label', () => (H.text(ctx,'20% or more: high',851,370,q.p,36)));
      }
      window.EXPLAIN.parts.link(ctx, "label", 'label', "nutrition-label/row-added", () => (H.call(ctx,q,[780,516],851,458,'Added sugars',null,C.coral)));
      {
        if(q.labels) window.EXPLAIN.parts.leaf(ctx, "label-included-in-total-sugars", 'label', () => (H.text(ctx,'Included in total sugars',851,530,q.p,36,C.textDim)));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((q.labels !== false && H.text(ctx,d.addedSugarsG+' g / 50 g = '+dvPercent(d.addedSugarsG,50)+'%',851,590,q.p,36,C.textDim))));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-standard-dvs-2-000-kcal-is-general-guidance-not-your-target", 'label', () => (H.note(ctx,q,'*Standard DVs; 2,000 kcal is general guidance, not your target.')));
    }else{
      window.EXPLAIN.parts.link(ctx, "label", 'label', "nutrition-label", () => (H.call(ctx,q,[780,241],851,191,'Serving size','Amount usually eaten',C.tealLt)));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "nutrition-label", () => (H.call(ctx,q,[780,309],851,355,'Calories','Per serving',C.amber)));
      if(q.labels !== false) window.EXPLAIN.parts.leaf(ctx, 'servings', 'group', () => (H.item(ctx,q,2,3,p=>{
        window.EXPLAIN.parts.leaf(ctx, 'servings', 'mark', () => (H.box(ctx,837,484,395,141,C.navy,H.accent(q,'servings'))));
        {window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx,n+' serving'+(n===1?'':'s')+' eaten',861,534,p,36)));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx,amount.calories+' Calories',861,592,p,44,C.amber)));}
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-serving-size-describes-usual-intake-it-is-not-a-recommendation", 'label', () => (H.note(ctx,q,'Serving size describes usual intake; it is not a recommendation.')));
    }
    H.end(ctx);
  }
  EX.nutritionLabel={draw,example,dvPercent,consumed};window.EXPLAIN.parts.attach(EX.nutritionLabel,'nutritionLabel',2); EX.pieces.nutritionLabel=EX.nutritionLabel;
})();
