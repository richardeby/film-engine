/* scenes/musicvideo/moves/sitground.js [FIGURE move, Codex, 2026-12-04]: Cross-legged
   sitting with staggered crossed shins and hands resting above the knees. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('sitground',{
    about:'sit cross legged, rest the palms on the knees and breathe easily',
    beats:8,accent:[],hold:[0,1],travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.y=.105;p.spine.lean=.06;p.spine.side=.018*Math.sin(U.TAU*u);
      p.head.tilt=.07*Math.sin(U.TAU*u);p.breath=.35+.15*Math.sin((o.t===undefined?U.TAU*u:1.5*o.t)+U.hash(o.seed||0,904));
      Object.assign(p.legR,{ik:[.20,.14,-.08],knee:[.6,-.15,1],yaw:-.5});
      Object.assign(p.legL,{ik:[.14,.060,.08],knee:[.6,-.15,-1],yaw:.5});
      const r=F.solve(p),palms={};
      for(const [s,z] of [['L',-1],['R',1]]){
        const at=V.add(r['leg'+s].knee,[0,.0656,0]),h=[-.7,-.4,z*.7];
        Object.assign(p['arm'+s],{ik:V.add(at,[-.042,0,0]),from:'floor',elbow:h,hand:'open',fingers:[1,0,0]});palms[s]=at;
      }
      p.meta={palms};return p;
    }
  });
})();
