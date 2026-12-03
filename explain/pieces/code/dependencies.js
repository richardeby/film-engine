/* EXPLAIN.dependencies.draw(ctx,V,{p,t,labels,highlight,risk:'legacy',
     nodes:[{id,label,x,y}],edges:[{from,to}],reason:'Unmaintained'}).
   Arrows mean 'depends on', not data flow or failure propagation. affected()
   walks reverse edges to identify dependents that may be exposed to risk.
   Risk is supplied by the author; no vulnerability scanner is implied.
   Up to seven nodes, 18 edges; invalid endpoints skipped; cycles are safe. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.codeKit,C=window.FLAT.C;
  const nodes=[{id:'app',label:'App',x:180,y:350},{id:'ui',label:'UI',x:560,y:235},
    {id:'api',label:'API',x:560,y:465},{id:'legacy',label:'Legacy',x:1000,y:350}];
  const edges=[{from:'app',to:'ui'},{from:'app',to:'api'},{from:'ui',to:'legacy'},{from:'api',to:'legacy'}];
  function model(o={}){const ns=H.list(o.nodes,nodes,7).map(n=>({...n,x:H.num(n.x,640),y:H.num(n.y,350)})),ids=new Set(ns.map(n=>n.id));
    return {nodes:ns,edges:H.list(o.edges,edges,18).filter(e=>ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to)};}
  function affected(o={}){const m=model(o),risk=o.risk===undefined?'legacy':o.risk,set=new Set();
    if(m.nodes.some(n=>n.id===risk))set.add(risk);let changed=true;
    while(changed){changed=false;for(const e of m.edges)if(set.has(e.to)&&!set.has(e.from)){set.add(e.from);changed=true;}}
    return Array.from(set);
  }
  H.register('dependencies',(ctx,o)=>{
    const m=model(o),map=new Map(m.nodes.map(n=>[n.id,n])),risk=o.risk===undefined?'legacy':o.risk,exposed=new Set(affected(o));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Dependencies and risk','Arrows mean: depends on')));
    m.edges.forEach((e,i)=>{ const _partC1641 = window.EXPLAIN.parts.begin(ctx, e.id==null?'depends-'+e.from+'-on-'+e.to:String(e.id), 'edge', undefined); try {const a=map.get(e.from),b=map.get(e.to),dx=b.x-a.x,dy=b.y-a.y;
      // Ray/rectangle intersection keeps arrow tips outside even diagonal nodes.
      const k=1/Math.max(Math.abs(dx)/104,Math.abs(dy)/54,1);
      window.EXPLAIN.parts.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[a.x+dx*k,a.y+dy*k],[b.x-dx*k,b.y-dy*k]],window.EXPLAIN.parts.progress(H.part(o,i,m.edges.length)),{color:exposed.has(e.to)?C.amber:C.blueLt})));
    } finally { window.EXPLAIN.parts.end(_partC1641); } });
    m.nodes.forEach((n,i)=>window.EXPLAIN.parts.part(ctx, String(n.id), 'node', () => (H.pop(ctx,n.x,n.y,window.EXPLAIN.parts.progress(H.part(o,i,m.nodes.length)),()=>{
      const bad=n.id===risk;window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,n.x-100,n.y-50,200,100,bad?C.coral:C.teal,window.EXPLAIN.parts.hot(n.id, H.hot(o,n.id)))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,n.label,n.x,n.y+12,o,{align:'center',max:180,p:1})));
      if(bad)window.EXPLAIN.parts.leaf(ctx, "status", 'mark', () => (H.status(ctx,n.x+85,n.y-45,'fail',o.t,15)));
    }))));
    const r=map.get(risk);
    if(r)window.EXPLAIN.parts.link(ctx, 'risk-note', 'label', String(r.id), () => (H.call(ctx,o,r.x,r.y+50,r.x>=800?850:830,520,H.str(o.reason,'Unmaintained'),null,C.coral,r.x>=800?'left':'right')));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Shared dependencies can expose several callers to the same risk.','Illustrative risk flag; a dependency is not proof of a failure.')));
  },{affected,model});
})();
