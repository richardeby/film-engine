/* scenes/musicvideo/moves/roundhouse.js [FIGURE move, Codex, 2026-12-04]: Four beats: rear-leg chamber, hip turnover and head-height shin snap on three, rechamber and land. Ball pivot fixed. opts: seed.
   Fixed 2026-12-04 (Codex): The chamber target travelled while the sole was near the floor; add eased initial and final clearance. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  F.define('roundhouse',{about:'chamber the rear leg, turn the hip over, snap high and rechamber',beats:4,accent:[.5],hold:[.51,.55],travel:0,views:['front','3q'],pose(u,o){
    const shift=env(u,.04,.18,.78,.94),lift=env(u,.14,.29,.76,.91),turn=env(u,.25,.48,.58,.8),snap=env(u,.39,.5,.56,.69),yaw=-1.3*turn,pitch=.4*lift,p=F.stand({width:.1,stagger:-.06,toe:0,dip:.022});
    const pivot=[.06+F.BONES.ball,-.1],hip=V.rotY([0,0,-F.BONES.hipW],yaw);
    p.root.x=(pivot[0]-hip[0])*shift;p.root.z=(pivot[1]-hip[2])*shift;p.root.yaw=yaw;p.root.y-=.035*env(u,.05,.17,.25,.35);
    p.spine.lean=-.24*snap;p.spine.side=-.08*turn;p.head.turn=.8*turn;p.head.tilt=.01*(U.hash(o.seed||0,1408)-.5);
    p.legL.foot=pitch;p.legL.yaw=yaw;p.legL.ik=F.footAt(pivot[0],pivot[1],pitch,'ball',yaw);
    const r=F.solve(p),chamber=V.add(r.legR.hip,[.24,-.03,.1]),kick=V.add(r.legR.hip,[.23,.355,-.09]),target=V.lerp(chamber,kick,snap);
    p.legR.ik=V.lerp([-.06,F.ANKLE,.1],target,lift);p.legR.ik[1]+=.004*U.smooth(U.seg(lift,0,.02))*(1-U.smooth(U.seg(lift,.02,.08)));p.legR.foot=.3*lift;p.legR.yaw=yaw;p.legR.knee=[1,.5,.2];
    for(const [key,sign] of [['armL',-1],['armR',1]])Object.assign(p[key],{ik:[.105,.015,sign*.135],elbow:[-.4,-1,sign*.6],hand:'fist'});
    p.meta={supportBall:[pivot[0],0,pivot[1]],kickHeight:kick[1]};return p;
  }});

})();
