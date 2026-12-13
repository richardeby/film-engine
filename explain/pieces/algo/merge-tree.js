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
    const F=FLAT,M=EXPLAIN.motion;
    const clock=K.number(o.t,{min:0,max:16}),explicit=Number.isFinite(o.step);
    o=K.state({...o,p:1});
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}
      const copies=m.trace.filter(s=>s.merging&&s.action.startsWith('Merge: copy'));
      const span=13.4/copies.length;
      const beats=copies.map((state,i)=>{
        const node=m.nodes.find(n=>n.id===state.active),item=state.shown[node.id].at(-1);
        const child=m.nodes.find(n=>node.children.includes(n.id)&&n.items.some(v=>v.id===item.id));
        const items=state.shown[child.id],index=items.findIndex(v=>v.id===item.id);
        return {state,node,item,child,start:1.2+i*span,end:1.2+i*span+span*.7,
          source:[child.x+(index-(child.items.length-1)/2)*82,child.y-44],
          target:[node.x+(state.shown[node.id].length-1-(node.items.length-1)/2)*82,node.y+44]};
      });
      const current=beats.find(b=>clock>=b.start&&clock<b.start+span);
      const last=beats.filter(b=>clock>=b.start).at(-1);
      // The trace API remains seekable. Playback uses three merge rounds,
      // complete empty buffers, and eight individual value transfers.
      const s=explicit?H.sample(m.trace,o).state:last?last.state:m.trace[0];
      H.title(ctx,o,'Merge sort: split, solve, combine','Input: '+m.values.join(', ')+'; equal values keep their original order.');
      K.scope(ctx,{id:'edges'},()=>m.nodes.forEach(n=>{
        if(n.parent){const parent=m.nodes.find(x=>x.id===n.parent),up=s.merging&&s.active===parent.id;
          const a=[parent.x,parent.y+33],b=[n.x,n.y-33];H.edge(ctx,o,'edge-'+n.path,up?b:a,up?a:b,{pad:0,arrow:true,color:up?C.amber:C.blueLt});}
      }));
      K.scope(ctx,{id:'ranges'},()=>m.nodes.forEach(n=>{
        K.scope(ctx,{id:n.id},()=>{
          const ordered=n.items.slice().sort((a,b)=>a.value-b.value||a.id-b.id);
          const nodeBeats=beats.filter(b=>b.node.id===n.id);
          const done=!n.children||clock>=nodeBeats.at(-1).start+span;
          const shown=explicit?(s.shown[n.id]||[]):n.children?ordered:n.items;
          // Buffer outlines are present from the first frame. A copied value
          // grows into its destination only after its pill reaches that slot.
          shown.forEach((item,i)=>{
            const beat=nodeBeats.find(b=>b.item.id===item.id);
            const growth=explicit||!beat?1:F.smooth(F.seg(clock,beat.end,beat.end+span*.23));
            const x=n.x+(i-(n.items.length-1)/2)*82;
            H.card(ctx,o,'item-'+item.id,x,n.y,74,64,[],
              (explicit?s.finished.includes(n.id):done&&n.parent)?C.blue:C.tealDk,s.active===n.id);
            EXPLAIN.parts.fragment(ctx,'ranges/'+n.id+'/item-'+item.id,'card','ranges/'+n.id,()=>{
              // not yet in EXPLAIN.kit: clip a delivered glyph into its existing buffer slot without fading the card.
              ctx.save();if(growth<1){ctx.beginPath();ctx.rect(x-37,n.y+32-64*growth,74,64*growth);ctx.clip();}
              H.text(ctx,o,'line-0',item.value,x,n.y+12,{align:'center'});ctx.restore();
            });
          });
        });
      }));
      H.annotation(ctx,o,'status',s.action,48,581,{color:C.amberCore});(s.merging&&!s.finished.includes(s.active)?H.annotation:H.text)(ctx,o,'detail',s.detail,48,629);
      H.note(ctx,o,'Simplified layout: merged buffers replace their input ranges.');
      if(!explicit&&current){
        const b=current;
        M.mover(ctx,clock,{start:b.start,end:b.end,label:String(b.item.value),
          path:[b.source,[b.child.x,b.child.y-44],[b.node.x,b.node.y+44],b.target]});
        M.arrival(ctx,F.seg(clock,b.end,b.end+.3),{x:b.target[0]-37,y:b.node.y-32,w:74,h:64});
      }
    });
  }
  K.register('algoMergeSort',{make,draw});
})();
