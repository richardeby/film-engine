/* EXPLAIN.aihHumanLoop.draw(ctx,V,{p,t,alpha,labels,highlight})
   Automated rejection, changeable human review and an automation-bias warning.
   Source: aihiring fact ledger A083-A099 [GDPR], [AIA], [GRW12], [PM10]. Invented recommendation.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // One recommendation is read, annotated and accepted. The alternative
    // override and the unopened-resume warning remain visible throughout.
    o.beats=[
      {key:'open',owner:'review',start:2,end:4.2,route:[[1020,207],[1020,286],[1190,286]],target:[660,282,545,52]},
      {key:'note',owner:'review',start:5.8,end:7.8,route:[[1190,286],[1190,372],[1090,372]],target:[660,334,545,46]},
      {key:'accept',owner:'choices',start:9.4,end:11.3,route:[[1090,372],[790,372],[790,385]],target:[670,385,235,49]},
      {key:'result',owner:'applicant',start:12.5,end:14.3,route:[[790,410],[625,410],[625,212],[850,212],[850,180]],label:'Accept',target:[720,120,470,66],grow:.4}
    ];
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Human in the loop',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'applicant','card',hot=>{
      K.box(ctx,{x:64,y:103,w:1150,h:95,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Applicant 14 (fictional)',x:84,y:145,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Advance: score 82',x:740,y:163,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    },0);
    H.part(ctx,o,'automated','card',hot=>{
      K.box(ctx,{x:64,y:226,w:535,h:220,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      ['Solely automated','Scores below 60','Rejected','No person involved'].forEach((s,i)=>K.text(ctx,{text:s,x:84,y:272+i*48,color:hot||(i?C.text:C.blueLt),size:36,align:'left',weight:500,enter:'direct'}));
    },1);
    H.part(ctx,o,'review','card',hot=>{
      K.box(ctx,{x:650,y:226,w:565,h:220,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});
      ['Human in the loop','Recruiter opens resume','Adds a note'].forEach((s,i)=>K.text(ctx,{text:s,x:670,y:272+i*48,color:hot||(i?C.text:C.tealLt),size:36,align:'left',weight:500,enter:'direct'}));
      K.path(ctx,{points:[[670,329],[1120,329]],stroke:hot||C.tealLt,width:3,p:H.effect(o,'open'),trim:true,isolate:false});
      K.path(ctx,{points:[[910,364],[1150,364]],stroke:hot||C.amber,width:3,p:H.effect(o,'note'),trim:true,isolate:false});
      K.path(ctx,{points:[[1020,207],[1020,220]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
    },2);
    H.part(ctx,o,'choices','controls',hot=>{
      ['Accept','Override'].forEach((s,i)=>{const x=670+i*260;K.box(ctx,{x:x,y:385,w:235,h:49,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:x+20,y:422,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
      K.path(ctx,{points:[[690,430],[883,430]],stroke:hot||C.amber,width:4,p:H.effect(o,'accept'),trim:true,isolate:false});
    },3);
    H.part(ctx,o,'automation-bias','warning',hot=>{
      K.box(ctx,{x:64,y:480,w:1150,h:140,fill:C.navy,stroke:hot||C.amber,radius:14,width:3,isolate:false});
      K.text(ctx,{text:'Automation bias',x:84,y:524,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Resume unopened',x:84,y:580,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Recruiter',x:610,y:580,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.path(ctx,{points:[[790,566],[920,566]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
      K.box(ctx,{x:950,y:538,w:235,h:60,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Accept',x:975,y:581,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    },4);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['One invented recommendation; not a measured frequency.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('aihHumanLoop',{draw});
})();
