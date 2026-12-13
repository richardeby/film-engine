/* EXPLAIN.codeReview.draw(ctx,V,{p,t,labels,highlight:lineIndex,
     state:'comment'|'approved',file:'math.js',
     lines:[{kind:'context'|'remove'|'add',text}],
     comment:{line:2,text:'Use max',detail:'Keep 0 as floor.'}}).
   Up to six readable diff rows. line is a zero-based visible row index.
   Approval means this reviewer approved; it does not guarantee correctness. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, H=EXPLAIN.codeKit,C=FLAT.C;
  const lines=[{kind:'context',text:'function floorZero(x) {'},
    {kind:'remove',text:'  return Math.min(x, 0);'},
    {kind:'add',text:'  return Math.max(x, 0);'},
    {kind:'context',text:'}'}];
  K.register('codeReview',{example:()=>JSON.parse(JSON.stringify(lines)),draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const rows=H.list(o.lines,lines,6),approved=o.state==='approved';
    const comment=o.comment&&typeof o.comment==='object'?o.comment:{line:2,text:'Use max',detail:'Keep 0 as floor.'};
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Code review','Diff + discussion + a reviewer decision')));
    P.fragment(ctx, "file", 'card', null, () => (H.pop(ctx,430,360,K.progress(o.p,{n:5,spread:.48}),()=>P.leaf(ctx, "box", 'card', () => (H.box(ctx,60,168,740,410,C.blue))))));
    P.fragment(ctx, "file", 'card', null, () => (H.text(ctx,String(o.file??'math.js'),90,219,o,{color:C.blueLt,max:680})));
    rows.forEach((r,i)=>P.link(ctx, 'row-'+(r.id==null?i+1:r.id), 'row', 'file', () => (H.pop(ctx,430,264+i*51,K.progress(o.p,{i,n:rows.length,spread:.48}),()=>{
      const col=r.kind==='remove'?C.coral:r.kind==='add'?C.tealLt:C.textDim;
      if(r.kind==='remove'||r.kind==='add'||P.hot(i, H.hot(o,i))){ctx.fillStyle=FLAT.rgba(P.hot(i, H.hot(o,i))?C.amber:col,.12);P.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(78,237+i*51,704,47)));}
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,(r.kind==='remove'?'- ':r.kind==='add'?'+ ':'  ')+String(r.text??''),92,274+i*51,o,{color:col,max:680,p:1})));
    }))));
    const row=Math.max(0,Math.min(rows.length-1,Math.floor(K.number(comment.line,{fallback:2}))));
    if(rows.length)P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:780,y:258+row*51,lx:865,ly:265,text:String(comment.text??''),sub:String(comment.detail??''),color:approved?C.tealLt:C.amber,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "review-status") ? H.badge(ctx,o,approved?'Approved':'Discuss',855,430,345,approved?'pass':'hold') : undefined)));
    P.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,approved?'Thread resolved':'Comment open',860,550,o,{color:C.textDim,max:350})));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'- removes a line; + adds a line; unmarked lines give context.','Example: for finite numbers, max(x, 0) sets a floor of zero.')));
  
    });
  }});
})();
