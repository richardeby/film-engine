/* EXPLAIN.algoHeap.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   values:[2,5,4,9,7],insert:1}). .make({values,insert}) -> {trace,removed}.
   Input is an existing min-heap (1..5 integer priorities 0..99), append a
   priority, sift up, extract min, move last to root, sift down. Lower wins.
   Swap events interpolate item positions; keys never change in transit.
   Parts: heap > item-<identity> > label, edge-slot-1; array > item-<identity>;
   output > removed; status, detail. This is not a BST or a sorted array. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C,F=FLAT;
  function make(o={}){
    const values=o.values===undefined?[2,5,4,9,7]:o.values,insert=o.insert===undefined?1:o.insert;
    if(!H.ints(values,0,99,1,5)||!Number.isInteger(insert)||insert<0||insert>99)return {error:'Use 1–5 priorities and an insert value, all integers 0–99.'};
    if(values.some((v,i)=>i&&values[Math.floor((i-1)/2)]>v))return {error:'Input values must already satisfy min-heap order.'};
    const heap=values.map((value,id)=>({value,id})),trace=[];let removed=null;
    const snap=(action,detail,active=[])=>trace.push({action,detail,active:active.slice(),heap:heap.map(x=>({...x})),removed:removed&&{...removed}});
    const swap=(i,j)=>{const t=heap[i];heap[i]=heap[j];heap[j]=t;};
    snap('Start: a min-heap','Each parent priority is no greater than its children.');
    heap.push({id:values.length,value:insert});snap('Append '+insert,'Use the next free position in the complete tree.',[values.length]);
    let i=heap.length-1;
    while(i>0){const p=Math.floor((i-1)/2);snap('Compare with parent',heap[i].value+' < '+heap[p].value+' ?', [heap[i].id,heap[p].id]);if(heap[i].value>=heap[p].value)break;const ids=[heap[i].id,heap[p].id];swap(i,p);snap('Sift up: swap','Restore parent ≤ child.',ids);i=p;}
    snap('Insertion complete','The root holds a minimum priority.');
    removed=heap[0];const last=heap.pop();if(heap.length)heap[0]=last;snap('Extract minimum: '+removed.value,'Move the last item to the root; then repair.',heap.length?[heap[0].id]:[]);
    i=0;while(i*2+1<heap.length){let j=i*2+1;if(j+1<heap.length&&heap[j+1].value<heap[j].value)j++;
      snap('Compare with smaller child',heap[i].value+' > '+heap[j].value+' ?', [heap[i].id,heap[j].id]);if(heap[i].value<=heap[j].value)break;const ids=[heap[i].id,heap[j].id];swap(i,j);snap('Sift down: swap','Restore parent ≤ child.',ids);i=j;}
    snap('Queue ready again','Only the minimum must be at the root.');return {trace,removed};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const sample=H.sample(m.trace,o),s=sample.state,b=sample.next;
      const moving=b.action.startsWith('Sift ')&&b.heap.length===s.heap.length,u=moving?sample.u:0;
      H.title(ctx,o,'Min-heap as a priority queue','Lower number = higher priority. Fill the tree left to right.');
      const pos=[[510,206],[300,310],[720,310],[195,414],[405,414],[615,414]];
      K.scope(ctx,{id:'heap'},()=>{
        s.heap.forEach((v,i)=>{if(i)H.edge(ctx,o,'edge-slot-'+i,pos[Math.floor((i-1)/2)],pos[i]);});
        s.heap.forEach((v,i)=>{const j=b.heap.findIndex(x=>x.id===v.id),to=pos[j<0?i:j];H.node(ctx,o,'item-'+v.id,F.lerp(pos[i][0],to[0],u),F.lerp(pos[i][1],to[1],u),v.value,C.tealDk,s.active.includes(v.id));});
      });
      K.scope(ctx,{id:'array'},()=>{
        H.text(ctx,o,'heading','Array order',48,501);
        s.heap.forEach((v,i)=>{const j=b.heap.findIndex(x=>x.id===v.id);H.card(ctx,o,'item-'+v.id,360+F.lerp(i,j<0?i:j,u)*96,493,84,60,[v.value],C.blue,s.active.includes(v.id));});
      });
      K.scope(ctx,{id:'output'},()=>{
        H.text(ctx,o,'heading','Removed',965,240);
        if(s.removed)H.node(ctx,o,'removed',1050,320,s.removed.value,C.blue,false,42);
      });
      H.annotation(ctx,o,'status',s.action,48,576,{color:C.amberCore});H.annotation(ctx,o,'detail',s.detail,48,625);
      H.note(ctx,o,'Same heap in both views; siblings need not be sorted.');
    });
  }
  K.register('algoHeap',{make,draw});
})();
