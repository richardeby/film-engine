/* EXPLAIN.audioDecibels.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'ratios'|'loudness', db:20 [0..40]}).
   ratios(db)->{amplitude:10^(db/20),power:10^(db/10)}. Equal impedance assumed.
   In ratios mode, omitted db scans 0..40 over 8 seconds using t.
   Equal dB distances mark equal ratios, not equal linear amplitude increments.
   Loudness mode explains the rough +10 dB / twice-loud rule and its limits.
   Parts: scale/tick-N, readout, probe, formulas; or physical,perception,reference.
   No absolute SPL, weighting, LUFS, safe exposure or universal loudness claims. */
(function(){
  'use strict';const EX=window.EXPLAIN,K=EX.kit,H=EX.audioKit,C=window.FLAT.C;
  function ratios(db=0){const d=H.clamp(db,0,-120,120);return {amplitude:10**(d/20),power:10**(d/10)};}
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    if(o.mode==='loudness'){
      H.title(ctx,o,'Level and perceived loudness','Physical level and perceived loudness are different.');
      H.part(ctx,o,'physical','card',(p,c)=>{H.box(ctx,60,185,540,360,C.ink,p);
        H.label(ctx,o,'title','Physical level change',90,245);
        H.label(ctx,o,'db','+10 dB',90,335,{size:60,color:c});
        H.label(ctx,o,'power','10× power',90,417);
        H.label(ctx,o,'amplitude','≈ 3.16× amplitude',90,483);
      },C.tealLt);
      H.part(ctx,o,'perception','card',(p,c)=>{H.box(ctx,680,185,540,360,C.ink,p);
        H.label(ctx,o,'title','Perceived loudness',710,245);
        (H.annotationEnabled(o, "perception-qualification") ? H.label(ctx,o,'rule','Often ≈ twice as loud',710,335,{color:c}) : undefined);
        H.annotation(ctx,o,'condition','A rough listening rule',710,417);
        H.annotation(ctx,o,'limit','Not a universal law',710,483);
        H.dot(ctx,1170,514,5+2*Math.sin(H.time(o)*2),c,p);
      },C.amber);
      H.annotation(ctx,o,'reference','0 dB means the reference ratio, not silence.',60,607);
      H.note(ctx,o,'Loudness depends on spectrum, duration, level and listener.');
    }else{
      const db=H.clamp(o.db,40*H.phase(o,8),0,40),v=ratios(db),X=x=>140+25*x;
      H.title(ctx,o,'Decibels: equal steps, multiplying ratios','Amplitude: 20 log₁₀(ratio) • power: 10 log₁₀(ratio)');
      H.part(ctx,o,'scale','axis',(p,c)=>{
        H.line(ctx,[[140,285],[1140,285]],c,3,p);
        for(let d=0;d<=40;d+=10)H.part(ctx,o,'tick-'+d,'mark',(q,k)=>{
          H.line(ctx,[[X(d),267],[X(d),303]],k,3,q);
          H.label(ctx,o,'db',d+' dB',X(d),230,{align:'center'});
          H.label(ctx,o,'amplitude',H.fmt(ratios(d).amplitude,2)+'×',X(d),365,{align:'center'});
        });
        H.label(ctx,o,'name','Amplitude ratio',140,429);
      },C.blueLt);
      H.part(ctx,o,'probe','mark',(p,c)=>H.dot(ctx,X(db),285,11,c,p),C.amber);
      H.part(ctx,o,'readout','group',()=>{
        H.label(ctx,o,'level','+'+H.fmt(db,1)+' dB',140,520,{size:44,color:C.amber});
        H.label(ctx,o,'amplitude','Amplitude '+H.fmt(v.amplitude,2)+'×',500,512);
        H.label(ctx,o,'power','Power '+H.fmt(v.power,2)+'×',500,567);
      });
      (H.annotationEnabled(o, "ratio-example") ? H.label(ctx,o,'formulas','+6.02 dB ≈ 2× amplitude ≈ 4× power',140,620) : undefined);
      H.note(ctx,o,'Equal impedance • amplitude is not perceived loudness.');
    }
  });}
  K.register('audioDecibels',{draw,ratios});
})();
