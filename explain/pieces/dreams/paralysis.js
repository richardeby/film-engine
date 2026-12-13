/* EXPLAIN.dreamsParalysis.draw(ctx,V,{p,t,alpha,labels,highlight,animate,u})
   Calm schematic of a waking episode: awareness returns before REM atonia
   ends. Can also happen at sleep onset (not diagrammed). No seconds scale.
   u=0..1 reading cursor; otherwise t scans in 12 s, NOT an episode duration.
   Parts: overlap/{label}, awareness/{label,bar}, atonia/{label,bar}, cursor,
   timing-note, experience, breathing-note, sensations-note, onset-note. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.dreamsKit,C=F.C,K=EX.kit;
  function draw(ctx,V,o={}){
    const input=H.options(o),clock=K.number(H.time(input),{min:0,max:16});
    o={...input,p:1};
    // One scan, with time to read each transition. No wrap back into sleep:
    // the final cursor is beyond the overlap, where voluntary movement returns.
    const cursorX=time=>Number.isFinite(o.u)?290+900*K.unit(o.u):time<6?
      290+370*F.smooth(F.seg(time,1.5,5)):
      time<10?660+170*F.smooth(F.seg(time,6,9)):
      830+360*F.smooth(F.seg(time,10,14));
    const xx=cursorX(clock);
    H.view(ctx,V,o,()=>{
    H.annotation(ctx,'timing-note','Waking example · timing is schematic',640,139,o,{align:'center',color:C.textDim});
    H.part(ctx,'overlap','region',o,q=>{
      H.box(ctx,660,181,170,243,F.rgba(H.color(o,'overlap',C.amber),.20),q,16);
      H.text(ctx,'label','Overlap',745,468,o,{align:'center',color:C.amberCore});
    });
    H.part(ctx,'awareness','group',o,()=>{
      H.text(ctx,'label','Awareness',62,256,o);
      H.part(ctx,'bar','bar',o,q=>{
        H.line(ctx,[[290,240],[1190,240]],C.dusk,8,q);
        // not yet in EXPLAIN.kit: a scan clip preserving this rounded bar.
        ctx.save();
        if(xx<1190){ctx.beginPath();ctx.rect(660,208,Math.max(0,xx-660),64);ctx.clip();}
        H.box(ctx,660,208,530,64,H.color(o,'awareness',C.teal),q,14);
        ctx.restore();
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
      H.line(ctx,[[xx,177],[xx,424]],C.amberCore,2,q,[4,8]);
    });
    H.annotation(ctx,'experience','Aware, but temporarily unable to move',640,531,o,{align:'center',size:40});
    H.annotation(ctx,'breathing-note','Breathing continues.',640,586,o,{align:'center'});
    H.annotation(ctx,'sensations-note','Dreamlike sensations can occur.',640,636,o,{align:'center'});
    H.annotation(ctx,'onset-note','Can also happen while falling asleep.',640,687,o,{align:'center',color:C.textDim});
    EX.motion.mover(ctx,clock,{start:1.5,end:14,position:time=>[cursorX(time),177]});
    EX.motion.arrival(ctx,F.seg(clock,5,6),[660,181,170,243]);
    EX.motion.arrival(ctx,F.seg(clock,9,10),[866,326,287,91]);
  });}
  K.register('dreamsParalysis',{draw});
})();
