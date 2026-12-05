/* scenes/musicvideo/moves/stirpot.js [FIGURE move, Codex, 2026-12-04]: Stir once per beat in a pot on a counter, with the left hand on its handle. 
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

  
  F.define('stirpot',{
    about:'look into a pot and stir a circle on every beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.007,toe:0});p.spine.lean=.075;p.head.nod=.32;
      p.spine.twist=.025*Math.sin(TAU*4*u);p.breath=.42+.04*Math.sin(TAU*u+U.hash(o.seed||0,612));
      const at=[.275,.57,.02],angle=TAU*4*u,tip=[at[0]+.038*Math.cos(angle),.59,at[2]+.038*Math.sin(angle)];
      const R=V.add(tip,[-.045,.115,.025]),L=V.add(at,[0,.015,-.112]),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:"objCounter",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.31,.2625,0],size:[.29,.525,.42],col:'#507eb7',top:'#76b5cd'}}}},
        {piece:"objPot",at:"handL",o:{component:"body",geometry:{"body":{type:'pot',at}}}},{piece:"objSpoon",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.addk(R,V.norm(V.sub(R,tip)),.035),b:tip,r:.007,col:'#ffce78',depth:-.03}}}}];
      p.meta={grips:{R,L},spoonTip:tip};return p;
    }
  });
})();
