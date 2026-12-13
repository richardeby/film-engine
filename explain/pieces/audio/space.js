/* EXPLAIN.audioSpace.draw(ctx,V,{p,t,alpha,labels,highlight,
   delay:.4 [.15...7], feedback:.55 [0...8], rt60:1.8 [.5..3], cursor:seconds}).
   Two normalized positive magnitude schematics: discrete delay taps and a
   deterministic dense reverb tail. Not signed waveforms or a measured room IR.
   delayTaps(o): dry tap at 0 plus up to six echoes within 3 s, gain=feedback^n.
   reverbAmplitude(seconds,o)=10^(-3*t/rt60), -60 dB at RT60; tail begins at .08 s.
   t/cursor moves a time probe; p builds marks. Parts: delay/reverb own axes,
   dry,echo-N or reflection-N,decay,rt60-marker,probe and captions.
   RT60 marker is elapsed from reverb onset. No room geometry or wet/dry mix. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,C=window.FLAT.C;
  function delayTaps(o={}){const d=H.clamp(o.delay,.4,.15,.7),f=H.clamp(o.feedback,.55,0,.8),out=[{time:0,gain:1}];
    for(let n=1;n<=6&&n*d<=3;n++)out.push({time:n*d,gain:f**n});return out;}
  function reverbAmplitude(t,o={}){return t<0?0:10**(-3*K.num(t)/H.clamp(o.rt60,1.8,.5,3));}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    H.title(ctx,o,'Delay and reverb','Delay: distinct repeats • reverb: a dense, decaying tail');
    const cursor=H.clamp(o.cursor,H.time(o),0,3.2),duration=3.2,rt=H.clamp(o.rt60,1.8,.5,3);
    [['delay',220],['reverb',470]].forEach(([id,y])=>H.part(ctx,o,id,'group',()=>{
      const X=t=>310+880*t/duration,base=y+87;
      H.label(ctx,o,'name',id==='delay'?'Delay':'Reverb',56,y);
      H.part(ctx,o,'axes','axis',(p,c)=>{H.line(ctx,[[310,base],[1190,base]],c,2,p);[0,1,2,3].forEach(n=>H.label(ctx,o,'tick-'+n,n+' s',X(n),base+43,{align:'center'}));});
      H.part(ctx,o,'dry','mark',(p,c)=>H.line(ctx,[[310,base],[310,base-110]],c,7,p),C.blueLt);
      if(id==='delay'){
        delayTaps(o).slice(1).forEach((tap,i)=>H.part(ctx,o,'echo-'+(i+1),'mark',(p,c)=>H.line(ctx,[[X(tap.time),base],[X(tap.time),base-110*tap.gain]],c,7,p),C.amber));
        H.label(ctx,o,'settings',H.fmt(H.clamp(o.delay,.4,.15,.7),2)+' s spacing • feedback '+H.fmt(H.clamp(o.feedback,.55,0,.8),2),310,163);
      }else{
        for(let i=0;i<64;i++){const at=.08+i*3/64,gain=reverbAmplitude(at-.08,o)*(.5+.5*Math.abs(Math.sin(i*2.399)));
          H.part(ctx,o,'reflection-'+i,'mark',(p,c)=>H.line(ctx,[[X(at),base],[X(at),base-110*gain]],c,3,p));}
        H.part(ctx,o,'decay','edge',(p,c)=>H.curve(ctx,H.samples(u=>[X(.08+u*3),base-110*reverbAmplitude(u*3,o)]),c,p,3),C.amber);
        H.part(ctx,o,'rt60-marker','mark',(p,c)=>{H.line(ctx,[[X(.08+rt),base-120],[X(.08+rt),base]],c,2,p,[5,7]);
          H.label(ctx,o,'label','RT60 = '+H.fmt(rt)+' s (−60 dB)',310,416);},C.amber);
      }
      H.part(ctx,o,'probe','mark',(p,c)=>H.dot(ctx,X(cursor),base,7,c,p),C.amberCore);
    }));
    H.note(ctx,o,'Synthetic magnitude sketch, not a measured room response.');
  });}
  K.register('audioSpace',{draw,delayTaps,reverbAmplitude});
})();
