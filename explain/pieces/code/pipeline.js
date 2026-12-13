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
    const o=K.state({...options,p:P.progress(options?.p)}),clock=16*o.p; o.p=1; o.t=16;
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const s=state(o),names=Array.isArray(o.steps)?o.steps:['Commit','Build','Test','Deploy'];
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'CI / CD pipeline','A gated continuous-delivery example')));
    for(let i=0;i<4;i++){ const _partC1290 = P.begin(ctx, ['commit','build','test','deploy'][i], 'card', undefined); try {
      const x=60+i*310,p=K.progress(o.p,{i,n:4,spread:.48});
      if(i<3)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x+230,330],[x+288,330]],p,{active:s.statuses[i]==='pass'&&(i<2||s.released),t:o.t})));
      H.pop(ctx,x+115,330,p,()=>{P.leaf(ctx, "box", 'card', () => (H.box(ctx,x,240,230,180,i%2?C.blue:C.teal,P.hot(i, H.hot(o,i)))));
        P.leaf(ctx, "status", 'mark', () => {
          const q=F.smooth(F.seg(clock,[2.5,5.5,9.3,13.6][i],[3.2,6.2,10,14.3][i]));
          if(q===1)H.status(ctx,x+115,297,s.statuses[i],o.t,24);
          else {
            // not yet in EXPLAIN.kit: clip a full-size status into its existing slot.
            ctx.save();ctx.beginPath();ctx.rect(x+85+60*q,265,60*(1-q),64);ctx.clip();H.status(ctx,x+115,297,'waiting',0,24);ctx.restore();
            ctx.save();ctx.beginPath();ctx.rect(x+85,265,60*q,64);ctx.clip();H.status(ctx,x+115,297,s.statuses[i],0,24);ctx.restore();
          }
        });P.leaf(ctx, "caption", 'label', () => (H.text(ctx,names[i]||'',x+115,373,o,{align:'center',max:210,p:1})));});
    } finally { P.end(_partC1290); } }
    [[640,s.buildGate],[950,s.releaseGate]].forEach(([x,status],i)=>P.part(ctx, i?'release-gate':'build-gate', 'node', () => (H.pop(ctx,x,330,K.progress(o.p,{i:i+2,n:4,spread:.48}),()=>{
      P.leaf(ctx, "points", 'mark', () => (H.points(ctx,[[x,302],[x+23,330],[x,358],[x-23,330]],C.ink,1)));P.leaf(ctx, "status", 'mark', () => {
        const q=F.smooth(F.seg(clock,i?12.5:7.3,i?13.1:7.9));
        if(q===1||status==='hold')H.status(ctx,x,330,status,o.t,17);
        else {
          // not yet in EXPLAIN.kit: clip the gate decision after the check arrives.
          ctx.save();ctx.beginPath();ctx.rect(x-22+44*q,308,44*(1-q),44);ctx.clip();H.status(ctx,x,330,'hold',0,17);ctx.restore();
          ctx.save();ctx.beginPath();ctx.rect(x-22,308,44*q,44);ctx.clip();H.status(ctx,x,330,status,0,17);ctx.restore();
        }
      });
    }))));
    P.link(ctx, 'caption', 'label', 'build-gate', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:640,y:358,lx:600,ly:510,text:'Build gate',sub:null,side:'left',color:H.statusColor(s.buildGate),p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    P.link(ctx, 'caption', 'label', 'release-gate', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:950,y:358,lx:930,ly:510,text:'Release gate',sub:null,side:'left',color:H.statusColor(s.releaseGate),p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false,role:'name'}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,s.released?'Checks passed + approval given: deployment allowed.':'A failed check or missing approval blocks release.',
      'Simplified: delivery keeps releases ready; deployment releases them.')));
    const beats=[{start:1.2,end:2.5,path:[[105,297],[175,297]],target:{x:175,y:297,r:32}},
      {start:3.2,end:5.5,path:[[175,297],[260,330],[330,330],[400,330],[485,297]],target:{x:485,y:297,r:32}},
      {start:6.2,end:7.3,path:[[485,297],[570,330],[640,330]],target:{x:640,y:330,r:26}},
      {start:7.9,end:9.3,path:[[640,330],[710,330],[795,297]],target:{x:795,y:297,r:32}},
      {start:10,end:12.5,path:[[795,297],[880,330],[950,330]],target:{x:950,y:330,r:26}}];
    for(let i=0;i<beats.length;i++){
      if((i>2&&s.buildGate!=='pass')||(i>3&&s.statuses[2]!=='pass'))continue;
      const b=beats[i];EXPLAIN.motion.mover(ctx,clock,{start:b.start,end:b.end,path:b.path});
      EXPLAIN.motion.mover(ctx,clock,{start:b.end,end:b.end+.6,point:b.path.at(-1),echoes:0});
      EXPLAIN.motion.arrival(ctx,F.seg(clock,b.end,b.end+.6),b.target);
    }
    if(s.released)EXPLAIN.motion.mover(ctx,clock,{start:13.1,end:13.6,path:[[950,330],[1020,330],[1105,297]]});
  
    });
  }});
})();
