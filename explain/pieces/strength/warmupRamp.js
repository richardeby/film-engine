/* EXPLAIN.warmupRamp.draw(ctx,V,{steps:[{load,reps,label}],unit:'kg',p,t,
   labels,highlight,alpha}). Default is an illustrative 70kg working-set ramp.
   Generic ordered ramp: 1..6 finite nonnegative loads and integer positive reps.
   highlight selects a zero-based step index. The last step is the working set.
   load is absolute weight, not %1RM; no universal ramp percentages are claimed. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  const steps=[{load:20,reps:8,label:'1'},{load:40,reps:5,label:'2'},{load:55,reps:3,label:'3'},{load:65,reps:1,label:'4'},{load:70,reps:5,label:'Work'}];
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}),data=(Array.isArray(o.steps)?o.steps:steps).filter(d=>d&&Number.isFinite(d.load)&&d.load>=0&&Number.isInteger(d.reps)&&d.reps>0).slice(0,6);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'The warm-up ramp',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Example: lighter rehearsal sets before the working set',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    const max=Math.max(1,...data.map(d=>d.load)),n=data.length,dx=1080/Math.max(1,n);
    P.leaf(ctx, "baseline", 'axis', () => (H.item(ctx,s.p,0,2,640,535,()=>H.line(ctx,[[80,535],[1200,535]],C.blueLt,3))));
    data.forEach((d,i)=>{ return P.part(ctx, 'step-' + String(d.id || d.label || (i + 1)).toLowerCase().replace(/[^a-z0-9]+/g,'-'), 'bar', () => {
      const x=100+dx*(i+0.5),h=d.load/max*280,work=i===n-1;
      H.item(ctx,s.p,i,n,x,535,()=>{
        H.box(ctx,x-60,535-h,120,h,work?C.coral:F.mixHex(C.teal,C.coral,K.hot(o.highlight,{id:String(i)})),18);
        for(let j=1;j<4;j++)H.line(ctx,[[x-43,535-h*j/4],[x+43,535-h*j/4]],F.rgba(C.blueLt,0.22),2);
        if(work)H.pulse(ctx,x,535-h,s.t);
        {[
      {id:"label",text:d.load+' '+(o.unit||'kg'),y:510-h},
      {id:"label",text:d.reps+' reps',y:585},
      {id:"label",text:String(d.label||i+1),y:631,color:work?C.coral:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:x,p:P.progress(s.p),align:'center',...caption})));}
      });
    }); });
    if(!n)P.leaf(ctx, "label-no-steps-supplied", 'label', () => ((s.labels && K.text(ctx,{...H.ink,text:'No steps supplied',x:640,y:370,p:P.progress(s.p),align:'center'}))));
    P.leaf(ctx, "label-illustrative-loads-warm-up-without-excessive-fatigue", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Illustrative loads; warm up without excessive fatigue.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));});
  }
  K.register('warmupRamp',{draw,steps});
})();
