/* EXPLAIN.codeReview.draw(ctx,V,{p,t,labels,highlight:lineIndex,
     state:'comment'|'approved',file:'math.js',
     lines:[{kind:'context'|'remove'|'add',text}],
     comment:{line:2,text:'Use max',detail:'Keep 0 as floor.'}}).
   Up to six readable diff rows. line is a zero-based visible row index.
   Approval means this reviewer approved; it does not guarantee correctness. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.codeKit,C=window.FLAT.C;
  const lines=[{kind:'context',text:'function floorZero(x) {'},
    {kind:'remove',text:'  return Math.min(x, 0);'},
    {kind:'add',text:'  return Math.max(x, 0);'},
    {kind:'context',text:'}'}];
  H.register('codeReview',(ctx,o)=>{
    const rows=H.list(o.lines,lines,6),approved=o.state==='approved';
    const comment=o.comment&&typeof o.comment==='object'?o.comment:{line:2,text:'Use max',detail:'Keep 0 as floor.'};
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Code review','Diff + discussion + a reviewer decision')));
    window.EXPLAIN.parts.fragment(ctx, "file", 'card', null, () => (H.pop(ctx,430,360,window.EXPLAIN.parts.progress(H.part(o,0,5)),()=>window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,60,168,740,410,C.blue))))));
    window.EXPLAIN.parts.fragment(ctx, "file", 'card', null, () => (H.text(ctx,H.str(o.file,'math.js'),90,219,o,{color:C.blueLt,max:680})));
    rows.forEach((r,i)=>window.EXPLAIN.parts.link(ctx, 'row-'+(r.id==null?i+1:r.id), 'row', 'file', () => (H.pop(ctx,430,264+i*51,window.EXPLAIN.parts.progress(H.part(o,i,rows.length)),()=>{
      const col=r.kind==='remove'?C.coral:r.kind==='add'?C.tealLt:C.textDim;
      if(r.kind==='remove'||r.kind==='add'||window.EXPLAIN.parts.hot(i, H.hot(o,i))){ctx.fillStyle=window.FLAT.rgba(window.EXPLAIN.parts.hot(i, H.hot(o,i))?C.amber:col,.12);window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(78,237+i*51,704,47)));}
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,(r.kind==='remove'?'- ':r.kind==='add'?'+ ':'  ')+H.str(r.text),92,274+i*51,o,{color:col,max:680,p:1})));
    }))));
    const row=Math.max(0,Math.min(rows.length-1,Math.floor(H.num(comment.line,2))));
    if(rows.length)window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx,o,780,258+row*51,865,265,H.str(comment.text),H.str(comment.detail),approved?C.tealLt:C.amber)));
    window.EXPLAIN.parts.leaf(ctx, "badge", 'card', () => ((H.annotationEnabled(o, "review-status") ? H.badge(ctx,o,approved?'Approved':'Discuss',855,430,345,approved?'pass':'hold') : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,approved?'Thread resolved':'Comment open',860,550,o,{color:C.textDim,max:350})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'- removes a line; + adds a line; unmarked lines give context.','Example: for finite numbers, max(x, 0) sets a floor of zero.')));
  },{example:()=>JSON.parse(JSON.stringify(lines))});
})();
