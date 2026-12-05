/* scenes/musicvideo/moves/traceair.js [FIGURE move, Codex, 2026-12-04]: A pointing finger traces a large circle; a fading recent path meets its exact rendered tip. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const finger=u=>[.24,.64+.115*Math.sin(TAU*u),.105+.115*Math.cos(TAU*u)];
  
  F.define('traceair',{
    about:'explain a large circle with a pointing finger and a fading trail',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({dip:.009,width:.08,toe:0}),t=TAU*u;
      p.root.z=.009*Math.cos(t);p.spine.side=.025*Math.cos(t);p.spine.twist=.035*Math.cos(t);
      p.head.turn=.28*Math.cos(t);p.head.nod=-.14*Math.sin(t)+.25;
      p.breath=.43+.025*Math.sin(t+U.hash(o.seed||0,712));p.armL.hand='open';p.armL.bend=.35;
      const r=F.solve(p),tip=finger(u);
      // The pointing finger extends .058 from the fist centre. Compensate for
      // chest yaw so the wrist bend has a fixed world-forward direction.
      const fist=V.add(tip,[-.058,0,0]);
      grip(p,r,'R',fist);
      p.armR.hand='point';p.armR.fingers=V.rotY([1,0,0],-r.yawC);
      p.props=[{piece:'objLightTrail',at:'ankleR',o:{component:'explainTrail',geometry:{'explainTrail':{type:'explainTrail',at:[0,0,0],u}}}},{piece:'objGlow',at:'handR',o:{component:'glow',geometry:{'glow':{type:'glow',at:tip,r:.014,a:.3,col:'#99f9e9'}}}}];
      p.meta={finger:tip};return p;
    }
  });

})();
