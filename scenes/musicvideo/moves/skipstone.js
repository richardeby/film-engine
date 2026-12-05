/* scenes/musicvideo/moves/skipstone.js [FIGURE move, Codex, 2026-12-04]: Low sidearm
   wind-up, beat-three whip, three low skips, hold and reload. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,s:.15,b:.7,t:0},{u:.25,s:-.85,b:.55,t:.20},
    {u:.38,s:-.85,b:.55,t:.20},{u:.5,s:.90,b:.25,t:-.16},
    {u:.64,s:1.05,b:.35,t:-.20},{u:.76,s:1.05,b:.35,t:-.20},{u:1,s:.15,b:.7,t:0}].map(k=>({...k,stop:true}));
  function body(u,o){
    const p=F.stand({width:.12,stagger:.12,toe:0,dip:.065+.018*U.pulse(u,.5,.14)});
    p.spine.lean=.38;p.spine.twist=U.track(K,u,'t');p.head.nod=.04;
    p.armR.swing=U.track(K,u,'s');p.armR.bend=U.track(K,u,'b');p.armR.spread=.65;p.armR.hand=u<.5?'fist':'open';
    p.armL.swing=.15;p.armL.bend=.6;p.armL.spread=.32;p.armL.hand='open';
    p.breath=.4+.03*U.hash(o.seed||0,2207);return p;
  }
  const release=F.solve(body(.5,{})).armR.hand;
  
  F.define('skipstone',{
    about:'crouch into a low sidearm throw and watch the stone skip away',
    beats:4,accent:[.5],hold:[.64,.76],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o),h=F.solve(p).armR.hand,t=U.seg(u,.5,.87);
      const y=t<.3?U.lerp(release[1],.026,U.smooth(t/.3)):.026+.075*Math.sin(Math.PI*3*(t-.3)/.7)**2*(1-t);
      const fly=[release[0]+1.9*t,y,release[2]+.10*t];
      const at=u<=.5?h:V.lerp(fly,h,U.smooth(U.seg(u,.87,.96)));
      const alpha=u<.5?1:u<.87?1-U.smooth(U.seg(u,.79,.87)):U.smooth(U.seg(u,.96,1));
      p.props=[{piece:"objStone",at:"handR",o:{component:"skipstone-stone",geometry:{"skipstone-stone":{type:'skipstone_stone',at,alpha}}}}];p.meta={grips:u<.5?{R:h}:{}};return p;
    }
  });
})();
