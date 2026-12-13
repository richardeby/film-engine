/* AI3 pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,F=window.FLAT,H={};
  // One seekable clock and one traveller. All diagram ink is present at t=0.
  H.clock=(o,duration=16)=>Number.isFinite(o.phase)?F.clamp(o.phase)*duration:
    F.clamp(o.t/Math.max(duration,K.number(o.duration,{fallback:duration})))*duration;
  H.leg=(time,legs)=>legs.find((leg,i)=>time>=leg.start&&time<(legs[i+1]?.start??leg.end+.55));
  // Pack choreography only: choose the leg and interpolate its label transition.
  // EXPLAIN.motion owns route sampling, all painting and echo history.
  H.itinerarySample=(ctx,at,time,legs)=>{
    const past=H.leg(at,legs);if(!past)return null;
    const last=legs.at(-1),label=past.label,previous=legs[legs.indexOf(past)-1]?.label;
    const morph=window.FLAT.smooth(window.FLAT.seg(at,past.start,past.start+.18));
    const sample={point:EX.motion.moverPoint(past.points,window.FLAT.smooth(window.FLAT.seg(at,past.start,past.end))),
      label:label||null,alpha:window.FLAT.smooth(window.FLAT.seg(at,legs[0].start,legs[0].start+.18))*(1-window.FLAT.smooth(window.FLAT.seg(time,last.end+.3,last.end+.55))),
      textAlpha:previous===label?1:morph};
    if(label||previous){
      ctx.save();ctx.font=F.font(36);
      const width=s=>s?Math.max(64,ctx.measureText(String(s)).width+24):28;
      sample.width=F.lerp(width(previous),width(label),morph);
      sample.height=F.lerp(previous?46:28,label?46:28,morph);
      ctx.restore();
    }
    return sample;
  };
  EX.ai3=H;
})();
