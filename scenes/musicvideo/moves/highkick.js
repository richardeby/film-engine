/* scenes/musicvideo/moves/highkick.js [FIGURE move, Codex, 2026-12-04]: Four-beat
   alternating straight high kicks on 1 and 3, lowering on 2 and 4. opts: seed (arm lift).
   Analytic ankle arcs reach shoulder height while the support leg stays straight. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('highkick',{
    about:'alternating shoulder high straight kicks with wide kick line arms',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3809),r=U.pulse(u,0,.24),l=U.pulse(u,.5,.24),k=Math.max(r,l);
      const p=F.stand({width:.075,toe:0});
      p.root.z=.025*(l-r);p.root.y=F.ANKLE+Math.sqrt(.46998**2-(.025-Math.abs(p.root.z))**2);
      for(const [side,sign,v] of [['R',1,r],['L',-1,l]]){
        const lift=U.smooth(U.seg(v,0,.25)),swing=U.smooth(U.seg(v,.25,1)),angle=2.15*swing;
        // First clear the floor vertically, then describe a straight leg's circular arc.
        const length=U.lerp(p.root.y-F.ANKLE,.46998-.065*(1-U.smooth(U.seg(swing,0,.5))),lift);
        p['leg'+side].ik=[length*Math.sin(angle),U.lerp(F.ANKLE,p.root.y-length*Math.cos(angle),lift),
          U.lerp(sign*.075,p.root.z+sign*.05,U.smooth(U.seg(lift,.5,1)))];
        p['leg'+side].knee=[Math.cos(angle),Math.sin(angle),0];
      }
      p.spine.lean=-.06*k;p.head.nod=-.04;p.breath=.6;
      for(const side of ['R','L'])Object.assign(p['arm'+side],{swing:.05,spread:1.48+.02*a,bend:.1,hand:'open'});
      return p;
    }
  });
})();
