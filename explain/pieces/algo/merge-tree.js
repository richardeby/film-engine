/* EXPLAIN.algoMergeSort.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   values:[7,2,5,1]}). .make({values}) -> {nodes,trace,result}.
   2..4 integers 0..99. Top-down stable merge sort; ties take the left head.
   Splits downward; active merge links point upward. Each copy to the output
   buffer is one event; comparison is reported in that event, not CPU timing.
   Parts: ranges > range-root/range-L/... > item-<original-index> > line-0;
   edges > edge-L/...; status, detail. Values are never interpolated. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const values=o.values===undefined?[7,2,5,1]:o.values;
    if(!H.ints(values,0,99,2,4))return {error:'Use 2–4 integer values from 0 to 99.'};
    const items=values.map((value,id)=>({id,value})),nodes=[],trace=[],shown={},finished=[];
    function build(a,path='',depth=0,parent=null){const id='range-'+(path||'root'),node={id,path,depth,parent,items:a.slice(),x:150+(a[0].id+a[a.length-1].id)/2*980/(items.length-1),y:215+depth*134};nodes.push(node);
      if(a.length>1){const mid=Math.floor(a.length/2);node.children=[build(a.slice(0,mid),path+'L',depth+1,id).id,build(a.slice(mid),path+'R',depth+1,id).id];}return node;}
    const root=build(items);
    const snap=(action,detail,active,merging=false)=>trace.push({action,detail,active,merging,shown:H.copy(shown),finished:finished.slice()});
    function sort(node){shown[node.id]=node.items.slice();snap(node.items.length>1?'Split range':'One item: already sorted',node.items.map(x=>x.value).join(', '),node.id);
      if(!node.children){finished.push(node.id);return node.items.slice();}
      const left=sort(nodes.find(x=>x.id===node.children[0])),right=sort(nodes.find(x=>x.id===node.children[1])),out=[];let i=0,j=0;
      shown[node.id]=[];
      while(i<left.length||j<right.length){const a=left[i],b=right[j],takeLeft=!b||(a&&a.value<=b.value),pick=takeLeft?left[i++]:right[j++];out.push(pick);shown[node.id]=out.slice();
        snap('Merge: copy '+pick.value,a&&b?'Heads '+a.value+' and '+b.value+'; take '+(takeLeft?'left':'right'):'One run is empty; take the remainder.',node.id,true);}
      finished.push(node.id);snap('Merged range is sorted',out.map(x=>x.value).join(', '),node.id,true);return out;
    }
    const result=sort(root);snap('Sorted result',result.map(x=>x.value).join(', '),root.id);return {values:values.slice(),nodes,trace,result};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const s=H.sample(m.trace,o).state;
      H.title(ctx,o,'Merge sort: split, solve, combine','Input: '+m.values.join(', ')+'; equal values keep their original order.');
      K.scope(ctx,{id:'edges'},()=>m.nodes.forEach(n=>{
        if(n.parent&&s.shown[n.id]){const parent=m.nodes.find(x=>x.id===n.parent),up=s.merging&&s.active===parent.id;
          const a=[parent.x,parent.y+33],b=[n.x,n.y-33];H.edge(ctx,o,'edge-'+n.path,up?b:a,up?a:b,{pad:0,arrow:true,color:up?C.amber:C.blueLt});}
      }));
      K.scope(ctx,{id:'ranges'},()=>m.nodes.forEach(n=>{
        if(!s.shown[n.id])return;
        K.scope(ctx,{id:n.id},()=>{
          s.shown[n.id].forEach((item,i)=>H.card(ctx,o,'item-'+item.id,n.x+(i-(n.items.length-1)/2)*82,n.y,74,64,[item.value],s.finished.includes(n.id)?C.blue:C.tealDk,s.active===n.id));
        });
      }));
      H.annotation(ctx,o,'status',s.action,48,581,{color:C.amberCore});(s.merging&&!s.finished.includes(s.active)?H.annotation:H.text)(ctx,o,'detail',s.detail,48,629);
      H.note(ctx,o,'Simplified layout: merged buffers replace their input ranges.');
    });
  }
  K.register('algoMergeSort',{make,draw});
})();
