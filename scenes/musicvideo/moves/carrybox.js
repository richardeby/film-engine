/* scenes/musicvideo/moves/carrybox.js [FIGURE move, Codex, 2026-12-04]: Both palms under a bright box with careful planted weight shifts. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('carrybox',{
    about:'cradle a box against the belly and shift its weight carefully',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.009+.006*U.dip(u,2),toe:0,width:.085});
      p.root.z=.018*Math.sin(TAU*u);p.spine.lean=-.035;p.head.nod=.09;
      p.breath=.55+.06*Math.sin(TAU*u+U.hash(o.seed||0,606));
      const r=F.solve(p),at=V.add(r.pelvis,[.19,.11,0]),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const a=V.add(at,[-.015,-.085,sg*.125]);grip(p,r,side,a);p['arm'+side].hand='open';p['arm'+side].fingers=[1,.2,0];grips[side]=a;
      }
      p.props=[{piece:"objBox",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at,size:[.23,.17,.25],col:'#ef9360',top:'#ffc077',depth:-.02}}}}];
      p.meta={grips};return p;
    }
  });
})();
