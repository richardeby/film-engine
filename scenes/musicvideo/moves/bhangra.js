/* scenes/musicvideo/moves/bhangra.js [FIGURE move, Codex, 2026-12-04]: Four buoyant
   shoulder beats with high hands and alternating lifted knees. opts: seed (arm bounce). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('bhangra',{
    about:'high open hands and bouncing shoulders over alternating knee lifts',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3808),r=U.pulse(U.fract(u*2),0,.24),l=U.pulse(U.fract(u*2),.5,.24),hit=U.dip(u,4);
      const hop=.018*U.pulse(U.fract(u*4),0,.30);
      const p=F.stand({width:.09,toe:0,dip:.023+.018*(1-hit)});
      p.root.z=.035*(l-r);p.root.y+=.009*hit+hop;
      p.legR.ik=[.10*r*U.smooth(U.seg(r,0,.15)),F.ANKLE+.20*r+hop,.09];
      p.legL.ik=[.10*l*U.smooth(U.seg(l,0,.15)),F.ANKLE+.20*l+hop,-.09];
      p.shrug=.65*hit;p.spine.side=.055*(r-l);p.head.nod=.09*hit;p.breath=.65;
      for(const [side,sign] of [['R',1],['L',-1]])Object.assign(p['arm'+side],{
        ik:[-.015,.17+.035*a*hit,sign*(.25+.018*(1-hit))],elbow:[-.5,-.5,sign],hand:'open',fingers:[0,1,sign*.3]});
      return p;
    }
  });
})();
