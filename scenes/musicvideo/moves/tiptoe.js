/* scenes/musicvideo/moves/tiptoe.js [FIGURE move, Codex, 2026-12-04]: Short careful
   ball-first steps; heels stay up. Fixed ball contacts repeat every .28 units. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,S=.14,Z=.065,P=.55;
  function foot(v,x,z) {
    const a=F.footAt(x,z,P,'ball');
    if(v>.6) { const w=(v-.6)/.4; a[0]+=2*S*U.smooth(w); a[1]+=.075*Math.pow(Math.sin(Math.PI*w),2); }
    return a;
  }
  F.define('tiptoe', {
    about:'short quiet steps on the balls of the feet with the heels always up',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['side','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}), x=.12, c=Math.cos(U.TAU*u);
      p.root.x=2*S*u; p.root.y=.521-.005*Math.cos(2*U.TAU*u); p.root.z=.012*Math.sin(U.TAU*u);
      p.legR.ik=foot(u,x,Z); p.legL.ik=foot(U.fract(u-.5),u<.5?x-S:x+S,-Z);
      p.legR.foot=p.legL.foot=P;
      for(const [k,sg] of [['armR',1],['armL',-1]]) Object.assign(p[k],{swing:.08-sg*.13*c,spread:.22,bend:1.05,hand:'open'});
      p.spine.lean=.035; p.head.nod=.06; p.head.turn=.06*Math.sin(U.TAU*u);
      p.breath=.4+.12*Math.sin(U.TAU*u+U.TAU*U.hash(o.seed||0,403));
      return p;
    },
  });
})();
