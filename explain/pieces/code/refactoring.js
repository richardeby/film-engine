/* EXPLAIN.refactoring.draw(ctx,V,{p,t,labels,highlight,split:0..1,
     name:'total',tasks:['Validate','Price','Sum'],tests:3}).
   split defaults to clamp(t/5): a tangled routine fades into extracted pieces.
   Before/after mapping is responsibility-level, NOT executable source code.
   Green regression checks stay visible; they are evidence, not equivalence proof. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  K.register('refactoring',{...{},draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const q=F.ease.inOut(K.number(o.split,{fallback:K.number(o.t/5,{min:0,max:1}),min:0,max:1})),tasks=Array.isArray(o.tasks)?o.tasks.slice(0,3):['Validate','Price','Sum'];
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Refactoring','Change internal structure; preserve observable behavior')));
    P.leaf(ctx, "before", 'label', () => (H.text(ctx,'Before',80,195,o,{color:C.blueLt})));P.leaf(ctx, "after", 'label', () => (H.text(ctx,'After',770,195,o,{color:C.tealLt})));
    P.fragment(ctx, "before", 'card', null, () => (H.pop(ctx,290,365,K.progress(o.p,{n:4,spread:.48}),()=>{
      P.leaf(ctx, "box", 'card', () => (H.box(ctx,60,220,440,295,C.blue,P.hot('before', H.hot(o,'before')))));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,String(o.name??'total')+'()',90,275,o,{max:380,p:1})));
      for(let i=0;i<6;i++){ const _partC1017 = P.begin(ctx, 'concern-'+(i+1), 'row', undefined); try {
        const y=310+i*28;ctx.strokeStyle=F.rgba(i%2?C.tealLt:C.blueLt,1-q*.55);ctx.lineWidth=5;ctx.beginPath();
        P.leaf(ctx, "line", 'edge', () => (F.line(ctx,[[100,y],[400-i%3*48,y],[160+i%2*90,y+23],[390,y+23]])));P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      } finally { P.end(_partC1017); } }
      P.leaf(ctx, "mixed-concerns", 'label', () => (H.text(ctx,'Mixed concerns',90,489,o,{max:380,p:1})));
    })));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[520,365],[718,365]],K.progress(o.p,{i:1,n:4,spread:.48}),{active:q>0&&q<1,t:o.t})));
    P.leaf(ctx, "extract", 'label', () => ((H.annotationEnabled(o, "extract-caption") ? H.text(ctx,'Extract',620,320,o,{align:'center',max:200}) : undefined)));
    tasks.forEach((name,i)=>P.part(ctx, 'task-'+(i+1), 'card', () => (H.pop(ctx,975,265+i*105,K.progress(o.p,{i:i+1,n:4,spread:.48})*q,()=>{
      P.leaf(ctx, "box", 'card', () => (H.box(ctx,760,220+i*105,440,85,i%2?C.blue:C.teal,P.hot(i, H.hot(o,i)))));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,name,980,275+i*105,o,{align:'center',max:400,p:1})));
      if(i<tasks.length-1)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[980,309+i*105],[980,318+i*105]],1,{color:C.tealLt})));
    }))));
    const count=Math.max(0,Math.floor(K.number(o.tests,{fallback:3})));
    P.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "regression-summary") ? H.badge(ctx,o,count+' regression checks pass',350,540,580,'pass') : undefined)));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Same inputs and expected outputs before and after.','Schematic extraction; passing tests cannot prove equivalence.')));
  
    });
  }});
})();
