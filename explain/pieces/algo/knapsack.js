/* EXPLAIN.algoKnapsack.draw(ctx,V,{p,t,step,labels,alpha,highlight,
   capacity:6,items:[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5}]}).
   .make(options) -> {items,capacity,table,trace,selected,result}.
   0/1 knapsack, 1..3 items A..C, integer weights 1..6, values 0..9,
   capacity 0..6. Ties skip the new item. Only completed cells get numbers.
   Parts: items/item-A; table/row-0/cap-0 > line-0; status, decision, result. */
(function(){
  'use strict';
  const {kit:K,algoKit:H}=EXPLAIN,C=FLAT.C;
  function make(o={}){
    const source=o.items===undefined?[{weight:2,value:3},{weight:3,value:4},{weight:4,value:5}]:o.items,capacity=o.capacity===undefined?6:o.capacity;
    if(!Number.isInteger(capacity)||capacity<0||capacity>6)return {error:'Capacity must be an integer from 0 to 6.'};
    if(!Array.isArray(source)||source.length<1||source.length>3||!source.every(v=>v&&Number.isInteger(v.weight)&&v.weight>=1&&v.weight<=6&&Number.isInteger(v.value)&&v.value>=0&&v.value<=9))return {error:'Use 1–3 items: weight 1–6, value 0–9 (integers).'};
    const items=source.map((x,i)=>({id:String.fromCharCode(65+i),weight:x.weight,value:x.value}));
    const table=Array.from({length:items.length+1},(_,i)=>Array.from({length:capacity+1},(_,c)=>i===0||c===0?0:null)),trace=[];
    const snap=(i,c,skip,take,decision,deps)=>trace.push({i,c,skip,take,decision,deps,table:table.map(r=>r.slice())});
    snap(0,0,null,null,'No items or zero capacity: value 0.',[]);
    for(let i=1;i<=items.length;i++)for(let c=1;c<=capacity;c++){
      const item=items[i-1],skip=table[i-1][c],take=c>=item.weight?item.value+table[i-1][c-item.weight]:null;
      table[i][c]=take===null?skip:Math.max(skip,take);
      snap(i,c,skip,take,take!==null&&take>skip?'Take '+item.id:'Skip '+item.id,[[i-1,c],...(take===null?[]:[[i-1,c-item.weight]])]);
    }
    const selected=[];let c=capacity;for(let i=items.length;i>0;i--)if(table[i][c]>table[i-1][c]){selected.unshift(items[i-1].id);c-=items[i-1].weight;}
    snap(items.length,capacity,null,null,'Finished: best value '+table[items.length][capacity],[]);
    return {items,capacity,table,trace,selected,result:table[items.length][capacity]};
  }
  function draw(ctx,V,o={}){
    o=K.state(o);
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMax:100},()=>{
      const m=make(o);if(m.error){H.error(ctx,o,m.error);return;}const sample=H.sample(m.trace,o),s=sample.state;
      H.title(ctx,o,'0/1 knapsack: keep the best subproblem','Each item can be used once. Maximise value within capacity.');
      K.scope(ctx,{id:'items'},()=>{
        H.text(ctx,o,'heading','Items: weight / value',48,180);
        m.items.forEach((it,i)=>H.card(ctx,o,'item-'+it.id,218,254+i*120,330,92,[it.id+'    '+it.weight+' / '+it.value],C.tealDk,s.i===i+1));
      });
      K.scope(ctx,{id:'table'},()=>{
        H.text(ctx,o,'heading','Capacity →',594,180);
        for(let c=0;c<=m.capacity;c++)H.text(ctx,o,'capacity-'+c,c,650+c*80,225,{align:'center',color:C.textDim});
        for(let i=0;i<=m.items.length;i++)K.scope(ctx,{id:'row-'+i,kind:'row'},()=>{
          H.text(ctx,o,'label',i?'+ '+m.items[i-1].id:'none',505,286+i*73);
          for(let c=0;c<=m.capacity;c++)H.card(ctx,o,'cap-'+c,650+c*80,274+i*73,70,60,[s.table[i][c]===null?'·':s.table[i][c]],s.deps.some(d=>d[0]===i&&d[1]===c)?C.blue:C.navy,s.i===i&&s.c===c);
        });
      });
      const final=sample.index===m.trace.length-1;
      H.annotation(ctx,o,'status',s.decision,48,579,{color:C.amberCore});
      H.annotation(ctx,o,'decision',s.skip===null?'Row: use only the items seen so far.':'Skip = '+s.skip+'; take = '+(s.take===null?'too heavy':s.take)+'; choose the larger.',48,625);
      H.note(ctx,o,final?'Chosen: '+(m.selected.join(' + ')||'none')+'; weight ≤ '+m.capacity+'; value '+m.result+'.':'Blue cells supply the choice; coral outlines the current cell.');
    });
  }
  K.register('algoKnapsack',{make,draw});
})();
