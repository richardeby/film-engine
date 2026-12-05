/* scenes/musicvideo/moves/waltzbox.js [FIGURE move, Codex, 2026-12-04]: Six-beat
   closed waltz box: forward-side-close, back-side-close. opts: seed (frame breath). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const L=[[0,[.16,F.ANKLE,-.075]],[1/3,[.16,F.ANKLE,-.035]],[2/3,[0,F.ANKLE,-.075]]];
  const R=[[1/6,[.16,F.ANKLE,.115]],[.5,[0,F.ANKLE,.115]],[5/6,[0,F.ANKLE,.075]]];
  function foot(u,keys){
    for(let i=0;i<keys.length;i++){
      const age=U.fract(u-keys[i][0]),next=keys[(i+1)%keys.length],span=U.fract(next[0]-keys[i][0]);
      if(age<span){const w=U.seg(age,span-.12,span),p=V.lerp(keys[i][1],next[1],U.smooth(U.seg(w,.2,.8)));
        p[1]+=.045*Math.sin(Math.PI*w)**2;return p;}
    }
    return keys[0][1].slice();
  }
  F.define('waltzbox',{
    about:'forward side close, back side close, with a lifted partner frame',
    beats:6,accent:[0,1/6,1/3,.5,2/3,5/6],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3812),rise=(1-Math.cos(U.TAU*2*u))/2;
      const p=F.stand({toe:0,dip:.035-.018*rise});p.legL.ik=foot(u,L);p.legR.ik=foot(u,R);
      p.root.x=(p.legL.ik[0]+p.legR.ik[0])*.5;p.root.z=(p.legL.ik[2]+p.legR.ik[2])*.5;
      p.spine.side=.035*Math.sin(U.TAU*u);p.spine.lean=-.025;p.head.turn=-.18;p.head.nod=-.06;
      Object.assign(p.armL,{ik:[.12,.035,-.32],elbow:[-.3,-.8,-1],hand:'open',fingers:[0,1,0]});
      Object.assign(p.armR,{ik:[.21,-.05,.18],elbow:[-.4,-.8,1],hand:'open',fingers:[0,.3,-1]});
      p.breath=.45+.09*a*rise;return p;
    }
  });
})();
