/* scenes/musicvideo/moves/floss.js [FIGURE move, Codex, 2026-12-04]: Two-beat floss, long arms swinging past opposite sides of the hips on eighths. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  F.define('floss',{
    about:'long arms swing in front and behind the hips as the hips counter swing',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const swing=Math.cos(U.TAU*2*u),swap=Math.cos(U.TAU*u),a=.97+.06*U.hash(o.seed||0,1108);
      const p=F.stand({width:.11,toe:0,dip:.022});p.root.z=-.035*swing;p.hips.roll=.055*swing;
      p.spine.side=.055*swing;p.spine.twist=.035*swap;p.head.tilt=-.045*swing;p.head.nod=.06;p.breath=.4;
      const r=F.solve(p);
      for(const [s,sg] of [['L',-1],['R',1]]){
        const dir=V.norm([sg*.12*swap,-.25,.22*a*swing]);
        Object.assign(p['arm'+s],{ik:V.addk(r['arm'+s].sh,dir,.301),from:'floor',elbow:[-.8,-.4,sg*.6],hand:'fist'});
      }
      return p;
    }
  });
})();
