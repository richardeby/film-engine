/* EXPLAIN.recovery.draw(ctx,V,{mode:'habits'|'curve',p,t,labels,highlight,
   cursor:0..1,alpha}). Habits: adult sleep and protein fundamentals (no dosage).
   Curve: conceptual stress/recovery/adaptation, arbitrary axes, no time forecast.
   highlight: sleep, protein, fatigue, recovery, adaptation. cursor is a timeline-
   driven marker along the model (defaults to a slow t loop). With labels:false, card names and bodies remain; callout-style names become plain text.
   Detail/explanation callouts, headings, notes and detached readouts hide.
   The supercompensation model is illustrative, not a fitted human response. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts;
  const model=[[0,0],[0.08,-0.1],[0.19,-0.72],[0.33,-0.55],[0.49,0],[0.67,0.36],[0.82,0.22],[1,0]];
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    if(o.mode==='curve'){
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Stress, recovery and adaptation',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Supercompensation: a conceptual model',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
      const x0=165,y0=380,w=930,scale=180,pts=F.sample(model.map(d=>[x0+d[0]*w,y0-d[1]*scale]),false,12),pathModel=F.poly(pts);
      P.part(ctx, "axes", 'axis', () => (H.item(ctx,s.p,0,4,640,400,()=>{
        H.line(ctx,[[x0,225],[x0,560],[1130,560]],C.blueLt,3);
        H.line(ctx,[[x0,y0],[1130,y0]],F.rgba(C.blueLt,0.55),2,[7,9]);
        F.arrow(ctx,[[x0+40,247],[x0+40,360]],1,{color:C.coral,width:4});
      })));
      P.part(ctx, "recovery-curve", 'region', () => (H.line(ctx,F.sub(pathModel,0,F.ease.out(s.p)),C.tealLt,5)));
      const u=F.clamp(K.number(o.cursor,{fallback:F.mod(Math.max(0,s.t)/8,1)})),marker=F.at(pathModel,u);
      P.part(ctx, "time-marker", 'mark', () => (H.item(ctx,s.p,1,4,marker[0],marker[1],()=>{H.pulse(ctx,marker[0],marker[1],s.t);H.dot(ctx,marker[0],marker[1],8,C.amber);})));
      {
        P.leaf(ctx, "label-capacity-arbitrary", 'label', () => (K.text(ctx,{...H.ink,text:'Capacity (arbitrary)',x:165,y:193,p:P.progress(s.p),color:C.textDim})));
        P.leaf(ctx, "label-training-stress", 'label', () => ((s.labels && K.callout(ctx,{x:x0+40,y:320,lx:265,ly:237,text:'Training stress',p:P.progress(s.p),t:s.t,color:C.coral,part:H.labelPart}))));
        P.leaf(ctx, "label-fatigue", 'label', () => ((s.labels && K.callout(ctx,{x:x0+0.19*w,y:y0+0.72*scale,lx:225,ly:609,text:'Fatigue',p:K.progress(s.p,{i:1,n:4,spread:.42}),t:s.t,color:F.mixHex(C.blueLt,C.coral,K.hot(o.highlight,{id:'fatigue'})),part:H.labelPart}))));
        P.leaf(ctx, "label-recovery", 'label', () => ((s.labels && K.callout(ctx,{x:x0+0.49*w,y:y0,lx:630,ly:475,text:'Recovery',p:K.progress(s.p,{i:2,n:4,spread:.42}),t:s.t,color:F.mixHex(C.tealLt,C.coral,K.hot(o.highlight,{id:'recovery'})),part:H.labelPart}))));
        P.leaf(ctx, "label-adaptation", 'label', () => ((s.labels && K.callout(ctx,{x:x0+0.67*w,y:y0-0.36*scale,lx:825,ly:237,text:'Adaptation',p:K.progress(s.p,{i:3,n:4,spread:.42}),t:s.t,color:F.mixHex(C.tealLt,C.coral,K.hot(o.highlight,{id:'adaptation'})),part:H.labelPart}))));
        P.leaf(ctx, "label-time-arbitrary", 'label', () => (K.text(ctx,{...H.ink,text:'Time (arbitrary)',x:1045,y:613,p:P.progress(s.p),align:'center',color:C.textDim})));
      }
      P.leaf(ctx, "label-model-only-real-responses-differ-across-people-and-tissues", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Model only: real responses differ across people and tissues.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));
    }else{
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Recovery supports training',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Sleep and nutrition help the body recover and adapt.',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
      P.leaf(ctx, 'sleep', 'group', () => (H.item(ctx,s.p,0,2,335,350,()=>{
        H.box(ctx,70,175,530,420,C.indigo,30);
        H.dot(ctx,335,290,68,F.mixHex(C.blueLt,C.coral,K.hot(o.highlight,{id:'sleep'})));
        H.dot(ctx,365,267,60,C.indigo);
        for(let i=0;i<5;i++)H.dot(ctx,185+i*74,205+18*Math.sin(i*2),3+Math.sin(s.t+i),C.blueLt);
        {P.leaf(ctx, "label-sleep", 'label', () => ((s.labels ? K.callout(ctx,{x:302,y:308,lx:145,ly:421,text:'Sleep',p:P.progress(s.p),t:s.t,color:C.blueLt,part:H.labelPart}) : K.text(ctx,{...H.ink,text:'Sleep',x:145,y:421,p:P.progress(s.p)}))));[
      {id:"label-regular-sufficient-sleep",text:'Regular, sufficient sleep',y:495},
      {id:"label-supports-recovery",text:'supports recovery.',y:547,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:110,p:P.progress(s.p),...caption})));}
      })));
      P.leaf(ctx, 'protein', 'group', () => (H.item(ctx,s.p,1,2,945,350,()=>{
        H.box(ctx,640,175,570,420,C.indigo,30);
        const pts=Array.from({length:7},(_,i)=>[755+i*56,275+22*Math.sin(i*1.4+s.t*0.3)]);
        H.line(ctx,pts,C.tealDk,8);pts.forEach((pt,i)=>P.part(ctx, 'protein', 'group', () => (H.dot(ctx,...pt,14,i%2?C.tealLt:F.mixHex(C.teal,C.coral,K.hot(o.highlight,{id:'protein'}))))));
        {P.leaf(ctx, "label-protein", 'label', () => ((s.labels ? K.callout(ctx,{...H.callInk,x:pts[3][0],y:pts[3][1],lx:715,ly:421,text:'Protein',p:P.progress(s.p),t:s.t}) : K.text(ctx,{...H.ink,text:'Protein',x:715,y:421,p:P.progress(s.p)}))));[
      {id:"label-amino-acids-supply",text:'Amino acids supply',y:495},
      {id:"label-building-material",text:'building material.',y:547,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:690,p:P.progress(s.p),...caption})));}
      })));
      P.leaf(ctx, "label-adequate-energy-and-manageable-training-loads-matter-too", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Adequate energy and manageable training loads matter too.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));
    }
    });
  }
  K.register('recovery',{draw,model});
})();
