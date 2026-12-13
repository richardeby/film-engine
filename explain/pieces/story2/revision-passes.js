/* EXPLAIN.revisionPasses.draw(ctx,V,{p,t,alpha,labels,highlight,active,progress,loop,passes,title,note}).
   passes: <=4 {id,label,scope}; active: pass id (default none); progress=0..1
   moves an inspection light across that pass (default mod(t/4,1)); loop=0..1
   draws a return arrow. This suggests a revisable workflow, not auto-editing.
   Reusable for any coarse-to-fine review sequence with concise scope labels. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const passes=[{id:'structure',label:'Structure',scope:'Causality, stakes, order'},
    {id:'scene',label:'Scene',scope:'Goal, conflict, change'},
    {id:'line',label:'Line',scope:'Clarity, rhythm, voice'},
    {id:'proofread',label:'Proofread',scope:'Typos and punctuation'}];
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}),items=H.list(o.passes,passes,4),loop=K.number(o.loop,{min:0,max:1}),u=K.number(o.progress,{fallback:F.mod(o.t/4,1),min:0,max:1});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    H.title(ctx,o,'Revision passes','A coarse-to-fine checklist you can revisit');
    if(items.length>1) {
      const last=164+(items.length-1)*116+48;
      R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[1188,last],[1232,last],[1232,152],[1175,152],[1175,181]],loop*o.p,{color:C.coral,width:3,head:9,smooth:false})));
    }
    items.forEach((item,i)=>{ return R.part(ctx,String(item.id),'group',()=>{
      const y=164+i*116,p=R.progress(K.progress(o.p,{i,n:items.length,spread:.48})),active=o.active===item.id,hot=Math.max(K.hot(o.highlight,{id:item.id}),+active);
      H.group(ctx,p,640,y+50,()=>{
        K.box(ctx,{x:60,y,w:1150,h:98,fill:C.navy,stroke:hot?C.coral:C.dusk,radius:22,isolate:false,part:H.boxPart});
        H.icon(ctx,'document',110,y+48,o.t+i,hot?C.coral:C.tealLt);
        H.nameCall(ctx,o,{x:149,y:y+50,lx:190,ly:y+56,text:H.str(item.label),width:280,p,color:hot?C.coral:C.amber});
        H.wrap(ctx,item.scope,510,y+57,652,1,{p,size:38});
        if(active) {
          K.path(ctx,{points:[[510,y+83],[1162,y+83]],stroke:F.rgba(C.amber,0.2),dash:[],part:H.linePart});
          H.energy(ctx,510+652*u,y+83,o.t,0.9);
        }
        if(i<items.length-1) R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,[[110,y+103],[110,y+111]],p,{color:C.tealLt,width:2,head:5})));
      });
    }); });
    H.footer(ctx,o,'A useful order, not a rule: return to earlier passes as needed.'); });
  }
  K.register('revisionPasses',{draw,passes});
})();
