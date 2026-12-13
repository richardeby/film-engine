/* EXPLAIN.dependencies.draw(ctx,V,{p,t,labels,highlight,risk:'legacy',
     nodes:[{id,label,x,y}],edges:[{from,to}],reason:'Unmaintained'}).
   Arrows mean 'depends on', not data flow or failure propagation. affected()
   walks reverse edges to identify dependents that may be exposed to risk.
   Risk is supplied by the author; no vulnerability scanner is implied.
   Up to seven nodes, 18 edges; invalid endpoints skipped; cycles are safe. */
(function(){
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, H=EXPLAIN.codeKit,C=FLAT.C;
  const nodes=[{id:'app',label:'App',x:180,y:350},{id:'ui',label:'UI',x:560,y:235},
    {id:'api',label:'API',x:560,y:465},{id:'legacy',label:'Legacy',x:1000,y:350}];
  const edges=[{from:'app',to:'ui'},{from:'app',to:'api'},{from:'ui',to:'legacy'},{from:'api',to:'legacy'}];
  function model(o={}){const ns=H.list(o.nodes,nodes,7).map(n=>({...n,x:K.number(n.x,{fallback:640}),y:K.number(n.y,{fallback:350})})),ids=new Set(ns.map(n=>n.id));
    return {nodes:ns,edges:H.list(o.edges,edges,18).filter(e=>ids.has(e.from)&&ids.has(e.to)&&e.from!==e.to)};}
  function affected(o={}){const m=model(o),risk=o.risk===undefined?'legacy':o.risk,set=new Set();
    if(m.nodes.some(n=>n.id===risk))set.add(risk);let changed=true;
    while(changed){changed=false;for(const e of m.edges)if(set.has(e.to)&&!set.has(e.from)){set.add(e.from);changed=true;}}
    return Array.from(set);
  }
  K.register('dependencies',{affected,model,draw(ctx,V,options){
    const o=K.state({...options,p:P.progress(options?.p)}); o.p=P.progress(o.p);
    return K.view(ctx,{view:{...V,s:K.number(V?.s,{fallback:1})},scaleMin:Number.MIN_VALUE,invalidScale:'skip',alpha:o.alpha,
      skip:!P.build(P.progress(o.p))||!o.alpha},()=>{
    const m=model(o),map=new Map(m.nodes.map(n=>[n.id,n])),risk=o.risk===undefined?'legacy':o.risk,exposed=new Set(affected(o));
    P.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Dependencies and risk','Arrows mean: depends on')));
    m.edges.forEach((e,i)=>{ const _partC1641 = P.begin(ctx, e.id==null?'depends-'+e.from+'-on-'+e.to:String(e.id), 'edge', undefined); try {const a=map.get(e.from),b=map.get(e.to),dx=b.x-a.x,dy=b.y-a.y;
      // Ray/rectangle intersection keeps arrow tips outside even diagonal nodes.
      const k=1/Math.max(Math.abs(dx)/104,Math.abs(dy)/54,1);
      P.leaf(ctx, "link", 'edge', () => (H.link(ctx,[[a.x+dx*k,a.y+dy*k],[b.x-dx*k,b.y-dy*k]],K.progress(o.p,{i,n:m.edges.length,spread:.48}),{color:exposed.has(e.to)?C.amber:C.blueLt})));
    } finally { P.end(_partC1641); } });
    m.nodes.forEach((n,i)=>P.part(ctx, String(n.id), 'node', () => (H.pop(ctx,n.x,n.y,K.progress(o.p,{i,n:m.nodes.length,spread:.48}),()=>{
      const bad=n.id===risk;P.leaf(ctx, "box", 'card', () => (H.box(ctx,n.x-100,n.y-50,200,100,bad?C.coral:C.teal,P.hot(n.id, H.hot(o,n.id)))));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx,n.label,n.x,n.y+12,o,{align:'center',max:180,p:1})));
      if(bad)P.leaf(ctx, "status", 'mark', () => (H.status(ctx,n.x+85,n.y-45,'fail',o.t,15)));
    }))));
    const r=map.get(risk);
    if(r)P.link(ctx, 'risk-note', 'label', String(r.id), () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:r.x,y:r.y+50,lx:r.x>=800?850:830,ly:520,text:String(o.reason??'Unmaintained'),sub:null,side:r.x>=800?'left':'right',color:C.coral,p:FLAT.seg(P.progress(o.p),.3,1),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Shared dependencies can expose several callers to the same risk.','Illustrative risk flag; a dependency is not proof of a failure.')));
  
    });
  }});
})();
