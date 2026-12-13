/* EXPLAIN.audioFilter.draw(ctx,V,{p,t,alpha,labels,highlight,
   cutoff:1000 [100..10000], q:.70710678 [.5..3], probe:Hz}).
   response(hz,o) -> {magnitude,phase,db}. Analog second-order low-pass:
   H(jr)=1/(1-r*r+j*r/Q), r=f/f0. f0 is the cutoff-control setting;
   gain at f0 is Q; -3.01 dB only when Q=1/sqrt(2). Resonant peak for Q>1/sqrt(2).
   Log frequency 20 Hz..20 kHz, dB display -48..12 with low tail clipped.
   t drives a frequency probe over 8 s; explicit probe overrides.
   Parts: axes, response, reference, cutoff, probe, readout. No DSP/audio output. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,C=window.FLAT.C;
  function response(hz,o={}){const z=H.lowpass(hz,H.clamp(o.cutoff,1000,100,10000),H.clamp(o.q,Math.SQRT1_2,.5,3));return {...z,db:H.db(z.magnitude)};}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const f0=H.clamp(o.cutoff,1000,100,10000),q=H.clamp(o.q,Math.SQRT1_2,.5,3),probe=H.clamp(o.probe,20*1000**H.phase(o,8),20,20000);
    const g=H.plot(130,230,1050,300,Math.log10(20),Math.log10(20000),-48,12),X=f=>g.X(Math.log10(f));
    H.title(ctx,o,'Low-pass: cutoff and resonance','Second-order analog model • high frequencies are attenuated');
    H.axes(ctx,o,'axes',g,[[Math.log10(20),'20'],[Math.log10(200),'200'],[Math.log10(2000),'2k'],[Math.log10(20000),'20k']],[[12,'+12'],[0,'0'],[-24,'−24'],[-48,'−48']],'Frequency (Hz, log)','Gain (dB)');
    H.part(ctx,o,'reference','edge',(p,c)=>H.line(ctx,[[130,g.Y(0)],[1180,g.Y(0)]],c,2,p,[7,7]),C.textDim);
    H.part(ctx,o,'response','edge',(p,c)=>H.curve(ctx,H.samples(u=>{const f=20*1000**u;return[X(f),g.Y(Math.max(-48,response(f,o).db))];}),c,p,5));
    H.part(ctx,o,'cutoff','mark',(p,c)=>{const x=X(f0);H.line(ctx,[[x,230],[x,530]],c,3,p,[7,7]);
      H.label(ctx,o,'label','f₀ = '+H.fmt(f0)+' Hz',790,163,{color:C.amber});},C.amber);
    H.part(ctx,o,'probe','mark',(p,c)=>H.dot(ctx,X(probe),g.Y(Math.max(-48,response(probe,o).db)),8,c,p),C.amberCore);
    H.label(ctx,o,'readout','Q = '+H.fmt(q,2)+' • at f₀: '+H.fmt(H.db(q),1)+' dB',130,163);
    H.note(ctx,o,'f₀ is −3 dB only at Q ≈ 0.707 • curve floor: −48 dB.');
  });}
  K.register('audioFilter',{draw,response});
})();
