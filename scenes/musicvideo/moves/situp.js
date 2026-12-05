/* scenes/musicvideo/moves/situp.js [FIGURE move, Codex, 2026-12-04]: Controlled sit-up.
   Feet and pelvis stay put; the trunk curls up with hands resting across the chest. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,h:0},{u:.5,h:1},{u:.92,h:0},{u:1,h:0}].map(k=>({...k,stop:true}));
  F.define('situp', {
    about:'curl up toward bent knees with crossed hands and lower with control',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const h=U.track(K,u,'h'),p=F.stand({x:.285,width:.085,toe:0});
      p.root.x=0;p.root.y=.105;p.spine.lean=-1.5+1.92*h;p.spine.bend=.22*h;
      p.head.nod=.15+.18*h;p.breath=.2+.08*h+.02*U.hash(o.seed||0,5003);
      p.legL.knee=p.legR.knee=[.2,1,0];
      const R=F.solve(p), c=V.addk(V.addk(R.neck,R.spineUp,-.09),R.chestFwd,.095);
      for(const [s,z] of [['L',-1],['R',1]]) Object.assign(p['arm'+s],{
        ik:V.addk(c,R.chestRight,-z*.025),from:'floor',elbow:[-.3,-.5,z],hand:'open',fingers:[0,.2,-z],
      });
      return p;
    },
  });
})();
