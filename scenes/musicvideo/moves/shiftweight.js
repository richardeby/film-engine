/* scenes/musicvideo/moves/shiftweight.js [FIGURE move, Codex, 2026-12-04]: Quiet idle
   with a held hip pop on either leg and a hand resting at the hip. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const keys=[{u:0,x:1},{u:.18,x:1},{u:.5,x:-1},{u:.68,x:-1},{u:1,x:1}].map(k=>({...k,stop:true}));
  F.define('shiftweight', {
    about:'settle onto one leg, hand on hip, then shift to the other leg',
    beats:8,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o) {
      const p=F.stand({toe:0}),s=U.TAU*U.hash(o.seed||0,412),q=U.track(keys,u,'x'),k=(q+1)/2;
      p.root.y=.495;p.root.z=(.035+.008*U.hash(o.seed||0,413))*q;
      p.hips.roll=-.12*q;p.spine.side=-.065*q;p.spine.twist=.045*q;
      p.armR.ik=[.015,-.01,.10];p.armR.from='hip';p.armR.w=k;p.armR.elbow=[-.4,-.3,1];p.armR.hand='open';
      p.armL.swing=.04+.04*Math.sin(U.TAU*u+s);p.armL.bend=.18;p.armL.hand='open';
      p.head.tilt=.07*q;p.head.turn=.12*q+.04*Math.sin(U.TAU*u+s);p.head.nod=.025;
      p.breath=.35+.15*Math.sin(2*U.TAU*u+s);return p;
    },
  });
})();
