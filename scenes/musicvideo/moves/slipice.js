/* scenes/musicvideo/moves/slipice.js [FIGURE move, Codex, 2026-12-04]: A startled
   backward tip and airborne foot, windmill, catch, laugh, hold and return. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,T=U.TAU;
  const K=[{u:0,k:0},{u:.12,k:0},{u:.25,k:1},{u:.36,k:.7},{u:.5,k:0},{u:1,k:0}].map(k=>({...k,stop:true}));
  F.define('slipice',{
    about:'lose balance with a flying foot, windmill, catch and laugh with relief',
    beats:4,accent:[.25,.5],hold:[.55,.7],travel:0,views:['3q','side'],
    pose(u,o){
      const k=U.track(K,u,'k'),w=U.seg(u,.12,.5),air=Math.sin(Math.PI*w)**2;
      const laugh=U.smooth(U.seg(u,.48,.55))*(1-U.smooth(U.seg(u,.7,.9)));
      const life=o.t===undefined?u:o.t,p=F.stand({toe:0,dip:.017+.025*k});
      p.root.x=-.032*k;p.root.z=-.025*air;p.spine.lean=-.29*k;p.head.nod=-.17*k-.12*laugh;
      p.legR.ik=[.10*air,F.ANKLE+.20*air,.075];
      p.breath=.35+.1*laugh+.025*Math.sin(T*4*life)*laugh;
      p.shrug=.38*k+.09*laugh*Math.sin(T*4*life)**2;p.head.tilt=.04*laugh*(.9+.1*U.hash(o.seed||0,2403));
      for(const [s,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{
        swing:.08+k*(1.0+sg*.85*Math.sin(T*w)),spread:.12+1.05*k,bend:.23+.4*k,hand:'open'});
      return p;
    }
  });
})();
