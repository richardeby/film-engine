/* Eight continuous camera studies, 6 seconds each, 30 fps. All stages and people
   are library pieces. Frames in assets/camera/showcase.json are actual film frames. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,V={ox:0,oy:0,s:1};
  const names=['Wide','Push to a mark','Nucleus on a word','Follow the walker',
    'Pan / front parallax','Cut','Impact shake','Cuts on beats'];
  const places=['placeClassroom','placeStreet','placeClassroom','placeStreet',
    'placeClassroom','placeStage','placeGym','placeStage'];
  const cellV={ox:710,oy:250,s:.4},cellO={p:1,labels:false,variant:'animal'};
  EX.data['camera-showcase']={script:{sentences:[{id:'s1',text:'The nucleus contains genetic information.'}]},
    timing:{total:6,sentences:[{id:'s1',start:2.5,end:8.25}]}};
  const TL=EX.timeline('camera-showcase'),land=TL.at('s1','nucleus'); // 3 seconds
  const tracks=[{move:'walk',to:[900,570],beats:8},{hold:10}];
  const walker={track:tracks,cues:[{beat:0,at:0},{beat:8,at:4},{beat:12,at:6}],
    place:{piece:'placeStreet',V},at:[380,570],view:'side',cast:'teacher',labels:false};
  const cutTimes=EX.camera.beats([0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5],{every:2,offset:1});
  const centre={box:[540,260,200,200],zoom:2};
  const specs=[
    {shots:[{at:0,frame:'wide'}]},
    {place:{piece:places[1],V},shots:[{at:0,frame:'wide'},
      {at:1,frame:{mark:'back',zoom:2},move:{kind:'push',dur:3}}]},
    {shots:[{at:0,frame:'wide'},{at:.5,frame:{part:['cell','nucleus'],V:cellV,o:cellO,pad:48,zoom:3},move:{kind:'push',arrive:land}}]},
    {shots:[{at:-1,frame:{mover:walker,zoom:1.6,pad:70},move:{kind:'follow',dur:1}}]},
    {depth:{front:1.3},shots:[{at:0,frame:{box:[470,330,200,200],zoom:1.25}},
      {at:1,frame:{box:[610,330,200,200],zoom:1.25},move:{kind:'pan',dur:4}}]},
    {shots:[{at:0,frame:'wide'},{at:3,frame:centre,move:{kind:'cut'}}]},
    {shots:[{at:0,frame:centre}],seed:47,shake:[{at:2.8,amp:12,dur:1.2}]},
    {shots:[{at:0,frame:'wide'},...cutTimes.map((at,i)=>({at,frame:i%2?'wide':centre,move:{kind:'cut'}}))]}
  ];
  const cams=specs.map(s=>EX.camera.make(s));
  window.SCENE={explain:true,fps:30,duration:48,width:1280,height:720,
    cameras:cams,specs,walker,beats:{nucleus:12+land,cuts:cutTimes.map(t=>42+t)},
    draw(ctx,t) {
      const n=Math.min(7,Math.max(0,Math.floor(t/6))),u=Math.max(0,t-n*6),cam=cams[n];
      const A=cam.view(V,u),B=cam.view(V,u,'back'),G=cam.view(V,u,'front'),place=EX[places[n]];
      const room={t:u,p:1,labels:false,seed:47};
      place.draw(ctx,B,{...room,layer:'back'});
      if(n===2)EX.cell.draw(ctx,{ox:A.ox+cellV.ox*A.s,oy:A.oy+cellV.oy*A.s,s:A.s*cellV.s},cellO);
      if(n===3)EX.mover.draw(ctx,A,{...walker,t:u,place:{...walker.place,V:A}});
      else if(n!==4) EX.mover.draw(ctx,A,{place:{piece:places[n],V:A},at:{mark:'center'},
        cast:'teacher',move:'idle',t:u,labels:false,view:'3q'});
      place.draw(ctx,G,{...room,layer:'front'});
      // Guides belong to action space; titles and narration retain the scene's V.
      EX.camera.draw(ctx,A,{cam,t:u,labels:false,alpha:.55});
      F.label(ctx,names[n],40,44,1,{size:32,color:F.C.ink});
      if(n===2)F.label(ctx,'The nucleus contains genetic information.',40,690,1,{size:26,color:F.C.ink});
    },
    info:()=>({fps:30,frames:1440,segments:names.map((name,i)=>({name,start:i*6,end:(i+1)*6,
      frames:[i*180,i*180+90,i*180+179]})),nucleusLand:12+land,cutTimes,visualReview:'pending'})
  };
})();
