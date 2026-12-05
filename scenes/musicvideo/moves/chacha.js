/* scenes/musicvideo/moves/chacha.js [FIGURE move, Codex, 2026-12-04]: Four-beat rock
   forward/back, then cha-cha-cha on 3, 3-and, 4. opts: seed (hip sway size). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const L=[[0,[.14,F.ANKLE,-.075]],[.5,[0,F.ANKLE,-.13]],[.75,[0,F.ANKLE,-.075]]];
  const R=[[.25,[-.07,F.ANKLE,.075]],[.625,[0,F.ANKLE,.04]]];
  function foot(u,keys){
    for(let i=0;i<keys.length;i++){
      const end=keys[i][0],age=U.fract(u-end),next=keys[(i+1)%keys.length],span=U.fract(next[0]-end)||1;
      if(age<span){const w=U.seg(age,span-.10,span),p=V.lerp(keys[i][1],next[1],U.smooth(U.seg(w,.20,.80)));
        p[1]+=.055*Math.sin(Math.PI*w)**2;return p;}
    }
    return keys[0][1].slice();
  }
  F.define('chacha',{
    about:'forward and back rock into a planted cha cha cha with loose hip sway',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3804),p=F.stand({toe:0,dip:.028+.008*U.dip(u,4)});
      p.legL.ik=foot(u,L);p.legR.ik=foot(u,R);
      p.root.x=(p.legL.ik[0]+p.legR.ik[0])*.5;p.root.z=(p.legL.ik[2]+p.legR.ik[2])*.5;
      const sway=Math.sin(U.TAU*2*u);p.hips.roll=.075*a*sway;p.spine.side=-.10*sway;
      p.hips.yaw=.09*sway;p.spine.twist=-.13*sway;p.head.nod=.025;p.breath=.45;
      for(const [side,sign] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{
        swing:.10+sign*.16*sway,spread:.68,bend:.5,hand:'open'});
      return p;
    }
  });
})();
