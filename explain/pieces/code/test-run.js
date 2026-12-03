/* EXPLAIN.testRun.draw(ctx,V,{p,t,labels,highlight,phase:'red'|'fix'|'green',
     cycle:0..1,tests:[{id,label,fails:true}]}). phase overrides cycle; otherwise
   t 0..6 advances red -> fix -> green once, never loops. Counts derive from data.
   Each row is one illustrative test; passing does not establish correctness. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  const tests=[{id:'normal',label:'Typical input',fails:false},{id:'empty',label:'Empty input',fails:true},{id:'boundary',label:'Boundary input',fails:false}];
  const phaseAt=o=>['red','fix','green'].includes(o.phase)?o.phase:(H.unit(o.cycle,H.unit(H.num(o.t,0)/6,0))<.4?'red':H.unit(o.cycle,H.unit(H.num(o.t,0)/6,0))<.7?'fix':'green');
  const summary=o=>{const rows=H.list(o.tests,tests,4),phase=phaseAt(o),failed=phase==='green'?0:rows.filter(r=>r.fails).length;return {total:rows.length,failed,passed:rows.length-failed,phase};};
  H.register('testRun',(ctx,o)=>{
    const rows=H.list(o.tests,tests,4),s=summary(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Test run',s.phase==='green'?'Green: rerun after the fix':s.phase==='fix'?'Fix in progress: earlier results retained':'Red: a failing example')));
    rows.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, String(r.id), 'row', () => (H.pop(ctx,410,235+i*82,window.EXPLAIN.parts.progress(H.part(o,i,rows.length)),()=>{
      const status=s.phase==='green'||!r.fails?'pass':'fail';window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,90,185+i*82,625,70,H.statusColor(status),window.EXPLAIN.parts.hot(r.id, H.hot(o,r.id)))));
      window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,126,225+i*82,status,o.t)));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,r.label,165,238+i*82,o,{max:520,p:1})));
    }))));
    window.EXPLAIN.parts.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "pass-summary") ? H.badge(ctx,o,s.passed+' / '+s.total+' pass',820,230,350,s.failed?'fail':'pass') : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "fail-summary") ? H.badge(ctx,o,s.failed+' fail',820,315,350,s.failed?'fail':'pass') : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,715,225,830,480,s.phase==='green'?'Rerun complete':s.phase==='fix'?'Change code':'Inspect failure',null,s.failed?C.coral:C.tealLt)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Same illustrated cases are run again after a code change.','Green means these checks passed; bugs may remain.')));
  },{summary,phaseAt});
})();
