/* EXPLAIN.hiringSourcing.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two sourcing routes feed one applicant pool beside a pool for later openings.
   Source: hiring fact ledger F088-F100 [VAS], [SAY], [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Candidate sourcing');
    const person=(x,y,c)=>{H.dot(ctx,x,y,9,c);H.line(ctx,[[x,y+13],[x,y+36]],c,5);H.line(ctx,[[x-12,y+25],[x+12,y+25]],c,4);};
    const routes=[['you-find-us','You find us',64,['Job board','Career site','Job fair']],['we-find-you','We find you',660,['Referral','Professional association','Former employee','Event']]];
    routes.forEach(([id,title,x,channels],i)=>H.part(ctx,o,id,'route',hot=>{
      const c=hot||(i?C.blueLt:C.tealLt);
      H.box(ctx,x,120,550,240,c);H.text(ctx,title,x+22,168,c,40);
      channels.forEach((s,j)=>H.text(ctx,s,x+22,214+j*42,hot||C.text));
      const sx=x+275,ex=405,sy=378,ey=460;
      H.arrow(ctx,[[sx,sy],[sx,410],[ex,ey]],hot||C.amber);
      for(let k=0;k<2;k++){const u=F.clamp((Math.max(0,o.t)-k*1.3)/4);if(u<1)person(sx+(ex-sx)*u,sy+(ey-sy)*u-18,c);}
    },i));
    H.part(ctx,o,'applicant-pool','pool',hot=>{
      H.box(ctx,180,480,450,130,hot||C.tealLt);H.text(ctx,'Applicant pool',204,527,hot||C.tealLt,40);
      if(o.t>=4)for(let i=0;i<(o.t>=5.3?4:2);i++)person(250+i*80,552,hot||C.tealLt);
    });
    H.part(ctx,o,'talent-pool','pool',hot=>{
      H.box(ctx,710,450,500,160,hot||C.blueLt);H.text(ctx,'Talent pool',732,497,hot||C.blueLt,40);
      H.text(ctx,'For later openings',732,541,hot||C.text);
      for(let i=0;i<3;i++)person(780+i*100,563,hot||C.blueLt);
    });
    H.note(ctx,o,['Invented people; counts do not compare the routes.']);
  });}
  H.register('hiringSourcing',{draw});
})();
