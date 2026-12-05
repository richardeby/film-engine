/* scenes/musicvideo/moves/sweep.js [FIGURE move, Codex, 2026-12-04]: Two hands on one rigid broom; the bristle tips remain on the floor. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('sweep',{
    about:'sweep short strokes across the floor with both hands on the broom',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const s=Math.cos(TAU*u),p=F.stand({dip:.01,toe:0,width:.085});
      p.spine.lean=.07;p.spine.twist=.08*s;p.root.z=.012*s;p.head.nod=.25;
      p.breath=.45+.03*Math.sin(TAU*u+U.hash(o.seed||0,611));
      const a=[.38,.03,.12+.105*s],b=[.16,.84,.035+.065*s];
      const R=V.lerp(a,b,.68),L=V.lerp(a,b,.88),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:"objBroom",at:[0,0,0],o:{component:"broom",geometry:{"broom":{type:'broom',a,b,depth:-.015}}}}];p.meta={grips:{R,L}};return p;
    }
  });
})();
