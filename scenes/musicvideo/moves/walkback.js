/* scenes/musicvideo/moves/walkback.js [FIGURE move, Codex, 2026-12-04]: Short backward
   steps, toes reaching behind then rolling to flat, with a glance back. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,S=-.17,Z=.065;
  function foot(v,x,z) {
    if(v<.62) { const pitch=.5*(1-U.smooth(U.seg(v,0,.15)));return {a:F.footAt(x,z,pitch,'ball'),pitch}; }
    const w=(v-.62)/.38,e=U.smooth(w),pitch=.5*e;
    const a=U.v.lerp(F.footAt(x,z,0,'ball'),F.footAt(x+2*S,z,.5,'ball'),e);
    a[1]+=.07*Math.pow(Math.sin(Math.PI*w),2); return {a,pitch};
  }
  F.define('walkback', {
    about:'short backward steps, toes first, with a glance over the shoulder',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['side','back-3q'],
    pose(u,o) {
      const p=F.stand({toe:0}),x=-.04,c=Math.cos(U.TAU*u);
      const r=foot(u,x,Z),l=foot(U.fract(u-.5),u<.5?x-S:x+S,-Z);
      p.legR.ik=r.a;p.legR.foot=r.pitch;p.legL.ik=l.a;p.legL.foot=l.pitch;
      p.root.x=2*S*u;p.root.y=.492-.006*Math.cos(2*U.TAU*u);
      const glance=U.bump(u,.55,.32),side=U.hash(o.seed||0,406)>.5?1:-1;
      p.spine.twist=.2*side*glance;p.head.turn=1.05*side*glance;p.head.nod=.02;
      for(const [k,sg] of [['armR',1],['armL',-1]]) Object.assign(p[k],{swing:.26*sg*c,spread:.14,bend:.25,hand:'open'});
      p.breath=.35+.1*Math.sin(U.TAU*u);return p;
    },
  });
})();
