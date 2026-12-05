/* scenes/musicvideo/moves/bowling.js [FIGURE move, Codex, 2026-12-04]: Eight beats: four short approach steps, pushaway and pendulum backswing, planted lunge release on five, recover by steps. opts: seed.
   Fixed 2026-12-04 (Codex): The step travelled with its sole near the floor; ease horizontal departure and arrival within the same step times. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  // Ease horizontal travel after lift-off and finish it before the sole settles.
  const step=t=>{const e=U.smooth(t);return t<.20?e*U.smooth(t/.20):t>.80?1-(1-e)*U.smooth((1-t)/.20):e;};
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  const foot=(u,z,keys)=>{let a=keys[0][1];for(let i=1;i<keys.length;i++){const [end,b,start]=keys[i];if(u<start)return [a,F.ANKLE,z];if(u<end){const t=U.seg(u,start,end);return [U.lerp(a,b,step(t)),F.ANKLE+.06*Math.sin(Math.PI*t)**2,z];}a=b;}return [a,F.ANKLE,z];};
  function body(u,o){const lunge=env(u,.29,.49,.68,.8),advance=env(u,0,.49,.7,1),p=F.stand({toe:0,width:.09,dip:.02+.212*lunge});
    p.root.x=.25*advance;p.spine.lean=.84*lunge;p.head.nod=.13*lunge;p.head.tilt=.012*(U.hash(o.seed||0,1411)-.5);
    p.legR.ik=foot(u,.09,[[0,0],[.12,.09,.01],[.36,.21,.25],[.83,.09,.71],[1,0,.9]]);
    p.legL.ik=foot(u,-.09,[[0,0],[.24,.17,.13],[.49,.37,.37],[.9,.16,.8],[1,0,.91]]);
    // Stay within reach while the feet recover from the finishing stance.
    for(const [key,z] of [['legL',-.05],['legR',.05]]){const a=p[key].ik,d2=(a[0]-p.root.x)**2+(a[2]-z)**2;p.root.y=Math.min(p.root.y,a[1]+Math.sqrt(Math.max(.01,.455**2-d2)));}
    const k=track([[0,.65,1.6],[.12,1.05,.25],[.24,-.15,.1],[.35,-1.05,.06],[.40,-.9,.05],[.5,.12,.03],[.62,1.5,.3],[.68,1.5,.3],[.85,.65,.7],[1,.65,1.6]],u);
    Object.assign(p.armR,{swing:k[0],bend:k[1],spread:.25,hand:'open'});
    Object.assign(p.armL,{swing:.45*(1-lunge),spread:.18+.65*lunge,bend:.8*(1-lunge)+.2,hand:'open'});return p;}
  const release=V.add(F.solve(body(.5,{})).armR.hand,[0,-.058,0]);
  F.define('bowling',{about:'approach, swing back and release low from a planted finishing lunge',beats:8,accent:[.5],hold:[.62,.68],travel:0,views:['side','back-3q'],pose(u,o){
    const p=body(u,o),r=F.solve(p);let ball=V.add(r.armR.hand,[0,-.058,0]),rad=.064;
    if(u>=.5&&u<.76){const t=(u-.5)/.26;ball=V.add(release,[2.5*t,(.064-release[1])*s(u,.5,.55),0]);rad*=1-s(u,.72,.76);}
    else if(u>=.76){ball=V.lerp(V.add(release,[2.5,.064-release[1],0]),ball,s(u,.76,.9));rad*=s(u,.92,1);}
    const support=1-env(u,.025,.11,.89,.98);if(support>0){const at=V.add(r.armR.hand,[0,-.038,-.055]);grip(p,r,'L',at);p.armL.w=support;}
    p.props=[{piece:"objBall",at:"handR",o:{component:"body",geometry:{"body":{type:'ball',at:ball,r:Math.max(.000001,rad),col:'#bd4dd6',hi:'#ec96e8'}}}}];p.meta={ball,grips:{R:r.armR.hand},release:.5};return p;
  }});

})();
