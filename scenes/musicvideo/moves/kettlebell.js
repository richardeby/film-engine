/* scenes/musicvideo/moves/kettlebell.js [FIGURE move, Codex, 2026-12-04]: Two beats: hip hinge and backswing, hip snap to chest-height float on two. Straight arms; opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  
  F.define('kettlebell',{about:'hinge with a flat back, then snap the hips and float the bell to the chest',beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],pose(u,o){
    const k=track([[0,1,-.42],[.13,1,-.42],[.32,.32,.55],[.5,0,1.48],[.6,0,1.48],[.8,.55,.3],[1,1,-.42]],u),hinge=k[0],p=F.stand({width:.13,toe:.1,dip:.012+.073*hinge});
    p.root.x=-.15*hinge;p.spine.lean=.98*hinge+.02;p.spine.bend=0;p.head.nod=-.4*hinge;p.head.tilt=.012*(U.hash(o.seed||0,1409)-.5);
    for(const key of ['armL','armR'])Object.assign(p[key],{swing:k[1],spread:-.17,bend:.025,hand:'fist'});
    const r=F.solve(p),center=V.lerp(r.armL.hand,r.armR.hand,.5),axis=V.norm(V.sub(center,V.lerp(r.armL.sh,r.armR.sh,.5)));p.props=[{piece:"objKettlebell", at:"ankleR", o:{component:"kettlebell-bell", geometry:{"kettlebell-bell":{type:'kettlebell_bell',left:'handL',right:'handR',axis}}}}];p.meta={grips:{L:r.armL.hand,R:r.armR.hand},bell:V.addk(center,axis,.092)};return p;
  }});

})();
