/* scenes/musicvideo/moves/jerkdance.js [FIGURE move, Codex, 2026-12-04]: Four-beat
   alternating backward plants, springy knees and pendulum arms. opts: seed (arm size). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  function foot(u,offset,z){
    const t=U.fract(u-offset+.10),home=[0,F.ANKLE,z],back=[-.15,F.ANKLE,z];
    function arc(a,b,w){return[U.lerp(a,b,U.smooth(U.seg(w,.2,.8))),F.ANKLE+.095*Math.sin(Math.PI*w)**2,z];}
    const v=U.fract(t*2)*.5;
    if(v<.10)return arc(0,-.15,v/.10);
    if(v<.14)return back;
    if(v<.225)return arc(-.15,0,(v-.14)/.085);
    return home;
  }
  F.define('jerkdance',{
    about:'alternating backward steps with popping knees and loose pendulum arms',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3806),s=Math.cos(U.TAU*2*u),hit=U.dip(u,4);
      const p=F.stand({toe:0,dip:.04+.027*(1-hit)});
      p.legR.ik=foot(u,0,.085);p.legL.ik=foot(u,.25,-.085);
      p.root.x=-.045;p.root.z=-.025*s;p.spine.lean=-.04+.08*(1-hit);p.spine.twist=.13*s;
      p.head.nod=.08+.14*hit;p.breath=.45;
      for(const [side,sign] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{
        swing:-.18+sign*.55*a*s,spread:.23,bend:.48,hand:'open'});
      return p;
    }
  });
})();
