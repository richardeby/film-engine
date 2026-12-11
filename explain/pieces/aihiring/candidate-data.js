/* EXPLAIN.aihCandidateData.draw(ctx,V,{p,t,alpha,labels,highlight})
   Illinois video notice, consent, restricted sharing and deletion, with GDPR principles.
   Source: aihiring fact ledger A100-A118 [AIVIA], [PA804], [GDPR]. Invented applicant and employer.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Candidate data: Illinois video interviews');
    H.part(ctx,o,'checklist','checklist',hot=>{
      H.box(ctx,64,108,350,235,hot||C.tealLt);H.text(ctx,'Before recording',84,150,hot||C.tealLt);
      ['Notice','Explanation','Consent'].forEach((s,i)=>{const y=205+i*54;H.line(ctx,[[86,y-10],[96,y],[113,y-24]],hot||C.tealLt);H.text(ctx,s,130,y,hot||C.text);});
      H.arrow(ctx,[[427,224],[468,224]],hot||C.amber);
    },0);
    H.part(ctx,o,'applicant','card',hot=>{
      H.box(ctx,485,108,730,235,hot||C.blueLt);
      ['Applicant J (fictional)','Video interview','Example Co. (fictional)','Illinois-based role'].forEach((s,i)=>H.text(ctx,s,510,150+i*54,hot||(i===0?C.tealLt:C.text)));
    },1);
    H.part(ctx,o,'vendor','route',hot=>{
      H.arrow(ctx,[[1120,355],[1120,377],[680,377]],hot||C.amber);
      H.text(ctx,'Share only with',84,408,hot||C.text);
      H.text(ctx,'Evaluation vendor (fictional)',485,424,hot||C.tealLt);
    },2);
    H.part(ctx,o,'deletion','timeline',hot=>{
      H.text(ctx,'Day 0: deletion request',64,486,hot||C.amber);
      H.arrow(ctx,[[520,474],[690,474]],hot||C.amber);
      H.text(ctx,'By day 30:',740,486,hot||C.amber);
      H.text(ctx,'Video and backups deleted',740,532,hot||C.text);
    },3);
    H.part(ctx,o,'principles','tiles',hot=>{
      H.text(ctx,'GDPR',64,576,hot||C.blueLt);
      [['Purpose',64,250],['Minimise',340,260],['Keep only as long as needed',625,590]].forEach(([s,x,w])=>{H.box(ctx,x,590,w,55,hot||C.tealLt);H.text(ctx,s,x+14,630,hot||C.text);});
    },4);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>H.text(ctx,'One applicant; rules differ by place. Not legal advice.',64,695,hot||C.textDim));
  });}
  H.register('aihCandidateData',{draw});
})();
