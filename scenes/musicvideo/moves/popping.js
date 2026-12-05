/* scenes/musicvideo/moves/popping.js [FIGURE move, Codex, 2026-12-04]: Four chest hits,
   angular arm stops and floating transitions on four beats. opts: seed (small groove variation). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const SHAPES=[[[.12,-.20,-.20],[.04,.05,.34]],[[.04,.06,-.34],[.21,-.13,.16]],
    [[.20,-.12,-.16],[-.04,-.23,.18]],[[.04,-.22,-.24],[.14,-.02,.31]]];
  F.define('popping',{
    about:'chest hits and angular arm stops punctuate a smooth floating groove',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const t=U.fract(u)*4,i=Math.floor(t),v=t-i,a=.97+.06*U.hash(o.seed||0,3801);
      const e=v<.24?0:v<.84?.78*U.smooth((v-.24)/.60):.78+.22*U.ease.in2((v-.84)/.16);
      const hit=U.pulse(U.fract(u*4),0,.16),p=F.stand({width:.095,dip:.022+.012*hit});
      p.root.z=.026*a*Math.cos(U.TAU*u);p.root.x=-.012*hit;
      p.spine.lean=.06-.16*hit;p.spine.bend=-.10*hit;p.breath=.25+.7*hit;
      p.spine.twist=.13*Math.sin(U.TAU*u);p.head.nod=.06+.11*hit;p.shrug=.15*hit;
      for(const [s,j,sign] of [['L',0,-1],['R',1,1]])Object.assign(p['arm'+s],{
        ik:V.lerp(SHAPES[i][j],SHAPES[(i+1)%4][j],e),elbow:[-.6,-.6,sign],hand:'fist'});
      return p;
    }
  });
})();
