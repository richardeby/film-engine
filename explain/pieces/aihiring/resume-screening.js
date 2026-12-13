/* EXPLAIN.aihResumeScreening.draw(ctx,V,{p,t,alpha,labels,highlight})
   Read, match and rank six applications, with past decisions feeding the model.
   Source: aihiring fact ledger A001-A016 [UP18], [WC24], [DCWP-R]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // One application batch passes through reading, matching and ranking.
    // All context is already visible; each result changes only after arrival.
    o.beats=[
      {key:'read',owner:'fields',start:2,end:4.6,route:[[326,440],[390,440],[390,574],[430,574]],target:[410,360,250,230]},
      {key:'match',owner:'scores',start:6,end:8.7,route:[[640,574],[694,574],[694,374],[730,374]],target:[730,330,170,300]},
      {key:'rank',owner:'shortlist',start:10.4,end:13.2,route:[[890,440],[960,440],[960,552],[995,552]],label:'A B C',target:[975,360,240,230]}
    ];
    H.title(ctx,o,'AI resume screening');
    H.part(ctx,o,'requirements','card',hot=>{
      H.box(ctx,64,108,600,195,hot||C.blueLt);
      ['Warehouse shift lead (fictional)','forklift license','scheduling experience','inventory software'].forEach((s,i)=>H.text(ctx,s,84,150+i*44,hot||(i?C.text:C.tealLt)));
    },0);
    H.part(ctx,o,'training-box','card',hot=>{
      H.box(ctx,720,108,495,150,hot||C.blueLt);
      ['Past hiring decisions','(fictional)','Bias can enter here'].forEach((s,i)=>H.text(ctx,s,740,150+i*43,hot||(i===2?C.amber:C.text)));
      H.arrow(ctx,[[965,268],[965,305],[790,305],[790,332]],hot||C.amber);
    },1);
    H.part(ctx,o,'applications','cards',hot=>{
      H.text(ctx,'Applications',64,348,hot||C.tealLt);
      ['A','B','C','D','E','F'].forEach((s,i)=>{const x=64+(i%3)*90,y=370+Math.floor(i/3)*80;H.box(ctx,x,y,70,60,hot||C.blueLt);H.text(ctx,s,x+35,y+42,hot||C.text,36,'center');});
      H.text(ctx,'(fictional)',64,565,hot||C.textDim);
      H.arrow(ctx,[[340,440],[390,440]],hot||C.amber);
    },2);
    H.part(ctx,o,'fields','card',hot=>{
      H.box(ctx,410,360,250,230,hot||C.tealLt);
      ['Read','Skills','Experience','Licenses'].forEach((s,i)=>H.text(ctx,s,430,404+i*52,hot||(i?C.text:C.tealLt)));
      H.growLine(ctx,[[430,575],[636,575]],H.effect(o,'read'),hot||C.tealLt);
      H.arrow(ctx,[[670,440],[712,440]],hot||C.amber);
    },3);
    H.part(ctx,o,'scores','table',hot=>{
      H.text(ctx,'Match',740,360,hot||C.tealLt);
      [.82,.77,.74,.61,.58,.40].forEach((s,i)=>H.text(ctx,'ABCDEF'[i]+'  '+(s*H.effect(o,'match')).toFixed(2),740,404+i*42,hot||C.text));
      H.arrow(ctx,[[905,440],[950,440]],hot||C.amber);
    },4);
    H.part(ctx,o,'shortlist','selection',hot=>{
      H.box(ctx,975,360,240,230,hot||C.tealLt);
      H.text(ctx,'Rank',995,404,hot||C.tealLt);
      H.text(ctx,'Shortlist',995,451,hot||C.text);
      H.text(ctx,'A  B  C',995,518,hot||C.amber);
      H.growLine(ctx,[[995,552],[1188,552]],H.effect(o,'rank'),hot||C.amber,5);
    },5);
    H.note(ctx,o,['One invented job; match scores do not measure accuracy.']);
  });}
  H.register('aihResumeScreening',{draw});
})();
