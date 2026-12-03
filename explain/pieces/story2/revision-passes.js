/* EXPLAIN.revisionPasses.draw(ctx,V,{p,t,alpha,labels,highlight,active,progress,loop,passes,title,note}).
   passes: <=4 {id,label,scope}; active: pass id (default none); progress=0..1
   moves an inspection light across that pass (default mod(t/4,1)); loop=0..1
   draws a return arrow. This suggests a revisable workflow, not auto-editing.
   Reusable for any coarse-to-fine review sequence with concise scope labels. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.story2, C=F.C;
  const passes=[{id:'structure',label:'Structure',scope:'Causality, stakes, order'},
    {id:'scene',label:'Scene',scope:'Goal, conflict, change'},
    {id:'line',label:'Line',scope:'Clarity, rhythm, voice'},
    {id:'proofread',label:'Proofread',scope:'Typos and punctuation'}];
  function draw(ctx,V,options) {
    const o=H.state(options),items=H.list(o.passes,passes,4),loop=H.unit(o.loop),u=H.unit(o.progress,F.mod(o.t/4,1));
    if(!H.begin(ctx,V,o)) return;
    H.title(ctx,o,'Revision passes','A coarse-to-fine checklist you can revisit');
    if(items.length>1) {
      const last=164+(items.length-1)*116+48;
      window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[1188,last],[1232,last],[1232,152],[1175,152],[1175,181]],loop*o.p,{color:C.coral,width:3,head:9,smooth:false})));
    }
    items.forEach((item,i)=>{ return window.EXPLAIN.parts.part(ctx,String(item.id),'group',()=>{
      const y=164+i*116,p=window.EXPLAIN.parts.progress(H.part(o,i,items.length)),active=o.active===item.id,hot=Math.max(H.hot(o,item.id),+active);
      H.group(ctx,p,640,y+50,()=>{
        H.box(ctx,60,y,1150,98,C.navy,hot?C.coral:C.dusk);
        H.icon(ctx,'document',110,y+48,o.t+i,hot?C.coral:C.tealLt);
        H.nameCall(ctx,o,{x:149,y:y+50,lx:190,ly:y+56,text:H.str(item.label),width:280,p,color:hot?C.coral:C.amber});
        H.wrap(ctx,item.scope,510,y+57,652,1,{p,size:38});
        if(active) {
          H.line(ctx,[[510,y+83],[1162,y+83]],F.rgba(C.amber,0.2),3);
          H.energy(ctx,510+652*u,y+83,o.t,0.9);
        }
        if(i<items.length-1) window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[110,y+103],[110,y+111]],p,{color:C.tealLt,width:2,head:5})));
      });
    }); });
    H.footer(ctx,o,'A useful order, not a rule: return to earlier passes as needed.'); H.end(ctx);
  }
  EX.revisionPasses={draw,passes}; window.EXPLAIN.parts.attach(EX.revisionPasses,'revisionPasses'); EX.pieces.revisionPasses=EX.revisionPasses;
})();
