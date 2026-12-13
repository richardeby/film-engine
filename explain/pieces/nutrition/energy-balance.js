/* EXPLAIN.energyBalance.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'expenditure'|'balance', bmr:1400,tef:200,activity:600,intake:2200})
   .total(o) returns BMR+TEF+activity. Values are illustrative kcal/day, not
   recommended intakes or a prediction. Bars use a shared linear scale.
   Activity includes exercise and non-exercise movement. A balance diagram
   compares metabolizable intake and expenditure; no kg-per-kcal conversion. */
(function(){
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const values=o=>({bmr:Math.max(0,K.number(o.bmr,{fallback:1400})),tef:Math.max(0,K.number(o.tef,{fallback:200})),activity:Math.max(0,K.number(o.activity,{fallback:600}))});
  const total=(o={})=>{const v=values(o);return v.bmr+v.tef+v.activity;};
  function draw(ctx,V,o={}){
    const q=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{
    const v=values(o),sum=total(o),intake=Math.max(0,K.number(o.intake,{fallback:2200}));
    if(o.mode==='balance'){
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Energy balance',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Change in body energy stores = intake minus expenditure',p:P.progress(q.p)});
})));
      const delta=intake-sum, entries=[['intake','Intake',intake,240,C.teal],['expenditure','Expenditure',sum,710,C.blue]];
      entries.forEach((a,i)=>P.part(ctx, a[0], 'edge', () => (H.item(ctx,q,i,3,p=>{
        K.box(ctx,{...H.boxInk,x:a[3]-170,y:185,w:340,h:200,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id:a[0]}))});
        {[
      {id:"label-a-1",text:a[1],y:239,size:38},
      {id:"label-a-2",text:a[2],y:305,size:52},
      {id:"label-kcal-day",text:'kcal/day',y:353,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:a[3],p:P.progress(p),align:'center',...caption})));}
      }))));
      P.leaf(ctx, 'stores', 'group', () => (H.item(ctx,q,2,3,p=>{
        F.arrow(ctx,[[240,398],[240,472],[485,500]],p,{color:C.amber,width:5});
        F.arrow(ctx,[[710,398],[710,472],[660,500]],p,{color:C.amber,width:5});
        K.box(ctx,{...H.boxInk,x:380,y:487,w:440,h:133,stroke:F.mixHex(C.amber,C.coral,K.hot(q.highlight,{id:'stores'}))});
        {[
      {id:"label",text:(delta>0?'+':'')+delta+' kcal/day',y:543,size:44,color:C.amber},
      {id:"label-change-in-stores",text:'Change in stores',y:591}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:600,p:P.progress(p),align:'center',...caption})));}
        const a=F.at(F.poly([[240,398],[240,472],[485,500]]),F.mod(q.t*0.25,1));
        K.marker(ctx,{...H.dotInk,x:a[0],y:a[1],rx:6,fill:C.amber});
      })));
      P.leaf(ctx, "label-minus", 'label', () => (K.text(ctx,{...H.ink,text:'minus',x:475,y:295,p:P.progress(q.p),color:C.textDim,align:'center'})));
      P.link(ctx, "label", 'label', "stores", () => (K.callout(ctx,{x:810,y:555,lx:926,ly:467,text:delta===0?'Balanced example':delta>0?'Stores increase':'Stores decrease',sub:null,color:C.amber,p:P.progress(q.p),t:q.t,labels:q.labels,part:H.labelPart})));
      P.leaf(ctx, "label-example-only-body-weight-does-not-change-at-a-fixed-rate", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Example only; body weight does not change at a fixed rate.',p:P.progress(q.p)});
})));
    }else{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Total daily energy expenditure',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Illustrative adult day; proportions differ among people',p:P.progress(q.p)});
})));
      const rows=[{id:'bmr',value:v.bmr,unit:'kcal',color:C.teal},{id:'tef',value:v.tef,unit:'kcal',color:C.blue},{id:'activity',value:v.activity,unit:'kcal',color:C.tealLt}];
      H.bars(ctx,rows,{...q,x:590,y:192,w:400,rowH:142,h:39,max:Math.max(1,v.bmr,v.tef,v.activity)});
      [['bmr','Basal metabolic rate','Basic functions at rest'],['tef','Thermic effect of food','Digestion and processing'],['activity','Activity','Exercise + daily movement']].forEach((a,i)=>
        P.link(ctx, "label", 'label', a[0], () => (H.nameCall(ctx,q,[579,211+i*142],64,184+i*142,a[1],a[2],F.mixHex(C.tealLt,C.coral,K.hot(q.highlight,{id:a[0]})),'right',P.progress(F.stagger(q.p,i,3,0.42))))));
      K.scope(ctx,H.labelPart,()=> ((q.labels !== false && K.text(ctx,{...H.ink,text:'Total: '+sum+' kcal/day',x:640,y:615,p:P.progress(q.p),size:44,color:C.amber,align:'center'}))));
      P.leaf(ctx, "label-bmr-food-processing-activity-not-an-intake-target", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'BMR + food processing + activity; not an intake target.',p:P.progress(q.p)});
})));
    }
    });
  }
  K.register('energyBalance',{draw,total});
})();
