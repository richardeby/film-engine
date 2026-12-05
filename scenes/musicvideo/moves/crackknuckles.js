/* scenes/musicvideo/moves/crackknuckles.js [FIGURE move, Codex, 2026-12-04]: Four beats: palms push out on one, then neck and shoulders roll. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('crackknuckles',{
    about:'push joined hands forward on one, roll the neck and loosen the shoulders',
    beats:4,accent:[0],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const push=U.pulse(u,0,.23),neck=ease(u,.24,.35)*(1-ease(u,.65,.76));
      const p=F.stand({toe:0,dip:.008});p.spine.lean=.055*push;
      p.head.tilt=.28*Math.sin(TAU*2*(u-.25))*neck;p.head.nod=.12*neck;
      p.head.turn=.22*Math.sin(TAU*2*(u-.25))*neck;p.shrug=.5*U.pulse(u,.75,.15);
      p.spine.bend=.06*U.pulse(u,.82,.12);p.breath=.32+.035*U.hash(o.seed||0,3908);
      for(const [side,s] of [['L',-1],['R',1]]){
        p['arm'+side].ik=[.055+.207*push,-.27+.18*push,s*(.115-.097*push)];
        p['arm'+side].elbow=[-.55,-.8,s*.8];p['arm'+side].hand='open';p['arm'+side].fingers=[0,.7,s];
      }
      return p;
    }
  });

})();
