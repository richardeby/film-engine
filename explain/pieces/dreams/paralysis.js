/* EXPLAIN.dreamsParalysis.draw(ctx,V,{p,t,alpha,labels,highlight,animate,u})
   Calm schematic of a waking episode: awareness returns before REM atonia
   ends. Can also happen at sleep onset (not diagrammed). No seconds scale.
   u=0..1 reading cursor; otherwise t scans in 12 s, NOT an episode duration.
   Parts: overlap/{label}, awareness/{label,bar}, atonia/{label,bar}, cursor,
   timing-note, experience, breathing-note, sensations-note, onset-note. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){o=H.options(o);H.view(ctx,V,o,()=>{
    H.annotation(ctx,'timing-note','Waking example · timing is schematic',640,139,o,{align:'center',color:C.textDim});
    H.part(ctx,'overlap','region',o,q=>{
      H.box(ctx,660,181,170,243,F.rgba(H.color(o,'overlap',C.amber),.20),q,16);
      H.text(ctx,'label','Overlap',745,468,o,{align:'center',color:C.amberCore});
    });
    H.part(ctx,'awareness','group',o,()=>{
      H.text(ctx,'label','Awareness',62,256,o);
      H.part(ctx,'bar','bar',o,q=>{
        H.line(ctx,[[290,240],[1190,240]],C.dusk,8,q);
        H.box(ctx,660,208,530,64,H.color(o,'awareness',C.teal),q,14);
      });
      H.text(ctx,'state','Aware',1045,253,o,{align:'center'});
    });
    H.part(ctx,'atonia','group',o,()=>{
      H.text(ctx,'label','REM atonia',62,386,o);
      H.part(ctx,'bar','bar',o,q=>{
        H.line(ctx,[[290,370],[1190,370]],C.dusk,8,q);
        H.box(ctx,290,338,540,64,H.color(o,'atonia',C.blue),q,14);
      });
      H.text(ctx,'state','Low muscle tone',480,382,o,{align:'center'});
      H.lines(ctx,'recovery',['Movement','returns'],1010,369,o,{align:'center',leading:43});
    });
    H.part(ctx,'cursor','mark',o,q=>{
      const u=K.unit(o.u,F.mod(H.time(o),12)/12),xx=290+900*u;
      H.line(ctx,[[xx,177],[xx,424]],C.amberCore,2,q,[4,8]);
    });
    H.annotation(ctx,'experience','Aware, but temporarily unable to move',640,531,o,{align:'center',size:40});
    H.annotation(ctx,'breathing-note','Breathing continues.',640,586,o,{align:'center'});
    H.annotation(ctx,'sensations-note','Dreamlike sensations can occur.',640,636,o,{align:'center'});
    H.annotation(ctx,'onset-note','Can also happen while falling asleep.',640,687,o,{align:'center',color:C.textDim});
  });}
  K.register('dreamsParalysis',{draw});
})();
