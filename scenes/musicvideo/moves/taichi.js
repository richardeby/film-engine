/* scenes/musicvideo/moves/taichi.js [FIGURE move, Codex, 2026-12-04]: Eight-beat cloud hands, continuous weight shifts and waist turns. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,T=U.TAU;
  F.define('taichi',{
    about:'float cloud hands across the chest while shifting softly between the feet',
    beats:8,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=T*u,s=Math.sin(a),c=Math.cos(a),v=.97+.06*U.hash(o.seed||0,17012);
      const p=F.stand({width:.17,dip:.065+.012*(1-c*c),toe:.12});
      p.root.z=.075*s;p.spine.twist=.32*s;p.hips.yaw=.10*s;p.spine.side=-.06*s;
      p.spine.lean=.035;p.head.turn=.16*s;p.head.nod=.04;p.breath=.45+.12*c;
      for(const [side,sg] of [['L',-1],['R',1]]){
        const t=a+(sg<0?Math.PI:0);
        Object.assign(p['arm'+side],{ik:[.17+.035*Math.cos(t),-.12+.085*Math.sin(t),sg*.13+.095*v*Math.cos(t)],elbow:[-.6,-.8,sg*.8],hand:'open',fingers:[.25,.65,sg*.6]});
      }
      return p;
    }
  });
})();
