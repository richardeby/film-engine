/* EXPLAIN.audioEQ.draw(ctx,V,{p,t,alpha,labels,highlight,mode:'ranges'|'eq',
   center:1000 [100..8000], gain:6 [-12..12], width:1 [.25..2], probe:Hz}).
   eqGain(hz,o): illustrative Gaussian bell in dB on log2 frequency;
   width is its standard deviation in octaves, NOT filter Q/bandwidth.
   ranges: equal-tempered A4=440 note fundamentals (not complete spectra).
   Piano A0-C8; standard four-string bass E1-G4 with 24 frets;
   standard six-string guitar E2-E6 with 24 frets; flute C4-C7 common range.
   t scans a frequency marker; parts: axes, range-ID, or curve/center/probe.
   No measured instrument spectra or hardware EQ transfer function claimed. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,C=window.FLAT.C;
  const hz=n=>440*2**((n-69)/12);
  const ranges=[{id:'piano',name:'Piano',notes:'A0–C8',lo:hz(21),hi:hz(108)},
    {id:'bass',name:'Bass',notes:'E1–G4',lo:hz(28),hi:hz(67)},
    {id:'guitar',name:'Guitar',notes:'E2–E6',lo:hz(40),hi:hz(88)},
    {id:'flute',name:'Flute',notes:'C4–C7',lo:hz(60),hi:hz(96)}];
  function eqGain(f,o={}){const center=H.clamp(o.center,1000,100,8000),gain=H.clamp(o.gain,6,-12,12),width=H.clamp(o.width,1,.25,2);return gain*Math.exp(-.5*(Math.log2(Math.max(1,K.num(f,20))/center)/width)**2);}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    const eq=o.mode==='eq',probe=H.clamp(o.probe,20*1000**H.phase(o,8),20,20000);
    H.title(ctx,o,eq?'EQ: change a frequency region':'Where instrument fundamentals sit',eq?'Illustrative bell • gain varies smoothly across log frequency':'Fundamentals • A4 = 440 Hz • frequency in Hz (log)');
    if(eq){const g=H.plot(130,230,1050,300,Math.log10(20),Math.log10(20000),-12,12),X=f=>g.X(Math.log10(f));
      H.axes(ctx,o,'axes',g,[[Math.log10(20),'20'],[Math.log10(200),'200'],[Math.log10(2000),'2k'],[Math.log10(20000),'20k']],[[-12,'−12'],[0,'0'],[12,'+12']],'Frequency (Hz, log)','Gain (dB)');
      H.part(ctx,o,'curve','edge',(p,c)=>H.curve(ctx,H.samples(u=>{const f=20*1000**u;return[X(f),g.Y(eqGain(f,o))];}),c,p));
      H.part(ctx,o,'center','mark',(p,c)=>{const center=H.clamp(o.center,1000,100,8000);H.line(ctx,[[X(center),230],[X(center),530]],c,2,p,[6,8]);
        H.label(ctx,o,'label',H.fmt(center)+' Hz  •  '+H.fmt(H.clamp(o.gain,6,-12,12))+' dB',680,180);},C.amber);
      H.part(ctx,o,'probe','mark',(p,c)=>H.dot(ctx,X(probe),g.Y(eqGain(probe,o)),8,c,p),C.amberCore);
      H.note(ctx,o,'Illustrative bell • octave width, not hardware EQ.');
    }else{
      const X=f=>H.logX(f,340,850);
      H.part(ctx,o,'axes','axis',(p,c)=>{
        [20,200,2000,20000].forEach((f,i)=>{H.line(ctx,[[X(f),182],[X(f),561]],c,1,p,[4,8]);H.label(ctx,o,'tick-'+i,['20','200','2k','20k'][i],X(f),620,{align:'center'});});
      },C.blueLt);
      ranges.forEach((r,i)=>H.part(ctx,o,'range-'+r.id,'bar',(p,c)=>{const y=220+100*i;
        H.label(ctx,o,'name',r.name,56,y);H.label(ctx,o,'notes',r.notes,56,y+42,{color:C.textDim});
        H.box(ctx,X(r.lo),y-14,X(r.hi)-X(r.lo),30,c,p);
        H.label(ctx,o,'limits',H.fmt(r.lo,1)+'–'+H.fmt(r.hi,1)+' Hz',X(r.lo),y+56);
      }));
      H.part(ctx,o,'probe','mark',(p,c)=>H.line(ctx,[[X(probe),177],[X(probe),560]],c,3,p),C.amber);
      H.note(ctx,o,'Example fundamentals; harmonics extend higher.');
    }
  });}
  K.register('audioEQ',{draw,eqGain,ranges});
})();
