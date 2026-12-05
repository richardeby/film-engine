/* scenes/musicvideo/moves/drinkcoffee.js [FIGURE move, Codex, 2026-12-04]: Lift a handled mug beside the mouth, sip, lower and breathe out. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('drinkcoffee',{
    about:'raise a mug for a sip then lower it with a contented sigh',
    beats:4,accent:[.25],hold:[.25,.375],travel:0,views:['3q','side'],
    pose(u,o){
      const k=U.smooth(U.seg(u,.04,.25))*(1-U.smooth(U.seg(u,.4,.65))),sigh=U.pulse(u,.75,.18);
      const p=F.stand({dip:.006,toe:0});p.spine.lean=-.02*k;
      p.head.nod=-.14*k+.06*sigh;p.breath=.38+.2*U.pulse(u,.65,.16)-.08*sigh+.02*U.hash(o.seed||0,605);
      p.armL.hand='open';p.armL.swing=.06;p.armL.spread=.14;p.armL.bend=.2;
      const r=F.solve(p),R=V.lerp([.18,.61,.15],V.add(r.head,[.10,-.065,.145]),k);
      grip(p,r,'R',R);const up=[-Math.sin(.55*k),Math.cos(.55*k),0],at=V.add(R,[0,0,-.062]);
      p.props=[{piece:'objMug',at:'handR',o:{component:'body',geometry:{body:{type:'cup',at,up,depth:-.025}}}}];p.meta={grips:{R}};return p;
    }
  });
})();
