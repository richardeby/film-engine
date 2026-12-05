/* scenes/musicvideo/moves/pulsecheck.js [FIGURE move, Codex, 2026-12-04]:
   Touch the opposite wrist, count, glance at its watch and release. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('pulsecheck',{about:'feel the opposite wrist, count quietly and glance at the watch',beats:4,accent:[.25,.5],hold:[.25,.55],travel:0,views:['3q','front'],
    pose(u,o){
      const k=U.smooth(U.seg(u,0,.22))*(1-U.smooth(U.seg(u,.78,1))),watch=U.pulse(u,.75,.18),p=F.stand({dip:.006,toe:0});
      p.head.nod=.13+.16*k+.09*U.dip(u,4)*k;p.head.turn=-.18*watch;p.breath=.3+.02*U.hash(o.seed||0,2503);
      Object.assign(p.armL,{ik:[.20,-.13,-.06],elbow:[-.6,-.8,-.8],hand:'open',fingers:[1,.2,0]});
      const r=F.solve(p),at=V.lerp([.08,.53,.17],V.add(r.armL.wrist,[0,.032,.012]),k),h=[-.7,-.5,1],q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:k>.3?'point':'open',fingers:[0,-1,-.3]});
      p.props=[{piece:'objWatch',at:'handL',o:{placement:{type:'plate',at:['wristL',[-.023,0,0]],axis:r.armL.dir,r:.026,th:.018,col:'#405ba9'}}}];
      p.meta={grips:{R:at},pulseContact:V.add(r.armL.wrist,[0,.032,.012])};return p;
    }});
})();
