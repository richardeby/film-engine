/* 96-second e-world review, 30 fps. prepare loads only missing batch places. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const rows=[
    {piece:'placeEiffel',file:'eiffel',from:'path',to:'lawn'},
    {piece:'placePyramids',file:'pyramids',from:'plateau',to:'view'},
    {piece:'placeColosseum',file:'colosseum',from:'plaza',to:'arch'},
    {piece:'placeGoldenGate',file:'golden-gate',from:'path',to:'overlook'}
  ];
  const cameras=[],tracks=rows.map(r=>[{move:'walk',to:{mark:'entrance'},beats:4},{move:'walk',to:{mark:r.from},beats:7},
    {move:'walk',to:{mark:r.to},beats:6},{hold:8}]);
  const reviewFrames=rows.map((r,i)=>({piece:r.piece,day:i*720+30,dusk:i*720+90,night:i*720+150,
    walk:[i*720+180,i*720+240,i*720+345,i*720+(i===3?435:495),i*720+539],push:[i*720+540,i*720+630,i*720+719]}));
  window.SCENE={explain:true,fps:30,duration:96,width:1280,height:720,reviewFrames,
    async prepare(){
      for(const row of rows)if(!EX[row.piece])await new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='explain/pieces/places/'+row.file+'.js';
        script.onload=()=>EX[row.piece]?resolve():reject(new Error('Missing registration: '+row.piece));
        script.onerror=()=>reject(new Error('Could not load '+script.src));document.head.appendChild(script);
      });
      if(!EX.camera||!EX.mover)throw new Error('e-world review requires the normal camera and mover manifest');
      rows.forEach((r,i)=>{cameras[i]=EX.camera.make({place:{piece:r.piece,V},depth:{front:1.15},
        shots:[{at:0,frame:'wide'},{at:.25,frame:{mark:r.to,zoom:2,pad:0},move:{kind:'push',dur:5.25}}]});});
    },
    draw(ctx,t,frame){
      const f=Math.min(2879,Math.max(0,Number.isFinite(frame)?Math.floor(frame):Math.floor(t*30))),i=Math.floor(f/720),local=f-i*720;
      const r=rows[i],place=EX[r.piece],push=local>=540,walking=local>=180&&!push,u=push?(local-540)/30:walking?(local-180)/30:1.25;
      const time=local<60?'day':local<120?'dusk':local<180?'night':'day';
      const cam=push?cameras[i]:null,A=cam?cam.view(V,u):V,B=cam?cam.view(V,u,'back'):V,G=cam?cam.view(V,u,'front'):V;
      const o={p:1,t:u,time,seed:42,labels:false};place.draw(ctx,B,{...o,layer:'back'});
      if(walking)EX.mover.draw(ctx,A,{place:{piece:r.piece,V:A},at:[-80,660],
        track:tracks[i],
        t:u,bpm:120,view:'side',cast:'student',props:'held',labels:false,seed:42});
      if(push)EX.mover.draw(ctx,A,{place:{piece:r.piece,V:A},at:{mark:r.to},move:'idle',cast:'student',view:'3q',t:u,labels:false,seed:42});
      place.draw(ctx,G,{...o,layer:'front'});
    },
    info:()=>({fps:30,frames:2880,reviewFrames,visualReview:'pending'})
  };
})();
