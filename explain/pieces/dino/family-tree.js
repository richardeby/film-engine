/* EXPLAIN.dinoTree.draw(ctx,V,{view:'tree'|'birds',p,t,alpha,labels,highlight})
   highlight: ornithischia, saurischia, sauropodomorpha, theropoda, birds.
   drawTree(ctx,nodes,edges,o) accepts positioned {id,x,y,label} nodes and
   [parentId,childId] edges. Cladogram only; no dates, rates or ancestor portraits.
   Birds nest inside Theropoda. Traditional basal split is explicitly qualified. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  const nodes=[
    {id:'dinosauria',x:110,y:340,label:'Dinosauria'},
    {id:'ornithischia',x:360,y:230,label:'Ornithischia'},
    {id:'saurischia',x:360,y:460,label:'Saurischia'},
    {id:'sauropodomorpha',x:760,y:360,label:'Sauropodomorpha'},
    {id:'theropoda',x:760,y:520,label:'Theropoda'},
    {id:'birds',x:1110,y:520,label:'Birds'}
  ];
  const edges=[['dinosauria','ornithischia'],['dinosauria','saurischia'],['saurischia','sauropodomorpha'],['saurischia','theropoda'],['theropoda','birds']];
  function drawTree(ctx,ns,es,o={}){
    if(!Array.isArray(ns)||!Array.isArray(es))return;
    const map=Object.fromEntries(ns.map(n=>[n.id,n]));
    es.forEach((edge,i)=>{ return window.EXPLAIN.parts.part(ctx, edge[0] + '-to-' + edge[1], 'edge', () => {
      const a=map[edge[0]],b=map[edge[1]];if(!a||!b)return;
      const q=F.ease.out(window.EXPLAIN.parts.progress(F.stagger(H.progress(o),i,es.length,0.45)));
      if(!q)return;
      const points=[[a.x,a.y],[(a.x+b.x)/2,a.y],[(a.x+b.x)/2,b.y],[b.x,b.y]];
      const path=F.poly(points),part=F.sub(path,0,q);
      window.EXPLAIN.parts.leaf(ctx, b.id, 'edge', () => (H.line(ctx,part,H.hi(o,b.id)?C.coral:C.tealLt,5)));
    }); });
    ns.forEach((n,i)=>window.EXPLAIN.parts.part(ctx, n.id, 'node', () => (H.pop(ctx,n.x,n.y,window.EXPLAIN.parts.progress(F.stagger(H.progress(o),i,ns.length,0.45)),()=>{
      window.EXPLAIN.parts.leaf(ctx, n.id, 'mark', () => (H.ellipse(ctx,0,0,10,10,H.hi(o,n.id)?C.coral:C.teal)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,0,4,4,C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.label(ctx,n.label,0,-24,1,{align:n.id==='dinosauria'?'left':'center'})));
    }))));
  }
  function bird(ctx,x,y,s,t=0){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    for(const x0 of [-8,18])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x0,-8],['Q',x0+1,3,x0+3,16],['Q',x0+10,14,x0+17,16]],C.blueLt,3.5)));
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',-34,-40],['Q',-61,-52,-83,-60],['Q',-74,-43,-66,-25],['Q',-49,-22,-31,-19],['Z']],H.gradient(ctx,C.blue,-60,-20))));
    const body=[['M',-47,-37],['C',-46,-67,8,-76,22,-65],['C',13,-89,36,-98,51,-84],['Q',65,-69,52,-55],['C',60,-32,36,-10,6,-5],['C',-17,0,-47,-11,-47,-37],['Z']];
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,body,H.gradient(ctx,C.teal,-92,0))));
    ctx.save();H.path(ctx,body);ctx.clip();window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,14,-13,38,18,F.rgba(C.blueLt,0.35))));ctx.save();ctx.translate(0,2);window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,body,F.rgba(C.tealLt,0.55),3)));ctx.restore();ctx.restore();
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',53,-75],['Q',69,-71,83,-64],['Q',65,-60,53,-61],['Z']],H.gradient(ctx,C.blueLt,-75,-60))));
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',-32,-45],['C',-18,-62,7,-59,22,-43],['C',8,-26,-15,-21,-37,-22],['Q',-29,-32,-32,-45],['Z']],H.gradient(ctx,C.blue,-60,-20))));
    for(let i=0;i<5;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',-20+i*8,-44],['Q',-20+i*8,-34,-32+i*9,-25]],F.rgba(C.tealLt,0.65),1.7)));
    window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,44,-74,3.5,t)));
    ctx.restore();
  }
  function draw(ctx,V,o={}){
    const clock=H.progress(o)*16;
    o={...o,p:1,t:16};
    if(!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o);
    if(o.view!=='birds'){
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'The dinosaur family tree','Selected branches · simplified traditional arrangement',o)));
      drawTree(ctx,nodes,edges,o);
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-e-g-triceratops-stegosaurus", 'label', () => (H.label(ctx,'e.g. Triceratops, Stegosaurus',360,282,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-e-g-brachiosaurus", 'label', () => (H.label(ctx,'e.g. Brachiosaurus',760,410,p,{align:'center',color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-includes-birds", 'label', () => (H.label(ctx,'includes birds',760,575,p,{color:C.tealLt})));
        window.EXPLAIN.parts.leaf(ctx, "label-early-dinosaur-relationships-remain-debated", 'label', () => (H.label(ctx,'Early dinosaur relationships remain debated.',60,682,p,{color:C.textDim})));
      }
      window.EXPLAIN.parts.link(ctx, "portrait", 'region', "birds", () => (H.pop(ctx,1110,420,window.EXPLAIN.parts.progress(F.stagger(p,5,6)),()=>bird(ctx,0,0,0.7,t))));
    }else{
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Birds are living dinosaurs','Birds are one surviving branch of theropod dinosaurs.',o)));
      const ns=[{id:'theropoda',x:160,y:350,label:'Theropoda'},{id:'other',x:490,y:235,label:'Other theropods'},{id:'paraves',x:490,y:475,label:'Paraves'},{id:'raptors',x:930,y:360,label:'Dromaeosaurids'},{id:'birds',x:930,y:550,label:'Bird lineage'}];
      drawTree(ctx,ns,[['theropoda','other'],['theropoda','paraves'],['paraves','raptors'],['paraves','birds']],o);
      window.EXPLAIN.parts.link(ctx, "portrait", 'region', "raptors", () => (H.pop(ctx,1020,272,window.EXPLAIN.parts.progress(F.stagger(p,3,5)),()=>E.dinosaur.draw(ctx,{ox:-150,oy:0,s:0.25},{species:'velociraptor',t,labels:false}))));
      window.EXPLAIN.parts.link(ctx, "portrait", 'region', "birds", () => (H.pop(ctx,1100,480,window.EXPLAIN.parts.progress(F.stagger(p,4,5)),()=>bird(ctx,0,0,0.75,t))));
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-e-g-velociraptor", 'label', () => (H.label(ctx,'e.g. Velociraptor',930,411,p,{align:'center',color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-shared-ancestry-not-descent-from-velociraptor", 'label', () => (H.label(ctx,'Shared ancestry—not descent from Velociraptor.',60,636,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-branch-lengths-do-not-measure-time-many-groups-omitted", 'label', () => (H.label(ctx,'Branch lengths do not measure time; many groups omitted.',60,685,p,{color:C.textDim})));
      }
    }
    // Trace ancestry through existing junctions, never through the raptor portrait.
    const lineage=o.view==='birds'?[
      {start:1.4,end:6.2,path:[[160,350],[325,350],[325,475],[490,475]],target:[490,475]},
      {start:7.2,end:12.8,path:[[490,475],[710,475],[710,550],[930,550]],target:[930,550]}
    ]:[
      {start:1.4,end:4.6,path:[[110,340],[235,340],[235,460],[360,460]],target:[360,460]},
      {start:5.4,end:8.6,path:[[360,460],[560,460],[560,520],[760,520]],target:[760,520]},
      {start:9.4,end:12.8,path:[[760,520],[935,520],[1110,520]],target:[1110,520]}
    ];
    lineage.forEach(j=>{
      E.motion.mover(ctx,clock,{start:j.start,end:j.end,path:j.path});
      E.motion.arrival(ctx,F.seg(clock,j.end,j.end+.8),{x:j.target[0],y:j.target[1],r:21});
    });
    ctx.restore();
  }
  K.register('dinoTree',{draw,drawTree,bird,nodes,edges});
window.EXPLAIN.parts.attach(window.EXPLAIN.dinoTree, 'dinoTree', 3, ['drawTree']);
})();
