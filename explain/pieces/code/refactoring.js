/* EXPLAIN.refactoring.draw(ctx,V,{p,t,labels,highlight,split:0..1,
     name:'total',tasks:['Validate','Price','Sum'],tests:3}).
   split defaults to clamp(t/5): a tangled routine fades into extracted pieces.
   Before/after mapping is responsibility-level, NOT executable source code.
   Green regression checks stay visible; they are evidence, not equivalence proof. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  H.register('refactoring',(ctx,o)=>{
    const q=F.ease.inOut(H.unit(o.split,H.unit(o.t/5,0))),tasks=Array.isArray(o.tasks)?o.tasks.slice(0,3):['Validate','Price','Sum'];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Refactoring','Change internal structure; preserve observable behavior')));
    window.EXPLAIN.parts.leaf(ctx, "before", 'label', () => (H.text(ctx,'Before',80,195,o,{color:C.blueLt})));window.EXPLAIN.parts.leaf(ctx, "after", 'label', () => (H.text(ctx,'After',770,195,o,{color:C.tealLt})));
    window.EXPLAIN.parts.fragment(ctx, "before", 'card', null, () => (H.pop(ctx,290,365,window.EXPLAIN.parts.progress(H.part(o,0,4)),()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,60,220,440,295,C.blue,window.EXPLAIN.parts.hot('before', H.hot(o,'before')))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,H.str(o.name,'total')+'()',90,275,o,{max:380,p:1})));
      for(let i=0;i<6;i++){ const _partC1017 = window.EXPLAIN.parts.begin(ctx, 'concern-'+(i+1), 'row', undefined); try {
        const y=310+i*28;ctx.strokeStyle=F.rgba(i%2?C.tealLt:C.blueLt,1-q*.55);ctx.lineWidth=5;ctx.beginPath();
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx,[[100,y],[400-i%3*48,y],[160+i%2*90,y+23],[390,y+23]])));window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      } finally { window.EXPLAIN.parts.end(_partC1017); } }
      window.EXPLAIN.parts.leaf(ctx, "mixed-concerns", 'label', () => (H.text(ctx,'Mixed concerns',90,489,o,{max:380,p:1})));
    })));
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[520,365],[718,365]],window.EXPLAIN.parts.progress(H.part(o,1,4)),{active:q>0&&q<1,t:o.t})));
    window.EXPLAIN.parts.leaf(ctx, "extract", 'label', () => ((H.annotationEnabled(o, "extract-caption") ? H.text(ctx,'Extract',620,320,o,{align:'center',max:200}) : undefined)));
    tasks.forEach((name,i)=>window.EXPLAIN.parts.part(ctx, 'task-'+(i+1), 'card', () => (H.pop(ctx,975,265+i*105,window.EXPLAIN.parts.progress(H.part(o,i+1,4))*q,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,760,220+i*105,440,85,i%2?C.blue:C.teal,window.EXPLAIN.parts.hot(i, H.hot(o,i)))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,name,980,275+i*105,o,{align:'center',max:400,p:1})));
      if(i<tasks.length-1)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[980,309+i*105],[980,318+i*105]],1,{color:C.tealLt})));
    }))));
    const count=Math.max(0,Math.floor(H.num(o.tests,3)));
    window.EXPLAIN.parts.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "regression-summary") ? H.badge(ctx,o,count+' regression checks pass',350,540,580,'pass') : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Same inputs and expected outputs before and after.','Schematic extraction; passing tests cannot prove equivalence.')));
  });
})();
