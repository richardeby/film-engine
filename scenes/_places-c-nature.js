/* Nature batch review. 30 fps, 72 seconds, 2160 frames.
   Each 540-frame chapter: day/dusk/night stills, entry and two-mark walk,
   then a four-second native camera push. Loads only missing batch pieces. */
(function(){
  'use strict';const EX=window.EXPLAIN,V={ox:0,oy:0,s:1};
  const entries=[
    {piece:'placeSwamp',file:'swamp',from:'boardwalk',to:'dock'},
    {piece:'placeDesert',file:'desert',from:'dune',to:'cactus'},
    {piece:'placeWaterfall',file:'waterfall',from:'ledge',to:'pool'},
    {piece:'placeSnowPass',file:'snow-pass',from:'trail',to:'signpost'}
  ];
  const cameras=[];let pending;
  const scene=window.SCENE={explain:true,width:1280,height:720,fps:30,duration:72,entries,cameras,
    reviewFrames:entries.map((e,i)=>({piece:e.piece,day:i*540,dusk:i*540+60,night:i*540+120,
      walk:[i*540+180,i*540+225,i*540+270,i*540+330,i*540+390,i*540+419],
      push:[i*540+420,i*540+450,i*540+480,i*540+510,i*540+539]})),
    prepare(){
      if(pending)return pending;
      pending=(async()=>{
        for(const e of entries){
          if(EX[e.piece])continue;
          await new Promise((resolve,reject)=>{
            const script=document.createElement('script');script.src='explain/pieces/places/'+e.file+'.js';
            script.onload=()=>EX[e.piece]?resolve():reject(new Error('Missing registration: '+e.piece));
            script.onerror=()=>reject(new Error('Could not load '+script.src));document.head.appendChild(script);
          });
        }
        if(!EX.mover||!EX.camera)throw new Error('Nature review requires manifest mover and camera packs');
        for(const e of entries)cameras.push(EX.camera.make({place:{piece:e.piece},shots:[
          {at:0,frame:'wide'},{at:.15,frame:{mark:e.to,zoom:2,pad:30},move:{kind:'push',dur:3.6}}
        ]}));
      })();return pending;
    },
    draw(ctx,t,frame){
      const n=Math.max(0,Math.min(2159,Number.isFinite(frame)?Math.floor(frame):Math.floor(t*30))),i=Math.floor(n/540),f=n%540,e=entries[i],piece=EX[e.piece];
      if(!piece||!cameras[i])throw new Error('Await nature scene.prepare() before drawing');
      const still=f<180,walking=f>=180&&f<420,pushing=f>=420,seconds=still?1.25:(walking?f/30-6:f/30-14);
      const time=still?['day','dusk','night'][Math.floor(f/60)]:(i===0?'dusk':'day');
      const o={p:1,t:seconds,time,seed:42,labels:false},cam=cameras[i];
      const back=pushing?cam.view(V,seconds,'back'):V,action=pushing?cam.view(V,seconds,'action'):V,front=pushing?cam.view(V,seconds,'front'):V;
      piece.draw(ctx,back,{...o,layer:'back'});
      if(walking)EX.mover.draw(ctx,action,{place:{piece:e.piece,V:action},at:[-100,660],
        track:[{move:'walk',to:{mark:e.from},beats:6},{move:'walk',to:{mark:e.to},beats:8},{hold:2}],
        t:seconds,bpm:120,cast:'student',view:'side',seed:42,labels:false,props:'held'});
      if(pushing)EX.mover.draw(ctx,action,{place:{piece:e.piece,V:action},at:{mark:e.to},move:'idle',
        t:seconds,cast:'student',view:'side',seed:42,labels:false,props:'held'});
      piece.draw(ctx,front,{...o,layer:'front'});
    }
  };
})();
