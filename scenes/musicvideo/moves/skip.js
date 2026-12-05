/* scenes/musicvideo/moves/skip.js [FIGURE move, Codex, 2026-12-04]: Step-hop twice
   per cycle. Each support foot hops vertically over its own fixed ball. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,S=.23,Z=.065;
  const hop=v=>v>.1&&v<.38?Math.pow(Math.sin(Math.PI*(v-.1)/.28),2):0;
  function foot(v,x,z) {
    if(v<.5) {
      const h=hop(v),pitch=.5*h,a=F.footAt(x,z,pitch,'ball');a[1]+=.075*h;
      return {a,pitch};
    }
    const w=(v-.5)/.5,a=F.footAt(x,z,0,'ball');
    a[0]+=2*S*U.smooth(w);a[1]+=.20*Math.pow(Math.sin(Math.PI*w),2);
    return {a,pitch:.5*Math.pow(Math.sin(Math.PI*w),2)};
  }
  F.define('skip', {
    about:'step and hop, then step and hop, with high knees and happy arm swings',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}), x=.13,v=U.fract(u-.5),c=Math.cos(U.TAU*u);
      const r=foot(u,x,Z),l=foot(v,u<.5?x-S:x+S,-Z);
      p.legR.ik=r.a;p.legR.foot=r.pitch;p.legL.ik=l.a;p.legL.foot=l.pitch;
      p.root.x=2*S*u;p.root.y=.48+.075*hop(U.fract(u*2)/2);p.root.z=.012*Math.cos(U.TAU*u);
      p.spine.lean=.06;p.spine.twist=.12*c;p.head.nod=-.06;
      const amp=.65+.08*U.hash(o.seed||0,405);
      for(const [k,sg] of [['armR',1],['armL',-1]]) Object.assign(p[k],{swing:-sg*amp*c,spread:.24,bend:.45+.3*(1-sg*c)/2,hand:'open'});
      p.breath=.5+.2*Math.sin(2*U.TAU*u);
      return p;
    },
  });
})();
