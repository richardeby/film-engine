/* scenes/musicvideo/moves/kneel.js [FIGURE move, Codex, 2026-12-04]: Right foot steps
   back, knee rests on the floor, pause, rise and bring the foot home. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('kneel', {
    about:'step back onto the right knee, breathe, and rise to standing',
    beats:4,accent:[.25],hold:[.25,.5],travel:0,views:['side','3q'],
    pose(u,o) {
      const down=U.ease.inOut(U.seg(u,0,.25))*(1-U.ease.inOut(U.seg(u,.5,1)));
      const step=down;
      const w=u<.5?U.seg(u,0,.25):U.seg(u,.5,1),air=.08*Math.pow(Math.sin(Math.PI*w),2);
      const p=F.stand({toe:0,x:.12});
      p.root.x=.12-.21*down;p.root.y=.505-.2316*down;
      p.legR.foot=.95*step;p.legR.ik=F.footAt(.178-.47*step,.075,p.legR.foot,'ball');p.legR.ik[1]+=air;
      p.legR.knee=[1,-.3,0];p.legL.knee=[1,0,0];
      p.spine.lean=.12*down;p.head.nod=.08*down;
      for(const k of ['armL','armR'])Object.assign(p[k],{swing:.05+.22*down,spread:.15,bend:.22+.25*down,hand:'open'});
      p.breath=.35+.1*Math.sin((o.t===undefined?U.TAU*u*2:o.t*2)+U.TAU*U.hash(o.seed||0,407));
      return p;
    },
  });
})();
