/* EXPLAIN.comedyTiming.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,
   pause:0.8,cursor,highlight,parts,only,except}). pause is a presentation delay
   in seconds clamped 0..2; setup lasts 2s and punchline 1.2s in this toy timeline.
   cursor: explicit seconds (else t), clamped to the timeline. highlight:
   setup|pause|punchline|playhead. Widths honestly encode these authored durations.
   Not a waveform, optimum pause measurement, or a prescription for performance. */
(function () {
  'use strict';
  const H=window.EXPLAIN.comedyKit,F=window.FLAT,C=F.C,K=window.EXPLAIN.kit;
  const timing=o=>{o=H.options(o);const pause=F.clamp(K.num(o.pause,.8),0,2);return {pause,punchAt:2+pause,total:3.2+pause};};
  function draw(ctx,V,o={}){H.run(ctx,V,o,s=>{
    const d=timing(s),x=t=>96+1088*t/d.total,cur=F.clamp(K.num(s.cursor,s.t),0,d.total);
    H.heading(ctx,s,'Timing: space before the turn','Illustrative timing; pauses are optional, not a rule.');
    const rows=[['setup',0,2,C.teal,'Setup'],['pause',2,d.punchAt,C.blue,'Pause'],['punchline',d.punchAt,d.total,C.teal,'Punchline']];
    rows.forEach(([id,start,end,col,label])=>H.part(ctx,s,id,'group',a=>{
      if(end>start)H.box(ctx,a,x(start),300,x(end)-x(start),130,col);
      else H.line(ctx,a,'zero-marker',[[x(start),300],[x(start),430]],C.blueLt,3,[6,6]);
      // Captions use fixed separate lanes, so zero/short pauses remain readable.
      const cx=id==='setup'?250:id==='pause'?640:1030,ly=id==='pause'?205:520;
      H.text(ctx,a,'name',label,cx,ly,{size:40,align:'center',weight:600});
      H.text(ctx,a,'duration',(end-start).toFixed(1)+' s',cx,ly+48,{size:36,align:'center',color:C.textDim});
      H.line(ctx,a,'leader',[[cx,ly+(id==='pause'?65:-40)],[x((start+end)/2),id==='pause'?285:445]],C.blueLt,2);
    }));
    H.part(ctx,s,'playhead','group',a=>{
      H.line(ctx,a,'line',[[x(cur),278],[x(cur),450]],C.amber,5);
      H.dot(ctx,a,'cap',x(cur),278,10,C.amber);
    });
    H.part(ctx,s,'time-axis','axis',a=>{
      H.arrow(ctx,a,'arrow',[[96,602],[1184,602]],C.blueLt);
      H.text(ctx,a,'label','Presentation time →',640,641,{align:'center',color:C.textDim});
    });
  });}
  H.register('comedyTiming',draw,{timing});
})();
