/* EXPLAIN.aihEuHighRisk.draw(ctx,V,{p,t,alpha,labels,highlight})
   Provider, deployer, six duties and the amended EU AI Act dates.
   Source: aihiring fact ledger A059-A082 [AIA], [OMN], [EC-AI]. Invented tool and employer.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // The amendment moves the hiring deadline; the duties stay on screen.
    o.beats=[
      {key:'former',owner:'moved-date',start:2,end:6.3,route:[[1198,424],[1230,424],[1230,652],[580,652],[580,615]],target:[475,596,340,50]},
      {key:'hiring',owner:'timeline',start:9,end:13.2,route:[[580,652],[620,652],[620,492]],label:'2 Dec 2027',target:[454,475,370,118]}
    ];
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'EU AI Act: employment high-risk rules',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'provider','card',hot=>{
      K.box(ctx,{x:64,y:102,w:490,h:110,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Provider',x:84,y:144,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'CV sorter (fictional)',x:84,y:190,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[570,156],[705,156]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },0);
    H.part(ctx,o,'deployer','card',hot=>{
      K.box(ctx,{x:720,y:102,w:495,h:110,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Deployer',x:740,y:144,color:hot||C.blueLt,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Example Co. (fictional)',x:740,y:190,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    },1);
    H.part(ctx,o,'duties','tiles',hot=>{
      ['Risk management','Data and bias checks','Logs','Instructions','Human oversight','Accuracy'].forEach((s,i)=>(()=>{const x=64+i%3*390,y=230+Math.floor(i/3)*62;K.box(ctx,{x:x,y:y,w:370,h:52,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:x+14,y:y+38,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});})());
    },2);
    H.part(ctx,o,'timeline','timeline',hot=>{
      const items=[['1 Aug 2024','in force'],['2 Feb 2025','prohibitions'],['27 Jul 2026','Omnibus in force'],['2 Aug 2026','general application'],['2 Dec 2027','high-risk rules','for hiring tools'],['2 Aug 2028','high-risk rules','for products']];
      items.forEach((row,i)=>(()=>{const x=64+i%3*390,y=385+Math.floor(i/3)*122;K.marker(ctx,{x:x+8,y:y-11,rx:6,fill:hot||C.amber,isolate:false});row.forEach((s,j)=>K.text(ctx,{text:s,x:x+25,y:y+j*40,color:hot||(j?C.text:C.amber),size:36,align:'left',weight:500,enter:'direct'}));})());
      (()=>K.path(ctx,{points:[[82,452],[82,463],[844,463]],stroke:hot||C.blueLt,width:2,alpha:.28,isolate:true}))();
      K.path(ctx,{points:[[1210,451],[1210,477],[80,477],[80,487]],stroke:hot||C.blueLt,width:2,alpha:.28,isolate:true});
      K.path(ctx,{points:[[479,600],[770,600]],stroke:hot||C.amber,width:5,p:H.effect(o,'hiring'),trim:true,isolate:false});
    },3);
    H.part(ctx,o,'moved-date','label',hot=>{
      K.text(ctx,{text:'2 Aug 2026',x:480,y:632,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[475,620],[680,620]],stroke:hot||C.amber,width:3,p:H.effect(o,'former'),trim:true,isolate:false});K.text(ctx,{text:'moved',x:700,y:632,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[463,615],[463,595]],stroke:hot||C.amber,width:3,isolate:false});
    },4);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:'Hiring dates and duties shortened; not legal advice.',x:64,y:694,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'}));
  });}
  K.register('aihEuHighRisk',{draw});
})();
