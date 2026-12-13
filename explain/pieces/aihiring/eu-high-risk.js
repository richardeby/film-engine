/* EXPLAIN.aihEuHighRisk.draw(ctx,V,{p,t,alpha,labels,highlight})
   Provider, deployer, six duties and the amended EU AI Act dates.
   Source: aihiring fact ledger A059-A082 [AIA], [OMN], [EC-AI]. Invented tool and employer.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // The amendment moves the hiring deadline; the duties stay on screen.
    o.beats=[
      {key:'former',owner:'moved-date',start:2,end:6.3,route:[[1198,424],[1230,424],[1230,652],[580,652],[580,615]],target:[475,596,340,50]},
      {key:'hiring',owner:'timeline',start:9,end:13.2,route:[[580,652],[620,652],[620,492]],label:'2 Dec 2027',target:[454,475,370,118]}
    ];
    H.title(ctx,o,'EU AI Act: employment high-risk rules');
    H.part(ctx,o,'provider','card',hot=>{
      H.box(ctx,64,102,490,110,hot||C.tealLt);H.text(ctx,'Provider',84,144,hot||C.tealLt);H.text(ctx,'CV sorter (fictional)',84,190,hot||C.text);
      H.arrow(ctx,[[570,156],[705,156]],hot||C.amber);
    },0);
    H.part(ctx,o,'deployer','card',hot=>{
      H.box(ctx,720,102,495,110,hot||C.blueLt);H.text(ctx,'Deployer',740,144,hot||C.blueLt);H.text(ctx,'Example Co. (fictional)',740,190,hot||C.text);
    },1);
    H.part(ctx,o,'duties','tiles',hot=>{
      ['Risk management','Data and bias checks','Logs','Instructions','Human oversight','Accuracy'].forEach((s,i)=>H.reveal(ctx,o,i<3?.41:.50,()=>{const x=64+i%3*390,y=230+Math.floor(i/3)*62;H.box(ctx,x,y,370,52,hot||C.tealLt);H.text(ctx,s,x+14,y+38,hot||C.text);}));
    },2);
    H.part(ctx,o,'timeline','timeline',hot=>{
      const items=[['1 Aug 2024','in force'],['2 Feb 2025','prohibitions'],['27 Jul 2026','Omnibus in force'],['2 Aug 2026','general application'],['2 Dec 2027','high-risk rules','for hiring tools'],['2 Aug 2028','high-risk rules','for products']];
      items.forEach((row,i)=>H.reveal(ctx,o,i<4?.62:.73,()=>{const x=64+i%3*390,y=385+Math.floor(i/3)*122;H.dot(ctx,x+8,y-11,6,hot||C.amber);row.forEach((s,j)=>H.text(ctx,s,x+25,y+j*40,hot||(j?C.text:C.amber)));}));
      H.reveal(ctx,o,.73,()=>H.arrow(ctx,[[82,452],[82,463],[844,463]],hot||C.blueLt));
      H.arrow(ctx,[[1210,451],[1210,477],[80,477],[80,487]],hot||C.blueLt);
      H.growLine(ctx,[[479,600],[770,600]],H.effect(o,'hiring'),hot||C.amber,5);
    },3);
    H.part(ctx,o,'moved-date','label',hot=>{
      H.text(ctx,'2 Aug 2026',480,632,hot||C.textDim);H.growLine(ctx,[[475,620],[680,620]],H.effect(o,'former'),hot||C.amber,3);H.text(ctx,'moved',700,632,hot||C.amber);
      H.line(ctx,[[463,615],[463,595]],hot||C.amber);
    },4);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>H.text(ctx,'Hiring dates and duties shortened; not legal advice.',64,694,hot||C.textDim));
  });}
  H.register('aihEuHighRisk',{draw});
})();
