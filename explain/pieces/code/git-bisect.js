/* EXPLAIN.gitBisect.draw(ctx,V,{p,t,labels,highlight,step:0..N,
     commits:['A',...,'I'],firstBad:5}). Pure linear-history teaching model.
   step omitted: one result every two seconds, clamped at the answer.
   trace() returns snapshots before each probe and the final adjacent bounds.
   Assumes deterministic good...good,bad...bad, known-good first, known-bad last.
   Does not model merges, skipped/unbuildable revisions, or intermittent failures. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, H=EXPLAIN.codeKit,C=FLAT.C;
  function trace(o={}){
    const ids=(Array.isArray(o.commits)&&o.commits.length>=2?o.commits:['A','B','C','D','E','F','G','H','I']).slice(0,9).map(String);
    const firstBad=Math.max(1,Math.min(ids.length-1,Math.floor(K.number(o.firstBad,{fallback:5}))));
    let lo=0,hi=ids.length-1;const tested={[lo]:'pass',[hi]:'fail'},steps=[];
    while(hi-lo>1){const probe=Math.floor((lo+hi)/2);steps.push({lo,hi,probe,tested:{...tested},found:false});
      tested[probe]=probe<firstBad?'pass':'fail';if(probe<firstBad)lo=probe;else hi=probe;
    }
    steps.push({lo,hi,probe:hi,tested:{...tested},found:true});return {ids,firstBad,steps};
  }
  K.register('gitBisect',{trace,draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const model=trace(o),step=Math.max(0,Math.min(model.steps.length-1,Math.floor(K.number(o.step,{fallback:o.t/2})))),s=model.steps[step];
    const x=i=>120+i*1040/(model.ids.length-1);
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Git bisect',s.found?'First bad revision isolated':'Linear revision order; probe and narrow the interval')));
    model.ids.forEach((id,i)=>{ const _partC1533 = P.begin(ctx, id, 'node', undefined); try {
      const p=K.progress(o.p,{i,n:model.ids.length,spread:.48}),status=s.tested[i];
      if(i<model.ids.length-1)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x(i)+27,350],[x(i+1)-34,350]],p,{color:C.blueLt})));
      P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x(i),350,23,status?H.statusColor(status):C.blue,p)));
      if(status)H.pop(ctx,x(i),350,p,()=>P.leaf(ctx, "status", 'mark', () => (H.status(ctx,x(i),350,status,o.t,31))));
      if(i===s.probe||P.hot(id, H.hot(o,id)))H.pop(ctx,x(i),350,p,()=>{ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x(i),350,42,0,Math.PI*2);P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));});
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,id,x(i),415,o,{align:'center',max:100,p})));
    } finally { P.end(_partC1533); } });
    P.fragment(ctx, "search-interval", 'card', null, () => (H.pop(ctx,640,460,K.progress(o.p,H.stagger),()=>{ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x(s.lo),450);ctx.lineTo(x(s.lo),468);ctx.lineTo(x(s.hi),468);ctx.lineTo(x(s.hi),450);P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));})));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:x(s.probe),y:315,lx:480,ly:210,text:s.found?'First bad: '+model.ids[s.hi]:'Probe: '+model.ids[s.probe],sub:null,color:s.found?C.coral:C.amber,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "good-summary") ? H.text(ctx,'Good: '+model.ids[s.lo],110,555,o,{color:C.tealLt,max:300}) : undefined)));
    P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "bad-summary") ? H.text(ctx,'Bad: '+model.ids[s.hi],940,555,o,{color:C.coral,max:270}) : undefined)));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Example: linear history, reproducible test, one good-to-bad change.','Untested revisions stay blue; no fixed test count is promised.')));
  
    });
  }});
})();
