/* EXPLAIN.periodisation.draw(ctx,V,{mode:'linear'|'undulating',p,t,labels,
   highlight,alpha}). Planned load/repetition examples, not measured adaptations.
   Linear: load rises and reps fall over weeks. Undulating: a repeating variation
   across sessions. Same exercise; no claim that one pattern always wins. */
(function(){
  'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  const examples={linear:{loads:[50,52.5,55,57.5,60,62.5],reps:[12,10,8,6,5,4],x:'Week',title:'Linear periodisation',sub:'Example: load rises while repetitions decrease'},
    undulating:{loads:[60,70,65,60,70,65],reps:[10,4,7,10,4,7],x:'Session',title:'Undulating periodisation',sub:'Example: load and repetitions vary between sessions'}};
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}),d=o.mode==='undulating'?examples.undulating:examples.linear;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:d.title,x:60,y:65,p:P.progress(s.p),size:46});
    if (d.sub) K.text(ctx,{...H.ink,text:d.sub,x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    P.leaf(ctx, "label-load-kg", 'label', () => (K.text(ctx,{...H.ink,text:'Load (kg)',x:145,y:190,p:P.progress(s.p),color:C.textDim})));
    E.dataChart.plot(ctx,[145,230,980,265],d.loads.map((y,i)=>({x:i+1,y})),Object.assign({},o,{yMin:0,yMax:90,values:true}));
    {
      P.leaf(ctx, "label-x", 'label', () => (K.text(ctx,{...H.ink,text:d.x,x:635,y:584,p:P.progress(s.p),align:'center',color:C.textDim})));
      d.reps.forEach((r,i)=>P.part(ctx, "reps" + '-' + (i + 1), 'group', () => (K.text(ctx,{...H.ink,
      text:r+' reps',x:145+i*196,y:632,p:K.progress(s.p,{i,n:6,spread:.42}),align:'center',color:C.tealLt}))));
    }
    P.leaf(ctx, "label-planned-variation-examples-are-not-prescriptions", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Planned variation; examples are not prescriptions.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));});
  }
  K.register('periodisation',{draw,examples});
})();
