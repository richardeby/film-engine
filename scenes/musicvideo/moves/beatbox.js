/* scenes/musicvideo/moves/beatbox.js [FIGURE move, Codex, 2026-12-04]: Two-beat vocal percussion.
   A cupped hand beside the mouth, full-body downbeats and free-hand eighths. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('beatbox',{
    about:'cup a hand beside the mouth and mark the rhythm with bouncing knees',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,2306),beat=U.dip(u,2),tick=U.dip(u,4);
      const p=F.stand({toe:0,width:.09,dip:.008+.028*beat*a});
      p.spine.lean=.05+.045*beat;p.spine.twist=.035*Math.sin(U.TAU*u);p.head.nod=.035+.12*U.dip(u-.025,2);
      p.root.z=.012*Math.sin(U.TAU*u);p.breath=.4+.1*beat;
      Object.assign(p.armR,{ik:[-.03,.04,.24],elbow:[-.6,-.8,1],hand:'open',fingers:[.1,.8,-.3]});
      Object.assign(p.armL,{ik:[.13+.025*tick,-.19-.045*tick,-.20],elbow:[-.55,-.7,-.9],hand:'open',fingers:[.8,-.3,-.3]});
      return p;
    }
  });
})();
