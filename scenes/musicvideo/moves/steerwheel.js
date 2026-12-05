/* scenes/musicvideo/moves/steerwheel.js [FIGURE move, Codex, 2026-12-04]: Eight beats seated: small steering, shoulder glance, hand-over-hand turn on five. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const K=[{u:0,a:0},{u:.125,a:.2},{u:.25,a:-.22},{u:.34,a:0},{u:.5,a:2.35},{u:.58,a:2.35},{u:.72,a:.45},{u:.86,a:0},{u:1,a:0}].map(k=>({...k,stop:true}));
  const centre=[.075,.54,0],radius=.106;
  function rim(a){return [centre[0]-.02*Math.sin(a),centre[1]+radius*Math.sin(a),radius*Math.cos(a)];}
  
  F.define('steerwheel',{
    about:'steer seated, check over a shoulder and turn hand over hand on five',
    beats:8,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,width:.075});p.root.x=-.17;p.root.y=.32;p.spine.lean=.06;
      p.head.turn=-.8*U.pulse(u,.25,.125);p.head.nod=.035;p.breath=.35+.025*U.hash(o.seed||0,3903);
      const angle=U.track(K,u,'a');
      const regrip=ease(u,.34,.5),returnGrip=ease(u,.58,.86);
      const R=rim(angle),L=rim(U.lerp(U.lerp(Math.PI+angle,.55,regrip),Math.PI,returnGrip));
      const release=.048*U.bump(u,.42,.08)+.048*U.bump(u,.72,.14);
      // Lift the left hand toward the driver, cross above the right, and regrip.
      L[0]-=release;
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:"objSeat",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.22,.125,0],size:[.23,.25,.30],col:'#525fac',top:'#8195df',depth:.08}}}},
        {piece:"objSteeringWheel",at:"handR",o:{component:"column",geometry:{"column":{type:'stick',a:[.22,.32,0],b:centre,r:.022,col:'#548fac'}}}},
        {piece:"objSteeringWheel",at:"handR",o:{component:"wheel",geometry:{"wheel":{type:'steerwheel_wheel',at:centre,angle}}}}];
      p.meta={grips:release<.001?{R,L}:{R},regrip:release>=.001,wheel:centre};return p;
    }
  });

})();
