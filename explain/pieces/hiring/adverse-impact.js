/* EXPLAIN.hiringAdverseImpact.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two selection rates are compared using the agencies' four-fifths rule of thumb.
   Source: hiring fact ledger F124-F137 [UG], [UGQA]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'rate-a',owner:'selection-rates',target:'selection-rates',start:1.5,arrive:3,end:3.9,path:[[330,240],[330,310]],box:[64,295,540,50]},
      {key:'rate-b',owner:'selection-rates',target:'selection-rates',start:3.9,arrive:5.4,end:6.3,path:[[935,240],[935,310]],box:[650,295,550,50]},
      {key:'highest',owner:'highest-rate',target:'highest-rate',start:6.3,arrive:7.8,end:8.6,path:[[420,345],[620,345],[620,375]],label:'60%',box:[64,355,610,50]},
      {key:'ratio',owner:'impact-ratio',target:'impact-ratio',start:8.6,arrive:10.4,end:11.5,path:[[1000,345],[1160,345],[1160,415],[760,415],[760,430]],label:'45%',box:[64,410,770,47]},
      {key:'compare',owner:'four-fifths-line',target:'four-fifths-line',start:11.5,arrive:13.5,end:14.5,path:[[660,495],[1035,495]],label:'75%',box:[1045,452,110,115]}
    ]);
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Adverse impact: four-fifths rule',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    [['group-a','Group A',50,30,64],['group-b','Group B',40,18,660]].forEach(([id,label,n,s,x],i)=>H.part(ctx,o,id,'group',hot=>{
      K.box(ctx,{x:x,y:110,w:550,h:130,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:label,x:x+20,y:155,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:n+' applicants; '+s+' selected',x:x+20,y:210,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    },i));
    H.part(ctx,o,'selection-rates','calculation',hot=>{
      K.text(ctx,{text:'1. Selection rates',x:64,y:287,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'A: 30 / 50 = '+Math.round(60*H.effect(o,'rate-a'))+'%',x:64,y:334,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'B: 18 / 40 = '+Math.round(45*H.effect(o,'rate-b'))+'%',x:660,y:334,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'highest-rate','calculation',hot=>{K.text(ctx,{text:'2. Highest rate: Group A, '+Math.round(60*H.effect(o,'highest'))+'%',x:64,y:390,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'impact-ratio','calculation',hot=>{
      K.text(ctx,{text:'3. B / A: 45 / 60 = '+(.75*H.effect(o,'ratio')).toFixed(2)+' ('+Math.round(75*H.effect(o,'ratio'))+'%)',x:64,y:447,color:hot||C.text,size:40,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[660,495],[1160,495]],stroke:hot||C.blueLt,width:3,isolate:false});
      K.marker(ctx,{x:660+500*.75,y:495,rx:10,fill:hot||C.tealLt,isolate:false});K.text(ctx,{text:'75%',x:660+500*.75-16,y:474,color:hot||C.tealLt,size:36,align:'right',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'four-fifths-line','threshold',hot=>{
      K.text(ctx,{text:'4. Below four-fifths (80%)',x:64,y:511,color:hot||C.amber,size:40,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[1060,462],[1060,526]],stroke:hot||C.amber,width:4,isolate:false});K.text(ctx,{text:'80%',x:1074,y:555,color:hot||C.amber,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'Rule of thumb indicates adverse impact here.',x:64,y:580,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'rule-note','label',hot=>{if(o.labels){
      K.text(ctx,{text:'Rule of thumb: exceptions for small numbers and',x:64,y:635,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'significant smaller differences. Not legal advice.',x:64,y:679,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    }});
  });}
  K.register('hiringAdverseImpact',{draw});
})();
