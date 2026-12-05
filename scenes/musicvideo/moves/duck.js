/* scenes/musicvideo/moves/duck.js [FIGURE move, Codex, 2026-12-04]: Four-beat duck on 1,
   protective hold, cautious rise and look, then prepare the next drop. opts: seed, t. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('duck',{
    about:'drop under danger with arms shielding the head then rise and look around',
    beats:4,accent:[0],hold:[.04,.32],travel:0,views:['3q','side'],
    pose(u,o){
      const k=u<.32?1:u<.72?1-U.smooth(U.seg(u,.32,.72)):U.smooth(U.seg(u,.87,1));
      const p=F.stand({width:.115,dip:.02+.205*k,toe:0});
      p.root.x=-.025*k;p.spine.lean=.43*k;p.spine.bend=.18*k;p.head.nod=.55*k;
      p.head.turn=.5*Math.sin(U.TAU*U.seg(u,.35,.87))*(1-k);
      p.breath=.25+.045*Math.sin((o.t===undefined?U.TAU*u:o.t*2)+U.hash(o.seed||0,2605));
      for(const [s,z] of [['L',-1],['R',1]]) {
        Object.assign(p['arm'+s],{ik:[.05-.07*k-.15*Math.sin(Math.PI*k),-.27+.43*k,z*(.14+.065*k)],elbow:[-1,0,0],hand:'open',fingers:[1,0,0]});
      }
      return p;
    }
  });
})();
