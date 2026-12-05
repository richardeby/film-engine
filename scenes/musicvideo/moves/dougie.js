/* scenes/musicvideo/moves/dougie.js [FIGURE move, Codex, 2026-12-04]: Four beats of
   shoulder-led side leans, alternating brushes outside the ears. opts: seed (lean size). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('dougie',{
    about:'laid back shoulder leans with alternating brushes beside the head',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3803),s=Math.cos(U.TAU*u),p=F.stand({width:.12,dip:.034+.025*U.dip(u,4)});
      p.root.z=.045*s;p.spine.side=.21*a*s;p.spine.twist=-.17*s;p.spine.lean=-.035;
      p.hips.roll=-.06*s;p.shrug=.18*U.dip(u,4);p.head.tilt=-.14*s;p.head.nod=.09;
      for(const [side,sign,phase] of [['R',1,0],['L',-1,.5]]){
        const brush=U.pulse(u,phase,.32),sweep=Math.sin(U.TAU*(u-phase)*2);
        Object.assign(p['arm'+side],{ik:[.055-.09*brush+.025*sweep*brush,-.25+.39*brush,sign*(.18+.065*brush)],
          elbow:[-.5,-.8,sign],hand:'open',fingers:[0,1,-sign*.25]});
      }
      p.breath=.4;return p;
    }
  });
})();
