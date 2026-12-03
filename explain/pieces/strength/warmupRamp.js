/* EXPLAIN.warmupRamp.draw(ctx,V,{steps:[{load,reps,label}],unit:'kg',p,t,
   labels,highlight,alpha}). Default is an illustrative 70kg working-set ramp.
   Generic ordered ramp: 1..6 finite nonnegative loads and integer positive reps.
   highlight selects a zero-based step index. The last step is the working set.
   load is absolute weight, not %1RM; no universal ramp percentages are claimed. */
(function(){
  'use strict';
  const E=window.EXPLAIN,F=window.FLAT,C=F.C,H=E.strengthHelpers;
  const steps=[{load:20,reps:8,label:'1'},{load:40,reps:5,label:'2'},{load:55,reps:3,label:'3'},{load:65,reps:1,label:'4'},{load:70,reps:5,label:'Work'}];
  function draw(ctx,V,o={}){
    const s=H.state(o),data=(Array.isArray(o.steps)?o.steps:steps).filter(d=>d&&Number.isFinite(d.load)&&d.load>=0&&Number.isInteger(d.reps)&&d.reps>0).slice(0,6);
    if(!H.begin(ctx,V,o))return;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'The warm-up ramp','Example: lighter rehearsal sets before the working set',s)));
    const max=Math.max(1,...data.map(d=>d.load)),n=data.length,dx=1080/Math.max(1,n);
    window.EXPLAIN.parts.leaf(ctx, "baseline", 'axis', () => (H.item(ctx,s.p,0,2,640,535,()=>window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[80,535],[1200,535]],C.blueLt,3))))));
    data.forEach((d,i)=>{ return window.EXPLAIN.parts.part(ctx, 'step-' + String(d.id || d.label || (i + 1)).toLowerCase().replace(/[^a-z0-9]+/g,'-'), 'bar', () => {
      const x=100+dx*(i+0.5),h=d.load/max*280,work=i===n-1;
      window.EXPLAIN.parts.leaf(ctx, String(i), 'group', () => (H.item(ctx,s.p,i,n,x,535,()=>{
        window.EXPLAIN.parts.leaf(ctx, String(i), 'mark', () => (H.box(ctx,x-60,535-h,120,h,work?C.coral:H.accent(o.highlight,String(i),C.teal),18)));
        for(let j=1;j<4;j++)window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-43,535-h*j/4],[x+43,535-h*j/4]],F.rgba(C.blueLt,0.22),2)));
        if(work)window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,x,535-h,s.t)));
        {window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,d.load+' '+(o.unit||'kg'),x,510-h,s.p,{align:'center'})));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,d.reps+' reps',x,585,s.p,{align:'center'})));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,String(d.label||i+1),x,631,s.p,{align:'center',color:work?C.coral:C.textDim})));}
      })));
    }); });
    if(!n)window.EXPLAIN.parts.leaf(ctx, "label-no-steps-supplied", 'label', () => ((s.labels && H.label(ctx,'No steps supplied',640,370,s.p,{align:'center'}))));
    window.EXPLAIN.parts.leaf(ctx, "label-illustrative-loads-warm-up-without-excessive-fatigue", 'label', () => (H.note(ctx,'Illustrative loads; warm up without excessive fatigue.',s)));ctx.restore();
  }
  H.register('warmupRamp',{draw,steps});
})();
