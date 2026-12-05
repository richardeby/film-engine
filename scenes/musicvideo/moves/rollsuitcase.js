/* scenes/musicvideo/moves/rollsuitcase.js [FIGURE move, Codex, 2026-12-04]: Four beats: two walking footfalls, pulling a tilted case on grounded wheels. opts: seed; fixed step .24. 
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


  
  F.define('rollsuitcase',{
    about:'walk tall while pulling a tilted suitcase rolling behind the right hand',
    beats:4,accent:[0,.5],hold:null,travel:.48,views:['side','3q'],
    pose(u,o){
      const p=F.moves.walk.pose(u,{...o,step:.24,arms:.7});
      const tilt=.34+.018*Math.sin(TAU*u),up=[Math.sin(tilt),Math.cos(tilt),0];
      const at=[p.root.x-.28,.035,.18],R=V.addk(at,up,.58),r=F.solve(p);
      grip(p,r,'R',R,[-.8,-.5,.7]);p.armL.hand='open';
      p.props=[{piece:"objSuitcase",at:[0,0,0],o:{component:"rollsuitcase-case",geometry:{["rollsuitcase-case"]:{type:'rollsuitcase_case',at,grip:R}}}}];p.meta={grips:{R},wheelY:.035,wheelR:.035};return p;
    }
  });

})();
