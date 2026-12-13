/* EXPLAIN.aihBiasAudit.draw(ctx,V,{p,t,alpha,labels,highlight})
   A selection-rate table, impact ratio and New York City audit cycle.
   Source: aihiring fact ledger A035-A058 [LL144], [DCWP-R], [OSC25]. Invented audit counts.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Counts travel into rates; the lower rate then feeds the impact ratio.
    // The statutory cycle remains context, not a second animation.
    o.beats=[
      {key:'male',owner:'audit-table',start:2,end:4.4,route:[[350,272],[630,272],[865,272]],target:[804,222,360,52]},
      {key:'female',owner:'audit-table',start:6,end:8.4,route:[[350,332],[630,332],[865,332]],target:[804,282,360,52]},
      {key:'ratio',owner:'impact-ratio',start:10,end:12.9,route:[[865,330],[865,356],[370,356]],label:'0.25',target:[64,350,960,58]}
    ];
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'New York City: AI bias audit',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'tool','label',hot=>K.text(ctx,{text:'ScreenRank (fictional)',x:64,y:128,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'}),0);
    H.part(ctx,o,'audit-table','table',hot=>{
      K.box(ctx,{x:64,y:152,w:1150,h:190,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});
      const xs=[84,340,580,820,1040];
      ['Category','Applicants','Advanced','Rate','Ratio'].forEach((s,i)=>(()=>K.text(ctx,{text:s,x:xs[i],y:198,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'}))());
      [['Male',400,120,Math.round(30*H.effect(o,'male'))+'%',H.effect(o,'male').toFixed(2)],
       ['Female',300,75,Math.round(25*H.effect(o,'female'))+'%',(.83*H.effect(o,'ratio')).toFixed(2)]].forEach((row,j)=>row.forEach((s,i)=>K.text(ctx,{text:s,x:xs[i],y:256+j*62,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'})));
      K.path(ctx,{points:[[84,214],[1194,214]],stroke:hot||C.blueLt,width:3,isolate:false});
    },1);
    H.part(ctx,o,'impact-ratio','calculation',hot=>{
      const ratio=H.effect(o,'ratio'),result=ratio>0?(75/300/(120/400)*ratio).toFixed(2):'—';
      K.text(ctx,{text:'Impact ratio: 0.25 / 0.30 = '+result,x:64,y:394,color:hot||C.amber,size:40,align:'left',weight:500,enter:'direct'});
    },2);
    H.part(ctx,o,'excluded-note','label',hot=>{
      if(o.labels)K.text(ctx,{text:'15 applicants in an unknown category, not included',x:64,y:446,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});
    },3);
    H.part(ctx,o,'cycle','cycle',hot=>{
      K.text(ctx,{text:'Audit',x:84,y:510,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});(()=>K.path(ctx,{points:[[190,498],[270,498]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true}))();
      (()=>K.text(ctx,{text:'Post summary',x:295,y:510,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'}))();(()=>K.path(ctx,{points:[[555,498],[645,498]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true}))();
      (()=>{
      K.text(ctx,{text:'Notify 10 business days ahead',x:670,y:510,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[1185,526],[1185,566],[1020,566]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});K.text(ctx,{text:'Use',x:925,y:580,color:hot||C.tealLt,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[900,566],[640,566]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});K.text(ctx,{text:'Re-audit within 1 year',x:150,y:580,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      K.path(ctx,{points:[[130,566],[84,566],[84,526]],stroke:hot||C.amber,width:2,alpha:.28,isolate:true});
      })();
    },4);
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Two sex categories only; no minimum ratio in Local Law 144.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('aihBiasAudit',{draw});
})();
