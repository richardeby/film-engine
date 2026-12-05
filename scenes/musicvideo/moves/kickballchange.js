/* scenes/musicvideo/moves/kickballchange.js [FIGURE move, Codex, 2026-12-04]: Two beats:
   alternating forward kick, quick ball placement behind, weight change and reset. opts: seed (arm size). */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const WEIGHT = [[0,-.022],[.16,.022],[.25,-.022],[.4,.022],[.5,.022],
    [.66,-.022],[.75,.022],[.9,-.022],[1,-.022]].map(([u,z])=>({u,z,stop:true}));
  function foot(t,s) {
    const home=F.footAt(F.BONES.ball,s*.075,.22,'ball'), back=F.footAt(F.BONES.ball-.065,s*.075,.22,'ball');
    if (t < .16 || t >= .84) {
      const w = (t >= .84 ? t-.84 : t+.16)/.32;
      const v = U.v.lerp(home,back,U.smooth(U.seg(w,.5,.84))), kick=Math.sin(Math.PI*w)**2;
      // Lift first: the horizontal kick builds only after the ball has cleared the floor.
      v[0]+=.23*Math.pow(kick,1.5); v[1]+=.16*kick; return v;
    }
    if (t < .30) return back;
    if (t < .45) {
      const w=(t-.30)/.15, v=U.v.lerp(back,home,U.smooth(U.seg(w,.2,.8)));
      v[1]+=.055*Math.sin(Math.PI*w)**2; return v;
    }
    return home;
  }
  F.define('kickballchange', {
    about: 'kick forward, ball step behind, quick weight change, then switch feet',
    beats: 2, accent: [0,.5], hold: null, travel: 0, views: ['side','3q'],
    pose(u,o) {
      const a=.97+.06*U.hash(o.seed||0,1811), c=Math.cos(U.TAU*u);
      const p=F.stand({toe:0,dip:.026+.014*U.dip(u,4)});
      p.legR.ik=foot(u,1); p.legL.ik=foot(U.fract(u+.5),-1); p.legR.foot=p.legL.foot=.22;
      p.root.z=U.track(WEIGHT,u,'z'); p.spine.lean=.04; p.hips.yaw=.065*c; p.spine.twist=-.12*c;
      for(const [side,s] of [['R',1],['L',-1]]) Object.assign(p['arm'+side],{
        swing:-.15+s*.4*a*c,bend:.65,spread:.18,hand:'open'});
      p.head.nod=.06+.09*U.dip(u,2); p.breath=.45; return p;
    }
  });
})();
