/* scenes/musicvideo/moves/squat.js [FIGURE move, Codex, 2026-12-04]: Bodyweight squat.
   Sit back to parallel, drive tall on beat two, and reset. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const K = [{u:0,d:0},{u:.28,d:1},{u:.5,d:0},{u:1,d:0}].map(k=>({...k,stop:true}));
  F.define('squat', {
    about:'sit back to parallel and drive up with the chest proud',
    beats:2, accent:[.5], hold:null, travel:0, views:['side','3q'],
    pose(u,o) {
      const d=U.track(K,u,'d'), p=F.stand({width:.105,toe:.18,dip:.006});
      p.root.x=-.13*d; p.root.y-=.245*d;
      p.spine.lean=.48*d; p.head.nod=-.24*d;
      p.breath=.25+.4*d+.03*U.hash(o.seed||0,5001);
      for(const a of ['armL','armR']) Object.assign(p[a],{swing:.04+1.38*d,spread:.16,bend:.16,hand:'open'});
      return p;
    },
  });
})();
