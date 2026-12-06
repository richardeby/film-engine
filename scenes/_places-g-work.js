/* g-work review: 88 seconds at 30 fps. No captions inside the artwork.
   Each 22s block: day/dusk/night stills (2s each), 12s walk/hold, 4s camera push.
   prepare() loads only missing batch pieces, including after manifest integration. */
(function(){
  'use strict';const EX=window.EXPLAIN,I={ox:0,oy:0,s:1};
  const entries=[
    {piece:'placeFactory',file:'factory',marks:['line','robot'],cast:'builder',arrivalBeats:[8,16]},
    {piece:'placeHospital',file:'hospital',marks:['window','bed'],cast:'nurse',arrivalBeats:[11,22]},
    {piece:'placeAirport',file:'airport',marks:['window','gate'],cast:'student',arrivalBeats:[8,16]},
    {piece:'placeTvStudio',file:'tv-studio',marks:['screen','desk'],cast:'teacher',arrivalBeats:[8,19]}
  ];
  const tracks=entries.map(e=>[{move:'walk',to:{mark:e.marks[0]},beats:8},{move:'walk',to:{mark:e.marks[1]},beats:8},{hold:16}]);
  let cameras;
  // Travel clips may prepend planted stepping turns. Arrival beats include them.
  const frames=entries.map((e,i)=>({piece:e.piece,day:i*660,dusk:i*660+60,night:i*660+120,
    entry:i*660+180,firstMark:i*660+180+e.arrivalBeats[0]*15,secondMark:i*660+180+e.arrivalBeats[1]*15,
    pushStart:i*660+540,pushMid:i*660+600,pushEnd:i*660+659}));
  window.SCENE={explain:true,width:1280,height:720,fps:30,duration:88,reviewFrames:frames,entries,
    async prepare(){
      for(const e of entries){
        if(EX[e.piece])continue;
        await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='explain/pieces/places/'+e.file+'.js';s.onload=resolve;s.onerror=()=>reject(new Error('Cannot load '+s.src));document.head.appendChild(s);});
        if(!EX[e.piece])throw new Error('Missing registration '+e.piece);
      }
      cameras=entries.map(e=>EX.camera.make({place:{piece:e.piece},depth:{front:1.12},shots:[{at:0,frame:'wide'},
        {at:18,frame:{mark:e.marks[1],zoom:2,pad:0},move:{kind:'push',dur:4}}]}));
    },
    draw(ctx,time,frame){
      if(!cameras)throw new Error('Await g-work prepare() before drawing');
      const t=Math.max(0,Math.min(88-1/30,Number.isFinite(frame)?frame/30:time)),i=Math.floor(t/22),u=t-i*22,e=entries[i],place=EX[e.piece];
      const still=u<6,o={p:1,t:still?1.25:u-6,time:still?['day','dusk','night'][Math.floor(u/2)]:'day',seed:42,labels:false};
      const cam=cameras[i],back=cam.view(I,u,'back'),action=cam.view(I,u,'action'),front=cam.view(I,u,'front');
      place.draw(ctx,back,{...o,layer:'back'});
      if(!still)EX.mover.draw(ctx,action,{place:{piece:e.piece,V:action},at:{mark:'entrance'},track:tracks[i],
        t:Math.min(u-6,12),bpm:120,view:'side',cast:e.cast,seed:42,props:'none',labels:false});
      place.draw(ctx,front,{...o,layer:'front'});
    }
  };
})();
