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
  const {nutritionHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const example={containerServings:2,serving:'1 cup (240 g)',calories:240,fatG:6,totalSugarsG:12,addedSugarsG:10,sodiumMg:460};
  const dvPercent=(amount,dv)=>dv>0?Math.round(Math.max(0,K.number(amount))/dv*100):0;
  const consumed=(data=example,servings=1)=>{const n=Math.max(0,K.number(servings,{fallback:1}));return {calories:Math.max(0,K.number(data.calories,{fallback:240}))*n,addedSugarsG:Math.max(0,K.number(data.addedSugarsG,{fallback:10}))*n};};
  function draw(ctx,V,o={}){
    const q=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{
    const d={...example,...(o.data&&typeof o.data==='object'?o.data:{})};
    ['containerServings','calories','fatG','totalSugarsG','addedSugarsG','sodiumMg'].forEach(k=>d[k]=Math.max(0,K.number(d[k],{fallback:example[k]})));
    if(typeof d.serving!=='string')d.serving=example.serving;
    const daily=o.mode==='dailyValue', n=Math.max(0,K.number(o.servings,{fallback:1})), amount=consumed(d,n);
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Reading a US Nutrition Facts label',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Fictional example; selected rows, not a complete package label',p:P.progress(q.p)});
})));
    P.leaf(ctx, "nutrition-label", 'card', () => (H.item(ctx,q,0,3,p=>{
      K.box(ctx,{...H.boxInk,x:48,y:148,w:740,h:478,stroke:C.blueLt,radius:18});
      {
        [
      {id:"label",text:d.containerServings+' servings per container',x:76,y:191},
      {id:"label-serving-size",text:'Serving size',x:76,y:241},
      {id:"label-serving",text:d.serving,x:756,y:241,align:'right'},
      {id:"label-calories",text:'Calories',x:76,y:309,size:44},
      {id:"label-calories",text:d.calories,x:756,y:309,align:'right',size:52},
      {id:"label-daily-value",text:q.labels === false ? '% Daily Value' : '% Daily Value*',x:756,y:368,align:'right',color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,p:P.progress(p),...caption})));
      }
      H.stroke(ctx,[[76,260],[758,260]],C.blueLt,7,p,false);
      H.stroke(ctx,[[76,328],[758,328]],C.blueLt,4,p,false);
    })));
    const rows=[
      ['fat','Total fat '+d.fatG+' g',dvPercent(d.fatG,78)+'%',414],
      ['sugars','Total sugars '+d.totalSugarsG+' g','',465],
      ['added','Includes '+d.addedSugarsG+' g added sugars',dvPercent(d.addedSugarsG,50)+'%',516],
      ['sodium','Sodium '+d.sodiumMg+' mg',dvPercent(d.sodiumMg,2300)+'%',580],
    ];
    rows.forEach((r,i)=>P.link(ctx, 'row-' + r[0], 'row', "nutrition-label", () => (H.item(ctx,q,i+1,5,p=>{
      if(K.hot(q.highlight,{id:r[0]}))K.box(ctx,{...H.boxInk,x:66,y:r[3]-36,w:702,h:47,fill:F.rgba(C.coral,0.15*K.hot(q.highlight,{id:r[0]})),stroke:F.rgba(C.coral,K.hot(q.highlight,{id:r[0]})),radius:10});
      {P.leaf(ctx, "label-r-1", 'label', () => (K.text(ctx,{...H.ink,text:r[1],x:76,y:r[3],p:P.progress(p)})));if(r[2])P.leaf(ctx, "label-r-2", 'label', () => (K.text(ctx,{...H.ink,text:r[2],x:756,y:r[3],p:P.progress(p),align:'right'})));}
      if(i!==3)H.stroke(ctx,[[76,r[3]+15],[758,r[3]+15]],F.rgba(C.blueLt,0.3),2,p,false);
    }))));
    if(daily){
      P.link(ctx, "label", 'label', "nutrition-label", () => (K.callout(ctx,{...H.callInk,x:780,y:368,lx:851,ly:191,text:'% Daily Value',sub:'Per serving',p:P.progress(q.p),t:q.t,labels:q.labels})));
      if(q.labels){
        [
      {id:"label-5-or-less-low",text:'5% or less: low',y:322},
      {id:"label-20-or-more-high",text:'20% or more: high',y:370}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:851,p:P.progress(q.p),...caption})));
      }
      P.link(ctx, "label", 'label', "nutrition-label/row-added", () => (K.callout(ctx,{x:780,y:516,lx:851,ly:458,text:'Added sugars',sub:null,color:C.coral,p:P.progress(q.p),t:q.t,labels:q.labels,part:H.labelPart})));
      {
        if(q.labels) P.leaf(ctx, "label-included-in-total-sugars", 'label', () => (K.text(ctx,{...H.ink,text:'Included in total sugars',x:851,y:530,p:P.progress(q.p),color:C.textDim})));
        K.scope(ctx,H.labelPart,()=> ((q.labels !== false && K.text(ctx,{...H.ink,text:d.addedSugarsG+' g / 50 g = '+dvPercent(d.addedSugarsG,50)+'%',x:851,y:590,p:P.progress(q.p),color:C.textDim}))));
      }
      P.leaf(ctx, "label-standard-dvs-2-000-kcal-is-general-guidance-not-your-target", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'*Standard DVs; 2,000 kcal is general guidance, not your target.',p:P.progress(q.p)});
})));
    }else{
      P.link(ctx, "label", 'label', "nutrition-label", () => (K.callout(ctx,{...H.callInk,x:780,y:241,lx:851,ly:191,text:'Serving size',sub:'Amount usually eaten',p:P.progress(q.p),t:q.t,labels:q.labels})));
      P.link(ctx, "label", 'label', "nutrition-label", () => (K.callout(ctx,{x:780,y:309,lx:851,ly:355,text:'Calories',sub:'Per serving',color:C.amber,p:P.progress(q.p),t:q.t,labels:q.labels,part:H.labelPart})));
      if(q.labels !== false) P.leaf(ctx, 'servings', 'group', () => (H.item(ctx,q,2,3,p=>{
        K.box(ctx,{...H.boxInk,x:837,y:484,w:395,h:141,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id:'servings'}))});
        {[
      {id:"label",text:n+' serving'+(n===1?'':'s')+' eaten',y:534},
      {id:"label",text:amount.calories+' Calories',y:592,size:44,color:C.amber}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:861,p:P.progress(p),...caption})));}
      })));
      P.leaf(ctx, "label-serving-size-describes-usual-intake-it-is-not-a-recommendation", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Serving size describes usual intake; it is not a recommendation.',p:P.progress(q.p)});
})));
    }
    });
  }
  K.register('nutritionLabel',{draw,example,dvPercent,consumed});
})();
