/* EXPLAIN.musicScales.draw(ctx,V,{p,t,alpha,labels,highlight,tonic:'C',
   mode:'major'|'natural-minor',degree:1..8}). model(o) returns notes/offsets/steps.
   tonic is A–G with optional # or b. Spelling follows successive letters;
   rare inputs may need double accidentals. Positions measure semitones.
   t pulses selected degree, default 1. Parts: title, ruler/tick-0..12,
   degree-1..8/{tone,name,number}, step-1..7/{line,name}, legend, note. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  const model=(o={})=>H.scale(o.tonic===undefined?'C':o.tonic,o.mode===undefined?'major':o.mode);
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const m=model(o);if(m.error)return H.error(ctx,o,m.error);
    const name=m.mode==='major'?'major':'natural minor',X=n=>110+85*n,selected=H.int(o.degree,1,1,8);
    H.title(ctx,o,H.display(m.tonic)+' '+name+' scale','Horizontal distance counts semitones.');
    H.part(ctx,o,'ruler','axis',()=>{for(let n=0;n<=12;n++)H.part(ctx,o,'tick-'+n,'mark',(p)=>H.line(ctx,[[X(n),510],[X(n),530]],C.textDim,2,p));});
    m.notes.forEach((note,i)=>H.part(ctx,o,'degree-'+(i+1),'node',(p,hot)=>{
      const x=X(m.offsets[i]);H.part(ctx,o,'tone','region',(q,h)=>H.dot(ctx,x,300,28,H.color(i+1===selected?F.mixHex(C.teal,C.amber,.65+.15*H.pulse(o)):C.teal,Math.max(h,hot)),q));
      H.text(ctx,o,'name',H.display(note),x,244,{size:40,align:'center'});
      H.text(ctx,o,'number',i+1,x,366,{align:'center',color:C.textDim});
    }));
    m.steps.forEach((step,i)=>H.part(ctx,o,'step-'+(i+1),'edge',()=>{
      const a=X(m.offsets[i]),b=X(m.offsets[i+1]);
      H.part(ctx,o,'line','edge',(p,hot)=>H.line(ctx,[[a,460],[a,448],[b,448],[b,460]],H.color(step===1?C.amber:C.blueLt,hot),4,p));
      H.text(ctx,o,'name',step===1?'H':'W',(a+b)/2,426,{align:'center',color:step===1?C.amber:C.blueLt});
    }));
    H.annotation(ctx,o,'legend','W = whole step = 2 semitones     H = half step = 1',640,600,{align:'center'});
    H.note(ctx,o,'Natural minor only • harmonic and melodic minor differ.');
  });}
  K.register('musicScales',{draw,model});
})();
