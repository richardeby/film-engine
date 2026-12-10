/* EXPLAIN.hiringPipeline.draw(ctx,V,{p,t,alpha,labels,highlight})
   Five proportional bars show one job's counts, step yields and overall yield.
   Source: hiring fact ledger F101-F112 [HW21], [SAY]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic output. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Recruitment pipeline');
    const rows=[['applied','Applied',240],['screened','Screened',60],['interviewed','Interviewed',18],['offered','Offered',4],['hired','Hired',3]];
    rows.forEach(([id,label,n],i)=>H.part(ctx,o,id,'bar',hot=>{
      const y=150+i*88;
      H.text(ctx,label,64,y+28,hot||C.text);H.text(ctx,n,350,y+28,hot||C.tealLt,40,'right');
      ctx.fillStyle=hot||C.tealLt;ctx.fillRect(390,y,600*n/240,30);
    },i));
    H.part(ctx,o,'yields','ratios',hot=>{
      ['25%','30%','about 22%','75%'].forEach((s,i)=>{const y=195+i*88;H.arrow(ctx,[[1030,y-14],[1030,y+15]],hot||C.amber);H.text(ctx,s,1060,y+14,hot||C.text);});
    });
    H.part(ctx,o,'overall','label',hot=>{H.box(ctx,64,560,1145,60,hot||C.blueLt);H.text(ctx,'Overall: 3 of 240 = 1.25%',88,602,hot||C.text,40);});
    H.note(ctx,o,['One job and one source; invented counts, not typical rates.']);
  });}
  H.register('hiringPipeline',{draw});
})();
