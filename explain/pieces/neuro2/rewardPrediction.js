/* EXPLAIN.rewardPrediction.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'outcomes' (3 prediction errors), 'learning' (cue-response shift).
   highlight:better|expected|worse|before|after. All traces are illustrative
   CHANGES from baseline firing, not measured rates; negative is a pause.
   trace(kind) returns chart data. Time is schematic, not physiological seconds. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function trace(kind) {
    const out=[];
    for(let i=0;i<=180;i++) {
      const x=i/180, peak=F.bump(x,0.7,0.065), cue=F.bump(x,0.25,0.065);
      const y=kind==='better'||kind==='before'?peak:kind==='worse'?-0.85*peak:kind==='after'?cue:0;
      out.push([x,y]);
    }
    return out;
  }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    const learning=o.mode==='learning';
    const rows=learning?[['Before learning','before'],['After learning','after']]
      :[['Better than expected','better'],['As expected','expected'],['Worse than expected','worse']];
    rows.forEach(([label,key],i)=>{ return window.EXPLAIN.parts.part(ctx, key, 'row', () => {
      const y=learning?255+i*215:222+i*146;
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx,label,65,y+12,o,{i,n:rows.length})));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[500,y],[1195,y]],F.rgba(C.blueLt,0.4),2,H.g(o,i,rows.length),[5,8])));
      EX.signalChart.draw(ctx,null,Object.assign({},o,{p:H.g(o,i,rows.length),axes:false,
        rect:[500,y-48,695,96],xDomain:[0,1],yDomain:[-1.1,1.1],
        series:[{id:key,points:trace(key),color:key==='worse'?C.coral:C.amber}]}));
    }); });
    const base=learning?555:589;
    window.EXPLAIN.parts.leaf(ctx, "label-outcome-time", 'label', () => (H.call(ctx,[986,learning?470:514],1185,base,'Outcome time',o,{side:'left'})));
    if(learning) window.EXPLAIN.parts.leaf(ctx, "label-predictive-cue", 'label', () => (H.call(ctx,[674,255],500,155,'Predictive cue',o)));
    else window.EXPLAIN.parts.leaf(ctx, "label-illustrative-change-from-baseline-firing", 'label', () => (H.txt(ctx,'Illustrative change from baseline firing',65,132,o,{color:C.textDim})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,learning?'With learning, a response can shift from reward to its predictive cue.'
      :'Burst / no change / pause: simplified dopamine-neuron responses.',o)));
    H.end(ctx);
  }
  H.register('rewardPrediction',{draw,trace});
})();
