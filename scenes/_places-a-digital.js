/* Batch a-digital review: 96 seconds / 2880 frames, 30 fps. No captions. */
(function(){
  'use strict';const EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const specs=[
    {piece:'placeCodeWorld',file:'code-world',from:'terminal',to:'arch'},
    {piece:'placeCircuitCity',file:'circuit-city',from:'chip',to:'trace'},
    {piece:'placeDreamscape',file:'dreamscape',from:'stairs',to:'door'},
    {piece:'placePixelWorld',file:'pixel-world',from:'platform',to:'gate'}
  ];
  const cameras=[],walks=[];
  function setup(){specs.forEach((s,i)=>{
    const place={piece:s.piece,V,o:{time:'day'}};
    walks[i]={place,at:{mark:'entrance'},cast:'student',view:'side',facing:1,
      bpm:120,seed:42,labels:false,props:'held',
      track:[{move:'walk',to:{mark:s.from},beats:6},{move:'walk',to:{mark:s.to},beats:6,at:14},{hold:20}]};
    cameras[i]=EX.camera.make({place,depth:{front:1.15},shots:[
      {at:0,frame:'wide'},
      {at:18,frame:{mark:s.to,zoom:2,pad:0},move:{kind:'push',dur:6}}
    ]});
  });}
  window.SCENE={explain:true,width:1280,height:720,fps:30,duration:96,specs,cameras,walks,
    async prepare(){
      for(const s of specs){if(EX[s.piece])continue;
        await new Promise((resolve,reject)=>{const script=document.createElement('script');
          script.src='explain/pieces/places/'+s.file+'.js';script.onload=resolve;
          script.onerror=()=>reject(new Error('Could not load '+script.src));document.head.appendChild(script);});
        if(!EX[s.piece])throw new Error('Place did not register: '+s.piece);
      }
      setup();
    },
    draw(ctx,t){
      if(!cameras.length)throw new Error('Await SCENE.prepare() before drawing');
      const seconds=Math.max(0,Math.min(96-1/30,t)),i=Math.floor(seconds/24),local=seconds-i*24;
      const s=specs[i],piece=EX[s.piece],cam=cameras[i],still=local<6;
      const o={p:1,time:local<2?'day':local<4?'dusk':local<6?'night':'day',t:still?1.25:local-6,seed:42,labels:false};
      const B=cam.view(V,local,'back'),A=cam.view(V,local,'action'),G=cam.view(V,local,'front');
      piece.draw(ctx,B,{...o,layer:'back'});
      if(!still)EX.mover.draw(ctx,A,{...walks[i],place:{...walks[i].place,V:A},t:local-6});
      piece.draw(ctx,G,{...o,layer:'front'});
    }
  };
})();
