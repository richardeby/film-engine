/* EXPLAIN.hiringPipeline.draw(ctx,V,{p,t,alpha,labels,highlight})
   Five proportional bars show one job's counts, step yields and overall yield.
   Source: hiring fact ledger F101-F112 [HW21], [SAY]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[1,2,3,4].map(i=>({key:'stage'+i,owner:'yields',target:['','screened','interviewed','offered','hired'][i],start:1.5+(i-1)*2.7,arrive:3.3+(i-1)*2.7,end:4.2+(i-1)*2.7,path:[[390+600*[240,60,18,4][i-1]/240,165+(i-1)*88],[1030,165+(i-1)*88],[1030,165+i*88],[390,165+i*88]],box:[310,140+i*88,700,55]})).concat([
      {key:'overall',owner:'overall',target:'overall',start:12.4,arrive:13.5,end:14.5,path:[[390,517],[390,548],[720,548],[720,590]],label:'3',box:[64,560,1145,60]}
    ]));
    H.title(ctx,o,'Recruitment pipeline');
    const rows=[['applied','Applied',240],['screened','Screened',60],['interviewed','Interviewed',18],['offered','Offered',4],['hired','Hired',3]];
    rows.forEach(([id,label,n],i)=>H.part(ctx,o,id,'bar',hot=>{
      const y=150+i*88;
      const u=i?H.effect(o,'stage'+i):1;H.text(ctx,label,64,y+28,hot||C.text);H.text(ctx,Math.round(n*u),350,y+28,hot||C.tealLt,40,'right');
      if(u<1){ctx.fillStyle=C.blue;ctx.fillRect(390,y,600*n/240,30);}ctx.fillStyle=hot||C.tealLt;ctx.fillRect(390,y,600*n/240*u,30);
    },i));
    H.part(ctx,o,'yields','ratios',hot=>{
      ['25%','30%','about 22%','75%'].forEach((s,i)=>{const y=195+i*88;H.arrow(ctx,[[1030,y-14],[1030,y+15]],hot||C.amber);H.text(ctx,s,1060,y+14,hot||C.text);});
    });
    H.part(ctx,o,'overall','label',hot=>{H.box(ctx,64,560,1145,60,hot||C.blueLt);H.text(ctx,'Overall: '+Math.round(3*H.effect(o,'overall'))+' of 240 = '+(1.25*H.effect(o,'overall')).toFixed(2)+'%',88,602,hot||C.text,40);});
    H.note(ctx,o,['One job and one source; invented counts, not typical rates.']);
  });}
  H.register('hiringPipeline',{draw});
})();
