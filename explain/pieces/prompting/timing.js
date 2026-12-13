/* EXPLAIN.promptingTiming.draw(ctx,V,{p,t,alpha,labels,highlight,playhead,...parts}).
   Fixed illustrative six-second beat sheet: hold 0..1, move 1..5, hold 5..6.
   playhead is seconds clamped 0..6; default clamp(t,0,6), NEVER looped silently.
   The courier moves linearly right over exactly four seconds; camera stays
   fixed. sample(seconds) returns {time,phase,x,progress}; x spans 160..1120.
   Parts: stage,hold-start,move,hold-end,playhead and labels. Timings are desired
   intent, not a guarantee that any video model obeys a beat sheet. */
(function(){'use strict';
    const E=window.EXPLAIN,K=E.kit,H=E.promptingKit,F=window.FLAT,C=F.C;
  function sample(seconds){const time=F.clamp(K.number(seconds),0,6),progress=F.clamp((time-1)/4);return{time,progress,x:160+960*progress,phase:time<1?'hold-start':time<5?'move':'hold-end'};}
  function draw(ctx,V,options){H.draw(ctx,V,options,(o,time)=>{
    
    // The carrier hands off to the subject for the authored four-second move.
    // Only one geometry moves: timeline cue, then subject, then timeline cue.
    const demo=time<6?Math.min(1,H.ease(time,3,4)):time<10?1+time-6:5+H.ease(time,12,13);
    const a=sample(K.number(o.playhead,{fallback:demo}));
    const cursor=Number.isFinite(o.playhead)?a.time:time<6?H.ease(time,4,5.85):time<10?1:1+5*H.ease(time,10.3,12);
    // All cards, characters and labels are present before the mechanism starts.
    H.heading(ctx,o,'Motion and timing in a video prompt','A six-second example: hold, move right, hold');
    H.part(ctx,o,'stage','group',1,(q,h)=>{
      H.box(ctx,60,170,1160,270,q,C.navy,h?C.coral:C.dusk);
      H.part(ctx,o,'path','edge',q,(r,b)=>H.line(ctx,[[160,397],[1120,397]],r,b?C.coral:C.tealLt,3,[8,9]));
      H.person(ctx,o,'subject',a.x,400,1.1,q);
      H.text(ctx,o,'camera-note','Fixed camera',640,220,q,36,C.textDim,'center');
    });
    const beats=[['hold-start',0,1,'Hold'],['move',1,5,'Move right'],['hold-end',5,6,'Hold']];
    beats.forEach((b,i)=>H.part(ctx,o,b[0],'bar',1,(q,h)=>{
      const x=100+b[1]*180,w=(b[2]-b[1])*180;
      const active=Number.isFinite(o.playhead)?+(b[0]===a.phase):i===0?1-H.ease(time,5.85,6.15):i===1?H.ease(time,5.85,6.15)-H.ease(time,12,12.3):H.ease(time,12,12.3);
      H.box(ctx,x,505,w,72,q,F.mixHex(C.navy,C.tealDk,active),h?C.coral:C.tealLt);
      H.text(ctx,o,'label',b[3],x+w/2,553,q,36,C.text,'center');
    }));
    [0,1,5,6].forEach((n,i)=>H.text(ctx,o,'tick-'+n,n+' s',100+n*180,625,1,36,C.textDim,'center'));
    H.part(ctx,o,'playhead','group',1,(q,h)=>{
      const x=100+180*cursor;H.line(ctx,[[100,484],[1180,484]],q,h?C.coral:C.dusk,2);
      K.paint(ctx,{p:q,skipZero:false},()=>E.motion.mover(ctx,time,{color:h?C.coral:C.amber,
        echoes:Number.isFinite(o.playhead)?0:5,trail:.25*16/Math.max(14,K.number(o.duration,{fallback:16})),
        position:past=>[Number.isFinite(o.playhead)?x:100+180*(past<6?H.ease(past,4,5.85):past<10?1:1+5*H.ease(past,10.3,12)),484]}));
    });
    H.arrival(ctx,o,'move-arrival',[280,505,720,72],time,5.85);
    H.arrival(ctx,o,'hold-arrival',[1000,505,180,72],time,12);
    H.note(ctx,o,'Desired timing only. Review the full generated clip.');
  });}
  K.register('promptingTiming',{draw,sample});
})();
