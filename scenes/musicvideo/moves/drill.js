/* scenes/musicvideo/moves/drill.js [FIGURE move, Codex, 2026-12-04]: A rigid two-hand drill pulses into a wall on the far side; spinning chuck and fading dust. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  const d=V.norm([.45,0,-.893]),wall=V.addk([.36,.52,-.20],d,.0125),tip=[.36,.73,-.20];
  F.define('drill',{
    about:'brace a drill with both hands and press into the far wall on each beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const press=U.dip(u,4),p=F.stand({dip:.012+.004*press,width:.085,toe:0});
      p.root.x=.008*press;p.spine.lean=.065+.05*press;p.spine.twist=-.12;
      p.head.turn=-.20;p.head.nod=.12;p.breath=.45+.02*U.hash(o.seed||0,703);
      const nose=V.addk(tip,d,-.008*(1-press)),c=V.addk(nose,d,-.155);
      const R=V.add(c,[-.012,-.065,.018]),L=V.addk(c,d,.04);L[1]-=.022;L[2]-=.015;
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[
        // Short wall segment wholly on the far side, not a screen in front of the actor.
        {piece:"objWall",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:wall,size:[.30,1.04,.025],yaw:Math.atan2(d[0],-d[2]),col:'#9f87c7',top:'#cfb6e7',depth:.06}}}},
        {piece:"objDrill",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:R,b:c,r:.022,col:'#198f96'}}}},
        {piece:"objDrill",at:"handR",o:{component:"battery",geometry:{"battery":{type:'box',at:V.add(R,[0,-.037,0]),size:[.065,.026,.06],col:'#3f6079'}}}},
        {piece:"objDrill",at:"handL",o:{component:"body",geometry:{"body":{type:'workDrillBody',at:c,axis:d,spin:TAU*32*u}}}},
        {piece:"objDrill",at:"handL",o:{component:"bit",geometry:{"bit":{type:'stick',a:V.addk(c,d,.09),b:nose,r:.005,col:'#c8e4ef'}}}},
        {piece:"objGlow",at:"handL",o:{component:"glow",geometry:{"glow":{type:'glow',at:nose,r:.025+.015*(1-press),a:.25*press,col:'#efd7aa'}}}}
      ];
      for(let j=0;j<3;j++){
        const t=U.fract(4*u+j/3),at=V.add(tip,[-.025*t,-.055*t,.014*(j-1)]);
        p.props.push({piece:"objGlow",at:"handL",o:{component:"glow",geometry:{"glow":{type:'glow',at,r:.006+.01*t,a:.15*Math.sin(Math.PI*t)**2,col:'#f1d5a9'}}}});
      }
      p.meta={grips:{R,L},bitTip:nose};return p;
    }
  });

})();
