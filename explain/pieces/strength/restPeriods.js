/* EXPLAIN.restPeriods.draw(ctx,V,{seconds:180,elapsed,p,t,labels,highlight,alpha}).
   Generic countdown plus broad between-set guidance; elapsed defaults to t.
   seconds: 1..3600. highlight: heavy, growth, endurance. No readiness inference. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  const clock=(n)=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}),seconds=F.clamp(K.number(o.seconds,{fallback:180}),1,3600),elapsed=F.clamp(K.number(o.elapsed,{fallback:s.t}),0,seconds);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Rest between sets',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Allow enough recovery to sustain the intended work.',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    P.leaf(ctx, "timer", 'region', () => (H.item(ctx,s.p,0,4,300,380,()=>{
      ctx.strokeStyle=C.blue;ctx.lineWidth=20;ctx.beginPath();ctx.arc(300,370,135,0,F.TAU);ctx.stroke();
      ctx.strokeStyle=C.amber;ctx.beginPath();ctx.arc(300,370,135,-Math.PI/2,-Math.PI/2+F.TAU*(elapsed/seconds));ctx.stroke();
      const a=-Math.PI/2+F.TAU*elapsed/seconds;H.pulse(ctx,300+135*Math.cos(a),370+135*Math.sin(a),s.t);
      {[
      {id:"label",text:clock(Math.ceil(seconds-elapsed)),y:389,size:64},
      {id:"label-remaining",text:'remaining',y:550,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:300,p:P.progress(s.p),align:'center',...caption})));}
    })));
    const rows=[['heavy','Heavy strength','Often 2-5 min'],['growth','Muscle growth','Often 2+ min'],['endurance','Local endurance','Often 30-90 s']];
    rows.forEach((r,i)=>P.part(ctx, r[0], 'row', () => (H.item(ctx,s.p,i+1,4,895,245+i*130,()=>{
      H.box(ctx,600,190+i*130,600,110,C.indigo,24);
      {P.leaf(ctx, "label-r-1", 'label', () => (K.text(ctx,{...H.ink,text:r[1],x:630,y:232+i*130,p:P.progress(s.p),color:F.mixHex(C.tealLt,C.coral,
      K.hot(o.highlight,{id:r[0]}))})));P.leaf(ctx, "label-r-2", 'label', () => (K.text(ctx,{...H.ink,text:r[2],x:630,y:277+i*130,p:P.progress(s.p)})));}
    }))));
    P.leaf(ctx, "label-broad-examples-rest-needs-vary-by-exercise-and-effort", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Broad examples; rest needs vary by exercise and effort.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));});
  }
  K.register('restPeriods',{draw});
})();
