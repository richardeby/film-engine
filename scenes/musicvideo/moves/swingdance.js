/* scenes/musicvideo/moves/swingdance.js [FIGURE move, Codex, 2026-12-04]: Six-beat
   solo swing: triple left, triple right, rock back/recover. opts: seed (arm swing). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const L=[[0,[0,F.ANKLE,-.12]],[1/6,[0,F.ANKLE,-.14]],[5/12,[0,F.ANKLE,-.035]],[2/3,[-.12,F.ANKLE,-.075]]];
  const R=[[1/12,[0,F.ANKLE,.035]],[1/3,[0,F.ANKLE,.12]],[.5,[0,F.ANKLE,.14]],[5/6,[.015,F.ANKLE,.075]]];
  function foot(u,keys){
    for(let i=0;i<keys.length;i++){
      const age=U.fract(u-keys[i][0]),next=keys[(i+1)%keys.length],span=U.fract(next[0]-keys[i][0]);
      if(age<span){const w=U.seg(age,span-.068,span),p=V.lerp(keys[i][1],next[1],U.smooth(U.seg(w,.2,.8)));
        p[1]+=.055*Math.sin(Math.PI*w)**2;return p;}
    }
    return keys[0][1].slice();
  }
  F.define('swingdance',{
    about:'triple left, triple right, rock back and recover with free swinging arms',
    beats:6,accent:[0,1/6,1/3,.5,2/3,5/6],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3811),p=F.stand({toe:0,dip:.035+.019*U.dip(u,6)});
      p.legL.ik=foot(u,L);p.legR.ik=foot(u,R);
      p.root.x=(p.legL.ik[0]+p.legR.ik[0])*.5;p.root.z=(p.legL.ik[2]+p.legR.ik[2])*.5;
      const swing=Math.sin(U.TAU*2*u);p.spine.lean=.12;p.spine.twist=.14*swing;p.head.nod=.08+.10*U.dip(u,6);
      for(const [side,sign] of [['R',1],['L',-1]])Object.assign(p['arm'+side],{
        swing:-.18+sign*.65*a*swing,spread:.26,bend:.42+.16*U.dip(u,6),hand:'open'});
      p.breath=.5;return p;
    }
  });
})();
