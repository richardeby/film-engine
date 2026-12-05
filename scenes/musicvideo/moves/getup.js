/* scenes/musicvideo/moves/getup.js [FIGURE move, Codex, 2026-12-04]: From the back,
   roll to sitting, draw in the feet, brace a hand, crouch and stand. Hold then reverse
   under control. The planted hand uses an extended-forearm IK construction. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const keys=[{u:0,x:-.16,y:.105,l:-1.5,a:1.5},{u:.125,x:-.16,y:.115,l:.55,a:.9},
    {u:.25,x:-.08,y:.15,l:1,a:.9},{u:.375,x:-.04,y:.25,l:.7,a:.8},
    {u:.5,x:.035,y:.505,l:0,a:.05}].map(k=>({...k,stop:true}));
  const CONTACT=[.04,.035,.20];
  F.define('getup', {
    about:'roll up from the back, plant a hand, crouch, stand, then lie down again',
    beats:8,accent:[.125,.5],hold:[.5,.625],travel:0,views:['side','3q'],
    pose(u,o) {
      const v=u<=.5?u:u<.625?.5:(1-u)*.5/.375;
      const p=F.stand({toe:0}),w=U.seg(v,.125,.25),e=U.ease.inOut(w);
      p.root.x=U.track(keys,v,'x');p.root.y=U.track(keys,v,'y');p.spine.lean=U.track(keys,v,'l');
      p.head.nod=-.15*(1-U.smooth(U.seg(v,.375,.5)));
      for(const [k,z] of [['legL',-.075],['legR',.075]]) {
        p[k].ik=[U.lerp(.30,.035,e),F.ANKLE+.06*Math.pow(Math.sin(Math.PI*w),2),z];
        p[k].knee=[1,1,z<0?-.3:.3];
      }
      for(const k of ['armL','armR'])Object.assign(p[k],{swing:U.track(keys,v,'a'),bend:.22,spread:.22,hand:'open'});
      const life=U.smooth(U.seg(v,.375,.5));
      p.breath=life*(.35+.12*Math.sin((o.t===undefined?U.TAU*u*2:2*o.t)+U.TAU*U.hash(o.seed||0,411)));
      // This solves the elbow for a fixed hand centre, then backs off HAND to the wrist.
      // The core's ordinary wrist IK therefore recovers exactly that elbow and hand.
      const r=F.solve(p),pole=[-.55,-.45,.7];
      const q=F.ik(r.armR.sh,CONTACT,F.BONES.upper,F.BONES.fore+F.HAND,pole);
      p.armR.ik=V.addk(q.end,V.norm(V.sub(q.mid,q.end)),F.HAND);
      p.armR.from='floor';p.armR.elbow=pole;p.armR.fingers=[1,0,0];
      p.armR.w=U.smooth(U.seg(v,.055,.125))*(1-U.smooth(U.seg(v,.28,.375)));
      return p;
    },
  });
})();
