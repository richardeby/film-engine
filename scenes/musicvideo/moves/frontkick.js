/* scenes/musicvideo/moves/frontkick.js [FIGURE move, Codex, 2026-12-04]: Front snap kick.
   Chamber, extend on beat two, re-chamber and set down at the original target. opts: seed.
   Fixed 2026-12-04 (Codex): The FK chamber blend scuffed on landing; add a small eased clearance at the contact ends. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,h:0,s:1.55,b:1.8},{u:.16,h:1,s:1.55,b:1.8},{u:.25,h:1,s:1.55,b:.12},
    {u:.34,h:1,s:1.55,b:1.8},{u:.62,h:0,s:1.55,b:1.8},{u:1,h:0,s:1.55,b:1.8}].map(k=>({...k,stop:true}));
  F.define('frontkick', {
    about:'chamber the knee and snap a front kick before replacing the foot',
    beats:4,accent:[.25],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const T=f=>U.track(K,u,f),h=T('h'),p=F.stand({toe:0,dip:.009});
      p.root.z=-.025*h;p.spine.lean=-.055*h;p.head.nod=.06;p.breath=.35+.25*h+.03*U.hash(o.seed||0,5010);
      Object.assign(p.legR,{w:1-h,swing:T('s'),bend:T('b'),spread:.04,foot:.15*h});
      p.legR.ik[1]+=.004*U.smooth(U.seg(h,0,.02))*(1-U.smooth(U.seg(h,.02,.08)));
      for(const [s,z] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{
        ik:[.095,.035,z*.135],elbow:[-.6,-1,z*.4],hand:'fist',
      });
      return p;
    },
  });
})();
