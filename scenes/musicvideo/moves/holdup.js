/* scenes/musicvideo/moves/holdup.js [FIGURE move, Codex, 2026-12-04]: Raise a small bright box on beat one, display it proudly, hold, and lower; opts.t sustains breathing. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  F.define('holdup',{
    about:'raise a bright object proudly, show it with the free hand, then lower',
    beats:4,accent:[0],hold:[.05,.45],travel:0,views:['3q','front'],
    pose(u,o){
      const k=u<.45?1:u<.70?1-U.smooth(U.seg(u,.45,.70)):U.smooth(U.seg(u,.82,1));
      const life=Math.sin(TAU*(o.t===undefined?u:o.t*.5)),p=F.stand({dip:.009,width:.08,toe:0});
      p.spine.lean=-.025*k;p.spine.twist=.045*k;p.head.nod=-.10*k;p.head.turn=.13*k;
      p.breath=.43+.17*k+.02*life+.015*U.hash(o.seed||0,711);
      const r=F.solve(p),R=V.lerp([.10,.59,.28],[.06,.98,.28],k);
      const L=V.lerp([.10,.56,-.15],[.20,.70,-.18],k);
      grip(p,r,'R',R,[-.5,-.5,1]);grip(p,r,'L',L);
      p.armL.hand='open';p.armL.fingers=[-.2,.7,.8];
      const at=V.add(R,[0,.038,0]);
      p.props=[{piece:"objBox", at:"handR", o:{component:"body", geometry:{"body":{type:'box',at,size:[.085,.075,.085],col:'#e39b43',top:'#ffdb7a',yaw:.18}}}}];
      p.meta={grips:{R},object:at};return p;
    }
  });

})();
