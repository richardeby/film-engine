/* EXPLAIN.decVoynich.draw(ctx,V,{p,t,alpha,labels,highlight})
   The codex, its parchment date, hypotheses and unaccepted solutions.
   Source: decipher fact ledger D093-D112 [BEI], [BEI-C], [UA11], [BL20], [MZ13].
   Invented squiggles and schematic book, not a manuscript reproduction.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Voynich manuscript: not deciphered');
    H.part(ctx,o,'codex','book',hot=>{
      H.text(ctx,'Beinecke MS 408',48,120,hot||C.tealLt);
      H.box(ctx,48,143,540,210,hot||C.tealLt);H.line(ctx,[[318,151],[318,344]],hot||C.tealLt);
      for(let page=0;page<2;page++)for(let row=0;row<4;row++){
        const points=Array.from({length:18},(_,i)=>[70+page*270+i*12,175+row*46+Math.sin(i*1.7+row)*8]);H.line(ctx,points,hot||C.textDim,3);
      }
      H.text(ctx,'script (not copied)',48,394,hot||C.textDim);
    },0);
    H.part(ctx,o,'section-tabs','tabs',hot=>{
      [['Plants'],['Stars'],['Bathing','figures'],['Medallions'],['Herbs and jars'],['Starred text']].forEach((lines,i)=>{
        const x=48+(i%2)*306,y=414+Math.floor(i/2)*79;
        H.box(ctx,x,y,290,73,hot||C.tealLt);H.lines(ctx,lines,x+10,y+32,hot||C.text,36);
      });
    },1);
    H.part(ctx,o,'parchment-date','card',hot=>{
      H.box(ctx,680,98,552,212,hot||C.blueLt);
      H.lines(ctx,['Parchment:','early 15th century','(radiocarbon, 1404-1438)','Ink not dated'],700,141,hot||C.text,48);
    },2);
    H.part(ctx,o,'hypotheses','cards',hot=>{
      ['Hoax?','Cipher?','Unknown language?'].forEach((s,i)=>{
        const y=324+i*78;H.box(ctx,680,y,552,70,hot||C.blueLt);H.text(ctx,s,700,y+30,hot||C.text);H.text(ctx,'Hypothesis',1214,y+62,hot||C.blueLt,36,'right');
      });
    },3);
    H.part(ctx,o,'claimed-solutions','slips',hot=>{
      H.box(ctx,696,580,520,83,hot||C.blueLt);H.box(ctx,688,572,520,83,hot||C.blueLt);H.box(ctx,680,564,520,83,hot||C.tealLt);
      H.text(ctx,'Claimed solutions',700,599,hot||C.text);H.text(ctx,'Not accepted',700,638,hot||C.amber);
    },4);
    H.note(ctx,o,['Six section tabs; hypotheses are not ranked.']);
  });}H.register('decVoynich',{draw});
})();
