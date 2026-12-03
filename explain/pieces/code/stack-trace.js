/* EXPLAIN.stackTrace.draw(ctx,V,{p,t,labels,highlight,selected:0..2,
     frames:[{name,file,line,source:[{line,text}]}],error:'Error: count'}).
   Stack is ordered throw site first, then callers. Selected row maps to its
   file and exact numbered source line. Up to three stack frames / six code rows.
   Illustrative synchronous JavaScript exception; no source-map/async support. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.codeKit,C=window.FLAT.C;
  const frames=[
    {name:'parseCount',file:'parse.js',line:8,source:[{line:5,text:'function parseCount(raw) {'},{line:6,text:'  const n = Number(raw);'},{line:7,text:'  if (!Number.isFinite(n))'},{line:8,text:"    throw Error('count');"},{line:9,text:'  return n;'},{line:10,text:'}'}]},
    {name:'checkout',file:'cart.js',line:21,source:[{line:20,text:'function checkout(raw) {'},{line:21,text:'  return parseCount(raw);'},{line:22,text:'}'}]},
    {name:'handle',file:'app.js',line:5,source:[{line:4,text:'function handle(raw) {'},{line:5,text:'  return checkout(raw);'},{line:6,text:'}'}]}];
  H.register('stackTrace',(ctx,o)=>{
    const data=H.list(o.frames,frames,3),index=Math.max(0,Math.min(data.length-1,Math.floor(H.num(o.selected,0)))),row=data[index];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Stack trace to code',H.str(o.error,'Error: count')+'  |  throw site, then callers')));
    data.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, 'frame-'+(r.id==null?r.name:r.id), 'card', () => (H.pop(ctx,290,264+i*112,window.EXPLAIN.parts.progress(H.part(o,i,3)),()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,60,200+i*112,470,100,i===0?C.coral:C.blue,i===index||window.EXPLAIN.parts.hot(i, H.hot(o,i)))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,r.name,85,244+i*112,o,{max:420,p:1})));window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,H.str(r.file)+':'+H.str(r.line),85,284+i*112,o,{max:420,p:1,color:C.textDim})));
    }))));
    if(row){
      window.EXPLAIN.parts.fragment(ctx, "source", 'card', null, () => (H.pop(ctx,920,384,window.EXPLAIN.parts.progress(H.part(o,1,3)),()=>window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,620,172,600,408,C.blue))))));
      window.EXPLAIN.parts.fragment(ctx, "source", 'card', null, () => (H.text(ctx,row.file,645,219,o,{max:540,color:C.blueLt})));
      const src=H.list(row.source,[],6),lineIndex=src.findIndex(r=>r.line===row.line);
      src.forEach((r,i)=>window.EXPLAIN.parts.link(ctx, 'line-'+r.line, 'row', 'source', () => (H.pop(ctx,920,264+i*53,window.EXPLAIN.parts.progress(H.part(o,i,src.length)),()=>{
        if(i===lineIndex){ctx.fillStyle=window.FLAT.rgba(C.amber,.16);window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(635,239+i*53,570,49)));}
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,r.line,645,275+i*53,o,{max:54,p:1,color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,r.text,708,275+i*53,o,{max:490,p:1})));
      }))));
      if(lineIndex>=0)window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[540,250+index*112],[582,250+index*112],[582,264+lineIndex*53],[610,264+lineIndex*53]],window.EXPLAIN.parts.progress(H.part(o,2,3)),{color:C.amber,active:true,t:o.t})));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'The selected stack frame points to its own file and line.','Synchronous example; a throw site is not always the root cause.')));
  },{example:()=>JSON.parse(JSON.stringify(frames))});
})();
