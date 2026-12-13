/* EXPLAIN.algoBST.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   values:[1,2,3,4,5],insert:6}). .make(options) -> balanced,chain,trace.
   values: 3..5 DISTINCT integers 0..99 (sorted internally), insert: a new
   distinct integer 0..99. Balanced starting tree uses recursive medians;
   unbalanced starting tree uses sorted insertion. Compare along each path,
   then attach one leaf. No AVL/red-black rotations or automatic balancing.
   Parts: balanced/chain > node-<key> > label, edge-<parent>-<child>, count. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const source=o.values===undefined?[1,2,3,4,5]:o.values,insert=o.insert===undefined?6:o.insert;
    if(!H.ints(source,0,99,3,5)||new Set(source).size!==source.length||!Number.isInteger(insert)||insert<0||insert>99||source.includes(insert))return {error:'Use 3–5 distinct keys 0–99 and a different insert key.'};
    const values=source.slice().sort((a,b)=>a-b),keys=values.concat(insert).sort((a,b)=>a-b);
    function tree(order){const nodes=[],root=order[0];for(const key of order){let at=nodes[0],parent=null,depth=0;while(at){parent=at;depth++;at=nodes.find(x=>x.key===(key<at.key?at.left:at.right));}const node={key,parent:parent?parent.key:null,depth,left:null,right:null};if(parent)parent[key<parent.key?'left':'right']=key;nodes.push(node);}
      const path=[];let at=nodes[0];while(at){path.push(at.key);at=nodes.find(x=>x.key===(insert<at.key?at.left:at.right));}
      const parent=nodes.find(x=>x.key===path[path.length-1]);parent[insert<parent.key?'left':'right']=insert;nodes.push({key:insert,parent:parent.key,depth:parent.depth+1,left:null,right:null});return {root,nodes,path};}
    const medians=[];function mid(a){if(!a.length)return;const i=Math.floor(a.length/2);medians.push(a[i]);mid(a.slice(0,i));mid(a.slice(i+1));}mid(values);
    const balanced=tree(medians),chain=tree(values),trace=[];
    for(let step=0;step<=Math.max(balanced.path.length,chain.path.length);step++)trace.push({step,balancedInserted:step>=balanced.path.length,chainInserted:step>=chain.path.length});
    return {values,keys,insert,balanced,chain,trace};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Binary search trees: shape changes the work','Insert '+m.insert+'. Left subtree < node < right subtree; unique keys.');
      ['balanced','chain'].forEach((kind,k)=>K.scope(ctx,{id:kind},()=>{
        const tree=m[kind],inserted=s[kind+'Inserted'],base=k*620,pos={};
        tree.nodes.forEach(n=>pos[n.key]=[base+80+m.keys.indexOf(n.key)*480/(m.keys.length-1),228+n.depth*(k?65:105)]);
        H.text(ctx,o,'heading',k?'Unbalanced starting tree':'Balanced starting tree',base+48,174,{color:k?C.tealLt:C.blueLt});
        tree.nodes.forEach(n=>{if(n.parent!==null&&(n.key!==m.insert||inserted))H.edge(ctx,o,'edge-'+n.parent+'-'+n.key,pos[n.parent],pos[n.key],{pad:33,color:tree.path.includes(n.key)&&tree.path.indexOf(n.key)<=s.step?C.tealLt:C.dusk});});
        tree.nodes.forEach(n=>{if(n.key!==m.insert||inserted)H.node(ctx,o,'node-'+n.key,...pos[n.key],n.key,n.key===m.insert?C.blue:C.tealDk,!inserted&&tree.path[s.step]===n.key,32);});
        (H.annotationEnabled(o, "comparison-count") ? H.text(ctx,o,'count','Comparisons: '+Math.min(s.step+1,tree.path.length),base+48,608) : undefined);
        H.annotation(ctx,o,'decision',inserted?'Attach '+m.insert+' as a leaf':m.insert+(m.insert<tree.path[s.step]?' < ':' > ')+tree.path[s.step]+'; go '+(m.insert<tree.path[s.step]?'left':'right'),base+48,649,{color:C.amberCore});
      }));
      H.note(ctx,o,'Same starting keys; insertion shown without any rebalancing.');
    });
  }
  K.register('algoBST',{make,draw});
})();
