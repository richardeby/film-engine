/* EXPLAIN.effortScale.draw(ctx,V,{rpe:8,p,t,labels,highlight,alpha}).
   Resistance-training RIR-based RPE, not Borg's 6-20 scale. Integer anchors
   6..10 only: ~4+,3,2,1,0 repetitions in reserve. Not an exact conversion.
   highlight can select a row ('6'..'10'); rpe selects the main highlighted row. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}),rpe=F.clamp(Math.round(K.number(o.rpe,{fallback:8})),6,10);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Effort: RPE and RIR',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'RIR = estimated reps left with the same technique.',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    {[
      {id:"label-rpe",text:'RPE',x:120},
      {id:"label-rir",text:'RIR',x:370},
      {id:"label-repetitions-left",text:'Repetitions left',x:650}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,y:190,p:P.progress(s.p),...caption})));}
    [6,7,8,9,10].forEach((r,i)=>{ return P.part(ctx, 'rpe-' + r, 'row', () => {
      const y=242+i*75,chosen=r===rpe||K.hot(o.highlight,{id:String(r)});
      H.item(ctx,s.p,i,5,640,y,()=>{
        H.box(ctx,85,y-29,1090,60,chosen?C.dusk:C.indigo,20);
        {[
      {id:"label",text:r,x:120,color:chosen?C.coral:C.text},
      {id:"label",text:r===6?'~4+':'~'+(10-r),x:370}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,y:y+13,p:P.progress(s.p),...caption})));}
        for(let k=0;k<10-r;k++)H.dot(ctx,675+k*84,y,17,chosen?C.amber:C.teal);
        if(r===10)P.leaf(ctx, "label-no-extra-rep", 'label', () => (K.text(ctx,{...H.ink,text:'No extra rep',x:650,y:y+13,p:P.progress(s.p),color:C.textDim})));
        if(r===6)P.leaf(ctx, "label-caption", 'label', () => (K.text(ctx,{...H.ink,text:'+',x:1020,y:y+13,p:P.progress(s.p)})));
        if(chosen)H.pulse(ctx,1105,y,s.t);
      });
    }); });
    P.leaf(ctx, "label-approximate-self-ratings-estimates-improve-with-practice", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Approximate self-ratings; estimates improve with practice.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));});
  }
  K.register('effortScale',{draw});
})();
