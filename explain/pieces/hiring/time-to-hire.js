/* EXPLAIN.hiringTimeToHire.draw(ctx,V,{p,t,alpha,labels,highlight})
   Calendar days connect a validated need to an accepted offer and entry on duty.
   Source: hiring fact ledger F113-F123 [T2H], [T2H26]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[
      {key:'offer',owner:'timeline',target:'offer-accepted',start:1.5,arrive:7.5,end:8.4,path:[[110,330],[722.5,330]],box:[550,125,310,125]},
      {key:'start',owner:'timeline',target:'enters-on-duty',start:8.4,arrive:13.5,end:14.4,path:[[722.5,330],[1072.5,330]],box:[925,125,290,125]}
    ]);
    const x=d=>110+d*12.5,day=49*F.smooth(F.seg(o.time,1.5,7.5))+28*F.smooth(F.seg(o.time,8.4,13.5));
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Time to hire: calendar days',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    H.part(ctx,o,'timeline','axis',hot=>{
      K.path(ctx,{points:[[x(0),330],[x(80),330]],stroke:hot||C.blueLt,width:4,isolate:false});
      // The sole moving token counts elapsed days; its label has a fixed home.
      const settled=H.effect(o,'start');if(settled<1)K.marker(ctx,{x:x(77),y:330,rx:10,fill:hot||C.blueLt,isolate:false});if(settled>0)K.marker(ctx,{x:x(77),y:330,rx:10*settled,fill:hot||C.amber,isolate:false});
      K.text(ctx,{text:'Day '+Math.round(day),x:640,y:383,color:hot||C.amber,size:36,align:'center',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'need-validated','marker',hot=>{
      K.path(ctx,{points:[[x(0),240],[x(0),345]],stroke:hot||C.tealLt,width:4,isolate:false});
      K.text(ctx,{text:'Day 0',x:64,y:150,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Hiring need',x:64,y:194,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'validated',x:64,y:235,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'offer-accepted','marker',hot=>{
      K.path(ctx,{points:[[x(49),240],[x(49),345]],stroke:hot||C.tealLt,width:4,isolate:false});
      K.text(ctx,{text:'Day 49',x:560,y:150,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Tentative offer',x:560,y:194,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'accepted',x:560,y:235,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'enters-on-duty','marker',hot=>{
      K.path(ctx,{points:[[x(77),240],[x(77),345]],stroke:hot||C.tealLt,width:4,isolate:false});
      K.text(ctx,{text:'Day 77',x:935,y:150,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:'Enters on duty',x:935,y:194,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'count-to-offer','span',hot=>{K.path(ctx,{points:[[x(0),445],[x(49),445]],stroke:hot||C.blue,width:3,isolate:false});if(H.effect(o,'offer')>0)K.path(ctx,{points:[[x(0),445],[x(0)+612.5*H.effect(o,'offer'),445]],stroke:hot||C.tealLt,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:Math.round(49*H.effect(o,'offer'))+' days to accepted offer',x:110,y:431,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'count-to-start','span',hot=>{K.path(ctx,{points:[[x(0),530],[x(77),530]],stroke:hot||C.blue,width:3,isolate:false});if(H.effect(o,'start')>0)K.path(ctx,{points:[[x(0),530],[x(0)+962.5*H.effect(o,'start'),530]],stroke:hot||C.tealLt,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:Math.round(77*H.effect(o,'start'))+' days to entry on duty',x:110,y:516,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    H.part(ctx,o,'standard','marker',hot=>{
      K.path(ctx,{points:[[x(80),290],[x(80),563]],stroke:hot||C.amber,width:3,isolate:false});
      K.text(ctx,{text:'80-day standard',x:x(80),y:605,color:hot||C.amber,size:36,align:'right',weight:500,enter:'direct'});
    });
    H.part(ctx,o,'calendar-days','label',hot=>{if(o.labels){K.text(ctx,{text:'Every calendar day counts: weekends and holidays included.',x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct'});}});
  });}
  K.register('hiringTimeToHire',{draw});
})();
