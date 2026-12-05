/* scenes/musicvideo/moves/pushstroller.js [FIGURE move, Codex, 2026-12-04]: Four beats: two walk footfalls with both hands on a rolling pram. opts: seed; fixed step .22. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  
  F.define('pushstroller',{
    about:'walk with both hands on the pram handle as its wheels roll ahead',
    beats:4,accent:[0,.5],hold:null,travel:.44,views:['side','3q'],
    pose(u,o){
      const p=F.moves.walk.pose(u,{...o,step:.22,arms:0});p.spine.twist*=.25;
      const at=[p.root.x+.56,0,0],L=[p.root.x+.23,.65,-.12],R=[p.root.x+.23,.65,.12];
      const r=F.solve(p);grip(p,r,'L',L);grip(p,r,'R',R);
      p.props=[{piece:"objStroller",at:[0,0,0],o:{component:"pushstroller-pram",geometry:{["pushstroller-pram"]:{type:'pushstroller_pram',at,left:L,right:R}}}}];p.meta={grips:{L,R},wheelY:.05,wheelR:.05};return p;
    }
  });

})();
