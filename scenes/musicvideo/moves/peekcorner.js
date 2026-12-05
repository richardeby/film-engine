/* scenes/musicvideo/moves/peekcorner.js [FIGURE move, Codex, 2026-12-04]: Four-beat corner peek.
   Left hand on a left-side wall edge, lean out, snap back on 3, breathe, peek again. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,hand=[-.052,.70,-.23];
  const K=[{u:0,k:.15},{u:.25,k:1},{u:.40,k:1},{u:.5,k:0},{u:.66,k:0},{u:.87,k:.75},{u:1,k:.15}].map(k=>({...k,stop:true}));
  F.define('peekcorner',{
    about:'brace a hand on a left wall edge, peek out and snap back into cover',
    beats:4,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const k=U.track(K,u,'k'),p=F.stand({width:.09,stagger:.035,dip:.016,toe:0});
      p.spine.side=-.43*k;p.spine.lean=-.04;p.head.turn=-.65*k;p.head.tilt=.12*k;p.head.nod=.06;
      p.breath=.35+.13*U.pulse(u,.61,.12)+.025*U.hash(o.seed||0,2610);
      p.armR.swing=-.08;p.armR.bend=.35;p.armR.hand='open';
      const r=F.solve(p),h=[-1,-.5,-.1],q=F.ik(r.armL.sh,hand,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armL,{ik:V.addk(hand,V.norm(V.sub(q.mid,hand)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:[0,1,0]});
      p.props=[{piece:'objWall',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[-.12,.57,-.46],size:[.10,1.14,.46],col:'#6542ba',top:'#a174e6'}}}},
        {piece:'objWall',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[-.064,.57,-.237],size:[.012,1.14,.014],col:'#28c7d2',top:'#7df0ed'}}}}];
      p.meta={grips:{L:hand},wallEdge:hand};return p;
    }
  });
})();
