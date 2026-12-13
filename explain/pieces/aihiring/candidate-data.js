/* EXPLAIN.aihCandidateData.draw(ctx,V,{p,t,alpha,labels,highlight})
   Illinois video notice, consent, restricted sharing and deletion, with GDPR principles.
   Source: aihiring fact ledger A100-A118 [AIVIA], [PA804], [GDPR]. Invented applicant and employer.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // A single consent/data/request flow. Checklist and every destination are
    // visible first; completed checks, sharing and deletion follow arrivals.
    o.beats=[
      {key:'notice',owner:'checklist',start:1.5,end:2.6,route:[[380,170],[380,213],[112,213]],target:[78,174,325,48],grow:.45},
      {key:'explain',owner:'checklist',start:3.3,end:4.4,route:[[112,213],[390,213],[390,267],[112,267]],target:[78,230,325,48],grow:.45},
      {key:'consent',owner:'checklist',start:5.1,end:6.2,route:[[112,267],[390,267],[390,321],[112,321]],target:[78,282,325,48],grow:.45},
      {key:'video',owner:'applicant',start:6.9,end:8.1,route:[[427,224],[468,224]],target:[485,108,730,235],grow:.45},
      {key:'share',owner:'vendor',start:8.8,end:10.2,route:[[1120,355],[1120,377],[680,377]],target:[475,388,660,54],grow:.5},
      {key:'delete',owner:'deletion',start:11.1,end:13.7,route:[[520,474],[610,474],[660,514]],label:u=>'Day '+Math.round(30*u),labelWidth:120,target:[730,448,485,100],grow:1}
    ];
    H.title(ctx,o,'Candidate data: Illinois video interviews');
    H.part(ctx,o,'checklist','checklist',hot=>{
      H.box(ctx,64,108,350,235,hot||C.tealLt);H.text(ctx,'Before recording',84,150,hot||C.tealLt);
      ['Notice','Explanation','Consent'].forEach((s,i)=>{const y=205+i*54;H.growLine(ctx,[[86,y-10],[96,y],[113,y-24]],H.effect(o,['notice','explain','consent'][i]),hot||C.tealLt);H.text(ctx,s,130,y,hot||C.text);});
      H.reveal(ctx,o,.44,()=>H.arrow(ctx,[[427,224],[468,224]],hot||C.amber));
    },0);
    H.part(ctx,o,'applicant','card',hot=>{
      H.box(ctx,485,108,730,235,hot||C.blueLt);
      ['Applicant J (fictional)','Video interview','Example Co. (fictional)','Illinois-based role'].forEach((s,i)=>H.text(ctx,s,510,150+i*54,hot||(i===0?C.tealLt:C.text)));
    },1);
    H.part(ctx,o,'vendor','route',hot=>{
      H.arrow(ctx,[[1120,355],[1120,377],[680,377]],hot||C.amber);
      H.text(ctx,'Share only with',84,408,hot||C.text);
      H.text(ctx,'Evaluation vendor (fictional)',485,424,hot||C.tealLt);
      H.growLine(ctx,[[485,437],[1024,437]],H.effect(o,'share'),hot||C.tealLt);
    },2);
    H.part(ctx,o,'deletion','timeline',hot=>{
      H.text(ctx,'Day 0: deletion request',64,486,hot||C.amber);
      // Video and backup are one record group: the request removes both.
      // No other geometry moves while the group contracts to empty.
      const remaining=1-H.effect(o,'delete');
      if(remaining>0){
        ctx.save();ctx.translate(350,524);ctx.scale(remaining,1);
        H.box(ctx,0,-20,62,38,hot||C.blueLt);H.box(ctx,78,-20,62,38,hot||C.blueLt);
        H.line(ctx,[[24,-10],[40,-1],[24,8],[24,-10]],hot||C.tealLt);
        H.line(ctx,[[95,-7],[124,-7]],hot||C.tealLt);H.line(ctx,[[95,4],[124,4]],hot||C.tealLt);
        ctx.restore();
      }
      H.reveal(ctx,o,.76,()=>{
      H.arrow(ctx,[[520,474],[690,474]],hot||C.amber);
      H.text(ctx,'By day 30:',740,486,hot||C.amber);
      H.text(ctx,'Video and backups deleted',740,532,hot||C.text);
      H.growLine(ctx,[[740,543],[1200,543]],H.effect(o,'delete'),hot||C.amber,5);
      });
    },3);
    H.part(ctx,o,'principles','tiles',hot=>{
      H.text(ctx,'GDPR',64,576,hot||C.blueLt);
      [['Purpose',64,250],['Minimise',340,260],['Keep only as long as needed',625,590]].forEach(([s,x,w])=>{H.box(ctx,x,590,w,55,hot||C.tealLt);H.text(ctx,s,x+14,630,hot||C.text);});
    },4);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>H.text(ctx,'One applicant; rules differ by place. Not legal advice.',64,695,hot||C.textDim));
  });}
  H.register('aihCandidateData',{draw});
})();
