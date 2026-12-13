/* EXPLAIN.algoDijkstra.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   start:'A',goal:'F'}). .make({start,goal}) returns graph, trace and path.
   Fixed undirected graph, nonnegative integer weights. Each settle and each
   relaxation is an event; ties alphabetical. Infinity remains numeric in make.
   Parts: graph > node-A > label, edge-A-B > weight; distances > row-A;
   status, detail, note. Final path shown only after goal is settled. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const nodes=['A','B','C','D','E','F'],edges=[['A','B',4],['A','C',1],['B','C',2],['B','D',1],['C','D',5],['C','E',8],['D','F',3],['E','F',1]];
    const start=o.start===undefined?'A':o.start,goal=o.goal===undefined?'F':o.goal;
    if(!nodes.includes(start)||!nodes.includes(goal))return {error:'Start and goal must be nodes A through F.'};
    const dist=Object.fromEntries(nodes.map(n=>[n,Infinity])),prev={},settled=[],trace=[];dist[start]=0;
    const snap=(action,detail,current=null,edge=null)=>trace.push({action,detail,current,edge,dist:{...dist},prev:{...prev},settled:settled.slice()});
    snap('Start at '+start,'0 at source; infinity means no route yet.');
    while(settled.length<nodes.length){
      const u=nodes.filter(n=>!settled.includes(n)).sort((a,b)=>dist[a]-dist[b]||a.localeCompare(b))[0];
      if(!Number.isFinite(dist[u]))break;
      settled.push(u);snap('Settle '+u+' at distance '+dist[u],'Smallest unsettled distance becomes final.',u);
      const links=edges.filter(e=>e[0]===u||e[1]===u).map(e=>({v:e[0]===u?e[1]:e[0],w:e[2],id:e[0]+'-'+e[1]})).sort((a,b)=>a.v.localeCompare(b.v));
      for(const {v,w,id} of links)if(!settled.includes(v)){
        const old=dist[v],candidate=dist[u]+w,better=candidate<old;
        if(better){dist[v]=candidate;prev[v]=u;}
        snap('Relax '+u+' → '+v,dist[u]+' + '+w+' = '+candidate+(better?' improves ':' does not improve ')+(Number.isFinite(old)?old:'∞'),u,id);
      }
    }
    const path=[];if(Number.isFinite(dist[goal])){for(let u=goal;u!==undefined;u=prev[u])path.push(u);path.reverse();}
    snap('Shortest route to '+goal+': '+dist[goal],path.join(' → '));
    return {nodes,edges,start,goal,trace,path,dist,prev};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,"Dijkstra's shortest path",'Nonnegative weights; edge lengths do not encode cost.');
      const pos={A:[110,350],B:[320,215],C:[320,485],D:[560,215],E:[560,485],F:[745,350]};
      const done=s.settled.includes(m.goal),pathEdges=done?m.path.slice(1).map((v,i)=>[m.path[i],v]):[];
      K.scope(ctx,{id:'graph'},()=>{
        m.edges.forEach(([a,b,w])=>H.edge(ctx,o,'edge-'+a+'-'+b,pos[a],pos[b],{label:w,active:s.edge===a+'-'+b,color:pathEdges.some(e=>e.includes(a)&&e.includes(b))?C.amber:C.blueLt}));
        m.nodes.forEach(n=>H.node(ctx,o,'node-'+n,...pos[n],n,s.settled.includes(n)?C.teal:C.tealDk,s.current===n));
      });
      K.scope(ctx,{id:'distances'},()=>{
        H.text(ctx,o,'heading','Distance / via',865,180);
        m.nodes.forEach((n,i)=>H.card(ctx,o,'row-'+n,1030,231+i*58,330,50,[n+'   '+(Number.isFinite(s.dist[n])?s.dist[n]:'∞')+'   / '+(s.prev[n]||'—')],s.settled.includes(n)?C.tealDk:C.navy,s.current===n));
      });
      H.annotation(ctx,o,'status',s.action,48,594,{color:C.amberCore});(H.annotationEnabled(o, "relaxation-detail") ? H.text(ctx,o,'detail',s.detail,48,638) : undefined);
      H.note(ctx,o,'Teal nodes: settled. Amber edges: final route to the goal.');
    });
  }
  K.register('algoDijkstra',{make,draw});
})();
