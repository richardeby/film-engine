/* EXPLAIN.aihBiasAudit.draw(ctx,V,{p,t,alpha,labels,highlight})
   A selection-rate table, impact ratio and New York City audit cycle.
   Source: aihiring fact ledger A035-A058 [LL144], [DCWP-R], [OSC25]. Invented audit counts.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.aihiring,C=window.FLAT.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    // Counts travel into rates; the lower rate then feeds the impact ratio.
    // The statutory cycle remains context, not a second animation.
    o.beats=[
      {key:'male',owner:'audit-table',start:2,end:4.4,route:[[350,272],[630,272],[865,272]],target:[804,222,360,52]},
      {key:'female',owner:'audit-table',start:6,end:8.4,route:[[350,332],[630,332],[865,332]],target:[804,282,360,52]},
      {key:'ratio',owner:'impact-ratio',start:10,end:12.9,route:[[865,330],[865,356],[370,356]],label:'0.25',target:[64,350,960,58]}
    ];
    H.title(ctx,o,'New York City: AI bias audit');
    H.part(ctx,o,'tool','label',hot=>H.text(ctx,'ScreenRank (fictional)',64,128,hot||C.tealLt),0);
    H.part(ctx,o,'audit-table','table',hot=>{
      H.box(ctx,64,152,1150,190,hot||C.blueLt);
      const xs=[84,340,580,820,1040];
      ['Category','Applicants','Advanced','Rate','Ratio'].forEach((s,i)=>H.reveal(ctx,o,i<3?.53:i===3?.64:.74,()=>H.text(ctx,s,xs[i],198,hot||C.textDim)));
      [['Male',400,120,Math.round(30*H.effect(o,'male'))+'%',H.effect(o,'male').toFixed(2)],
       ['Female',300,75,Math.round(25*H.effect(o,'female'))+'%',(.83*H.effect(o,'ratio')).toFixed(2)]].forEach((row,j)=>row.forEach((s,i)=>H.text(ctx,s,xs[i],256+j*62,hot||C.text)));
      H.line(ctx,[[84,214],[1194,214]],hot||C.blueLt);
    },1);
    H.part(ctx,o,'impact-ratio','calculation',hot=>{
      const ratio=H.effect(o,'ratio'),result=ratio>0?(75/300/(120/400)*ratio).toFixed(2):'—';
      H.text(ctx,'Impact ratio: 0.25 / 0.30 = '+result,64,394,hot||C.amber,40);
    },2);
    H.part(ctx,o,'excluded-note','label',hot=>{
      if(o.labels)H.text(ctx,'15 applicants in an unknown category, not included',64,446,hot||C.textDim);
    },3);
    H.part(ctx,o,'cycle','cycle',hot=>{
      H.text(ctx,'Audit',84,510,hot||C.tealLt);H.reveal(ctx,o,.23,()=>H.arrow(ctx,[[190,498],[270,498]],hot||C.amber));
      H.reveal(ctx,o,.23,()=>H.text(ctx,'Post summary',295,510,hot||C.text));H.reveal(ctx,o,.34,()=>H.arrow(ctx,[[555,498],[645,498]],hot||C.amber));
      H.reveal(ctx,o,.34,()=>{
      H.text(ctx,'Notify 10 business days ahead',670,510,hot||C.text);
      H.arrow(ctx,[[1185,526],[1185,566],[1020,566]],hot||C.amber);H.text(ctx,'Use',925,580,hot||C.tealLt);
      H.arrow(ctx,[[900,566],[640,566]],hot||C.amber);H.text(ctx,'Re-audit within 1 year',150,580,hot||C.text);
      H.arrow(ctx,[[130,566],[84,566],[84,526]],hot||C.amber);
      });
    },4);
    H.note(ctx,o,['Two sex categories only; no minimum ratio in Local Law 144.']);
  });}
  H.register('aihBiasAudit',{draw});
})();
