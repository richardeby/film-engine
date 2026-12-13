/* EXPLAIN.hiringSourcing.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two sourcing routes feed one applicant pool beside a pool for later openings.
   Source: hiring fact ledger F088-F100 [VAS], [SAY], [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2,3].map(i=>{const sx=i%2?935:339;return {key:'person'+i,owner:'applicant-pool',target:'applicant-pool',start:1.5+i*3.1,arrive:3.6+i*3.1,end:4.4+i*3.1,path:[[sx,360],[sx,410],[405,460],[250+i*80,552]],box:[230+i*80,540,40,60]};}));
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Candidate sourcing',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    const person=(x,y,c)=>{K.marker(ctx,{x:x,y:y,rx:9,fill:c,isolate:false});K.path(ctx,{points:[[x,y+13],[x,y+36]],stroke:c,width:5,isolate:false});K.path(ctx,{points:[[x-12,y+25],[x+12,y+25]],stroke:c,width:4,isolate:false});};
    const routes=[['you-find-us','You find us',64,['Job board','Career site','Job fair']],['we-find-you','We find you',660,['Referral','Professional association','Former employee','Event']]];
    routes.forEach(([id,title,x,channels],i)=>H.part(ctx,o,id,'route',hot=>{
      const c=hot||(i?C.blueLt:C.tealLt);
      K.box(ctx,{x:x,y:120,w:550,h:240,fill:C.navy,stroke:c,radius:14,width:3,isolate:false});K.text(ctx,{text:title,x:x+22,y:168,color:c,size:40,align:'left',weight:500,enter:'direct'});
      (()=>channels.forEach((s,j)=>K.text(ctx,{text:s,x:x+22,y:214+j*42,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'})))();
      const sx=x+275,ex=405,sy=378,ey=460;
      (()=>K.path(ctx,{points:[[sx,sy],[sx,410],[ex,ey]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false}))();

    },i));
    H.part(ctx,o,'applicant-pool','pool',hot=>{
      K.box(ctx,{x:180,y:480,w:450,h:130,fill:C.navy,stroke:hot||C.tealLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Applicant pool',x:204,y:527,color:hot||C.tealLt,size:40,align:'left',weight:500,enter:'direct'});
      for(let i=0;i<4;i++){const u=H.effect(o,'person'+i);const x=250+i*80;if(u<1)person(x,552,hot||C.blue);if(u===1)person(x,552,hot||C.tealLt);else if(u>0){ctx.save();ctx.beginPath();ctx.rect(x-16,540,32,60*u);ctx.clip();person(x,552,hot||C.tealLt);ctx.restore();}}
    });
    H.part(ctx,o,'talent-pool','pool',hot=>{
      K.box(ctx,{x:710,y:450,w:500,h:160,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Talent pool',x:732,y:497,color:hot||C.blueLt,size:40,align:'left',weight:500,enter:'direct'});
      K.text(ctx,{text:'For later openings',x:732,y:541,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});
      for(let i=0;i<3;i++)person(780+i*100,563,hot||C.blueLt);
    });
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['Invented people; counts do not compare the routes.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('hiringSourcing',{draw});
})();
