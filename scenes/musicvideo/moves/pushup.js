/* scenes/musicvideo/moves/pushup.js [FIGURE move, Codex, 2026-12-04]: Strict push-up.
   The straight trunk and legs rotate together above fixed toe and palm contacts. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,d:0},{u:.28,d:1},{u:.5,d:0},{u:1,d:0}].map(k=>({...k,stop:true}));
  const TOE=F.footAt(-.43,0,1.1,'ball');
  F.define('pushup', {
    about:'lower a straight body between planted hands and press up on the beat',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o) {
      const d=U.track(K,u,'d'), a=1.19+.30*d, p=F.stand({toe:0});
      p.root.x=TOE[0]+.469*Math.sin(a); p.root.y=TOE[1]+.469*Math.cos(a);
      p.spine.lean=a; p.head.nod=-.18; p.breath=.12+.03*U.hash(o.seed||0,5002);
      for(const [s,z] of [['L',-1],['R',1]]) {
        Object.assign(p['leg'+s],{ik:[TOE[0],TOE[1],z*.065],foot:1.1,knee:[Math.cos(a),-Math.sin(a),0]});
        Object.assign(p['arm'+s],{ik:[.27,.05,z*.145],from:'floor',elbow:[-1,0,z],hand:'open',fingers:[1,0,0]});
      }
      return p;
    },
  });
})();
