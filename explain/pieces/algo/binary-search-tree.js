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
    const F=FLAT,M=EXPLAIN.motion;
    const clock=K.number(o.t,{min:0,max:16}),explicit=Number.isFinite(o.step);
    o=K.state({...o,p:1});
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Binary search trees: shape changes the work','Insert '+m.insert+'. Left subtree < node < right subtree; unique keys.');
      ['balanced','chain'].forEach((kind,k)=>K.scope(ctx,{id:kind},()=>{
        const tree=m[kind],base=k*620,pos={},start=k?6.9:1.2,finish=k?14.5:5.5;
        const span=(finish-start)/(tree.path.length+1),land=start+span*tree.path.length;
        tree.nodes.forEach(n=>pos[n.key]=[base+80+m.keys.indexOf(n.key)*480/(m.keys.length-1),228+n.depth*(k?65:105)]);
        const compared=tree.path.reduce((n,_,i)=>n+F.smooth(F.seg(clock,start+i*span+span*.67,start+i*span+span*.92)),0);
        const count=explicit?Math.min(s.step+1,tree.path.length):Math.round(compared);
        const grow=explicit?(s[kind+'Inserted']?1:0):F.smooth(F.seg(clock,land+span*.67,finish));
        const inserted=grow>=1,step=explicit?s.step:Math.min(tree.path.length-1,Math.max(0,Math.floor((clock-start)/span)));
        H.text(ctx,o,'heading',k?'Unbalanced starting tree':'Balanced starting tree',base+48,174,{color:k?C.tealLt:C.blueLt});
        // Every link and destination slot is on screen before the search.
        tree.nodes.forEach(n=>{if(n.parent!==null)H.edge(ctx,o,'edge-'+n.parent+'-'+n.key,pos[n.parent],pos[n.key],{pad:33,color:tree.path.includes(n.key)&&tree.path.indexOf(n.key)<count?C.tealLt:C.dusk});});
        tree.nodes.forEach(n=>{
          const [x,y]=pos[n.key];
          if(n.key!==m.insert)H.node(ctx,o,'node-'+n.key,x,y,n.key,C.tealDk,explicit&&!inserted&&tree.path[step]===n.key,32);
          else {
            H.node(ctx,o,'node-'+n.key,x,y,grow>=1?n.key:'',C.blue,false,32);
            if(grow<1)EXPLAIN.parts.fragment(ctx,kind+'/node-'+n.key+'/label','label',kind+'/node-'+n.key,()=>{
            // not yet in EXPLAIN.kit: clip the inserted key into the existing leaf after arrival.
            ctx.save();if(grow<1){ctx.beginPath();ctx.rect(x-32,y+32-64*grow,64,64*grow);ctx.clip();}
            K.text(ctx,{text:String(n.key),x,y:y+12,enter:'none',align:'center',color:H.hot(o,'label')?C.coral:C.text});ctx.restore();
          });}
        });
        (H.annotationEnabled(o, "comparison-count") ? H.text(ctx,o,'count','Comparisons: '+count,base+48,608) : undefined);
        H.annotation(ctx,o,'decision',inserted?'Attach '+m.insert+' as a leaf':m.insert+(m.insert<tree.path[step]?' < ':' > ')+tree.path[step]+'; go '+(m.insert<tree.path[step]?'left':'right'),base+48,649,{color:C.amberCore});
        if(!explicit){
          for(let i=0;i<=tree.path.length;i++){
            const at=start+i*span,target=pos[i===tree.path.length?m.insert:tree.path[i]];
            const source=i?pos[tree.path[i-1]]:[target[0]-80,target[1]];
            const dx=target[0]-source[0],dy=target[1]-source[1],distance=Math.hypot(dx,dy)||1;
            const from=i?[source[0]+dx/distance*43,source[1]+dy/distance*43]:source;
            const to=[target[0]-dx/distance*43,target[1]-dy/distance*43];
            M.mover(ctx,clock,{start:at,end:at+span*.67,
              path:i===tree.path.length?[[source[0]-54,source[1]],[source[0]-54,target[1]],[target[0]-54,target[1]]]:[from,to],
              ...(i===tree.path.length?{label:String(m.insert)}:{})});
            M.arrival(ctx,F.seg(clock,at+span*.67,at+span*.97),{x:target[0],y:target[1],r:32});
          }
        }
      }));
      H.note(ctx,o,'Same starting keys; insertion shown without any rebalancing.');
    });
  }
  K.register('algoBST',{make,draw});
})();
