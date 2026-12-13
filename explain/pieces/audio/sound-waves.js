/* EXPLAIN.audioSoundWaves.draw(ctx,V,{p:1,t:0,alpha:1,labels:true,highlight,
   amplitude:.8 [0..1], frequency:440 [110..660], richness:.5 [0..1]}).
   Pressure/signal versus time, NOT a transverse picture of air motion.
   Three comparisons: amplitude, frequency, periodic timbre. Same 20 ms window.
   t scrolls phase at a slowed 0.5 cycles/s for 220 Hz. sample(ms,options).
   Parts: amplitude, frequency, timbre; each owns reference, changed and labels.
   Timbre example uses fundamental + third harmonic, peak-bounded by 1+richness.
   A steady harmonic spectrum illustrates only one contributor to timbre. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,F=window.FLAT,C=F.C;
  function sample(ms,o={}){const f=H.clamp(o.frequency,220,110,660),a=H.clamp(o.amplitude,.8,0,1),r=H.clamp(o.richness,0,0,1);
    const ph=F.TAU*(f*K.num(ms)/1000-F.mod(H.time(o),440)*f/440);
    return a*(Math.sin(ph)+r*Math.sin(3*ph))/(1+r);}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    H.title(ctx,o,'Sound: amplitude, frequency, timbre','Pressure / signal versus time • equal 20 ms windows');
    const rows=[['amplitude','Amplitude',225,{amplitude:.35},{amplitude:H.clamp(o.amplitude,.8,0,1)},'0.35 peak',H.fmt(H.clamp(o.amplitude,.8,0,1),2)+' peak'],
      ['frequency','Frequency',400,{frequency:220},{frequency:H.clamp(o.frequency,440,110,660)},'220 Hz',H.fmt(H.clamp(o.frequency,440,110,660))+' Hz'],
      ['timbre','Timbre',575,{richness:0},{richness:H.clamp(o.richness,.5,0,1)},'Sine','Sine + 3rd harmonic']];
    rows.forEach(([id,name,y,a,b,la,lb])=>H.part(ctx,o,id,'group',()=>{
      H.label(ctx,o,'name',name,56,y+10);
      [[a,la,350,'reference',C.blueLt],[b,lb,810,'changed',C.tealLt]].forEach(([opts,label,x,key,color])=>{
        H.part(ctx,o,key,'edge',(p,c)=>{H.line(ctx,[[x,y],[x+400,y]],F.rgba(C.blueLt,.3),2,p);
          H.curve(ctx,H.samples(u=>[x+400*u,y-45*sample(20*u,{amplitude:.8,frequency:220,t:H.time(o),...opts})]),c,p);},color);
        H.label(ctx,o,key+'-label',label,x,y-60);
      });
    }));
    H.note(ctx,o,'Slowed display • timbre also changes through time.');
  });}
  K.register('audioSoundWaves',{draw,sample});
})();
