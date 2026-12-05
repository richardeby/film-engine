/* scenes/musicvideo/moves/krump.js [FIGURE move, Codex, 2026-12-04]: Four-beat chest pops, alternating in-place stomps, heavy arm swings and jabs. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,r:[.26,-.09,.12],l:[-.02,-.24,-.20]},
    {u:.25,r:[-.06,.13,.32],l:[.10,-.22,-.19]},
    {u:.5,r:[-.02,-.24,.20],l:[.26,-.09,-.12]},
    {u:.75,r:[.10,-.22,.19],l:[-.06,.13,-.32]},
    {u:1,r:[.26,-.09,.12],l:[-.02,-.24,-.20]}].map(k=>({...k,stop:true}));
  function lift(u,landing){const v=U.fract(u-landing);return v>.82?.12*Math.sin(Math.PI*(v-.82)/.18)**2:0;}
  F.define('krump',{
    about:'wide grounded chest pops with heavy stomps, arm swings and sharp jabs',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','front-3q'],
    pose(u,o){
      const hit=U.dip(u,4),a=.97+.06*U.hash(o.seed||0,1110),p=F.stand({width:.17,toe:0,dip:.08+.025*hit});
      p.root.z=.025*Math.cos(U.TAU*u);p.spine.lean=.08+.28*hit;p.spine.bend=-.12*hit;
      p.breath=.3+.6*hit;p.spine.twist=.15*Math.sin(U.TAU*u);p.head.nod=.14+.15*hit;p.shrug=.12*hit;
      p.legR.ik[1]+=lift(u,0);p.legL.ik[1]+=lift(u,.5);
      for(const [s,k] of [['R','r'],['L','l']]){
        p['arm'+s].ik=[0,1,2].map(i=>U.track(K,u,q=>q[k][i])*(i===0?a:1));
        p['arm'+s].elbow=[-.65,-.65,s==='R'?1.1:-1.1];p['arm'+s].hand='fist';
      }
      return p;
    }
  });
})();
