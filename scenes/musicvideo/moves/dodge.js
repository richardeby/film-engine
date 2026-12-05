/* scenes/musicvideo/moves/dodge.js [FIGURE move, Codex, 2026-12-04]: Two-beat planted dodge.
   Anticipate, snap sideways and back on 2, overshoot then settle. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,k:0},{u:.32,k:-.12},{u:.5,k:1},{u:.60,k:.92},{u:.86,k:-.08},{u:1,k:0}].map(k=>({...k,stop:true}));
  F.define('dodge',{
    about:'keep the hips planted and whip the shoulders sideways clear of a hit',
    beats:2,accent:[.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const k=U.track(K,u,'k'),a=.96+.04*U.hash(o.seed||0,2604),p=F.stand({width:.12,dip:.023,toe:0});
      p.spine.side=-.49*k*a;p.spine.lean=-.3*k;p.spine.bend=-.09*k;p.head.tilt=.15*k;p.head.turn=.2*k;
      p.root.y-=.022*Math.max(0,k);p.breath=.4;
      p.armL.swing=-.2*k;p.armL.spread=.18+.82*Math.max(0,k);p.armL.bend=.25;
      p.armR.swing=.28*k;p.armR.spread=.18+1.05*Math.max(0,k);p.armR.bend=.35;
      p.armL.hand=p.armR.hand='open';return p;
    }
  });
})();
