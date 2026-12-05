/* scenes/musicvideo/moves/jump.js [FIGURE move, Codex, 2026-12-04]: Jump in place.
   Prep wraps through the seam; takeoff at 0, landing at .25, absorb then settle. opts: seed. */
(function () {
  'use strict';
  const F = window.FIGURE, U = F.U;
  const keys = [
    {u:0,y:.505,a:1.1}, {u:.12,y:.665,a:2.65}, {u:.25,y:.505,a:1.5},
    {u:.32,y:.425,a:.25}, {u:.48,y:.505,a:.05}, {u:.72,y:.505,a:.05},
    {u:.88,y:.405,a:-.65}, {u:1,y:.505,a:1.1},
  ].map(k => ({...k,stop:true}));
  F.define('jump', {
    about:'bend, swing up and jump, land softly in the same place',
    beats:4, accent:[0,.25], hold:null, travel:0, views:['side','3q'],
    pose(u,o) {
      const p = F.stand({toe:0}), air = u < .25 ? Math.pow(Math.sin(Math.PI*u/.25),2) : 0;
      p.root.y = u < .25 ? F.STAND+.16*air+F.footAt(F.BONES.ball,0,.7*air,'ball')[1]-F.ANKLE : U.track(keys,u,'y');
      for (const k of ['legL','legR']) {
        p[k].foot = .7*air;
        p[k].ik = F.footAt(F.BONES.ball,p[k].ik[2],p[k].foot,'ball');
        p[k].ik[1] += .16*air;
      }
      for (const k of ['armL','armR']) Object.assign(p[k], {
        swing:U.track(keys,u,'a'), spread:.32+.06*U.hash(o.seed||0,401), bend:.16, hand:'open',
      });
      p.spine.lean = .2*U.bump(u,.88,.12)+.15*U.bump(u,.32,.1);
      p.head.nod = -.12*air; p.breath=.35+.3*air;
      return p;
    },
  });
})();
