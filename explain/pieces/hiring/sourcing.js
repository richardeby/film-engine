/* EXPLAIN.hiringSourcing.draw(ctx,V,{p,t,alpha,labels,highlight})
   Two sourcing routes feed one applicant pool beside a pool for later openings.
   Source: hiring fact ledger F088-F100 [VAS], [SAY], [HW21]. Invented teaching example.
   Design frame 1280 x 720; text at least 36 pixels; deterministic motion. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,H=EX.hiring,F=window.FLAT,C=F.C;
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.play(o,[0,1,2,3].map(i=>{const sx=i%2?935:339;return {key:'person'+i,owner:'applicant-pool',target:'applicant-pool',start:1.5+i*3.1,arrive:3.6+i*3.1,end:4.4+i*3.1,path:[[sx,360],[sx,410],[405,460],[250+i*80,552]],box:[230+i*80,540,40,60]};}));
    H.title(ctx,o,'Candidate sourcing');
    const person=(x,y,c)=>{H.dot(ctx,x,y,9,c);H.line(ctx,[[x,y+13],[x,y+36]],c,5);H.line(ctx,[[x-12,y+25],[x+12,y+25]],c,4);};
    const routes=[['you-find-us','You find us',64,['Job board','Career site','Job fair']],['we-find-you','We find you',660,['Referral','Professional association','Former employee','Event']]];
    routes.forEach(([id,title,x,channels],i)=>H.part(ctx,o,id,'route',hot=>{
      const c=hot||(i?C.blueLt:C.tealLt);
      H.box(ctx,x,120,550,240,c);H.text(ctx,title,x+22,168,c,40);
      H.reveal(ctx,o,i?.65:.56,()=>channels.forEach((s,j)=>H.text(ctx,s,x+22,214+j*42,hot||C.text)));
      const sx=x+275,ex=405,sy=378,ey=460;
      H.reveal(ctx,o,.50,()=>H.arrow(ctx,[[sx,sy],[sx,410],[ex,ey]],hot||C.amber));

    },i));
    H.part(ctx,o,'applicant-pool','pool',hot=>{
      H.box(ctx,180,480,450,130,hot||C.tealLt);H.text(ctx,'Applicant pool',204,527,hot||C.tealLt,40);
      for(let i=0;i<4;i++){const u=H.effect(o,'person'+i);const x=250+i*80;if(u<1)person(x,552,hot||C.blue);if(u===1)person(x,552,hot||C.tealLt);else if(u>0){ctx.save();ctx.beginPath();ctx.rect(x-16,540,32,60*u);ctx.clip();person(x,552,hot||C.tealLt);ctx.restore();}}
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
