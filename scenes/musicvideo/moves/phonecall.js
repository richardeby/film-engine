/* scenes/musicvideo/moves/phonecall.js [FIGURE move, Codex, 2026-12-04]: A phone beside the right ear, quiet nods and a free hand gesture. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  

  F.define('phonecall',{
    about:'listen on the phone, nod on the beat and gesture with the free hand',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({dip:.006,width:.075,toe:0}),s=TAU*U.hash(o.seed||0,601);
      p.root.z=.012*Math.sin(TAU*u);p.spine.side=.025*Math.sin(TAU*u);
      p.head.nod=.04+.09*U.dip(u,4);p.head.tilt=.07;p.breath=.4+.08*Math.sin(TAU*u+s);
      const g=U.pulse(u,.5,.23);Object.assign(p.armL,{swing:.08+.6*g,spread:.15,bend:.22+.5*g,hand:'open',fingers:[1,.2,-.2]});
      const r=F.solve(p),at=V.add(r.head,[.005,-.026,.108]);
      grip(p,r,'R',at,[-.2,-1,.5]);
      p.props=[{piece:'objPhone',at:'handR',o:{component:'body',geometry:{'body':{type:'phone',at:V.add(at,[0,.026,0]),depth:-.035}}}}];
      p.meta={grips:{R:at}};return p;
    }
  });
})();
