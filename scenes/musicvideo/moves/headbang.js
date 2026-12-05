/* scenes/musicvideo/moves/headbang.js [FIGURE move, Codex, 2026-12-04]: Two forward
   whips with planted feet and a right fist pump. opts: seed (whip amplitude).
   Hair follows the head's existing artwork transform; the rig has no hair dynamics. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('headbang',{
    about:'head and chest whip down on each beat as a fist punches beside them',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3805),hit=U.dip(u,2),p=F.stand({width:.12,dip:.035+.04*hit});
      p.root.x=-.025*hit;p.spine.lean=.08+.50*a*hit;p.spine.bend=.16*hit;
      p.head.nod=-.28+.99*U.dip(u-.012,2);p.spine.twist=.06*Math.sin(U.TAU*u);
      p.armR.ik=[.05-.22*hit,-.22+.36*hit,.25];p.armR.elbow=[-.6,-.8,1];p.armR.hand='fist';
      Object.assign(p.armL,{swing:-.24-.25*hit,bend:.35,spread:.20,hand:'fist'});
      p.breath=.5;return p;
    }
  });
})();
