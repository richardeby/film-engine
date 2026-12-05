/* scenes/musicvideo/moves/jumpingjacks.js [FIGURE move, Codex, 2026-12-04]: Two jumping jacks.
   Four eased hops alternate fixed narrow and wide landings; arms arc outside the head. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  F.define('jumpingjacks', {
    about:'two jumping jacks with broad arm sweeps and soft still landings',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['front','3q'],
    pose(u,o) {
      const q=U.fract(u*4), wide=Math.floor(U.fract(u)*4)%2===0;
      const t=U.seg(q,.16,.9), s=U.smooth(t), k=wide?1-s:s;
      const air=.10*Math.pow(Math.sin(Math.PI*t),2),width=.055+.18*k;
      const p=F.stand({width,toe:0});
      p.root.y=.499-.047*k+air-.022*U.pulse(q,.04,.12);
      p.legL.ik[1]+=air;p.legR.ik[1]+=air;
      // Almost full arm length keeps the elbows soft, not folded. A small shoulder
      // lift puts the hands above the crown; outward elbow poles clear the face.
      const a=.08+(Math.PI+.05-.08)*k,reach=.3036;
      p.shrug=k;
      for(const [s,z] of [['L',-1],['R',1]]) Object.assign(p['arm'+s],{
        ik:[.012,-.03+.012*p.shrug-reach*Math.cos(a),z*(.09+reach*Math.sin(a))],
        elbow:[-Math.cos(a),-Math.sin(a),z*3],hand:'open',
      });
      p.breath=.3+.15*k+.03*U.hash(o.seed||0,5005);p.head.nod=-.06*k;
      return p;
    },
  });
})();
