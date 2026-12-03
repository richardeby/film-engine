/* EXPLAIN.recovery.draw(ctx,V,{mode:'habits'|'curve',p,t,labels,highlight,
   cursor:0..1,alpha}). Habits: adult sleep and protein fundamentals (no dosage).
   Curve: conceptual stress/recovery/adaptation, arbitrary axes, no time forecast.
   highlight: sleep, protein, fatigue, recovery, adaptation. cursor is a timeline-
   driven marker along the model (defaults to a slow t loop). With labels:false, card names and bodies remain; callout-style names become plain text.
   Detail/explanation callouts, headings, notes and detached readouts hide.
   The supercompensation model is illustrative, not a fitted human response. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers;
  const model=[[0,0],[0.08,-0.1],[0.19,-0.72],[0.33,-0.55],[0.49,0],[0.67,0.36],[0.82,0.22],[1,0]];
  function draw(ctx,V,o={}){
    const s=H.state(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='curve'){
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Stress, recovery and adaptation','Supercompensation: a conceptual model',s)));
      const x0=165,y0=380,w=930,scale=180,pts=F.sample(model.map(d=>[x0+d[0]*w,y0-d[1]*scale]),false,12),P=F.poly(pts);
      window.EXPLAIN.parts.part(ctx, "axes", 'axis', () => (H.item(ctx,s.p,0,4,640,400,()=>{
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x0,225],[x0,560],[1130,560]],C.blueLt,3)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x0,y0],[1130,y0]],F.rgba(C.blueLt,0.55),2,[7,9])));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[x0+40,247],[x0+40,360]],1,{color:C.coral,width:4})));
      })));
      window.EXPLAIN.parts.part(ctx, "recovery-curve", 'region', () => (H.line(ctx,F.sub(P,0,F.ease.out(s.p)),C.tealLt,5)));
      const u=F.clamp(H.num(o.cursor,F.mod(Math.max(0,s.t)/8,1))),marker=F.at(P,u);
      window.EXPLAIN.parts.part(ctx, "time-marker", 'mark', () => (H.item(ctx,s.p,1,4,marker[0],marker[1],()=>{window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,marker[0],marker[1],s.t)));window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,marker[0],marker[1],8,C.amber)));})));
      {
        window.EXPLAIN.parts.leaf(ctx, "label-capacity-arbitrary", 'label', () => (H.label(ctx,'Capacity (arbitrary)',165,193,s.p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-training-stress", 'label', () => ((s.labels && H.call(ctx,[x0+40,320],265,237,'Training stress',s.p,s.t,{color:C.coral}))));
        window.EXPLAIN.parts.leaf(ctx, "label-fatigue", 'label', () => ((s.labels && H.call(ctx,[x0+0.19*w,y0+0.72*scale],225,609,'Fatigue',H.part(s.p,1,4),s.t,{color:H.accent(o.highlight,'fatigue',C.blueLt)}))));
        window.EXPLAIN.parts.leaf(ctx, "label-recovery", 'label', () => ((s.labels && H.call(ctx,[x0+0.49*w,y0],630,475,'Recovery',H.part(s.p,2,4),s.t,{color:H.accent(o.highlight,'recovery',C.tealLt)}))));
        window.EXPLAIN.parts.leaf(ctx, "label-adaptation", 'label', () => ((s.labels && H.call(ctx,[x0+0.67*w,y0-0.36*scale],825,237,'Adaptation',H.part(s.p,3,4),s.t,{color:H.accent(o.highlight,'adaptation',C.tealLt)}))));
        window.EXPLAIN.parts.leaf(ctx, "label-time-arbitrary", 'label', () => (H.label(ctx,'Time (arbitrary)',1045,613,s.p,{align:'center',color:C.textDim})));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-model-only-real-responses-differ-across-people-and-tissues", 'label', () => (H.note(ctx,'Model only: real responses differ across people and tissues.',s)));
    }else{
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Recovery supports training','Sleep and nutrition help the body recover and adapt.',s)));
      window.EXPLAIN.parts.leaf(ctx, 'sleep', 'group', () => (H.item(ctx,s.p,0,2,335,350,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,70,175,530,420,C.indigo,30)));
        window.EXPLAIN.parts.leaf(ctx, 'sleep', 'mark', () => (H.dot(ctx,335,290,68,H.accent(o.highlight,'sleep',C.blueLt))));
        window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,365,267,60,C.indigo)));
        for(let i=0;i<5;i++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,185+i*74,205+18*Math.sin(i*2),3+Math.sin(s.t+i),C.blueLt)));
        {window.EXPLAIN.parts.leaf(ctx, "label-sleep", 'label', () => ((s.labels ? H.call(ctx,[302,308],145,421,'Sleep',s.p,s.t,{color:C.blueLt}) : H.label(ctx,'Sleep',145,421,s.p))));window.EXPLAIN.parts.leaf(ctx, "label-regular-sufficient-sleep", 'label', () => (H.label(ctx,'Regular, sufficient sleep',110,495,s.p)));window.EXPLAIN.parts.leaf(ctx, "label-supports-recovery", 'label', () => (H.label(ctx,'supports recovery.',110,547,s.p,{color:C.textDim})));}
      })));
      window.EXPLAIN.parts.leaf(ctx, 'protein', 'group', () => (H.item(ctx,s.p,1,2,945,350,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,640,175,570,420,C.indigo,30)));
        const pts=Array.from({length:7},(_,i)=>[755+i*56,275+22*Math.sin(i*1.4+s.t*0.3)]);
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,pts,C.tealDk,8)));pts.forEach((pt,i)=>window.EXPLAIN.parts.part(ctx, 'protein', 'group', () => (H.dot(ctx,...pt,14,i%2?C.tealLt:H.accent(o.highlight,'protein',C.teal)))));
        {window.EXPLAIN.parts.leaf(ctx, "label-protein", 'label', () => ((s.labels ? H.call(ctx,pts[3],715,421,'Protein',s.p,s.t) : H.label(ctx,'Protein',715,421,s.p))));window.EXPLAIN.parts.leaf(ctx, "label-amino-acids-supply", 'label', () => (H.label(ctx,'Amino acids supply',690,495,s.p)));window.EXPLAIN.parts.leaf(ctx, "label-building-material", 'label', () => (H.label(ctx,'building material.',690,547,s.p,{color:C.textDim})));}
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-adequate-energy-and-manageable-training-loads-matter-too", 'label', () => (H.note(ctx,'Adequate energy and manageable training loads matter too.',s)));
    }
    ctx.restore();
  }
  H.register('recovery',{draw,model});
})();
