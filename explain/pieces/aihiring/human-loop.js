/* EXPLAIN.aihHumanLoop.draw(ctx,V,{p,t,alpha,labels,highlight})
   Automated rejection, changeable human review and an automation-bias warning.
   Source: aihiring fact ledger A083-A099 [GDPR], [AIA], [GRW12], [PM10]. Invented recommendation.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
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
    H.title(ctx,o,'Human in the loop');
    H.part(ctx,o,'applicant','card',hot=>{
      H.box(ctx,64,103,1150,95,hot||C.blueLt);H.text(ctx,'Applicant 14 (fictional)',84,145,hot||C.tealLt);H.text(ctx,'Advance: score 82',740,163,hot||C.text);
    },0);
    H.part(ctx,o,'automated','card',hot=>{
      H.box(ctx,64,226,535,220,hot||C.blueLt);
      ['Solely automated','Scores below 60','Rejected','No person involved'].forEach((s,i)=>H.text(ctx,s,84,272+i*48,hot||(i?C.text:C.blueLt)));
    },1);
    H.part(ctx,o,'review','card',hot=>{
      H.box(ctx,650,226,565,220,hot||C.tealLt);
      ['Human in the loop','Recruiter opens resume','Adds a note'].forEach((s,i)=>H.text(ctx,s,670,272+i*48,hot||(i?C.text:C.tealLt)));
      H.growLine(ctx,[[670,329],[1120,329]],H.effect(o,'open'),hot||C.tealLt);
      H.growLine(ctx,[[910,364],[1150,364]],H.effect(o,'note'),hot||C.amber);
      H.arrow(ctx,[[1020,207],[1020,220]],hot||C.amber);
    },2);
    H.part(ctx,o,'choices','controls',hot=>{
      ['Accept','Override'].forEach((s,i)=>{const x=670+i*260;H.box(ctx,x,385,235,49,hot||C.tealLt);H.text(ctx,s,x+20,422,hot||C.text);});
      H.growLine(ctx,[[690,430],[883,430]],H.effect(o,'accept'),hot||C.amber,4);
    },3);
    H.part(ctx,o,'automation-bias','warning',hot=>{
      H.box(ctx,64,480,1150,140,hot||C.amber);
      H.text(ctx,'Automation bias',84,524,hot||C.amber);
      H.text(ctx,'Resume unopened',84,580,hot||C.text);
      H.text(ctx,'Recruiter',610,580,hot||C.text);H.arrow(ctx,[[790,566],[920,566]],hot||C.amber);
      H.box(ctx,950,538,235,60,hot||C.blueLt);H.text(ctx,'Accept',975,581,hot||C.text);
    },4);
    H.note(ctx,o,['One invented recommendation; not a measured frequency.']);
  });}
  H.register('aihHumanLoop',{draw});
})();
