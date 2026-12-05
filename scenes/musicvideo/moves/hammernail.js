/* scenes/musicvideo/moves/hammernail.js [FIGURE move, Codex, 2026-12-04]: Three light taps and a stronger fourth strike; a split claw and a left-hand nail grip. */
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

  // Separate handle, head and claw sort independently around the working hand.
  
  F.define('hammernail',{
    about:'three light taps then a firm hammer strike, eyes on the nail',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const v=U.fract(4*u),strong=U.pulse(u,.75,.24);
      // At every integer beat the face meets the nail; the fourth lift is larger.
      const lift=Math.pow(Math.sin(Math.PI*v),2),rise=(.035+.075*U.pulse(u,.625,.125))*lift;
      const p=F.stand({dip:.009+.005*U.dip(u,4),width:.08,toe:0});
      p.spine.lean=.10+.025*strong*U.dip(u,4);p.head.nod=.29;
      p.breath=.44+.03*Math.sin(TAU*u+U.hash(o.seed||0,701));
      const R=[.14,.643+rise,-.04],L=[.265,.553,-.04],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      const axis=[Math.cos(.8*lift),Math.sin(.8*lift),0],head=V.addk(R,axis,.125);
      const down=[0,-1,0],n=[.265,.605,-.04];
      p.props=[
        {piece:"objWorkbench",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.34,.26,0],size:[.28,.52,.34],col:'#416aaf',top:'#77b6c9'}}}},
        {piece:"objNail",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:[n[0],.52,n[2]],b:n,r:.004,col:'#d3deed'}}}},
        {piece:"objHammer",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.addk(R,axis,-.025),b:head,r:.012,col:'#ed9250'}}}},
        {piece:"objHammer",at:"handL",o:{component:"head",geometry:{"head":{type:'block',at:head,axis:down,len:.054,r:.011,col:'#9aacc3',face:'#e9eff4'}}}},
        {piece:"objHammer",at:"handL",o:{component:"claw",geometry:{"claw":{type:'nailClaw',at:head,axis:V.mul(down,-1),back:V.mul(axis,-1)}}}}
      ];
      p.meta={grips:{R,L},strike:V.addk(head,down,.038),nailTop:n};return p;
    }
  });

})();
