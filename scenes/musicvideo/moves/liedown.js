/* scenes/musicvideo/moves/liedown.js [FIGURE move, Codex, 2026-12-04]: Supine rest,
   small bent knees, arms at the sides, breathing and an occasional head turn. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U;
  F.define('liedown',{
    about:'rest on the back with soft knees, quiet breathing and a small head turn',
    beats:8,accent:[],hold:[0,1],travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({x:.39,width:.075,toe:0});p.root.x=0;p.root.y=.105;
      p.spine.lean=-1.55;p.head.nod=.12;p.head.turn=.22*U.pulse(u,.625,.2);
      p.breath=.3+.16*Math.sin((o.t===undefined?U.TAU*u:1.5*o.t)+U.TAU*U.hash(o.seed||0,903));
      for(const [s,z] of [['L',-1],['R',1]]){
        p['leg'+s].knee=[.1,1,z*.1];
        Object.assign(p['arm'+s],{swing:1.46,spread:.2,bend:.08,hand:'open'});
      }
      return p;
    }
  });
})();
