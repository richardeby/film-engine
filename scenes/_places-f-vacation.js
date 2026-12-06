/* 30 fps / 96 seconds. prepare is awaited by index.html. No shared loader edits. */
(function(){
  'use strict';const EX=window.EXPLAIN,I={ox:0,oy:0,s:1};
  const entries=[
    {piece:'placeCasino',file:'casino',from:'slots',to:'table',cast:'student',arrivals:[5.5,13]},
    {piece:'placeThemePark',file:'themepark',from:'booth',to:'queue',cast:'runner',arrivals:[5.5,12.5]},
    {piece:'placeResortPool',file:'resortpool',from:'loungers',to:'bar',cast:'student',arrivals:[5.5,11.5]},
    {piece:'placeCruiseDeck',file:'cruisedeck',from:'chairs',to:'bow',cast:'grandpa',arrivals:[5.5,11.5]}
  ];
  entries.forEach(e=>{e.track=[{move:'walk',to:{mark:e.from},beats:8},{hold:2},{move:'walk',to:{mark:e.to},beats:10},{hold:8}];});
  const cameras=[];
  const reviewFrames=entries.map((e,i)=>({piece:e.piece,day:i*720,dusk:i*720+30,night:i*720+60,
    walk:[i*720+90,i*720+255,i*720+90+e.arrivals[1]*30,i*720+539],push:[i*720+540,i*720+630,i*720+719]}));
  window.SCENE={explain:true,fps:30,duration:96,entries,reviewFrames,cameras,
    async prepare(){
      for(const e of entries){
        if(EX[e.piece])continue;
        await new Promise((resolve,reject)=>{const script=document.createElement('script');
          script.src='explain/pieces/places/'+e.file+'.js';script.onload=resolve;
          script.onerror=()=>reject(new Error('Cannot load '+script.src));document.head.appendChild(script);});
        if(!EX[e.piece])throw new Error('Place did not register: '+e.piece);
      }
      if(!EX.mover||!EX.camera)throw new Error('Vacation review requires the normal mover and camera packs');
      cameras.length=0;
      entries.forEach(e=>cameras.push(EX.camera.make({place:{piece:e.piece},depth:{front:1.15},shots:[
        {at:0,frame:'wide'},
        {at:.4,frame:{mark:e.to,zoom:2,pad:0},safe:{top:280},move:{kind:'push',dur:4.2}}
      ]})));
    },
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(2879,Number.isFinite(frame)?Math.floor(frame):Math.floor(t*30))),index=Math.floor(f/720),local=(f%720)/30;
      const e=entries[index],piece=EX[e.piece],still=local<3,push=local>=18;
      const time=still?['day','dusk','night'][Math.floor(local)]:push?'dusk':'day';
      const o={p:1,t:still?1.25:local-3,time,seed:42,labels:false};
      const cam=cameras[index],B=push?cam.view(I,local-18,'back'):I,A=push?cam.view(I,local-18,'action'):I,R=push?cam.view(I,local-18,'front'):I;
      piece.draw(ctx,B,{...o,layer:'back'});
      if(!still){
        const actor={place:{piece:e.piece,V:A},cast:e.cast,labels:false,props:'held',view:'3q',seed:42};
        EX.mover.draw(ctx,A,{...actor,at:{mark:'entrance'},bpm:120,t:local-3,track:e.track});
      }
      piece.draw(ctx,R,{...o,layer:'front'});
    }
  };
})();
