/* scenes/musicvideo/moves/lunge.js [FIGURE move, Codex, 2026-12-04]: Alternating forward lunges.
   Step, settle over the front ankle, drive back, and replace the foot before changing sides. opts: seed.
   Fixed 2026-12-04 (Codex): Alternating support hints changed the knee at the seam; return the rear hint to the front hint at rest. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,x:0,y:.499},{u:.32,x:.23,y:.39},{u:.5,x:.235,y:.28},
    {u:.68,x:.23,y:.39},{u:1,x:0,y:.499}].map(k=>({...k,stop:true}));
  F.define('lunge', {
    about:'step forward into a deep upright lunge and push back on alternate legs',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const v=U.fract(2*u),left=u<.5, p=F.stand({width:.075,toe:0});
      const t=v<.5?U.seg(v,0,.32):U.seg(v,.68,1),step=v<.5?U.smooth(t):1-U.smooth(t);
      const air=.095*Math.pow(Math.sin(Math.PI*t),1.5),d=U.track(K,v,'x')/.235;
      p.root.x=U.track(K,v,'x');p.root.y=U.track(K,v,'y');
      const front=left?'legL':'legR',back=left?'legR':'legL',z=left?-1:1;
      p[front].ik=[.47*step,F.ANKLE+air,z*.075];p[front].knee=[1,0,0];
      p[back].foot=1.05*d;p[back].ik=F.footAt(F.BONES.ball,-z*.075,p[back].foot,'ball');p[back].knee=[1,-.35*U.smooth(U.seg(d,0,.05)),0];
      p.spine.lean=.035*d;p.head.nod=.025*d;p.breath=.3+.25*d+.03*U.hash(o.seed||0,5007);
      for(const a of ['armL','armR'])Object.assign(p[a],{swing:.04,spread:.17,bend:.22,hand:'open'});
      return p;
    },
  });
})();
