/* EXPLAIN.pipeline.draw(ctx,V,{p,t,labels,highlight,progress:0..4,
     build:'pass'|'fail',tests:'pass'|'fail',approval:'pass'|'hold',
     steps:['Commit','Build','Test','Deploy']}). Gates derive from statuses.
   No deploy success can be drawn with a failed build/test or held approval.
   This is an illustrative continuous-delivery pipeline with manual approval. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.codeKit,C=F.C;
  function state(o){
    const p=Math.max(0,Math.min(4,K.number(o.progress,{fallback:3})));
    const b=o.build==='fail'?'fail':'pass',test=o.tests==='fail'?'fail':'pass';
    const statuses=[p>=1?'pass':'running',p>=2?b:p>=1?'running':'waiting','waiting','waiting'];
    if(p>=2&&b==='pass')statuses[2]=p>=3?test:'running';
    const ready=p>=3&&b==='pass'&&test==='pass';
    const released=ready&&o.approval==='pass';
    if(released)statuses[3]=p>=4?'pass':'running';
    return {statuses,buildGate:p>=2?b:'hold',releaseGate:!ready?(statuses.includes('fail')?'fail':'hold'):released?'pass':'hold',released};
  }
  K.register('pipeline',{state,draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const s=state(o),names=Array.isArray(o.steps)?o.steps:['Commit','Build','Test','Deploy'];
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'CI / CD pipeline','A gated continuous-delivery example')));
    for(let i=0;i<4;i++){ const _partC1290 = P.begin(ctx, ['commit','build','test','deploy'][i], 'card', undefined); try {
      const x=60+i*310,p=K.progress(o.p,{i,n:4,spread:.48});
      if(i<3)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x+230,330],[x+288,330]],p,{active:s.statuses[i]==='pass'&&(i<2||s.released),t:o.t})));
      H.pop(ctx,x+115,330,p,()=>{P.leaf(ctx, "box", 'card', () => (H.box(ctx,x,240,230,180,i%2?C.blue:C.teal,P.hot(i, H.hot(o,i)))));
        P.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+115,297,s.statuses[i],o.t,24)));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,names[i]||'',x+115,373,o,{align:'center',max:210,p:1})));});
    } finally { P.end(_partC1290); } }
    [[640,s.buildGate],[950,s.releaseGate]].forEach(([x,status],i)=>P.part(ctx, i?'release-gate':'build-gate', 'node', () => (H.pop(ctx,x,330,K.progress(o.p,{i:i+2,n:4,spread:.48}),()=>{
      P.leaf(ctx, "points", 'mark', () => (H.points(ctx,[[x,302],[x+23,330],[x,358],[x-23,330]],C.ink,1)));P.leaf(ctx, "status", 'mark', () => (H.status(ctx,x,330,status,o.t,17)));
    }))));
    P.link(ctx, 'caption', 'label', 'build-gate', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:358,lx:600,ly:510,text:'Build gate',sub:null,side:'left',color:H.statusColor(s.buildGate),p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    P.link(ctx, 'caption', 'label', 'release-gate', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:950,y:358,lx:930,ly:510,text:'Release gate',sub:null,side:'left',color:H.statusColor(s.releaseGate),p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,s.released?'Checks passed + approval given: deployment allowed.':'A failed check or missing approval blocks release.',
      'Simplified: delivery keeps releases ready; deployment releases them.')));
  
    });
  }});
})();
