/* 96-second local review, 30 fps. Each 24-second chapter: three two-second
   stills, a twelve-second entrance/walk, then a six-second camera push.
   prepare loads only absent batch pieces; the normal manifest owns dependencies. */
(function(){
  'use strict';const EX=window.EXPLAIN,I={ox:0,oy:0,s:1};
  const entries=[
    {name:'placeShipBridge',file:'ship-bridge',marks:['helm','chair'],cast:'scientist'},
    {name:'placeCargoBay',file:'cargo-bay',marks:['crates','loader'],cast:'builder'},
    {name:'placeAlienWorld',file:'alien-world',marks:['crystal','grove'],cast:'student'},
    {name:'placeMoonBase',file:'moon-base',marks:['hatch','lander'],cast:'scientist'}
  ];
  const reviewFrames=entries.map((e,i)=>({place:e.name,day:i*720+30,dusk:i*720+90,night:i*720+150,
    entering:i*720+210,firstMark:i*720+360,between:i*720+450,secondMark:i*720+540,
    pushStart:i*720+540,pushMiddle:i*720+630,pushEnd:i*720+719}));
  let ready=false,cameras=[],walkers=[];
  function initialise(){
    if(ready)return;
    if(!EX.camera||!EX.mover)throw new Error('Space review requires the normal camera and mover packs');
    cameras=entries.map(e=>EX.camera.make({place:{piece:e.name},depth:{front:1.15},shots:[
      {at:0,frame:'wide'},{at:18,frame:{mark:e.marks[1],zoom:1.6,pad:0},move:{kind:'push',dur:6}}
    ]}));
    walkers=entries.map(e=>({place:{piece:e.name},at:[-80,660],cast:e.cast,view:'side',bpm:120,seed:42,labels:false,
      track:[{move:'walk',to:{mark:e.marks[0]},beats:12},{move:'walk',to:{mark:e.marks[1]},beats:12},{hold:12}]}));
    ready=true;
  }
  window.SCENE={explain:true,fps:30,duration:96,reviewFrames,entries,
    async prepare(){
      for(const e of entries){
        if(EX[e.name])continue;
        await new Promise((resolve,reject)=>{const script=document.createElement('script');
          script.src='explain/pieces/places/'+e.file+'.js';script.onload=resolve;
          script.onerror=()=>reject(new Error('Could not load '+script.src));document.head.appendChild(script);
        });
        if(!EX[e.name])throw new Error('Batch file did not register '+e.name);
      }
      initialise();
    },
    draw(ctx,t,frame){
      initialise();
      const seconds=Number.isFinite(frame)?frame/30:t,at=Math.max(0,Math.min(96-1/30,seconds));
      const index=Math.floor(at/24),local=at-index*24,e=entries[index],piece=EX[e.name],camera=cameras[index];
      const time=local<2?'day':local<4?'dusk':local<6?'night':'day';
      const o={p:1,t:local<6?1.25:local-6,time,seed:42,labels:false};
      piece.draw(ctx,camera.view(I,local,'back'),{...o,layer:'back'});
      if(local>=6)EX.mover.draw(ctx,camera.view(I,local,'action'),{...walkers[index],t:local-6});
      piece.draw(ctx,camera.view(I,local,'front'),{...o,layer:'front'});
    }
  };
})();
