/* scenes/musicvideo/moves/stretch.js [FIGURE move, Codex, 2026-12-04]: Slow standing side stretch.
   A long overhead reach bends with the spine; the other hand rests on the hip. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,k:1},{u:.125,k:1},{u:.3,k:0},{u:.5,k:-1},{u:.625,k:-1},{u:.8,k:0},{u:1,k:1}].map(k=>({...k,stop:true}));
  F.define('stretch', {
    about:'reach up and over into a long breathing side stretch on each side',
    beats:8,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o) {
      const k=U.track(K,u,'k'),p=F.stand({width:.1,dip:.012,toe:.1});
      p.spine.side=.38*k;p.head.tilt=-.1*k;
      p.breath=.4+.12*Math.sin(U.TAU*4*u+U.TAU*U.hash(o.seed||0,5008));
      const R=F.solve(p);
      for(const [s,z] of [['L',-1],['R',1]]) {
        const raise=Math.max(0,-z*k),sh=R['arm'+s].sh;
        const a=3.55*raise,r=.20+.09*raise;
        const target=V.add(sh,[.035,-r*Math.cos(a),z*(.02+r*Math.sin(a))]);
        // At rest the hand follows the hip, not the shoulder displaced by the side bend.
        const hip=V.add(R.pelvis,[.035,.055,z*.125]);
        const rest=V.add(sh,[.035,-.20,z*.02]);
        for(let j=0;j<3;j++)target[j]+=(hip[j]-rest[j])*(1-raise);
        Object.assign(p['arm'+s],{ik:target,from:'floor',elbow:[-Math.cos(a),-Math.sin(a),z*.35],hand:'open'});
      }
      return p;
    },
  });
})();
