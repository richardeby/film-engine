/* Hiring pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H={};
  H.draw=(ctx,V,options,fn)=>{
    const o=K.state(options,{labels:'boolean'});
    // Playback never uses p as an opacity or assembly control. The entire plate
    // is present even at the site's build-slider zero; t drives the mechanism.
    o.p=1;o.time=16*F.clamp(Number.isFinite(o.phase)?o.phase:o.t/Math.max(16,K.number(o.duration,{fallback:16})));
    if(!o.alpha)return;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{fn(o);});
  };
  // Each beat has a departure, arrival and settled effect, in a 16-second score.
  // Only one beat is active. All history samples are calculated, never cached.
  H.play=(o,beats)=>{o.u=1;o.beats=beats;};
  H.effect=(o,key)=>{const b=o.beats.find(b=>b.key===key);return b?F.smooth(F.seg(o.time,b.arrive,b.end)):0;};
  // Pack choreography and ownership only; the engine owns all mover painting.
  H.motion=(ctx,o,id,hot)=>{
    for(const b of o.beats||[]){
      if(b.target===id&&b.box)EX.motion.arrival(ctx,F.seg(o.time,b.arrive,b.arrive+.3),b.box,{color:hot||C.amberCore});
      if(b.owner!==id||o.time<b.start||o.time>=b.end)continue;
      const scale=16/Math.max(16,K.number(o.duration,{fallback:16}));
      EX.motion.mover(ctx,o.time,{start:b.start,end:b.end,label:b.label||undefined,
        color:hot||C.amber,trail:.25*scale,
        sample:time=>({point:EX.motion.moverPoint(b.path,F.smooth(F.seg(time,b.start,b.arrive))),
          alpha:F.smooth(F.seg(time,b.start,b.start+.15))*(1-F.smooth(F.seg(o.time,b.end-.2,b.end)))})});
    }
  };
  // A quiet rail exists from frame one; only its filled extent changes.
  H.part=(ctx,o,id,kind,fn,index=0)=>K.scope(ctx,{id,kind},()=>{
    const hot=K.hot(o.highlight,{id,index,arrays:'map'});
    return K.paint(ctx,{ease:'linear'},()=>{fn(hot?C.coral:null);H.motion(ctx,o,id,hot?C.coral:null);});
  });
  EX.hiring=H;
})();
