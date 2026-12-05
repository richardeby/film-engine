/* scenes/musicvideo/moves/texting.js [FIGURE move, Codex, 2026-12-04]: Both hands cradle a glowing phone; eighth-note taps pause for a reaction. 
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
  // Rounded projected panel; a shifted inset leaves a dark crescent away from the light.
  
  

  F.define('texting',{
    about:'tap a phone with both thumbs and pause at a message',
    beats:4,accent:[0,.25,.5,.75],hold:[.625,.75],travel:0,views:['3q','side'],
    pose(u,o){
      const pause=U.smooth(U.seg(u,.53,.625))*(1-U.smooth(U.seg(u,.75,.86)));
      const p=F.stand({dip:.006,toe:0}),s=TAU*U.hash(o.seed||0,602);
      p.root.z=.008*Math.sin(TAU*u);p.spine.lean=.055;p.head.nod=.34-.09*pause;
      p.head.tilt=.16*pause;p.breath=.4+.08*Math.sin(TAU*u+s);
      const r=F.solve(p),at=V.add(r.neck,[.20,-.115,.035]),right=V.norm([.42,0,.91]),up=V.norm([.5,.866,0]);
      const grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const tap=.003*(1-pause)*Math.sin(TAU*8*u+(sg<0?Math.PI:0));
        const a=V.addk(V.addk(at,right,sg*.029),up,-.027+tap);
        grip(p,r,side,a);p['arm'+side].hand='open';p['arm'+side].fingers=[.65,.4,-sg*.5];grips[side]=a;
      }
      p.props=[{piece:"objPhone",at:"handR",o:{component:"body",geometry:{"body":{type:'phone',at,right,up,depth:-.02}}}},{piece:"objGlow",at:"handR",o:{component:"glow",geometry:{"glow":{type:'glow',at,r:.055,col:'#62e6ed',a:.12}}}}];
      p.meta={grips};return p;
    }
  });
})();
