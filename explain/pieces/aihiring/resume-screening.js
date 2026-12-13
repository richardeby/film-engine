/* EXPLAIN.aihResumeScreening.draw(ctx,V,{p,t,alpha,labels,highlight})
   Read, match and rank six applications, with past decisions feeding the model.
   Source: aihiring fact ledger A001-A016 [UP18], [WC24], [DCWP-R]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // One application batch passes through reading, matching and ranking.
    // All context is already visible; each result changes only after arrival.
    o.beats=[
      {key:'read',owner:'fields',start:2,end:4.6,route:[[326,440],[390,440],[390,574],[430,574]],target:[410,360,250,230]},
      {key:'match',owner:'scores',start:6,end:8.7,route:[[640,574],[694,574],[694,374],[730,374]],target:[730,330,170,300]},
      {key:'rank',owner:'shortlist',start:10.4,end:13.2,route:[[890,440],[960,440],[960,552],[995,552]],label:'A B C',target:[975,360,240,230]}
    ];
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'AI resume screening',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'requirements','card',hot=>{
      K.box(ctx,{x:64,y:108,w:600,h:195,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      ['Warehouse shift lead (fictional)','forklift license','scheduling experience','inventory software'].forEach((s,i)=>K.text(ctx,{text:s,x:84,y:150+i*44,color:hot||(i?C.text:C.tealLt),size:36,align:'left',weight:500,enter:'direct'}));
    },0);
    H.part(ctx,o,'training-box','card',hot=>{
      K.box(ctx,{x:720,y:108,w:495,h:150,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      ['Past hiring decisions','(fictional)','Bias can enter here'].forEach((s,i)=>K.text(ctx,{text:s,x:740,y:150+i*43,color:hot||(i===2?C.amber:C.text),size:36,align:'left',weight:500,enter:'direct'}));
      K.path(ctx,{points:[[965,268],[965,305],[790,305],[790,332]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },1);
    H.part(ctx,o,'applications','cards',hot=>{
      K.text(ctx,{text:'Applications',x:64,y:348,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      ['A','B','C','D','E','F'].forEach((s,i)=>{const x=64+(i%3)*90,y=370+Math.floor(i/3)*80;K.box(ctx,{x:x,y:y,w:70,h:60,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:x+35,y:y+42,color:hot||C.text,size:36,align:'center',weight:500,enter:'direct'});});
      K.text(ctx,{text:'(fictional)',x:64,y:565,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[340,440],[390,440]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },2);
    H.part(ctx,o,'fields','card',hot=>{
      K.box(ctx,{x:410,y:360,w:250,h:230,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      ['Read','Skills','Experience','Licenses'].forEach((s,i)=>K.text(ctx,{text:s,x:430,y:404+i*52,color:hot||(i?C.text:C.tealLt),size:36,align:'left',weight:500,enter:'direct'}));
      K.path(ctx,{points:[[430,575],[636,575]],stroke:hot||C.tealLt,width:3,p:H.effect(o,'read'),trim:true,isolate:false});
      K.path(ctx,{points:[[670,440],[712,440]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },3);
    H.part(ctx,o,'scores','table',hot=>{
      K.text(ctx,{text:'Match',x:740,y:360,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      [.82,.77,.74,.61,.58,.40].forEach((s,i)=>K.text(ctx,{text:'ABCDEF'[i]+'  '+(s*H.effect(o,'match')).toFixed(2),x:740,y:404+i*42,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}));
      K.path(ctx,{points:[[905,440],[950,440]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },4);
    H.part(ctx,o,'shortlist','selection',hot=>{
      K.box(ctx,{x:975,y:360,w:240,h:230,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Rank',x:995,y:404,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Shortlist',x:995,y:451,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'A  B  C',x:995,y:518,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[995,552],[1188,552]],stroke:hot||C.amber,width:5,p:H.effect(o,'rank'),trim:true,isolate:false});
    },5);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['One invented job; match scores do not measure accuracy.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('aihResumeScreening',{draw});
})();
