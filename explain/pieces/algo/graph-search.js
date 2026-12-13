/* EXPLAIN.algoGraphSearch.draw(ctx,V,{p,t,step,labels,alpha,highlight,start:'A'}).
   .make({start}) -> {nodes,edges,bfs,dfs}; immutable snapshots, fixed connected
   undirected graph A..F. Alphabetical neighbours; BFS marks on enqueue;
   recursive DFS records entry and return. Step is event index, NOT runtime.
   Parts: bfs/dfs > edge-A-B, node-A > label, frontier > slot-0, order, action. */
(function () {
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}) {
    const nodes=['A','B','C','D','E','F'],edges=[['A','B'],['A','C'],['B','D'],['B','E'],['C','E'],['D','F'],['E','F']];
    const start=o.start===undefined?'A':o.start;
    if(!nodes.includes(start))return {error:'Start must be a node A through F.'};
    const adj=u=>edges.flatMap(([a,b])=>a===u?[b]:b===u?[a]:[]).sort();
    const bfs=[],dfs=[]; let seen=new Set([start]),order=[],frontier=[start],tree=[];
    const record=(out,current,action)=>out.push({current,action,seen:[...seen],order:order.slice(),frontier:frontier.slice(),tree:tree.map(e=>e.slice())});
    record(bfs,null,'Queue starts with '+start);
    while(frontier.length){const u=frontier.shift();order.push(u);for(const v of adj(u))if(!seen.has(v)){seen.add(v);frontier.push(v);tree.push([u,v]);}record(bfs,u,'Expand '+u+'; enqueue new neighbours');}
    record(bfs,null,'Traversal complete');
    seen=new Set();order=[];frontier=[];tree=[];record(dfs,null,'Call stack starts empty');
    function visit(u){seen.add(u);order.push(u);frontier.push(u);record(dfs,u,'Enter '+u);for(const v of adj(u))if(!seen.has(v)){tree.push([u,v]);visit(v);}frontier.pop();record(dfs,u,'Return from '+u);}
    visit(start);record(dfs,null,'Traversal complete');
    return {nodes,edges,bfs,dfs};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}
      H.title(ctx,o,'Breadth-first and depth-first search','Same undirected graph; neighbours visited alphabetically.');
      ['bfs','dfs'].forEach((kind,k)=>K.scope(ctx,{id:kind},()=>{
        const x=k*620,s=H.sample(m[kind],o).state;
        H.text(ctx,o,'heading',k?'Depth-first':'Breadth-first',x+48,176,{color:k?C.tealLt:C.blueLt});
        const action=s.current?(k?(s.action.startsWith('Return')?'Return ':'Enter '):'Expand ')+s.current:s.order.length?'Done':'Start';
        H.annotation(ctx,o,'action',action,x+48,215,{color:C.amberCore});
        const pos={A:[x+310,245],B:[x+165,335],C:[x+455,335],D:[x+165,425],E:[x+455,425],F:[x+310,490]};
        for(const [a,b] of m.edges)H.edge(ctx,o,'edge-'+a+'-'+b,pos[a],pos[b],{color:s.tree.some(e=>e.includes(a)&&e.includes(b))?C.tealLt:C.dusk});
        for(const id of m.nodes)H.node(ctx,o,'node-'+id,...pos[id],id,s.current===id?C.blue:s.order.includes(id)?C.teal:s.seen.includes(id)?C.dusk:C.tealDk,s.current===id);
        K.scope(ctx,{id:'frontier'},()=>{
          H.text(ctx,o,'label',k?'Stack (top at right)':'Queue (front at left)',x+48,563);
          s.frontier.forEach((id,i)=>H.card(ctx,o,'slot-'+i,x+80+i*78,604,64,52,[id],C.blue));
          if(!s.frontier.length)H.text(ctx,o,'empty','empty',x+48,616,{color:C.textDim});
        });
        (H.annotationEnabled(o, "order-summary") ? H.text(ctx,o,'order','Order: '+s.order.join(' '),x+48,658) : undefined);
      }));
      // The explanatory note is a separate reusable part; no timing comparison.
      H.annotation(ctx,o,'note','Coral: current node. Steps are events, not runtime.',48,706,{color:C.textDim});
    });
  }
  K.register('algoGraphSearch',{make,draw});
})();
