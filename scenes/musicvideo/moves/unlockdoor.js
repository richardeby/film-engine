/* scenes/musicvideo/moves/unlockdoor.js [FIGURE move, Codex, 2026-12-04]: Aim and insert a key, turn on beat two, push the far-side door then return. Four beats. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  F.define('unlockdoor',{about:'aim the keys, turn the lock on the beat and push the door open',
    beats:4,accent:[.25,.5],hold:[.53,.64],travel:0,views:['side','3q'],
    pose(u,o){
      const reach=env(u,.02,.18,.67,.91),turn=env(u,.18,.25,.36,.44),open=env(u,.37,.50,.66,.90),p=F.stand({dip:.028,toe:0});
      p.root.x=.025+.070*open;p.spine.lean=.07*reach;p.head.nod=.15*reach;p.head.turn=-.20*reach;
      p.breath=.36+.035*Math.sin(TAU*u+U.hash(o.seed||0,1510));p.armL.bend=.15;p.armL.hand='open';
      const hinge=[.30,.56,-.42],angle=-.28*open;
      const lock=V.add(hinge,V.rotY([-.025,.12,.335],angle));
      const r=F.solve(p),R=V.lerp(V.add(r.armR.sh,[.035,-.29,.025]),V.addk(lock,V.rotY([1,0,0],angle),-.046),reach);
      grip(p,r,'R',R,[-.65,-.9,.6]);
      // The key remains inserted while the hand pushes; the leaf swings away from the actor.
      const center=V.add(hinge,V.rotY([0,0,.185],angle));
      p.props=[{type:'box',at:center,size:[.025,1.12,.37],yaw:angle,col:'#539d9c',top:'#8bd5c2'},
        {type:'plate',at:lock,axis:V.rotY([1,0,0],angle),r:.023,th:.009,col:'#e7b45d'},
        {piece:'objKeys',at:'handR',o:{component:'unlockdoor-keys',geometry:{'unlockdoor-keys':{type:'unlockdoor_keys',at:'handR',angle:turn*1.25,axis:V.rotY([1,0,0],angle),right:V.rotY([0,0,1],angle)}}}}];
      p.meta={grips:{R},lock,doorAngle:angle};return p;
    }});

})();
