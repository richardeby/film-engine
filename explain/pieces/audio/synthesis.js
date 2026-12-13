/* EXPLAIN.audioSynthesis.draw(ctx,V,{p,t,alpha,labels,highlight,
   fundamental:220 [80..440], cutoff:700 [100..4000], gain:.55 [0..1]}).
   Nine-harmonic saw -> second-order Butterworth analog low-pass -> gain.
   signal(cycles,options,stage:'oscillator'|'filter'|'amplifier') is the same
   Fourier sum used in the diagrams, including each harmonic's filter phase.
   t advances a slowed phase, not real audio time. Parts: oscillator, filter,
   amplifier own wave/captions; route-0/1 own signal markers; envelope is an
   illustrative control block. Static gain shown; ADSR is a separate asset. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,F=window.FLAT,C=F.C;
  function signal(cycles,o={},stage='oscillator'){
    const f=H.clamp(o.fundamental,220,80,440),f0=H.clamp(o.cutoff,700,100,4000),gain=H.clamp(o.gain,.55,0,1);let v=0;
    for(let n=1;n<=9;n++){const a=2/Math.PI*(n%2?1:-1)/n,z=H.lowpass(n*f,f0);
      v+=a*(stage==='oscillator'?1:z.magnitude)*Math.sin(F.TAU*n*K.num(cycles)+(stage==='oscillator'?0:z.phase));}
    return v*(stage==='amplifier'?gain:1);
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    H.title(ctx,o,'Subtractive synthesis','Generate harmonics → remove some → control the level');
    const cards=[['oscillator','Oscillator','9-harmonic saw',H.fmt(H.clamp(o.fundamental,220,80,440))+' Hz',C.teal],
      ['filter','Filter','Low-pass',H.fmt(H.clamp(o.cutoff,700,100,4000))+' Hz cutoff',C.blue],
      ['amplifier','Amplifier','Amplitude gain',H.fmt(H.clamp(o.gain,.55,0,1)*100)+'%',C.teal]];
    cards.forEach(([id,name,line,value,col],i)=>{const x=60+i*420;
      H.part(ctx,o,id,'card',(p,c)=>{
        H.box(ctx,x,190,320,350,F.mixHex(C.ink,c,.24),p);
        H.label(ctx,o,'name',name,x+160,246,{align:'center'});
        H.part(ctx,o,'wave','edge',(v,k)=>H.curve(ctx,H.samples(u=>[x+25+270*u,345-63*signal(2*u-H.phase(o,5),o,id)]),k,v));
        H.label(ctx,o,'kind',line,x+160,448,{align:'center'});
        H.label(ctx,o,'value',value,x+160,501,{align:'center'});
      },col);
      if(i<2)H.part(ctx,o,'route-'+i,'edge',(p,c)=>{H.arrow(ctx,[x+333,350],[x+402,350],c,p);H.dot(ctx,x+333+69*H.phase(o,2),350,6,c,p);},C.amber);
    });
    H.part(ctx,o,'envelope','group',(p,c)=>{
      H.annotation(ctx,o,'label','Envelope can drive gain',570,610);
      if(o.labels !== false) H.arrow(ctx,[1060,598],[1060,551],c,p);
    },C.amber);
    H.note(ctx,o,'Shared scale • steady-state model • symbolic control.');
  });}
  K.register('audioSynthesis',{draw,signal});
})();
