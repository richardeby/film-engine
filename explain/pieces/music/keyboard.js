/* EXPLAIN.musicKeyboard.draw(ctx,V,{p,t,alpha,labels,highlight,
   spelling:'both'|'sharp'|'flat',active:'C4'|['C4',...] }). C4 through C5.
   active uses stable physical-key IDs (C#4, D#4, F#4, G#4, A#4 for black keys).
   t pulses active keys; pitch/key geometry never changes. Not an audio keyboard.
   Parts: title, keyboard/key-C4 etc. (key-Cs4 for C#4), each owns surface/name
   and optional alternate label; semitone, note. layout() returns exact key data. */
(function(){
  'use strict';const F=window.FLAT,H=EXPLAIN.musicKit,C=F.C,K=window.EXPLAIN.kit;
  function layout(){const whites=['C4','D4','E4','F4','G4','A4','B4','C5'];
    return whites.map((note,i)=>({id:'key-'+note,note,x:100+i*135,y:240,w:135,h:300,black:false})).concat(
      [[0,'C#4','Db4'],[1,'D#4','Eb4'],[3,'F#4','Gb4'],[4,'G#4','Ab4'],[5,'A#4','Bb4']].map(([i,note,flat])=>({id:'key-'+note.replace('#','s'),note,flat,x:100+(i+1)*135-41,y:240,w:82,h:184,black:true})));}
  function draw(ctx,V,o={}){return H.stage(ctx,V,o,()=>{
    const spelling=o.spelling===undefined?'both':o.spelling;
    if(!['both','sharp','flat'].includes(spelling))return H.error(ctx,o,'spelling: both, sharp, or flat.');
    H.title(ctx,o,'Keyboard and note names','C4 is middle C • the pattern repeats at the next C.');
    const active=Array.isArray(o.active)?o.active:[o.active===undefined?'C4':o.active];
    H.part(ctx,o,'keyboard','group',()=>layout().forEach(k=>H.part(ctx,o,k.id,'region',(p,hot)=>{
      const selected=active.includes(k.note),base=k.black?C.ink:C.text;
      H.part(ctx,o,'surface','region',(q,h)=>{H.box(ctx,k.x+2,k.y,k.w-4,k.h,H.color(selected?F.mixHex(base,C.amber,.65+.15*H.pulse(o)):base,Math.max(h,hot)),q,5);});
      const name=k.black?(spelling==='flat'?k.flat:k.note).slice(0,-1):k.note;
      H.text(ctx,o,'name',H.display(name),k.x+k.w/2,k.black?309:510,{align:'center',size:k.black?36:40,color:k.black?C.text:C.ink});
      if(k.black&&spelling==='both')H.text(ctx,o,'alternate',H.display(k.flat.slice(0,-1)),k.x+k.w/2,365,{align:'center',color:C.text});
    })));
    H.part(ctx,o,'semitone','edge',(p,hot)=>{
      H.arrow(ctx,[100+2.5*135,590],[100+3.5*135,590],H.color(C.amber,hot),p);
      H.text(ctx,o,'caption','E–F: one semitone',640,638,{align:'center',color:C.amber});
    });
    H.note(ctx,o,'E–F and B–C: no black key • shared names assume 12-TET.');
  });}
  K.register('musicKeyboard',{draw,layout});
})();
