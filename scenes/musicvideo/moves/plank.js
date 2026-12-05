/* scenes/musicvideo/moves/plank.js [FIGURE move, Codex, 2026-12-04]: Forearm plank.
   Fixed toes, square hips, forearms down; alternate brief shoulder touches every two beats. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v, A=1.412, TOE=F.footAt(-.43,0,1.1,'ball');
  F.define('plank', {
    about:'hold a forearm plank and alternate small shoulder taps with square hips',
    beats:4,accent:[0,.5],hold:[0,1],travel:0,views:['side','3q'],
    pose(u,o) {
      const p=F.stand({toe:0});
      p.root.x=TOE[0]+.469*Math.sin(A);p.root.y=TOE[1]+.469*Math.cos(A);
      p.spine.lean=A;p.head.nod=-.12;
      p.breath=.15+.07*Math.sin(U.TAU*u*2+U.TAU*U.hash(o.seed||0,5004));
      for(const [s,z] of [['L',-1],['R',1]]) Object.assign(p['leg'+s],{
        ik:[TOE[0],TOE[1],z*.08],foot:1.1,knee:[Math.cos(A),-Math.sin(A),0],
      });
      const R=F.solve(p);
      for(const [s,z,c] of [['L',-1,0],['R',1,.5]]) {
        const tap=U.pulse(u,c,.11),sh=R['arm'+s].sh;
        const rest=[.44,.030,z*.09],touch=[sh[0]-.015,sh[1]-.035,-z*.07];
        const wrist=V.lerp(rest,touch,tap);wrist[1]=U.lerp(rest[1],touch[1],tap*tap);
        Object.assign(p['arm'+s],{ik:wrist,from:'floor',elbow:[-.6,-1,z*.12],hand:'open',fingers:[1,0,0]});
      }
      return p;
    },
  });
})();
