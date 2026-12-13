/* EXPLAIN.decVoynich.draw(ctx,V,{p,t,alpha,labels,highlight})
   The codex, its parchment date, hypotheses and unaccepted solutions.
   Source: decipher fact ledger D093-D112 [BEI], [BEI-C], [UA11], [BL20], [MZ13].
   Invented squiggles and schematic book, not a manuscript reproduction.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // A sample of parchment yields a date for the material, then that date
    // returns to the book. It never travels to the ink or the hypotheses.
    H.title(ctx,o,'Voynich manuscript: not deciphered');
    H.part(ctx,o,'codex','book',hot=>{
      H.text(ctx,'Beinecke MS 408',48,120,hot||C.tealLt);
      H.box(ctx,48,143,540,210,hot||C.tealLt);H.line(ctx,[[318,151],[318,344]],hot||C.tealLt);
      H.reveal(ctx,o,0.18,0.23,()=>{
        for(let page=0;page<2;page++)for(let row=0;row<4;row++){
        const points=Array.from({length:18},(_,i)=>[70+page*270+i*12,175+row*46+Math.sin(i*1.7+row)*8]);H.line(ctx,points,hot||C.textDim,3);
      }
      H.text(ctx,'script (not copied)',48,394,hot||C.textDim);
      });
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:1.4,end:6.1+.2*o.clockScale,trail:.25*o.clockScale,
        color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[572,337],[634,337],[634,160],[698,160]],H.progress({clock:time},1.4,6.1)),
          alpha:F.smooth(F.seg(time,1.4,1.4+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,6.1,6.1+.2*o.clockScale)))
        })
      }));
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,13,13+.3*o.clockScale),[48,143,540,210]));
    },0);
    H.part(ctx,o,'section-tabs','tabs',hot=>{
      [['Plants'],['Stars'],['Bathing','figures'],['Medallions'],['Herbs and jars'],['Starred text']].forEach((lines,i)=>H.reveal(ctx,o,.28+i*.025,.28+i*.025,()=>{
        const x=48+(i%2)*306,y=414+Math.floor(i/2)*79;
        H.box(ctx,x,y,290,73,hot||C.tealLt);H.lines(ctx,lines,x+10,y+32,hot||C.text,36);
      }));
    },1);
    H.part(ctx,o,'parchment-date','card',hot=>{
      H.box(ctx,680,98,552,212,hot||C.blueLt);
      H.text(ctx,'Parchment:',700,141,hot||C.text);
      H.resolve(ctx,H.progress(o,6.1,7.5),[696,152,532,96],()=>H.lines(ctx,['early 15th century','(radiocarbon, 1404-1438)'],700,189,hot||C.text,48));
      H.reveal(ctx,o,.56,.56,()=>H.text(ctx,'Ink not dated',700,285,hot||C.text));
      H.overlay(ctx,o,()=>EX.motion.arrival(ctx,F.seg(o.clock,6.1,6.1+.3*o.clockScale),[680,98,552,212]));
      H.overlay(ctx,o,()=>EX.motion.mover(ctx,o.clock,{
        start:9,end:13+.2*o.clockScale,trail:.25*o.clockScale,
        label:'1404-1438'||undefined,color:hot||C.amber,minWidth:64,
        sample:time=>({
          point:EX.motion.moverPoint([[952,220],[462,220],[462,337]],H.progress({clock:time},9,13)),
          alpha:F.smooth(F.seg(time,9,9+.18*o.clockScale))*(1-F.smooth(F.seg(o.clock,13,13+.2*o.clockScale)))
        })
      }));
    },2);
    H.part(ctx,o,'hypotheses','cards',hot=>{
      ['Hoax?','Cipher?','Unknown language?'].forEach((s,i)=>{
        const y=324+i*78;H.box(ctx,680,y,552,70,hot||C.blueLt);H.text(ctx,s,700,y+30,hot||C.text);H.text(ctx,'Hypothesis',1214,y+62,hot||C.blueLt,36,'right');
      });
    },3);
    H.part(ctx,o,'claimed-solutions','slips',hot=>{
      H.box(ctx,688,572,520,83,hot||C.blueLt);H.box(ctx,684,568,520,83,hot||C.blueLt);H.box(ctx,680,564,520,83,hot||C.tealLt);
      H.text(ctx,'Claimed solutions',700,599,hot||C.text);H.reveal(ctx,o,0.91,0.91,()=>{
        H.text(ctx,'Not accepted',700,638,hot||C.amber);
      });
    },4);
    ctx.save();ctx.translate(0,14);
    H.note(ctx,o,['Six section tabs; hypotheses are not ranked.']);
    ctx.restore();
  });}H.register('decVoynich',{draw});
})();
