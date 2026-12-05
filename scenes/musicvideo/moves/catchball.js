/* scenes/musicvideo/moves/catchball.js [FIGURE move, Codex, 2026-12-04]: Track an incoming parabola, catch on beat two, absorb and toss back on beat three. 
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

  const C=[.245,.72,.025],radius=.047;
  function air(u){
    const t=(u<.25?u+.5:u-.5)/.75;
    const x=2.8*Math.pow(Math.sin(Math.PI*t),2);
    return [C[0]+x,C[1]+.6*x-.10*x*x,C[2]];
  }
  function held(u){
    const k=U.smooth(U.seg(u,.25,.34))*(1-U.smooth(U.seg(u,.4,.5)));
    return [C[0]-.065*k,C[1]-.065*k,C[2]];
  }
  F.define('catchball',{
    about:'catch an incoming ball with both hands, absorb it and toss it back',
    beats:4,accent:[.25,.5],hold:[.34,.4],travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.008+.012*U.pulse(u,.34,.12),toe:0,width:.085});
      p.spine.lean=.035-.05*U.pulse(u,.34,.12);p.head.nod=-.06+.08*U.pulse(u,.34,.15);
      p.breath=.45+.04*U.hash(o.seed||0,609);
      const at=u>=.25&&u<=.5?held(u):air(u);
      // Hands track the final reachable section of the actual parabola, then cradle its sides.
      let c=held(U.clamp(u,.25,.5));
      if(u<.25){const t=U.smooth(U.seg(u,.17,.225));c=V.lerp([.18,.62,.025],[Math.min(at[0],.29),Math.min(at[1],.77),at[2]],t);}
      if(u>.5){const t=U.smooth(U.seg(u,.5,.63));c=V.lerp(C,[.18,.62,.025],t);}
      const gap=.047+.035*(u<.25?1-U.smooth(U.seg(u,.16,.25)):U.smooth(U.seg(u,.6,.78)));
      const r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const a=V.add(c,[0,0,sg*gap]);grip(p,r,side,a);p['arm'+side].hand='open';p['arm'+side].fingers=[1,.15,-sg*.5];grips[side]=a;
      }
      p.props=[{piece:"objBall",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'ball',at,r:radius,col:'#70d5b9',depth:-.015}}}}];
      p.meta={grips,ball:at,held:u>=.25&&u<=.5,catch:.25};return p;
    }
  });
})();
