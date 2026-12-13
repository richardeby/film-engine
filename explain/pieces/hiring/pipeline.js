/* EXPLAIN.hiringPipeline.draw(ctx,V,{p,t,alpha,labels,highlight})
   Five proportional bars show one job's counts, step yields and overall yield.
   Source: hiring fact ledger F101-F112 [HW21], [SAY]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[1,2,3,4].map(i=>({key:'stage'+i,owner:'yields',target:['','screened','interviewed','offered','hired'][i],start:1.5+(i-1)*2.7,arrive:3.3+(i-1)*2.7,end:4.2+(i-1)*2.7,path:[[390+600*[240,60,18,4][i-1]/240,165+(i-1)*88],[1030,165+(i-1)*88],[1030,165+i*88],[390,165+i*88]],box:[310,140+i*88,700,55]})).concat([
      {key:'overall',owner:'overall',target:'overall',start:12.4,arrive:13.5,end:14.5,path:[[390,517],[390,548],[720,548],[720,590]],label:'3',box:[64,560,1145,60]}
    ]));
    (o.labels?H.part(ctx,o,'title','title',hot=>K.text(ctx,{text:'Recruitment pipeline',x:64,y:72,color:hot||C.text,size:44,align:'left',weight:500,enter:'direct'})):undefined);
    const rows=[['applied','Applied',240],['screened','Screened',60],['interviewed','Interviewed',18],['offered','Offered',4],['hired','Hired',3]];
    rows.forEach(([id,label,n],i)=>H.part(ctx,o,id,'bar',hot=>{
      const y=150+i*88;
      const u=i?H.effect(o,'stage'+i):1;K.text(ctx,{text:label,x:64,y:y+28,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});K.text(ctx,{text:Math.round(n*u),x:350,y:y+28,color:hot||C.tealLt,size:40,align:'right',weight:500,enter:'direct'});
      if(u<1){ctx.fillStyle=C.blue;ctx.fillRect(390,y,600*n/240,30);}ctx.fillStyle=hot||C.tealLt;ctx.fillRect(390,y,600*n/240*u,30);
    },i));
    H.part(ctx,o,'yields','ratios',hot=>{
      ['25%','30%','about 22%','75%'].forEach((s,i)=>{const y=195+i*88;K.path(ctx,{points:[[1030,y-14],[1030,y+15]],stroke:hot||C.amber,width:4,arrow:true,head:12,headStyle:'open',isolate:false});K.text(ctx,{text:s,x:1060,y:y+14,color:hot||C.text,size:36,align:'left',weight:500,enter:'direct'});});
    });
    H.part(ctx,o,'overall','label',hot=>{K.box(ctx,{x:64,y:560,w:1145,h:60,fill:C.navy,stroke:hot||C.blueLt,radius:14,width:3,isolate:false});K.text(ctx,{text:'Overall: '+Math.round(3*H.effect(o,'overall'))+' of 240 = '+(1.25*H.effect(o,'overall')).toFixed(2)+'%',x:88,y:602,color:hot||C.text,size:40,align:'left',weight:500,enter:'direct'});});
    (o.labels?H.part(ctx,o,'limits','label',hot=>K.text(ctx,{text:['One job and one source; invented counts, not typical rates.'],x:64,y:660,color:hot||C.textDim,size:36,align:'left',weight:500,enter:'direct',leading:44})):undefined);
  });}
  K.register('hiringPipeline',{draw});
})();
