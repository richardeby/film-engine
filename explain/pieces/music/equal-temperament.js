/* EXPLAIN.musicTemperament.draw(ctx,V,{p,t,alpha,labels,highlight,n:7}).
   Twelve-tone equal temperament anchored to A4=440 Hz. Integer n=0..12 selects
   a semitone above A4. t pulses its point; axes remain linear in Hz/semitones.
   frequency(n) accepts finite real n (guarded to -120..120); ratio=2**(1/12).
   Parts: title, frequency-axis/{tick-440,tick-660,tick-880}, curve,
   semitone-0..12/{point,number}, ratio, selected, note. Not just intonation. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,ratio=Math.pow(2,1/12),K=window.EXPLAIN.kit;
  const frequency=(n=0)=>440*Math.pow(2,H.clamp(n,0,-120,120)/12);
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const n=H.int(o.n,7,0,12),X=i=>150+i*85,Y=f=>515-(f-440)*.62;
    H.title(ctx,o,'Twelve-tone equal temperament','f(n) = 440 × 2^(n/12) Hz • n semitones above A4');
    (H.annotationEnabled(o, "ratio-explanation") ? H.text(ctx,o,'ratio','Each semitone: × 2^(1/12) ≈ 1.059463',640,184,{align:'center',color:C.amber}) : undefined);
    H.part(ctx,o,'frequency-axis','axis',()=>[440,660,880].forEach(f=>H.part(ctx,o,'tick-'+f,'axis',(p,hot)=>{
      H.line(ctx,[[142,Y(f)],[1180,Y(f)]],H.color(F.mixHex(C.ink,C.blueLt,.3),hot),2,p,[4,8]);
      H.text(ctx,o,'value',f,125,Y(f)+12,{align:'right',color:C.textDim});
    })));
    H.part(ctx,o,'curve','edge',(p,hot)=>H.line(ctx,Array.from({length:193},(_,i)=>[X(i/16),Y(frequency(i/16))]),H.color(C.tealLt,hot),4,p));
    for(let i=0;i<=12;i++)H.part(ctx,o,'semitone-'+i,'node',(p,hot)=>{
      const selected=i===n;
      H.part(ctx,o,'point','region',(q,h)=>H.dot(ctx,X(i),Y(frequency(i)),selected?11:7,H.color(selected?F.mixHex(C.amber,C.amberCore,.2*H.pulse(o)):C.tealLt,Math.max(hot,h)),q));
      H.text(ctx,o,'number',i,X(i),570,{align:'center',color:selected?C.amber:C.textDim});
    });
    (H.annotationEnabled(o, "selected-summary") ? H.text(ctx,o,'selected','n = '+n+'  →  '+H.fmt(frequency(n))+' Hz'+(n===0?' (A4)':n===12?' (A5)':''),640,627,{align:'center',color:C.amber,size:40}) : undefined);
    H.note(ctx,o,'Equal pitch steps: equal ratios, not equal Hz differences.');
  });}
  K.register('musicTemperament',{draw,frequency,ratio});
})();
