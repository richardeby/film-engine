/* EXPLAIN.algoTopological.draw(ctx,V,{p,t,step,labels,alpha,highlight,cycle:false}).
   .make({cycle}) -> {nodes,edges,trace,order,status}. Fixed task dependency
   graph, Kahn's algorithm. u→v means u before v. Alphabetical ready ties.
   A Plan; B Art; C Code; D Test; E Ship. cycle:true adds E→A and reports
   failure, never emits a fake order. Each removal and edge release is a step.
   Parts: graph > task-A > line-0/line-1, edge-A-B; indegrees > degree-A;
   ready > slot-0; output > task-A; status, note. No task duration/scheduling. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    if(o.cycle!==undefined&&typeof o.cycle!=='boolean')return {error:'cycle must be true or false.'};
    const nodes=[{id:'A',label:'Plan'},{id:'B',label:'Art'},{id:'C',label:'Code'},{id:'D',label:'Test'},{id:'E',label:'Ship'}];
    const edges=[['A','B'],['A','C'],['B','D'],['C','D'],['D','E']];if(o.cycle)edges.push(['E','A']);
    const degree=Object.fromEntries(nodes.map(n=>[n.id,edges.filter(e=>e[1]===n.id).length])),ready=nodes.filter(n=>degree[n.id]===0).map(n=>n.id),order=[],released=[],trace=[];
    const snap=(action,current=null,status='sorting')=>trace.push({action,current,status,degree:{...degree},ready:ready.slice(),order:order.slice(),released:released.slice()});
    snap('Ready means no remaining prerequisites.');
    while(ready.length){ready.sort();const u=ready.shift();order.push(u);snap('Output '+u,u);
      for(const [a,b] of edges.filter(e=>e[0]===u)){degree[b]--;released.push(a+'-'+b);if(degree[b]===0){ready.push(b);ready.sort();}snap('Release '+a+' → '+b+'; remaining for '+b+': '+degree[b],u);}}
    const status=order.length===nodes.length?'sorted':'cycle';snap(status==='sorted'?'A valid topological order':'Cycle: no full ordering exists.',null,status);
    return {nodes,edges,trace,order,status};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Topological sort: prerequisites first','Arrow A → B means A must come before B.');
      const pos={A:[155,320],B:[430,220],C:[430,425],D:[755,320],E:[1105,320]};
      K.scope(ctx,{id:'graph'},()=>{
        m.edges.forEach(([a,b])=>{
          if(a==='E'&&b==='A'){
            K.scope(ctx,{id:'edge-E-A',kind:'edge'},()=>H.paint(ctx,o,'edge-E-A',q=>FLAT.arrow(ctx,[[1105,373],[1105,490],[155,490],[155,373]],q,{color:C.coral,width:4,head:10,smooth:false})));
          }else H.edge(ctx,o,'edge-'+a+'-'+b,pos[a],pos[b],{pad:84,arrow:true,color:s.released.includes(a+'-'+b)?C.dusk:C.blueLt});
        });
        m.nodes.forEach(n=>H.card(ctx,o,'task-'+n.id,...pos[n.id],152,100,[n.id,n.label],s.order.includes(n.id)?C.blue:C.tealDk,s.current===n.id));
      });
      K.scope(ctx,{id:'indegrees'},()=>{
        H.text(ctx,o,'heading','Prereqs left:',48,558);
        m.nodes.forEach((n,i)=>H.text(ctx,o,'degree-'+n.id,n.id+': '+s.degree[n.id],420+i*160,558));
      });
      K.scope(ctx,{id:'ready'},()=>{
        H.text(ctx,o,'heading','Ready:',48,616);
        s.ready.forEach((n,i)=>H.card(ctx,o,'slot-'+i,236+i*80,604,64,50,[n],C.tealDk));
        if(!s.ready.length)H.text(ctx,o,'empty','none',195,616,{color:C.textDim});
      });
      K.scope(ctx,{id:'output'},()=>{
        H.text(ctx,o,'heading','Order:',540,616);
        s.order.forEach((n,i)=>H.card(ctx,o,'task-'+n,735+i*100,604,80,50,[n],C.blue));
      });
      H.annotation(ctx,o,'status',s.action,48,686,{color:C.amberCore});
    });
  }
  K.register('algoTopological',{make,draw});
})();
