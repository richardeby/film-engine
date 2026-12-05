/* scenes/musicvideo/moves/sneak.js [FIGURE move, Codex, 2026-12-04]: Crouched creep,
   one toe-first step every two beats, rolling onto the sole. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,S=.25,Z=.075;
  function foot(v,x,z) {
    const pitch=.55*(1-U.smooth(U.seg(v,0,.15)))+.55*U.smooth(U.seg(v,.45,.65));
    if(v<=.65) return {a:F.footAt(x,z,pitch,'ball'),pitch};
    const w=(v-.65)/.35,a=F.footAt(x,z,.55,'ball');
    a[0]+=2*S*U.smooth(w); a[1]+=.105*Math.pow(Math.sin(Math.PI*w),2);
    return {a,pitch:.55};
  }
  F.define('sneak', {
    about:'a low slow creep, toes first, with cautious looks to either side',
    beats:4,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}),x=.18,c=Math.cos(U.TAU*u);
      p.root.x=2*S*u; p.root.y=.365-.014*Math.cos(2*U.TAU*u);
      p.root.z=.018*Math.sin(U.TAU*u);
      const r=foot(u,x,Z),l=foot(U.fract(u-.5),u<.5?x-S:x+S,-Z);
      p.legR.ik=r.a;p.legR.foot=r.pitch;p.legL.ik=l.a;p.legL.foot=l.pitch;
      p.spine.lean=.4;p.spine.bend=.08;p.spine.twist=.1*c;
      p.head.turn=.65*Math.sin(U.TAU*u);p.head.nod=-.2;
      for(const [k,sg] of [['armR',1],['armL',-1]]) Object.assign(p[k],{swing:.12-.12*sg*c,spread:.23,bend:1.65,hand:'open'});
      p.breath=.3+.1*Math.sin(2*U.TAU*u+U.TAU*U.hash(o.seed||0,404));
      return p;
    },
  });
})();
