/* scenes/musicvideo/moves/heavybag.js [FIGURE move, Codex, 2026-12-04]: Four beats: jab on one and two, cross on three, guard on four. Independent damped pendulum response. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  const centers=[0,.25,.5];
  
  F.define('heavybag',{about:'jab, jab, cross on the beats and recover behind a compact guard',beats:4,accent:centers,hold:null,travel:0,views:['side','3q'],pose(u,o){
    const jab=U.pulse(u,0,.1)+U.pulse(u,.25,.1),cross=U.pulse(u,.5,.12),p=F.stand({width:.085,stagger:-.08,toe:0,dip:.025});
    p.root.x=.015+.018*cross;p.hips.yaw=-.13*cross;p.spine.twist=-.25*cross;p.spine.lean=.09+.055*cross;p.head.nod=.08;p.head.tilt=.015*(U.hash(o.seed||0,1407)-.5);
    const r=F.solve(p),L=V.lerp(V.add(r.neck,[.12,.015,-.12]),[.33,.74,-.1],jab),R=V.lerp(V.add(r.neck,[.1,.01,.13]),[.3441,.72,-.04],cross);
    grip(p,r,'L',L,[-.4,-1,-.4]);grip(p,r,'R',R,[-.4,-1,.5]);
    let swing=0;for(const c of centers){const t=U.fract(u-c);if(t<.235)swing+=(c===.5?.13:.08)*Math.sin(Math.PI*t/.235)**2;}
    const anchor=[.465,1.32,-.1],top=V.add(anchor,[Math.sin(swing)*.34,-Math.cos(swing)*.34,0]),bottom=V.add(anchor,[Math.sin(swing)*.83,-Math.cos(swing)*.83,0]);
    p.props=[{piece:"objPunchingBag",at:"ankleR",o:{component:"heavybag-bag",geometry:{"heavybag-bag":{type:'heavybag_bag',anchor,top,bottom}}}}];p.meta={grips:{L,R},bagTop:top,bagBottom:bottom,strikes:centers};return p;
  }});

})();
