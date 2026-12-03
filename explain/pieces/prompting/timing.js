/* EXPLAIN.promptingTiming.draw(ctx,V,{p,t,alpha,labels,highlight,playhead,...parts}).
   Fixed illustrative six-second beat sheet: hold 0..1, move 1..5, hold 5..6.
   playhead is seconds clamped 0..6; default clamp(t,0,6), NEVER looped silently.
   The courier moves linearly right over exactly four seconds; camera stays
   fixed. sample(seconds) returns {time,phase,x,progress}; x spans 160..1120.
   Parts: stage,hold-start,move,hold-end,playhead and labels. Timings are desired
   intent, not a guarantee that any video model obeys a beat sheet. */
(function(){'use strict';
  const E=window.EXPLAIN,H=E.promptingKit,F=window.FLAT,C=F.C;
  function sample(seconds){const time=F.clamp(H.num(seconds),0,6),progress=F.clamp((time-1)/4);return{time,progress,x:160+960*progress,phase:time<1?'hold-start':time<5?'move':'hold-end'};}
  function draw(ctx,V,options){H.draw(ctx,V,options,o=>{
    const a=sample(H.num(o.playhead,o.t));
    H.heading(ctx,o,'Motion and timing in a video prompt','A six-second example: hold, move right, hold');
    H.part(ctx,o,'stage','group',o.p,(q,h)=>{
      H.box(ctx,60,170,1160,270,q,C.navy,h?C.coral:C.dusk);
      H.part(ctx,o,'path','edge',q,(r,b)=>H.line(ctx,[[160,397],[1120,397]],r,b?C.coral:C.tealLt,3,[8,9]));
      H.person(ctx,o,'subject',a.x,400,1.1,q);
      H.text(ctx,o,'camera-note','Fixed camera',640,220,q,36,C.textDim,'center');
    });
    const beats=[['hold-start',0,1,'Hold'],['move',1,5,'Move right'],['hold-end',5,6,'Hold']];
    beats.forEach(b=>H.part(ctx,o,b[0],'bar',o.p,(q,h)=>{
      const x=100+b[1]*180,w=(b[2]-b[1])*180;
      H.box(ctx,x,505,w,72,q,b[0]===a.phase?C.tealDk:C.navy,h?C.coral:C.tealLt);
      H.text(ctx,o,'label',b[3],x+w/2,553,q,36,C.text,'center');
    }));
    [0,1,5,6].forEach(n=>H.text(ctx,o,'tick-'+n,n+' s',100+n*180,625,o.p,36,C.textDim,'center'));
    H.part(ctx,o,'playhead','group',o.p,(q,h)=>{
      const x=100+180*a.time;H.line(ctx,[[x,484],[x,587]],q,h?C.coral:C.amber,4);
      H.dot(ctx,x,484,7,q,h?C.coral:C.amber);
    });
    H.note(ctx,o,'Desired timing only. Review the full generated clip.');
  });}
  H.register('promptingTiming',draw,{sample});
})();
