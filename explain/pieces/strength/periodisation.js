/* EXPLAIN.periodisation.draw(ctx,V,{mode:'linear'|'undulating',p,t,labels,
   highlight,alpha}). Planned load/repetition examples, not measured adaptations.
   Linear: load rises and reps fall over weeks. Undulating: a repeating variation
   across sessions. Same exercise; no claim that one pattern always wins. */
(function(){
  'use strict';
  const E=window.EXPLAIN,C=window.FLAT.C,H=E.strengthHelpers;
  const examples={linear:{loads:[50,52.5,55,57.5,60,62.5],reps:[12,10,8,6,5,4],x:'Week',title:'Linear periodisation',sub:'Example: load rises while repetitions decrease'},
    undulating:{loads:[60,70,65,60,70,65],reps:[10,4,7,10,4,7],x:'Session',title:'Undulating periodisation',sub:'Example: load and repetitions vary between sessions'}};
  function draw(ctx,V,o={}){
    const s=H.state(o),d=o.mode==='undulating'?examples.undulating:examples.linear;
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,d.title,d.sub,s)));
    window.EXPLAIN.parts.leaf(ctx, "label-load-kg", 'label', () => (H.label(ctx,'Load (kg)',145,190,s.p,{color:C.textDim})));
    E.dataChart.plot(ctx,[145,230,980,265],d.loads.map((y,i)=>({x:i+1,y})),Object.assign({},o,{yMin:0,yMax:90,values:true}));
    {
      window.EXPLAIN.parts.leaf(ctx, "label-x", 'label', () => (H.label(ctx,d.x,635,584,s.p,{align:'center',color:C.textDim})));
      d.reps.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, "reps" + '-' + (i + 1), 'group', () => (H.label(ctx,r+' reps',145+i*196,632,H.part(s.p,i,6),{align:'center',color:C.tealLt}))));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-planned-variation-examples-are-not-prescriptions", 'label', () => (H.note(ctx,'Planned variation; examples are not prescriptions.',s)));ctx.restore();
  }
  H.register('periodisation',{draw,examples});
})();
