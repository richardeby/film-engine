/* scenes/musicvideo/moves/sneeze.js [FIGURE move, Codex, 2026-12-04]: Four beats: inhale, sneeze into the elbow on three, hold and recover. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('sneeze',{
    about:'inhale with head back, sneeze into a raised elbow on three and recover',
    beats:4,accent:[.5],hold:[.60,.67],travel:0,views:['side','3q'],
    pose(u,o){
      const prep=U.bump(u,.31,.28),hit=ease(u,.43,.5)*(1-ease(u,.67,.91));
      const arm=ease(u,.22,.44)*(1-ease(u,.68,.94));
      const p=F.stand({toe:0,dip:.006+.028*hit});
      p.spine.lean=-.08*prep+.28*hit;p.spine.bend=.13*hit;
      p.head.nod=-.28*prep+.68*hit;p.head.turn=.18*hit;p.shrug=.33*prep;
      p.breath=.3+.55*prep-.18*hit+.015*Math.sin((o.t||u)*TAU)*hit;
      p.armR.ik=[.18,-.02,-.035];p.armR.w=arm;p.armR.elbow=[1,.22,1.3];p.armR.hand='open';p.armR.fingers=[0,0,-1];
      p.armL.swing=.12*hit;p.armL.bend=.16+.12*hit;p.armL.hand='open';
      p.head.tilt=.025*U.hash(o.seed||0,3907)*prep;return p;
    }
  });

})();
