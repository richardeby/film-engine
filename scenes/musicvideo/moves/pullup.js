/* scenes/musicvideo/moves/pullup.js [FIGURE move, Codex, 2026-12-04]: Strict pull-up.
   Wrists remain just below a fixed overhead bar; the pelvis lifts without a kip. opts: seed, bar. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,h:0},{u:.5,h:1},{u:.94,h:0},{u:1,h:0}].map(k=>({...k,stop:true}));
  F.define('pullup', {
    about:'pull from a long hang until the chin clears the fixed overhead bar',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const h=U.track(K,u,'h'),p=F.base();p.ground='fixed';
      p.root.y=.7185+.2615*h;p.root.x=-.09+.065*U.smooth(U.seg(h,.9,1));
      p.head.nod=-.04;p.breath=.2+.2*h+.02*U.hash(o.seed||0,5012);
      for(const [s,z] of [['L',-1],['R',1]]) {
        Object.assign(p['leg'+s],{swing:.12,bend:.42,spread:.05,foot:.25,toe:0});
        Object.assign(p['arm'+s],{ik:[.02,1.246,z*.16],from:'floor',elbow:[-.7,-1,z*.65],hand:'fist'});
      }
      p.props=[{piece:'objPullupBar',at:'handL',o:{component:'support',geometry:{'support':{type:'bar',a:[.02,1.25,-.43],b:[.02,1.25,.43],r:.012,col:o.bar||'#c8c4e0'}}}}];
      return p;
    },
  });
})();
