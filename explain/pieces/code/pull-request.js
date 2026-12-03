/* EXPLAIN.pullRequest.draw(ctx,V,{p,t,labels,highlight,stage:0..4,
     checks:'pass'|'fail'|'hold',approved:boolean,
     steps:['Branch','Open PR','Review','Checks','Merge']}).
   Example gated workflow, not a Git primitive. Merge remains blocked until
   checks pass AND approval is given. stage is completed progress; no real PR. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.codeKit,C=window.FLAT.C;
  H.register('pullRequest',(ctx,o)=>{
    const stage=Math.max(0,Math.min(4,H.num(o.stage,2))),checks=o.checks||'hold';
    const allowed=checks==='pass'&&o.approved===true;
    const names=Array.isArray(o.steps)?o.steps:['Branch','Open PR','Review','Checks','Merge'];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Pull request flow','Example policy: passing checks + approval')));
    for(let i=0;i<5;i++){ const _partC797 = window.EXPLAIN.parts.begin(ctx, ['branch','open-pr','review','checks','merge'][i], 'card', undefined); try {
      const x=60+i*240,p=window.EXPLAIN.parts.progress(H.part(o,i,5));
      let s=i<stage?'pass':i===stage?'running':'waiting';
      if(i===2&&stage>=2)s=o.approved?'pass':'hold';
      if(i===3&&stage>=3)s=checks;
      if(i===4)s=stage>=4&&allowed?'pass':'hold';
      if(i<4)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x+190,345],[x+222,345]],p,{active:i<stage,t:o.t})));
      H.pop(ctx,x+95,345,p,()=>{window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,265,190,160,i%2?C.blue:C.teal,window.EXPLAIN.parts.hot(i, H.hot(o,i)))));
        window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+95,315,s,o.t,23)));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,names[i]||'',x+95,382,o,{align:'center',max:174,p:1})));});
    } finally { window.EXPLAIN.parts.end(_partC797); } }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,1115,425,930,515,stage>=4&&allowed?'Merged':'Merge gated',null,allowed?C.tealLt:C.amber,'left')));
    window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[635,430],[635,560],[395,560],[395,445]],window.EXPLAIN.parts.progress(H.part(o,4,5)),{color:C.blueLt,dash:[7,8]})));
    window.EXPLAIN.parts.leaf(ctx, "revise", 'label', () => ((H.annotationEnabled(o, "revision-caption") ? H.text(ctx,'Revise',480,545,o,{align:'center',max:190}) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Review may request changes; checks may run in parallel.','Simplified host workflow; policies vary by repository.')));
  });
})();
