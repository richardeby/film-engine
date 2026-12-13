/* EXPLAIN.dreamsSleepPriority.draw(ctx,V,{p,t,alpha,labels,highlight,
   animate,interruptions=3}) — conceptual opportunity cost, no hour prescription.
   interruptions is clamped to integer 0..3; fixed window, wake gaps replace
   potential sleep. This is NOT a hypnogram or measured night; ordinary brief
   waking can be normal. t moves an attention dot, not a biological process.
   Parts: protected/{bar,label}, interrupted/{sleep-1..4,gap-1..3,label},
   attention, priority-note, schematic-note, optional-note. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    const count=Math.floor(F.clamp(H.num(o.interruptions,3),0,3));
    H.annotation(ctx,'priority-note',"Don't trade away sleep",640,152,o,{align:'center',size:48});
    H.part(ctx,'protected','group',o,()=>{
      H.text(ctx,'label','Sleep opportunity',75,244,o,{size:38});
      H.part(ctx,'bar','bar',o,q=>H.box(ctx,75,277,1130,85,H.color(o,'protected',C.teal),q,20));
      H.annotation(ctx,'caption','Preserve time for sleep',640,331,o,{align:'center'});
    });
    H.part(ctx,'interrupted','group',o,()=>{
      H.annotation(ctx,'label','Added wake gaps can reduce sleep',75,433,o,{size:38});
      const width=1130,slot=width/4,gap=70;
      for(let i=0;i<4;i++)H.part(ctx,'sleep-'+(i+1),'bar',o,q=>{
        const lose=i<count?gap:0;
        H.box(ctx,75+i*slot,468,slot-lose,85,H.color(o,'sleep-'+(i+1),C.blue),q,10);
      });
      for(let i=0;i<count;i++)H.part(ctx,'gap-'+(i+1),'region',o,q=>{
        const xx=75+(i+1)*slot-gap;
        H.box(ctx,xx+4,468,gap-8,85,F.rgba(C.amber,.15),q,8);
        H.line(ctx,[[xx+17,482],[xx+gap-17,539]],H.color(o,'gap-'+(i+1),C.amber),4,q);
      });
    });
    H.part(ctx,'attention','mark',o,q=>H.oval(ctx,640+Math.sin(H.time(o)) * 18,382,5,5,C.amber,q));
    H.annotation(ctx,'schematic-note','Concept diagram; not a measured night.',640,627,o,{align:'center',color:C.textDim});
    H.annotation(ctx,'optional-note','Lucidity is optional. Adequate sleep matters.',640,684,o,{align:'center'});
  });}
  K.register('dreamsSleepPriority',{draw});
})();
