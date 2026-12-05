/* scenes/musicvideo/moves/brushteeth.js [FIGURE move, Codex, 2026-12-04]: Four beats: short brushing strokes, then lean and spit on beat four. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('brushteeth',{
    about:'brush side to side, lower the brush and lean forward to spit on four',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const spit=U.pulse(u,.75,.18),lower=ease(u,.54,.66)*(1-ease(u,.84,1));
      const brush=1-lower,stroke=.024*Math.sin(TAU*8*u)*brush;
      const p=F.stand({toe:0,dip:.006+.02*spit});
      p.spine.lean=.04+.55*spit;p.spine.bend=.06*spit;p.head.nod=.08+.27*spit;
      p.breath=.3+.03*U.hash(o.seed||0,3901);p.armL.swing=.05;p.armL.bend=.16;p.armL.hand='open';
      const r=F.solve(p),mouth=V.add(V.addk(r.head,r.headFwd,.081),[0,-.027,stroke]);
      const hand=V.lerp(V.add(mouth,[.015,-.015,.115]),V.add(r.armR.sh,[.09,-.235,.055]),lower);
      grip(p,r,'R',hand);const tip=V.add(hand,[-.015,.015,-.115]);
      p.props=[{piece:"objToothbrush",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.add(hand,[0,0,.04]),b:tip,r:.007,col:'#15cbb6'}}}},
        {piece:"objToothbrush",at:"handR",o:{component:"bristles",geometry:{"bristles":{type:'box',at:tip,size:[.021,.019,.042],col:'#e5f8ff',top:'#ffffff'}}}}];
      p.meta={grips:{R:hand},brushTip:tip};return p;
    }
  });

})();
