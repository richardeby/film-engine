/* EXPLAIN.rewardPrediction.draw(ctx,V,{p,t,labels,highlight,mode,alpha})
   mode:'outcomes' (3 prediction errors), 'learning' (cue-response shift).
   highlight:better|expected|worse|before|after. All traces are illustrative
   CHANGES from baseline firing, not measured rates; negative is a pause.
   trace(kind) returns chart data. Time is schematic, not physiological seconds. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C, K=EX.kit, P=EX.parts;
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
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const learning=o.mode==='learning';
    const rows=learning?[['Before learning','before'],['After learning','after']]
      :[['Better than expected','better'],['As expected','expected'],['Worse than expected','worse']];
    rows.forEach(([label,key],i)=>{ return P.part(ctx, key, 'row', () => {
      const y=learning?255+i*215:222+i*146;
      K.scope(ctx,H.labelPart,()=> (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:label,x:65,y:y+12,p:H.g(o,i,rows.length),i,n:rows.length}))));
      H.line(ctx,[[500,y],[1195,y]],F.rgba(C.blueLt,0.4),2,H.g(o,i,rows.length),[5,8]);
      EX.signalChart.draw(ctx,null,Object.assign({},o,{p:H.g(o,i,rows.length),axes:false,
        rect:[500,y-48,695,96],xDomain:[0,1],yDomain:[-1.1,1.1],
        series:[{id:key,points:trace(key),color:key==='worse'?C.coral:C.amber}]}));
    }); });
    const base=learning?555:589;
    P.leaf(ctx, "label-outcome-time", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:986,y:learning?470:514,lx:1185,ly:base,text:'Outcome time',p:H.g(o),t:o.t,labels:o.labels,side:'left'}))));
    if(learning) P.leaf(ctx, "label-predictive-cue", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:674,y:255,lx:500,ly:155,text:'Predictive cue',p:H.g(o),t:o.t,labels:o.labels}))));
    else P.leaf(ctx, "label-illustrative-change-from-baseline-firing", 'label', () => (H.txt(ctx,'Illustrative change from baseline firing',65,132,o,{color:C.textDim})));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,learning?'With learning, a response can shift from reward to its predictive cue.'
      :'Burst / no change / pause: simplified dopamine-neuron responses.',o)));
    });
  }
  K.register('rewardPrediction',{draw,trace});
})();
