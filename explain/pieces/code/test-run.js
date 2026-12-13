/* EXPLAIN.testRun.draw(ctx,V,{p,t,labels,highlight,phase:'red'|'fix'|'green',
     cycle:0..1,tests:[{id,label,fails:true}]}). phase overrides cycle; otherwise
   t 0..6 advances red -> fix -> green once, never loops. Counts derive from data.
   Each row is one illustrative test; passing does not establish correctness. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  const tests=[{id:'normal',label:'Typical input',fails:false},{id:'empty',label:'Empty input',fails:true},{id:'boundary',label:'Boundary input',fails:false}];
  const phaseAt=o=>['red','fix','green'].includes(o.phase)?o.phase:(K.number(o.cycle,{fallback:K.number(K.number(o.t)/6,{min:0,max:1}),min:0,max:1})<.4?'red':K.number(o.cycle,{fallback:K.number(K.number(o.t)/6,{min:0,max:1}),min:0,max:1})<.7?'fix':'green');
  const summary=o=>{const rows=H.list(o.tests,tests,4),phase=phaseAt(o),failed=phase==='green'?0:rows.filter(r=>r.fails).length;return {total:rows.length,failed,passed:rows.length-failed,phase};};
  K.register('testRun',{summary,phaseAt,draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const rows=H.list(o.tests,tests,4),s=summary(o);
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Test run',s.phase==='green'?'Green: rerun after the fix':s.phase==='fix'?'Fix in progress: earlier results retained':'Red: a failing example')));
    rows.forEach((r,i)=>P.part(ctx, String(r.id), 'row', () => (H.pop(ctx,410,235+i*82,K.progress(o.p,{i,n:rows.length,spread:.48}),()=>{
      const status=s.phase==='green'||!r.fails?'pass':'fail';P.leaf(ctx, "box", 'card', () => (H.box(ctx,90,185+i*82,625,70,H.statusColor(status),P.hot(r.id, H.hot(o,r.id)))));
      P.leaf(ctx, "status", 'mark', () => (H.status(ctx,126,225+i*82,status,o.t)));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,r.label,165,238+i*82,o,{max:520,p:1})));
    }))));
    P.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "pass-summary") ? H.badge(ctx,o,s.passed+' / '+s.total+' pass',820,230,350,s.failed?'fail':'pass') : undefined)));
    P.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "fail-summary") ? H.badge(ctx,o,s.failed+' fail',820,315,350,s.failed?'fail':'pass') : undefined)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:715,y:225,lx:830,ly:480,text:s.phase==='green'?'Rerun complete':s.phase==='fix'?'Change code':'Inspect failure',sub:null,color:s.failed?C.coral:C.tealLt,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Same illustrated cases are run again after a code change.','Green means these checks passed; bugs may remain.')));
  
    });
  }});
})();
