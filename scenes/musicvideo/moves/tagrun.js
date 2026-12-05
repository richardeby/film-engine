/* scenes/musicvideo/moves/tagrun.js [FIGURE move, Codex, 2026-12-04]: Four playful
   running footfalls, a reaching tag on beat four, and a laugh-bounce. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const S=.20,TRAVEL=.80,ST=.43;
  function foot(t,offset,z){
    const v=U.fract(t-offset),n=Math.floor(t-offset),x=.06+2*S*(n+offset);
    if(v<ST)return [x,F.ANKLE,z];
    const w=(v-ST)/(1-ST),e=U.smooth(U.seg(w,.12,.88));
    return [x+2*S*e,F.ANKLE+.14*Math.sin(Math.PI*w)**2,z];
  }
  F.define('tagrun',{
    about:'run with springy steps, reach to tag on beat four and bounce with laughter',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:TRAVEL,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0}),v=U.fract(4*u),flight=Math.sin(Math.PI*U.seg(v,.43,1))**2;
      p.root.x=TRAVEL*u;p.root.y=.455+.024*flight-.012*U.pulse(u,.75,.09);
      p.legR.ik=foot(2*u,0,.065);p.legL.ik=foot(2*u,.5,-.065);
      const tag=U.pulse(u,.75,.19),laugh=U.pulse(u,.875,.09),c=Math.cos(2*U.TAU*u);
      p.spine.lean=.13+.13*tag-.05*laugh;p.spine.twist=.08*c;p.head.nod=-.10-.12*laugh;
      p.armL.swing=.40*c;p.armL.bend=1.15;p.armL.spread=.20;p.armL.hand='open';
      p.armR.swing=U.lerp(-.40*c,1.25,tag);p.armR.bend=U.lerp(1.15,.18,tag);p.armR.spread=.18;p.armR.hand='open';
      p.breath=.48+.08*laugh+.03*U.hash(o.seed||0,2211);return p;
    }
  });
})();
