/* EXPLAIN.gitBisect.draw(ctx,V,{p,t,labels,highlight,step:0..N,
     commits:['A',...,'I'],firstBad:5}). Pure linear-history teaching model.
   step omitted: one result every two seconds, clamped at the answer.
   trace() returns snapshots before each probe and the final adjacent bounds.
   Assumes deterministic good...good,bad...bad, known-good first, known-bad last.
   Does not model merges, skipped/unbuildable revisions, or intermittent failures. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.codeKit,C=window.FLAT.C;
  function trace(o={}){
    const ids=(Array.isArray(o.commits)&&o.commits.length>=2?o.commits:['A','B','C','D','E','F','G','H','I']).slice(0,9).map(String);
    const firstBad=Math.max(1,Math.min(ids.length-1,Math.floor(H.num(o.firstBad,5))));
    let lo=0,hi=ids.length-1;const tested={[lo]:'pass',[hi]:'fail'},steps=[];
    while(hi-lo>1){const probe=Math.floor((lo+hi)/2);steps.push({lo,hi,probe,tested:{...tested},found:false});
      tested[probe]=probe<firstBad?'pass':'fail';if(probe<firstBad)lo=probe;else hi=probe;
    }
    steps.push({lo,hi,probe:hi,tested:{...tested},found:true});return {ids,firstBad,steps};
  }
  H.register('gitBisect',(ctx,o)=>{
    const model=trace(o),step=Math.max(0,Math.min(model.steps.length-1,Math.floor(H.num(o.step,o.t/2)))),s=model.steps[step];
    const x=i=>120+i*1040/(model.ids.length-1);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Git bisect',s.found?'First bad revision isolated':'Linear revision order; probe and narrow the interval')));
    model.ids.forEach((id,i)=>{ const _partC1533 = window.EXPLAIN.parts.begin(ctx, id, 'node', undefined); try {
      const p=window.EXPLAIN.parts.progress(H.part(o,i,model.ids.length)),status=s.tested[i];
      if(i<model.ids.length-1)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x(i)+27,350],[x(i+1)-34,350]],p,{color:C.blueLt})));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x(i),350,23,status?H.statusColor(status):C.blue,p)));
      if(status)H.pop(ctx,x(i),350,p,()=>window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,x(i),350,status,o.t,31))));
      if(i===s.probe||window.EXPLAIN.parts.hot(id, H.hot(o,id)))H.pop(ctx,x(i),350,p,()=>{ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x(i),350,42,0,Math.PI*2);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));});
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,id,x(i),415,o,{align:'center',max:100,p})));
    } finally { window.EXPLAIN.parts.end(_partC1533); } });
    window.EXPLAIN.parts.fragment(ctx, "search-interval", 'card', null, () => (H.pop(ctx,640,460,window.EXPLAIN.parts.progress(H.part(o,2,3)),()=>{ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(x(s.lo),450);ctx.lineTo(x(s.lo),468);ctx.lineTo(x(s.hi),468);ctx.lineTo(x(s.hi),450);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,x(s.probe),315,480,210,s.found?'First bad: '+model.ids[s.hi]:'Probe: '+model.ids[s.probe],null,s.found?C.coral:C.amber)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "good-summary") ? H.text(ctx,'Good: '+model.ids[s.lo],110,555,o,{color:C.tealLt,max:300}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "bad-summary") ? H.text(ctx,'Bad: '+model.ids[s.hi],940,555,o,{color:C.coral,max:270}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Example: linear history, reproducible test, one good-to-bad change.','Untested revisions stay blue; no fixed test count is promised.')));
  },{trace});
})();
