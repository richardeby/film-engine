/* EXPLAIN.energyBalance.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'expenditure'|'balance', bmr:1400,tef:200,activity:600,intake:2200})
   .total(o) returns BMR+TEF+activity. Values are illustrative kcal/day, not
   recommended intakes or a prediction. Bars use a shared linear scale.
   Activity includes exercise and non-exercise movement. A balance diagram
   compares metabolizable intake and expenditure; no kg-per-kcal conversion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  const values=o=>({bmr:Math.max(0,H.num(o.bmr,1400)),tef:Math.max(0,H.num(o.tef,200)),activity:Math.max(0,H.num(o.activity,600))});
  const total=(o={})=>{const v=values(o);return v.bmr+v.tef+v.activity;};
  function draw(ctx,V,o={}){
    const q=H.begin(ctx,V,o);if(!q)return;
    const v=values(o),sum=total(o),intake=Math.max(0,H.num(o.intake,2200));
    if(o.mode==='balance'){
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Energy balance','Change in body energy stores = intake minus expenditure')));
      const delta=intake-sum, entries=[['intake','Intake',intake,240,C.teal],['expenditure','Expenditure',sum,710,C.blue]];
      entries.forEach((a,i)=>window.EXPLAIN.parts.part(ctx, a[0], 'edge', () => (H.item(ctx,q,i,3,p=>{
        window.EXPLAIN.parts.leaf(ctx, a[0], 'mark', () => (H.box(ctx,a[3]-170,185,340,200,C.navy,H.accent(q,a[0]))));
        {window.EXPLAIN.parts.leaf(ctx, "label-a-1", 'label', () => (H.text(ctx,a[1],a[3],239,p,38,C.text,'center')));window.EXPLAIN.parts.leaf(ctx, "label-a-2", 'label', () => (H.text(ctx,a[2],a[3],305,p,52,C.text,'center')));window.EXPLAIN.parts.leaf(ctx, "label-kcal-day", 'label', () => (H.text(ctx,'kcal/day',a[3],353,p,36,C.textDim,'center')));}
      }))));
      window.EXPLAIN.parts.leaf(ctx, 'stores', 'group', () => (H.item(ctx,q,2,3,p=>{
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[240,398],[240,472],[485,500]],p,{color:C.amber,width:5})));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[710,398],[710,472],[660,500]],p,{color:C.amber,width:5})));
        window.EXPLAIN.parts.leaf(ctx, 'stores', 'mark', () => (H.box(ctx,380,487,440,133,C.navy,H.accent(q,'stores',C.amber))));
        {window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx,(delta>0?'+':'')+delta+' kcal/day',600,543,p,44,C.amber,'center')));window.EXPLAIN.parts.leaf(ctx, "label-change-in-stores", 'label', () => (H.text(ctx,'Change in stores',600,591,p,36,C.text,'center')));}
        const a=F.at(F.poly([[240,398],[240,472],[485,500]]),F.mod(q.t*0.25,1));
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[0],a[1],6,C.amber)));
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-minus", 'label', () => (H.text(ctx,'minus',475,295,q.p,36,C.textDim,'center')));
      window.EXPLAIN.parts.link(ctx, "label", 'label', "stores", () => (H.call(ctx,q,[810,555],926,467,delta===0?'Balanced example':delta>0?'Stores increase':'Stores decrease',null,C.amber)));
      window.EXPLAIN.parts.leaf(ctx, "label-example-only-body-weight-does-not-change-at-a-fixed-rate", 'label', () => (H.note(ctx,q,'Example only; body weight does not change at a fixed rate.')));
    }else{
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Total daily energy expenditure','Illustrative adult day; proportions differ among people')));
      const rows=[{id:'bmr',value:v.bmr,unit:'kcal',color:C.teal},{id:'tef',value:v.tef,unit:'kcal',color:C.blue},{id:'activity',value:v.activity,unit:'kcal',color:C.tealLt}];
      H.bars(ctx,rows,{...q,x:590,y:192,w:400,rowH:142,h:39,max:Math.max(1,v.bmr,v.tef,v.activity)});
      [['bmr','Basal metabolic rate','Basic functions at rest'],['tef','Thermic effect of food','Digestion and processing'],['activity','Activity','Exercise + daily movement']].forEach((a,i)=>
        window.EXPLAIN.parts.link(ctx, "label", 'label', a[0], () => (H.nameCall(ctx,q,[579,211+i*142],64,184+i*142,a[1],a[2],H.accent(q,a[0],C.tealLt),'right',window.EXPLAIN.parts.progress(F.stagger(q.p,i,3,0.42))))));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => ((q.labels !== false && H.text(ctx,'Total: '+sum+' kcal/day',640,615,q.p,44,C.amber,'center'))));
      window.EXPLAIN.parts.leaf(ctx, "label-bmr-food-processing-activity-not-an-intake-target", 'label', () => (H.note(ctx,q,'BMR + food processing + activity; not an intake target.')));
    }
    H.end(ctx);
  }
  EX.energyBalance={draw,total};window.EXPLAIN.parts.attach(EX.energyBalance,'energyBalance',2); EX.pieces.energyBalance=EX.energyBalance;
})();
