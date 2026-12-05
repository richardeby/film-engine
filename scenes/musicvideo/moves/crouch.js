/* scenes/musicvideo/moves/crouch.js [FIGURE move, Codex, 2026-12-04]: Full squat on
   raised heels, hands forward for balance, held with breath, then rise. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('crouch', {
    about:'sink into a low squat on the balls of the feet, hold, then rise',
    beats:4,accent:[.25],hold:[.25,.5],travel:0,views:['side','3q'],
    pose(u,o) {
      const k=U.smooth(U.seg(u,0,.25))*(1-U.smooth(U.seg(u,.5,.9))),p=F.stand({toe:0,width:.085});
      p.root.y=.505-.30*k;p.root.x=-.055*k;
      for(const [leg,z] of [['legL',-.085],['legR',.085]]) {p[leg].foot=.85*k;p[leg].ik=F.footAt(F.BONES.ball,z,p[leg].foot,'ball');}
      for(const a of ['armL','armR'])Object.assign(p[a],{swing:.05+.9*k,spread:.2,bend:.22+.25*k,hand:'open'});
      p.spine.lean=.48*k;p.head.nod=-.2*k;
      p.breath=.4+.12*Math.sin((o.t===undefined?U.TAU*u*2:2*o.t)+U.TAU*U.hash(o.seed||0,408));
      return p;
    },
  });
})();
