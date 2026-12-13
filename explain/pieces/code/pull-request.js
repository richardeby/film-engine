/* EXPLAIN.pullRequest.draw(ctx,V,{p,t,labels,highlight,stage:0..4,
     checks:'pass'|'fail'|'hold',approved:boolean,
     steps:['Branch','Open PR','Review','Checks','Merge']}).
   Example gated workflow, not a Git primitive. Merge remains blocked until
   checks pass AND approval is given. stage is completed progress; no real PR. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, H=EXPLAIN.codeKit,C=FLAT.C;
  K.register('pullRequest',{...{},draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const stage=Math.max(0,Math.min(4,K.number(o.stage,{fallback:2}))),checks=o.checks||'hold';
    const allowed=checks==='pass'&&o.approved===true;
    const names=Array.isArray(o.steps)?o.steps:['Branch','Open PR','Review','Checks','Merge'];
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Pull request flow','Example policy: passing checks + approval')));
    for(let i=0;i<5;i++){ const _partC797 = P.begin(ctx, ['branch','open-pr','review','checks','merge'][i], 'card', undefined); try {
      const x=60+i*240,p=K.progress(o.p,{i,n:5,spread:.48});
      let s=i<stage?'pass':i===stage?'running':'waiting';
      if(i===2&&stage>=2)s=o.approved?'pass':'hold';
      if(i===3&&stage>=3)s=checks;
      if(i===4)s=stage>=4&&allowed?'pass':'hold';
      if(i<4)P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[x+190,345],[x+222,345]],p,{active:i<stage,t:o.t})));
      H.pop(ctx,x+95,345,p,()=>{P.leaf(ctx, "box", 'card', () => (H.box(ctx,x,265,190,160,i%2?C.blue:C.teal,P.hot(i, H.hot(o,i)))));
        P.leaf(ctx, "status", 'mark', () => (H.status(ctx,x+95,315,s,o.t,23)));P.leaf(ctx, "caption", 'label', () => (H.text(ctx,names[i]||'',x+95,382,o,{align:'center',max:174,p:1})));});
    } finally { P.end(_partC797); } }
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:1115,y:425,lx:930,ly:515,text:stage>=4&&allowed?'Merged':'Merge gated',sub:null,side:'left',color:allowed?C.tealLt:C.amber,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[635,430],[635,560],[395,560],[395,445]],K.progress(o.p,{i:4,n:5,spread:.48}),{color:C.blueLt,dash:[7,8]})));
    P.leaf(ctx, "revise", 'label', () => ((H.annotationEnabled(o, "revision-caption") ? H.text(ctx,'Revise',480,545,o,{align:'center',max:190}) : undefined)));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Review may request changes; checks may run in parallel.','Simplified host workflow; policies vary by repository.')));
  
    });
  }});
})();
