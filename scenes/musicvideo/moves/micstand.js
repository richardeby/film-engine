/* scenes/musicvideo/moves/micstand.js [FIGURE move, Codex, 2026-12-04]: Four-beat stand singing, rocking into the mic and reaching outward on beat three. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TOP=[.17,.865,-.10],BASE=[.17,.012,-.10];
  function grip(p,r,s,at){
    const h=[-.6,-.7,s==='R'?1:-1],key='arm'+s,q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  F.define('micstand',{
    about:'rock at the microphone and reach toward the audience on a high note',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const high=U.pulse(u,.5,.25),rock=Math.sin(U.TAU*u),p=F.stand({width:.085,toe:0,dip:.009});
      p.spine.lean=.045+.025*rock;p.head.nod=-.18*high+.04;p.head.turn=-.14;p.head.tilt=-.06*high;
      p.root.x=.012*rock;p.breath=.45+.23*high;p.spine.side=.018*rock;
      const r=F.solve(p),L=[.17,.705,-.10],R=V.lerp([.17,.62,-.10],[.23,.75,.24+.012*U.hash(o.seed||0,1104)],high);
      grip(p,r,'L',L);grip(p,r,'R',R);if(high>.15){p.armR.hand='open';p.armR.fingers=[1,.3,.2];}
      p.props=[{piece:'objMicStand',at:'ankleL',o:{component:'base',geometry:{'base':{type:'plate',at:BASE,axis:[0,1,0],r:.105,th:.009,col:'#57438e'}}}},
        {piece:'objMicStand',at:'ankleL',o:{component:'shaft',geometry:{'shaft':{type:'stick',a:BASE,b:TOP,r:.008,col:'#6b80a9'}}}},
        {type:'stick',a:TOP,b:[.105,.865,-.065],r:.012,col:'#4d4779'},
        {type:'ball',at:[.105,.865,-.065],r:.022,col:'#93afc9'}];
      p.meta={grips:{L,...(high===0?{R}:{})}};return p;
    }
  });
})();
