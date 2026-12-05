/* scenes/musicvideo/moves/fixcollar.js [FIGURE move, Codex, 2026-12-04]: Four beats: collar, hem tug, each cuff, then a confident nod on four. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const K=[
    {u:0,L:[.04,-.04,-.075],R:[.04,-.04,.075]},
    {u:.12,L:[.055,-.075,-.095],R:[.055,-.075,.095]},
    {u:.25,L:[.065,-.19,-.07],R:[.065,-.19,.07]},
    {u:.38,L:[.17,-.15,-.07],R:[.165,-.145,-.035]},
    {u:.52,L:[.165,-.145,.035],R:[.17,-.15,.07]},
    {u:.65,L:[.035,-.285,-.11],R:[.035,-.285,.11]},
    {u:.83,L:[.035,-.285,-.11],R:[.035,-.285,.11]},
    {u:1,L:[.04,-.04,-.075],R:[.04,-.04,.075]}
  ].map(k=>({...k,L0:k.L[0],L1:k.L[1],L2:k.L[2],R0:k.R[0],R1:k.R[1],R2:k.R[2],stop:true}));
  F.define('fixcollar',{
    about:'straighten the collar, tug the hem and cuffs, finish with a confident nod',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.005});p.breath=.4+.025*U.hash(o.seed||0,3909);
      p.head.nod=.2*U.pulse(u,.75,.08)+.08*U.pulse(u,.25,.16);
      p.spine.lean=-.035*U.pulse(u,.75,.18);p.shrug=.17*U.pulse(u,0,.17);
      for(const [side,s] of [['L',-1],['R',1]]){
        p['arm'+side].ik=[0,1,2].map(j=>U.track(K,u,side+j));p['arm'+side].elbow=[-.5,-.8,s*.9];p['arm'+side].hand='fist';
      }
      return p;
    }
  });

})();
