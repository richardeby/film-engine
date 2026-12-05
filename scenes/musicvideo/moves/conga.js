/* scenes/musicvideo/moves/conga.js [FIGURE move, Codex, 2026-12-04]: Four-beat in-place
   conga: left-right-left land on 1/2/3, right kicks sideways on 4, hands on imaginary shoulders.
   opts: seed (small shoulder groove variation). */
(function () {
  'use strict';
  const F = window.FIGURE,U=F.U;
  function march(u,end) {
    const w=U.fract(u-end+.20);
    return w<.20 ? Math.sin(Math.PI*w/.20)**2 : 0;
  }
  F.define('conga', {
    about:'one two three and a side kick with hands on the next dancer shoulders',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o) {
      const a=.97+.06*U.hash(o.seed||0,1812), l=march(u,0)+march(u,.5), r=march(u,.25);
      const kick=U.pulse(u,.75,.18), p=F.stand({toe:0,dip:.022+.016*U.dip(u,4)});
      p.legL.ik=[.025*l,F.ANKLE+.075*l,-.08];
      p.legR.ik=[.025*r,F.ANKLE+.075*r+.13*kick,.08+.20*Math.pow(kick,1.5)];
      p.root.z=-.022*kick+.012*Math.cos(U.TAU*2*u); p.spine.lean=.035;
      p.hips.yaw=.055*Math.sin(U.TAU*u); p.spine.twist=-.07*Math.sin(U.TAU*u);
      for(const [side,s] of [['L',-1],['R',1]]) Object.assign(p['arm'+side],{
        ik:[.267,-.04+.012*a*U.dip(u,4),s*.115],elbow:[-.4,-1,s*.7],hand:'open',fingers:[1,-.3,0]});
      p.head.nod=.07+.09*U.dip(u-.02,4); p.breath=.45; return p;
    }
  });
})();
