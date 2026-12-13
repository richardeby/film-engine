/* EXPLAIN.hiringTimeToHire.draw(ctx,V,{p,t,alpha,labels,highlight})
   Calendar days connect a validated need to an accepted offer and entry on duty.
   Source: hiring fact ledger F113-F123 [T2H], [T2H26]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'offer',owner:'timeline',target:'offer-accepted',start:1.5,arrive:7.5,end:8.4,path:[[110,330],[722.5,330]],box:[550,125,310,125]},
      {key:'start',owner:'timeline',target:'enters-on-duty',start:8.4,arrive:13.5,end:14.4,path:[[722.5,330],[1072.5,330]],box:[925,125,290,125]}
    ]);
    const x=d=>110+d*12.5,day=49*F.smooth(F.seg(o.time,1.5,7.5))+28*F.smooth(F.seg(o.time,8.4,13.5));
    H.title(ctx,o,'Time to hire: calendar days');
    H.part(ctx,o,'timeline','axis',hot=>{
      H.line(ctx,[[x(0),330],[x(80),330]],hot||C.blueLt,4);
      // The sole moving token counts elapsed days; its label has a fixed home.
      const settled=H.effect(o,'start');if(settled<1)H.dot(ctx,x(77),330,10,hot||C.blueLt);if(settled>0)H.dot(ctx,x(77),330,10*settled,hot||C.amber);
      H.text(ctx,'Day '+Math.round(day),640,383,hot||C.amber,36,'center');
    });
    H.part(ctx,o,'need-validated','marker',hot=>{
      H.line(ctx,[[x(0),240],[x(0),345]],hot||C.tealLt,4);
      H.text(ctx,'Day 0',64,150,hot||C.tealLt,40);H.text(ctx,'Hiring need',64,194,hot||C.text);H.text(ctx,'validated',64,235,hot||C.text);
    });
    H.part(ctx,o,'offer-accepted','marker',hot=>{
      H.line(ctx,[[x(49),240],[x(49),345]],hot||C.tealLt,4);
      H.text(ctx,'Day 49',560,150,hot||C.tealLt,40);H.text(ctx,'Tentative offer',560,194,hot||C.text);H.text(ctx,'accepted',560,235,hot||C.text);
    });
    H.part(ctx,o,'enters-on-duty','marker',hot=>{
      H.line(ctx,[[x(77),240],[x(77),345]],hot||C.tealLt,4);
      H.text(ctx,'Day 77',935,150,hot||C.tealLt,40);H.text(ctx,'Enters on duty',935,194,hot||C.text);
    });
    H.part(ctx,o,'count-to-offer','span',hot=>{H.line(ctx,[[x(0),445],[x(49),445]],hot||C.blue);if(H.effect(o,'offer')>0)H.arrow(ctx,[[x(0),445],[x(0)+612.5*H.effect(o,'offer'),445]],hot||C.tealLt);H.text(ctx,Math.round(49*H.effect(o,'offer'))+' days to accepted offer',110,431,hot||C.text);});
    H.part(ctx,o,'count-to-start','span',hot=>{H.line(ctx,[[x(0),530],[x(77),530]],hot||C.blue);if(H.effect(o,'start')>0)H.arrow(ctx,[[x(0),530],[x(0)+962.5*H.effect(o,'start'),530]],hot||C.tealLt);H.text(ctx,Math.round(77*H.effect(o,'start'))+' days to entry on duty',110,516,hot||C.text);});
    H.part(ctx,o,'standard','marker',hot=>{
      H.line(ctx,[[x(80),290],[x(80),563]],hot||C.amber,3);
      H.text(ctx,'80-day standard',x(80),605,hot||C.amber,36,'right');
    });
    H.part(ctx,o,'calendar-days','label',hot=>{if(o.labels){H.text(ctx,'Every calendar day counts: weekends and holidays included.',64,660,hot||C.textDim);}});
  });}
  H.register('hiringTimeToHire',{draw});
})();
