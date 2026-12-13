/* EXPLAIN.algoRecursion.draw(ctx,V,{p,t,step,labels,alpha,highlight,n:4}).
   .make({n}) returns nodes, trace and result; naive recursive Fibonacci,
   integer n=2..4, bases 0 and 1. Separate calls remain separate nodes, even
   with equal arguments. Calls appear on entry, results on return; no cache.
   Parts: calls > call-root, call-L, call-LL ... > line-0/line-1;
   edges > edge-L ...; status, note. Tree links are calls, not containment. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const n=o.n===undefined?4:o.n;if(!Number.isInteger(n)||n<2||n>4)return {error:'Use integer n from 2 to 4 for this call tree.'};
    const nodes=[],trace=[],entered=[],returned={},stack=[];
    const snap=action=>trace.push({action,entered:entered.slice(),returned:{...returned},stack:stack.slice()});
    let leaf=0;
    function build(k,path='',depth=0,parent=null){const id='call-'+(path||'root'),node={id,n:k,depth,parent,path};nodes.push(node);
      if(k<2)node.slot=leaf++;else {const a=build(k-1,path+'L',depth+1,id),b=build(k-2,path+'R',depth+1,id);node.slot=(a.slot+b.slot)/2;node.children=[a.id,b.id];}return node;}
    const root=build(n);nodes.forEach(x=>{x.x=150+x.slot*980/Math.max(1,leaf-1);x.y=208+x.depth*105;});
    snap('No call has started.');
    function run(node){entered.push(node.id);stack.push(node.id);snap('Call F('+node.n+')');const result=node.n<2?node.n:run(nodes.find(x=>x.id===node.children[0]))+run(nodes.find(x=>x.id===node.children[1]));returned[node.id]=result;stack.pop();snap('Return '+result+' from F('+node.n+')');return result;}
    const result=run(root);return {n,nodes,trace,result};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Recursion: each call gets its own node','F(0) = 0; F(1) = 1; otherwise add the two child results.');
      K.scope(ctx,{id:'edges'},()=>m.nodes.forEach(n=>{
        if(n.parent&&s.entered.includes(n.id)){const a=m.nodes.find(a=>a.id===n.parent);H.edge(ctx,o,'edge-'+n.path,[a.x,a.y+44],[n.x,n.y-54],{pad:0,arrow:true,color:s.returned[n.id]!==undefined?C.tealLt:C.blueLt});}
      }));
      K.scope(ctx,{id:'calls'},()=>m.nodes.forEach(n=>{
        if(s.entered.includes(n.id))H.card(ctx,o,n.id,n.x,n.y,144,88,['F('+n.n+')',s.returned[n.id]===undefined?'…':'= '+s.returned[n.id]],s.returned[n.id]===undefined?C.tealDk:C.blue,s.stack[s.stack.length-1]===n.id);
      }));
      H.annotation(ctx,o,'status',s.action,48,612,{color:C.amberCore});
      H.note(ctx,o,'No memoisation: repeated arguments create repeated work.');
    });
  }
  K.register('algoRecursion',{make,draw});
})();
