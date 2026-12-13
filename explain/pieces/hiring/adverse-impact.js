/* EXPLAIN.hiringAdverseImpact.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two selection rates are compared using the agencies' four-fifths rule of thumb.
   Source: hiring fact ledger F124-F137 [UG], [UGQA]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'rate-a',owner:'selection-rates',target:'selection-rates',start:1.5,arrive:3,end:3.9,path:[[330,240],[330,310]],box:[64,295,540,50]},
      {key:'rate-b',owner:'selection-rates',target:'selection-rates',start:3.9,arrive:5.4,end:6.3,path:[[935,240],[935,310]],box:[650,295,550,50]},
      {key:'highest',owner:'highest-rate',target:'highest-rate',start:6.3,arrive:7.8,end:8.6,path:[[420,345],[620,345],[620,375]],label:'60%',box:[64,355,610,50]},
      {key:'ratio',owner:'impact-ratio',target:'impact-ratio',start:8.6,arrive:10.4,end:11.5,path:[[1000,345],[1160,345],[1160,415],[760,415],[760,430]],label:'45%',box:[64,410,770,47]},
      {key:'compare',owner:'four-fifths-line',target:'four-fifths-line',start:11.5,arrive:13.5,end:14.5,path:[[660,495],[1035,495]],label:'75%',box:[1045,452,110,115]}
    ]);
    H.title(ctx,o,'Adverse impact: four-fifths rule');
    [['group-a','Group A',50,30,64],['group-b','Group B',40,18,660]].forEach(([id,label,n,s,x],i)=>H.part(ctx,o,id,'group',hot=>{
      H.box(ctx,x,110,550,130,hot||C.blueLt);H.text(ctx,label,x+20,155,hot||C.tealLt,40);H.text(ctx,n+' applicants; '+s+' selected',x+20,210,hot||C.text);
    },i));
    H.part(ctx,o,'selection-rates','calculation',hot=>{
      H.text(ctx,'1. Selection rates',64,287,hot||C.tealLt,40);
      H.text(ctx,'A: 30 / 50 = '+Math.round(60*H.effect(o,'rate-a'))+'%',64,334,hot||C.text);H.text(ctx,'B: 18 / 40 = '+Math.round(45*H.effect(o,'rate-b'))+'%',660,334,hot||C.text);
    });
    H.part(ctx,o,'highest-rate','calculation',hot=>{H.text(ctx,'2. Highest rate: Group A, '+Math.round(60*H.effect(o,'highest'))+'%',64,390,hot||C.tealLt,40);});
    H.part(ctx,o,'impact-ratio','calculation',hot=>{
      H.text(ctx,'3. B / A: 45 / 60 = '+(.75*H.effect(o,'ratio')).toFixed(2)+' ('+Math.round(75*H.effect(o,'ratio'))+'%)',64,447,hot||C.text,40);
      H.line(ctx,[[660,495],[1160,495]],hot||C.blueLt,3);
      H.dot(ctx,660+500*.75,495,10,hot||C.tealLt);H.text(ctx,'75%',660+500*.75-16,474,hot||C.tealLt,36,'right');
    });
    H.part(ctx,o,'four-fifths-line','threshold',hot=>{
      H.text(ctx,'4. Below four-fifths (80%)',64,511,hot||C.amber,40);
      H.line(ctx,[[1060,462],[1060,526]],hot||C.amber,4);H.text(ctx,'80%',1074,555,hot||C.amber);
      H.text(ctx,'Rule of thumb indicates adverse impact here.',64,580,hot||C.text);
    });
    H.part(ctx,o,'rule-note','label',hot=>{if(o.labels){
      H.text(ctx,'Rule of thumb: exceptions for small numbers and',64,635,hot||C.textDim);
      H.text(ctx,'significant smaller differences. Not legal advice.',64,679,hot||C.textDim);
    }});
  });}
  H.register('hiringAdverseImpact',{draw});
})();
