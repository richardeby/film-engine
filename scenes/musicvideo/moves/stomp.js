/* scenes/musicvideo/moves/stomp.js [FIGURE move, Codex, 2026-12-04]: Four-beat step
   dance: right stomp, clap, left stomp, clap. opts: seed (arm swing amplitude). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  function lift(u,land){const v=U.fract(u-land);return v>.79?.17*Math.sin(Math.PI*(v-.79)/.21)**2:0;}
  F.define('stomp',{
    about:'heavy alternating stomps on one and three, chest high claps on two and four',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3807),hit=U.dip(u,4),clap=U.pulse(U.fract(u*2),.5,.24);
      const p=F.stand({width:.12,toe:0,dip:.075+.028*hit});
      p.legR.ik[1]+=lift(u,0);p.legL.ik[1]+=lift(u,.5);
      p.root.z=-.035*Math.sin(U.TAU*u);p.spine.lean=.12+.08*hit;p.head.nod=.12+.17*hit;
      for(const [side,sign] of [['R',1],['L',-1]])Object.assign(p['arm'+side],{
        ik:[U.lerp(-.04,.23,clap),U.lerp(-.23,-.07,clap),sign*U.lerp(.23*a,.03,clap)],
        elbow:[-.5,-.8,sign],hand:'open'});
      p.breath=.5;return p;
    }
  });
})();
