/* scenes/musicvideo/moves/hop.js [FIGURE move, Codex, 2026-12-04]: Right-foot hops on
   each beat, left knee held up in FK. The right ball returns to its own spot. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE, U=F.U;
  F.define('hop', {
    about:'hop on the right foot with the left knee high and arms balancing',
    beats:2, accent:[0,.5], hold:null, travel:0, views:['3q','side'],
    pose(u,o) {
      const v=U.fract(2*u), air=v<.72?Math.pow(Math.sin(Math.PI*v/.72),2):0;
      const prep=U.bump(v,.86,.14), p=F.stand({toe:0});
      p.root.z=.025; p.root.y=.505+.085*air-.035*prep;
      p.legR.foot=.45*air;
      p.legR.ik=F.footAt(F.BONES.ball,.075,p.legR.foot,'ball'); p.legR.ik[1]+=.085*air;
      Object.assign(p.legL,{ik:null,swing:1.05,bend:1.85,spread:.08,foot:.35});
      for(const k of ['armL','armR']) Object.assign(p[k],{swing:.05+.1*air,spread:.48+.06*U.hash(o.seed||0,402),bend:.35,hand:'open'});
      p.spine.side=-.035; p.head.tilt=.04*Math.sin(U.TAU*u); p.breath=.4+.15*air;
      return p;
    },
  });
})();
