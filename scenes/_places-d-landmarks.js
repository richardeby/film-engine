/* Standalone batch review. 30 fps, four 26-second sections, no artwork text.
   prepare is awaited by index.html; integrated pieces are never loaded twice. */
(function(){
  'use strict';const EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const specs=[
    {piece:'placeBigBen',file:'bigben',from:'bench',to:'lamp'},
    {piece:'placeLiberty',file:'liberty',from:'plaza',to:'pedestal'},
    {piece:'placeGrandCanyon',file:'grandcanyon',from:'trail',to:'overlook'},
    {piece:'placeDevilsTower',file:'devilstower',from:'meadow',to:'boulders'}
  ];
  const tracks=specs.map(s=>[{move:'walk',to:{mark:'entrance'},beats:2},
    {move:'walk',to:{mark:s.from},beats:5},{hold:1},
    {move:'walk',to:{mark:s.to},beats:10},{hold:2}]);
  let cameras=[];
  const scene=window.SCENE={explain:true,fps:30,duration:104,width:1280,height:720,specs,
    reviewFrames:specs.map((s,i)=>({piece:s.piece,day:780*i,dusk:780*i+30,night:780*i+60,
      walk:[780*i+90,780*i+180,780*i+300,780*i+450,780*i+569],push:[780*i+570,780*i+660,780*i+779]})),
    async prepare(){
      for(const s of specs)if(!EX[s.piece])await new Promise((resolve,reject)=>{
        const script=document.createElement('script');script.src='explain/pieces/places/'+s.file+'.js';
        script.onload=resolve;script.onerror=()=>reject(new Error('Unable to load '+script.src));document.head.appendChild(script);
      });
      cameras=specs.map(s=>EX.camera.make({place:{piece:s.piece,V},depth:{front:1.15},
        shots:[{at:0,frame:'wide'},{at:.2,frame:{mark:s.to,zoom:2,pad:0},move:{kind:'push',arrive:6.6}}]}));
    },
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(3119,Math.floor(Number.isFinite(frame)?frame:t*30))),i=Math.floor(f/780),local=f%780,u=local/30,s=specs[i],piece=EX[s.piece];
      if(!piece||!cameras[i])throw new Error('Landmark review requires awaited prepare()');
      const still=local<90,push=local>=570,ct=push?u-19:0,cam=cameras[i];
      const A=push?cam.view(V,ct):V,B=push?cam.view(V,ct,'back'):V,G=push?cam.view(V,ct,'front'):V;
      const o={p:1,time:still?['day','dusk','night'][Math.floor(local/30)]:'day',t:still?1.25:u-3,seed:42,labels:false};
      piece.draw(ctx,B,{...o,layer:'back'});
      if(!still)EX.mover.draw(ctx,A,{place:{piece:s.piece,V:A},
        at:[-110,650],track:tracks[i],t:u-3,bpm:120,
        cast:'student',view:'side',props:'held',p:1,labels:false,seed:42});
      piece.draw(ctx,G,{...o,layer:'front'});
    }
  };
})();
