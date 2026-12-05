/* scenes/musicvideo/moves/wipebrow.js [FIGURE move, Codex, 2026-12-04]: Four beats: wrist crosses brow, shakes out, then tired shoulders sink. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('wipebrow',{
    about:'wipe the brow with the wrist, shake out the hand and breathe out',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const up=ease(u,.02,.2)*(1-ease(u,.43,.62)),wipe=ease(u,.2,.43),tired=U.pulse(u,.75,.22);
      const p=F.stand({toe:0,dip:.006+.012*tired});p.spine.lean=.04+.08*tired;
      p.head.nod=.15*up+.1*tired;p.shrug=.22*up;p.breath=.3+.28*U.pulse(u,.56,.15)-.14*tired;
      p.armL.hand='open';p.armL.bend=.12;
      const r=F.solve(p),brow=V.add(V.addk(V.addk(r.head,r.headFwd,.1),r.headUp,.035),[0,0,-.035+.14*wipe]);
      const rest=V.add(r.armR.sh,[.035+.025*Math.sin(TAU*12*u)*U.pulse(u,.65,.14),-.29,.025]);
      p.armR.ik=V.lerp(rest,brow,up);p.armR.from='floor';p.armR.elbow=[-.55,-.65,.7];p.armR.hand='open';p.armR.fingers=[0,.15,-1];
      p.head.tilt=.025*U.hash(o.seed||0,3906);return p;
    }
  });

})();
