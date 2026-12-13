/* EXPLAIN.audioADSR.draw(ctx,V,{p,t,alpha,labels,highlight,
   attack:.4 [.1..1.5], decay:.6 [.1..1.5], sustain:.45 [0..1],
   hold:1.4 [.2..3], release:1 [.1..2], cursor:seconds}).
   Linear amplitude envelope. Note-off follows attack+decay+hold.
   t/cursor moves a marker, clamped to the one-shot envelope; p reveals it.
   state(o) returns durations, noteOff,total; value(seconds,o) returns [0..1].
   Parts: axes, attack, decay, sustain, release (with captions), gate, playhead.
   Sustain is a level; hold is the chosen key-held time, not an ADSR parameter.
   Simplified: no retrigger, early note-off, exponential curves or audio engine. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,C=window.FLAT.C;
  function state(o={}){const a=H.clamp(o.attack,.4,.1,1.5),d=H.clamp(o.decay,.6,.1,1.5),s=H.clamp(o.sustain,.45,0,1),h=H.clamp(o.hold,1.4,.2,3),r=H.clamp(o.release,1,.1,2);
    return {a,d,s,h,r,noteOff:a+d+h,total:a+d+h+r};}
  function value(t,o={}){const q=state(o);t=K.num(t);if(t<0)return 0;if(t<q.a)return t/q.a;if(t<q.a+q.d)return 1-(1-q.s)*(t-q.a)/q.d;if(t<q.noteOff)return q.s;if(t<q.total)return q.s*(1-(t-q.noteOff)/q.r);return 0;}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const q=state(o),g=H.plot(130,210,1040,280,0,q.total,0,1),time=H.clamp(o.cursor,H.time(o),0,q.total);
    H.title(ctx,o,'ADSR: shape a note over time','Attack → decay → sustain while held → release at note-off');
    H.axes(ctx,o,'axes',g,[[0,'0'],[q.total,H.fmt(q.total)+' s']],[[0,'0'],[1,'1']],null,'Amplitude gain');
    const stages=[['attack',[[0,0],[q.a,1]],'Attack',H.fmt(q.a)+' s',C.tealLt],
      ['decay',[[q.a,1],[q.a+q.d,q.s]],'Decay',H.fmt(q.d)+' s',C.blueLt],
      ['sustain',[[q.a+q.d,q.s],[q.noteOff,q.s]],'Sustain',H.fmt(q.s*100)+'% level',C.amber],
      ['release',[[q.noteOff,q.s],[q.total,0]],'Release',H.fmt(q.r)+' s',C.tealLt]];
    stages.forEach(([id,pts,label,v,color],i)=>H.part(ctx,o,id,'edge',(p,c)=>{
      H.curve(ctx,pts.map(([x,y])=>[g.X(x),g.Y(y)]),c,p,6);
      H.label(ctx,o,'name',label,180+i*290,572,{align:'center',color});
      H.label(ctx,o,'value',v,180+i*290,618,{align:'center'});
    },color));
    H.part(ctx,o,'gate','mark',(p,c)=>{const x=g.X(q.noteOff);H.line(ctx,[[x,180],[x,490]],c,2,p,[6,7]);
      H.label(ctx,o,'label','Note-off',Math.min(1050,x),164,{align:'center',color:C.coral});},C.coral);
    H.part(ctx,o,'playhead','mark',(p,c)=>H.dot(ctx,g.X(time),g.Y(value(time,o)),9,c,p),C.amberCore);
    H.note(ctx,o,'Linear segments • sustain is a level, not a duration.');
  });}
  K.register('audioADSR',{draw,state,value});
})();
