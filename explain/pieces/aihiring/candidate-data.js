/* EXPLAIN.aihCandidateData.draw(ctx,V,{p,t,alpha,labels,highlight})
   Illinois video notice, consent, restricted sharing and deletion, with GDPR principles.
   Source: aihiring fact ledger A100-A118 [AIVIA], [PA804], [GDPR]. Invented applicant and employer.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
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
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Candidate data: Illinois video interviews',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'checklist','checklist',hot=>{
      K.box(ctx,{x:64,y:108,w:350,h:235,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Before recording',x:84,y:150,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      ['Notice','Explanation','Consent'].forEach((s,i)=>{const y=205+i*54;K.path(ctx,{points:[[86,y-10],[96,y],[113,y-24]],stroke:hot||C.tealLt,width:3,p:H.effect(o,['notice','explain','consent'][i]),trim:true,isolate:false});K.text(ctx,{text:s,x:130,y:y,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
      (()=>K.path(ctx,{points:[[427,224],[468,224]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true}))();
    },0);
    H.part(ctx,o,'applicant','card',hot=>{
      K.box(ctx,{x:485,y:108,w:730,h:235,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      ['Applicant J (fictional)','Video interview','Example Co. (fictional)','Illinois-based role'].forEach((s,i)=>K.text(ctx,{text:s,x:510,y:150+i*54,color:hot||(i===0?C.tealLt:C.text),size:36,align:'left',weight:500,enter:'direct'}));
    },1);
    H.part(ctx,o,'vendor','route',hot=>{
      K.path(ctx,{points:[[1120,355],[1120,377],[680,377]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
      K.text(ctx,{text:'Share only with',x:84,y:408,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Evaluation vendor (fictional)',x:485,y:424,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[485,437],[1024,437]],stroke:hot||C.tealLt,width:3,p:H.effect(o,'share'),trim:true,isolate:false});
    },2);
    H.part(ctx,o,'deletion','timeline',hot=>{
      K.text(ctx,{text:'Day 0: deletion request',x:64,y:486,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      // Video and backup are one record group: the request removes both.
      // No other geometry moves while the group contracts to empty.
      const remaining=1-H.effect(o,'delete');
      if(remaining>0){
        ctx.save();ctx.translate(350,524);ctx.scale(remaining,1);
        K.box(ctx,{x:0,y:-20,w:62,h:38,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.box(ctx,{x:78,y:-20,w:62,h:38,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
        K.path(ctx,{points:[[24,-10],[40,-1],[24,8],[24,-10]],stroke:hot||C.tealLt,width:3,isolate:false});
        K.path(ctx,{points:[[95,-7],[124,-7]],stroke:hot||C.tealLt,width:3,isolate:false});K.path(ctx,{points:[[95,4],[124,4]],stroke:hot||C.tealLt,width:3,isolate:false});
        ctx.restore();
      }
      (()=>{
      K.path(ctx,{points:[[520,474],[690,474]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
      K.text(ctx,{text:'By day 30:',x:740,y:486,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Video and backups deleted',x:740,y:532,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[740,543],[1200,543]],stroke:hot||C.amber,width:5,p:H.effect(o,'delete'),trim:true,isolate:false});
      })();
    },3);
    H.part(ctx,o,'principles','tiles',hot=>{
      K.text(ctx,{text:'GDPR',x:64,y:576,color:hot||C.blueLt,size:36,align:'left',weight:500,enter:'direct'});
      [['Purpose',64,250],['Minimise',340,260],['Keep only as long as needed',625,590]].forEach(([s,x,w])=>{K.box(ctx,{x:x,y:590,w:w,h:55,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:s,x:x+14,y:630,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    },4);
    if(o.labels)H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:'One applicant; rules differ by place. Not legal advice.',x:64,y:695,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'}));
  });}
  K.register('aihCandidateData',{draw});
})();
