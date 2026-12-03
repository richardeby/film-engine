/* EXPLAIN.narrator2.draw(ctx,x,feetY,height,o) -> screen anchors.
   Full-body second narrator, independent of existing EXPLAIN.narrator.
   o: {character:'nia',pose,expression,view,facing,from,blend,target, p:build,
     t, envelope:array|typed array, envelopeFps:24, envelopeStart:0,
     mouth:0..1 (overrides envelope), alpha,motion,highlight,labels,label,lx,ly}.
   .mouthAt(envelope,fps,seconds) interpolates per-frame openness in [0,1].
   Empty/invalid samples, negative time, and times at/after length/fps -> 0.
   Last sample is held for its final frame interval. Not phoneme lip-sync.
   No audio, synthetic speech, script or narration is generated. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers;
  function mouthAt(env,fps,t) {
    if(!(Array.isArray(env)||ArrayBuffer.isView(env))||!env.length||!Number.isFinite(fps)||fps<=0||!Number.isFinite(t)||t<0) return 0;
    const f=t*fps,i=Math.floor(f); if(i>=env.length) return 0;
    return F.lerp(H.unit(env[i],0),H.unit(env[Math.min(i+1,env.length-1)],0),f-i);
  }
  function draw(ctx,x,y,size,o={}) {
    const mouth=Number.isFinite(o.mouth)?H.unit(o.mouth,0):mouthAt(o.envelope,H.num(o.envelopeFps,24),H.num(o.t)-H.num(o.envelopeStart));
    const a=H.person(ctx,x,y,size,Object.assign({character:'nia',pose:'presenting',expression:'happy'},o,{mouth,mouthEmphasis:1.3}));
    if(H.unit(o.alpha)>0) window.EXPLAIN.parts.link(ctx, "label", 'label', "person", () => (H.label(ctx,o.label||'Guide',a.feet,o)));
    return a;
  }
  H.register('narrator2',{draw,mouthAt});
})();
