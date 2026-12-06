/* Twelve four-second studies. Every cue comes from auto(); filters isolate one effect.
   Revised sleep uses rising lowercase z letters; sprint retains speed lines without step dust.
   The library generator captures each actual effect call from showcase.json peak frames. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,R=EX.reactions,V={ox:0,oy:0,s:1};
  const cases=[['burst','highfive',2],['dust','jump',1],['speedLines','sprint',0],
    ['sweat','deadlift',0],['pop','startle',0],['question','thinking',0],['idea','idea',0],
    ['sparkle','celebrate',0],['steam','angry',0],['gloom','sigh',2],['shock','flinch',0],['zzz','yawnstretch',3]];
  const studies=cases.map(([effect,move,hit],i)=>{
    const place=['placeGym','placeStreet','placeStage','placeClassroom'][i%4];
    const options={move,who:'actor',bpm:120,cues:[{beat:hit,at:1}],seed:31,view:'3q',labels:false,
      ...(effect==='burst'?{x:640,y:575,height:290,view:'side'}:{place:{piece:place,V},at:{mark:'center'}})};
    const cues=R.auto(options,{from:.7,to:1.3}).filter(c=>c.effect===effect);
    if(!cues.length)throw new Error('showcase missing automatic '+effect);
    return {effect,move,place,options,cues,start:i*4};
  });
  window.SCENE={explain:true,fps:30,duration:48,width:1280,height:720,studies,
    draw(ctx,t){
      const n=Math.min(11,Math.max(0,Math.floor(t/4))),s=studies[n],u=t-s.start;
      const place=EX[s.place],room={p:1,t:u,labels:false,time:'day'};
      place.draw(ctx,V,{...room,layer:'back'});
      const a=EX[s.effect==='burst'?'moverPair':'mover'].draw(ctx,V,{...s.options,t:u});
      R.draw(ctx,V,{t:u,cues:s.cues,drawn:{actor:a,'actor/a':a.a,'actor/b':a.b}});
      place.draw(ctx,V,{...room,layer:'front'});
      window.FLAT.label(ctx,s.effect+' / '+s.move,40,46,1,{size:30,color:window.FLAT.C.ink});
    },info:()=>({fps:30,frames:1440,visualReview:'Claude reviewed original; revised z letters pending',segments:studies.map(s=>({effect:s.effect,move:s.move,start:s.start,cues:s.cues}))})};
})();
