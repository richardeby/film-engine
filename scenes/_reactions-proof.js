/* Gym proof, 20 seconds / 600 frames. All effects come from reactions.auto.
   Five camera studies: lift, jump/land, high five, startle, celebrate.
   Default dust belongs only to emphatic landings; this proof retains jump/startle dust. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,R=EX.reactions,V={ox:0,oy:0,s:1},place={piece:'placeGym',V};
  const cases=[['deadlift',0],['jump',1],['highfive',2],['startle',0],['celebrate',0]];
  const studies=cases.map(([move,hit],i)=>{
    const options={move,who:'actor',seed:31,bpm:120,cues:[{beat:hit,at:1}],labels:false,view:'3q',
      ...(move==='highfive'?{x:640,y:575,height:290,view:'side'}:{place,at:{mark:'center'}})};
    const cues=R.auto(options,{from:.7,to:1.3});
    const camera=EX.camera.make({shots:[{at:0,frame:'wide'},
      {at:.5,frame:{box:[420,230,440,370],zoom:1.25,pad:25},move:{kind:'push',dur:2.5}}]});
    return {move,options,cues,camera,start:i*4};
  });
  window.SCENE={explain:true,fps:30,duration:20,width:1280,height:720,studies,
    draw(ctx,t){
      const s=studies[Math.min(4,Math.max(0,Math.floor(t/4)))],u=t-s.start,A=s.camera.view(V,u);
      const room={p:1,t,labels:false,time:'day'};
      EX.placeGym.draw(ctx,s.camera.view(V,u,'back'),{...room,layer:'back'});
      const o={...s.options,t:u,...(s.options.place?{place:{...place,V:A}}:{})};
      const a=EX[s.move==='highfive'?'moverPair':'mover'].draw(ctx,A,o);
      R.draw(ctx,A,{t:u,cues:s.cues,drawn:{actor:a,'actor/a':a.a,'actor/b':a.b}});
      EX.placeGym.draw(ctx,s.camera.view(V,u,'front'),{...room,layer:'front'});
      window.FLAT.label(ctx,['Effort','Landing','Connection','Surprise','Success'][Math.min(4,Math.floor(t/4))],40,46,1,{size:30,color:window.FLAT.C.ink});
    },info:()=>({fps:30,frames:600,visualReview:'Reviewed by Claude; map revision preserves these shots',shots:studies.map(s=>({move:s.move,start:s.start,cues:s.cues}))})};
})();
