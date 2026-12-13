/* EXPLAIN.decVoynich.draw(ctx,V,{p,t,alpha,labels,highlight})
   The codex, its parchment date, hypotheses and unaccepted solutions.
   Source: decipher fact ledger D093-D112 [BEI], [BEI-C], [UA11], [BL20], [MZ13].
   Invented squiggles and schematic book, not a manuscript reproduction.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;const EX=window.EXPLAIN,H=EX.decipher,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // A sample of parchment yields a date for the material, then that date
    // returns to the book. It never travels to the ink or the hypotheses.
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Voynich manuscript: not deciphered',x:48,y:62,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'}),6):undefined);
    H.part(ctx,o,'codex','book',hot=>{
      K.text(ctx,{text:'Beinecke MS 408',x:48,y:120,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.box(ctx,{x:48,y:143,w:540,h:210,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.path(ctx,{points:[[318,151],[318,344]],stroke:hot||C.tealLt,width:3,isolate:false});
      (()=>{
        for(let page=0;page<2;page++)for(let row=0;row<4;row++){
        const points=Array.from({length:18},(_,i)=>[70+page*270+i*12,175+row*46+Math.sin(i*1.7+row)*8]);K.path(ctx,{points:points,stroke:hot||C.textDim,width:3,isolate:false});
      }
      K.text(ctx,{text:'script (not copied)',x:48,y:394,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      })();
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
      [['Plants'],['Stars'],['Bathing','figures'],['Medallions'],['Herbs and jars'],['Starred text']].forEach((lines,i)=>(()=>{
        const x=48+(i%2)*306,y=414+Math.floor(i/2)*79;
        K.box(ctx,{x:x,y:y,w:290,h:73,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:lines,x:x+10,y:y+32,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:36});
      })());
    },1);
    H.part(ctx,o,'parchment-date','card',hot=>{
      K.box(ctx,{x:680,y:98,w:552,h:212,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Parchment:',x:700,y:141,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      H.resolve(ctx,H.progress(o,6.1,7.5),[696,152,532,96],()=>K.text(ctx,{text:['early 15th century','(radiocarbon, 1404-1438)'],x:700,y:189,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct',leading:48}));
      (()=>K.text(ctx,{text:'Ink not dated',x:700,y:285,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}))();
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
        const y=324+i*78;K.box(ctx,{x:680,y:y,w:552,h:70,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:700,y:y+30,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Hypothesis',x:1214,y:y+62,color:hot||C.blueLt,size:36,align:'right',weight:500,enter:'direct'});
      });
    },3);
    H.part(ctx,o,'claimed-solutions','slips',hot=>{
      K.box(ctx,{x:688,y:572,w:520,h:83,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.box(ctx,{x:684,y:568,w:520,h:83,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.box(ctx,{x:680,y:564,w:520,h:83,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Claimed solutions',x:700,y:599,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});(()=>{
        K.text(ctx,{text:'Not accepted',x:700,y:638,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      })();
    },4);
    ctx.save();ctx.translate(0,14);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Six section tabs; hypotheses are not ranked.'],x:48,y:686,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:42}),7):undefined);
    ctx.restore();
  });}K.register('decVoynich',{draw});
})();
