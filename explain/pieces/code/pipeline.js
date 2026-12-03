/* EXPLAIN.pipeline.draw(ctx,V,{p,t,labels,highlight,progress:0..4,
     build:'pass'|'fail',tests:'pass'|'fail',approval:'pass'|'hold',
     steps:['Commit','Build','Test','Deploy']}). Gates derive from statuses.
   No deploy success can be drawn with a failed build/test or held approval.
   This is an illustrative continuous-delivery pipeline with manual approval. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.codeKit,C=F.C;
  function state(o){
    const p=Math.max(0,Math.min(4,H.num(o.progress,3)));
    const b=o.build==='fail'?'fail':'pass',test=o.tests==='fail'?'fail':'pass';
    const statuses=[p>=1?'pass':'running',p>=2?b:p>=1?'running':'waiting','waiting','waiting'];
    if(p>=2&&b==='pass')statuses[2]=p>=3?test:'running';
    const ready=p>=3&&b==='pass'&&test==='pass';
    const released=ready&&o.approval==='pass';
    if(released)statuses[3]=p>=4?'pass':'running';
    return {statuses,buildGate:p>=2?b:'hold',releaseGate:!ready?(statuses.includes('fail')?'fail':'hold'):released?'pass':'hold',released};
  }
  H.register('pipeline',(ctx,o)=>{
    const s=state(o),names=Array.isArray(o.steps)?o.steps:['Commit','Build','Test','Deploy'];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'CI / CD pipeline','A gated continuous-delivery example')));
    for(let i=0;i<4;i++){ const _partC1290 = window.EXPLAIN.parts.begin(ctx, ['commit','build','test','deploy'][i], 'card', undefined); try {
      const x=60+i*310,p=window.EXPLAIN.parts.progress(H.part(o,i,4));
      if(i<3)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x+230,330],[x+288,330]],p,{active:s.statuses[i]==='pass'&&(i<2||s.released),t:o.t})));
      H.pop(ctx,x+115,330,p,()=>{window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,240,230,180,i%2?C.blue:C.teal,window.EXPLAIN.parts.hot(i, H.hot(o,i)))));
        window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+115,297,s.statuses[i],o.t,24)));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,names[i]||'',x+115,373,o,{align:'center',max:210,p:1})));});
    } finally { window.EXPLAIN.parts.end(_partC1290); } }
    [[640,s.buildGate],[950,s.releaseGate]].forEach(([x,status],i)=>window.EXPLAIN.parts.part(ctx, i?'release-gate':'build-gate', 'node', () => (H.pop(ctx,x,330,window.EXPLAIN.parts.progress(H.part(o,i+2,4)),()=>{
      window.EXPLAIN.parts.leaf(ctx, "points", 'mark', () => (H.points(ctx,[[x,302],[x+23,330],[x,358],[x-23,330]],C.ink,1)));window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,x,330,status,o.t,17)));
    }))));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'build-gate', () => (H.nameCall(ctx,o,640,358,600,510,'Build gate',null,H.statusColor(s.buildGate),'left')));
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'release-gate', () => (H.nameCall(ctx,o,950,358,930,510,'Release gate',null,H.statusColor(s.releaseGate),'left')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,s.released?'Checks passed + approval given: deployment allowed.':'A failed check or missing approval blocks release.',
      'Simplified: delivery keeps releases ready; deployment releases them.')));
  },{state});
})();
