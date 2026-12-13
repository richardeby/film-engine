/* EXPLAIN.intelLinks.draw(ctx,V,{p,t,labels,highlight,graph,path,title})
   graph: {nodes:[{id,x,y,icon,label}],edges:[{id,a,b,dashed,directed}]}.
   path: ordered node ids (default ['A','call','B','place']); highlights only existing edges.
   highlight: node/edge ids; pathProgress 0..1 (defaults 1). Fictional metadata, not proof of intent. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.intelHelpers,K=EX.kit;
  const graph={nodes:[
    {id:'A',x:170,y:330,icon:'person',label:'Person A'}, {id:'call',x:455,y:330,icon:'signal',label:'Call 01'},
    {id:'B',x:740,y:330,icon:'person',label:'Person B'}, {id:'place',x:1080,y:330,icon:'place',label:'Place X'},
    {id:'C',x:740,y:550,icon:'person',label:'Person C'},{id:'Y',x:1080,y:550,icon:'place',label:'Place Y'}
  ],edges:[{id:'ac',a:'A',b:'call'},{id:'cb',a:'call',b:'B'},{id:'bx',a:'B',b:'place'},
    {id:'bc',a:'B',b:'C',dashed:true},{id:'cy',a:'C',b:'Y'}]};
  H.register('intelLinks',(ctx,o)=>{
    const g=o.graph&&typeof o.graph==='object'?o.graph:graph;
    H.heading(ctx,o,'Analyst’s link chart','Fictional people, places and a recorded call');
    H.graph(ctx,o,g);
    const nodes=Array.isArray(g.nodes)?g.nodes:[],edges=Array.isArray(g.edges)?g.edges:[];
    const path=Array.isArray(o.path)?o.path.slice(0,24):['A','call','B','place'];
    const u=F.clamp(K.num(o.pathProgress,1)),byId=new Map(nodes.filter(n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)).map(n=>[n.id,n]));
    for(let i=1;i<path.length;i++){
      const a=byId.get(path[i-1]),b=byId.get(path[i]);
      if(!a||!b||!edges.some(e=>e&&((e.a===a.id&&e.b===b.id)||(!e.directed&&e.b===a.id&&e.a===b.id))))continue;
      const len=Math.hypot(b.x-a.x,b.y-a.y);if(len<75)continue;
      const pts=[[a.x+(b.x-a.x)/len*38,a.y+(b.y-a.y)/len*38],[b.x-(b.x-a.x)/len*38,b.y-(b.y-a.y)/len*38]];
      const p=F.clamp(u*(path.length-1)-(i-1))*o.p;
      if(p>0)window.EXPLAIN.parts.leaf(ctx,String("glowStroke"),'mark',()=> (F.glowStroke(ctx,F.sub(F.poly(pts),0,p),C.amber,4,0.7)));
      if(p>=1)window.EXPLAIN.parts.leaf(ctx,String("spark"),'mark',()=> (F.spark(ctx,F.poly(pts),F.mod(o.t*0.3-i*0.15,1),0.1,C.amber,2,0.55)));
    }
    H.call(ctx,o,'Selected path',590,330,457,217,o.p,'right',C.amber);
    if(o.labels)H.text(ctx,'Dashed = uncertain link',64,588,o.p,{color:C.textDim});
    H.note(ctx,o,'A link records an association; it does not establish motive or guilt.');
  },{graph});
})();
