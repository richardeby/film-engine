/* AI in hiring pack helpers. Design frame 1280 x 720; V={ox,oy,s} maps design pixels.
   Shared options p=1,t=0,alpha=1,labels=true,highlight string/index/map.
   Pure deterministic drawings; no background, clocks, network or randomness.
   FLAT Night lab palette; 36px minimum text. Parts own all painted commands. */
(function(){
  'use strict';
  const K=window.EXPLAIN.kit;
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H={};
  H.draw=(ctx,V,options,fn)=>{
    const o=K.state(options,{labels:'boolean'});
    // Build-controlled pages supply p, including both endpoints. Time-only
    // callers omit p; phase explicitly seeks either mode. No reveal clock.
    o.duration=Math.max(1,K.number(options.duration,{fallback:16}));
    o.clock=16*F.clamp(K.number(options.phase,{fallback:K.number(options.p,{fallback:o.t/o.duration})}));
    if(!o.alpha)return;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{fn(o);H.mechanism(ctx,o);});
  };
  H.part=(ctx,o,id,kind,fn,index=0)=>K.scope(ctx,{id,kind},()=>{
    const hot=K.hot(o.highlight,{id,index,arrays:'map'});
    return K.paint(ctx,{ease:'linear'},()=>{fn(hot?C.coral:null);
      for(const b of o.beats||[])if(b.owner===id&&b.target)EX.motion.arrival(ctx,F.seg(o.clock,b.end+.2,b.end+.5),b.target,{color:hot?C.coral:C.amberCore});
    });
  });
  // Substeps retain their parent part ID and the original painter order.
  // Retain the authored routes as quiet rails, without arrowheads.
  H.effect=(o,key)=>{const b=o.beats.find(b=>b.key===key);return F.smooth(F.seg(o.clock,b.end+.2,b.end+.2+(b.grow||.7)));};
  // Pack choreography owns beat selection and the existing mechanism part.
  // Route sampling, history and painting belong to the shared motion kit.
  H.mechanism=(ctx,o)=>{
    const b=(o.beats||[]).find(b=>o.clock>=b.start&&o.clock<b.end+.2);if(!b)return;
    H.part(ctx,o,'mechanism','mark',hot=>{
      const label=typeof b.label==='function'?b.label(F.smooth(F.seg(o.clock,b.start,b.end))):b.label;
      EX.motion.mover(ctx,o.clock,{
        start:b.start,end:b.end+.2,trail:.25*16/o.duration,
        label:label||undefined,color:hot||C.amber,minWidth:b.labelWidth?b.labelWidth+24:0,
        sample:time=>({
          point:EX.motion.moverPoint(b.route,F.smooth(F.seg(time,b.start,b.end))),
          alpha:F.smooth(F.seg(time,b.start,b.start+.18))*(1-F.smooth(F.seg(o.clock,b.end,b.end+.2)))
        })
      });
    });
  };
  EX.aihiring=H;
})();

