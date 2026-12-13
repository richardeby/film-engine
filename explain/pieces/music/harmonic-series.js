/* EXPLAIN.musicHarmonics.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'spectrum'|'string',fundamental:110,harmonic:3}). fundamental 20..400 Hz.
   spectrum: first 8 harmonics, relative amplitude 1/n (illustrative, not universal).
   string: first 4 separate fixed-end modes, equal drawn amplitudes; time slowed
   by 220, y=sin(n*pi*x)*cos(2*pi*n*f1*t/220). Not a sum or measured instrument.
   model(o) gives frequencies, relative amplitudes and nodes; sample(n,x,o)
   returns normalized displacement. Parts: title, axis, harmonic-1..8/{bar,index,
   frequency}, or mode-1..4/{baseline,string,node-0..n,index,frequency}; note.
   No equal-tempered note names are assigned to the higher partials. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  function model(o={}){const fundamental=H.clamp(o.fundamental,110,20,400);return {fundamental,harmonics:Array.from({length:8},(_,i)=>({n:i+1,frequency:(i+1)*fundamental,amplitude:1/(i+1),nodes:Array.from({length:i+2},(_,j)=>j/(i+1))}))};}
  function sample(n=1,x=0,o={}){const order=H.int(n,1,1,8),f=H.clamp(o.fundamental,110,20,400);return Math.sin(order*Math.PI*H.clamp(x))*Math.cos(F.TAU*order*f*H.time(o)/220);}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const mode=o.mode===undefined?'spectrum':o.mode;if(!['spectrum','string'].includes(mode))return H.error(ctx,o,'mode: spectrum or string.');
    const m=model(o),selected=H.int(o.harmonic,3,1,mode==='string'?4:8);
    H.title(ctx,o,'The harmonic series','Fundamental '+H.fmt(m.fundamental)+' Hz • harmonic n has frequency n × f₁.');
    if(mode==='spectrum'){
      H.part(ctx,o,'axis','axis',(p,hot)=>{
        H.line(ctx,[[95,505],[1200,505]],H.color(C.textDim,hot),3,p);
        H.text(ctx,o,'frequency','Frequency (Hz)',640,618,{align:'center'});
      });
      m.harmonics.forEach(h=>H.part(ctx,o,'harmonic-'+h.n,'bar',(p,hot)=>{
        const x=150+(h.n-1)*145,col=H.color(h.n===selected?F.mixHex(C.amber,C.amberCore,.18*H.pulse(o)):C.teal,hot);
        H.part(ctx,o,'bar','bar',(q,k)=>H.box(ctx,x-22,505-275*h.amplitude,44,275*h.amplitude,H.color(col,k),q,5));
        H.text(ctx,o,'index','n='+h.n,x,192,{align:'center'});
        H.text(ctx,o,'frequency',H.fmt(h.frequency,1),x,562,{align:'center'});
      }));
      H.note(ctx,o,'Amplitudes 1/n: illustrative • real spectra vary.');
    }else{
      m.harmonics.slice(0,4).forEach(h=>H.part(ctx,o,'mode-'+h.n,'group',()=>{
        const y=235+(h.n-1)*108,col=h.n===selected?C.amber:C.tealLt;
        H.part(ctx,o,'baseline','axis',(p,hot)=>H.line(ctx,[[270,y],[990,y]],H.color(C.dusk,hot),2,p));
        H.part(ctx,o,'string','edge',(p,hot)=>H.line(ctx,Array.from({length:241},(_,j)=>[270+720*j/240,y-34*sample(h.n,j/240,o)]),H.color(col,hot),5,p));
        h.nodes.forEach((x,j)=>H.part(ctx,o,'node-'+j,'mark',(p,hot)=>H.dot(ctx,270+720*x,y,6,H.color(C.text,hot),p)));
        H.text(ctx,o,'index','n = '+h.n,80,y+12);
        H.text(ctx,o,'frequency',H.fmt(h.frequency,1)+' Hz',1050,y+12);
      }));
      H.note(ctx,o,'Ideal fixed string • equal drawn amplitudes • slowed ×220');
    }
  });}
  K.register('musicHarmonics',{draw,model,sample});
})();
