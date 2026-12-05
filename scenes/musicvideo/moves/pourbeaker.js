/* scenes/musicvideo/moves/pourbeaker.js [FIGURE move, Codex, 2026-12-04]: Tilt a gripped beaker into a flask; continuous liquid transfer with a visible refill and drain. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  
  
  F.define('pourbeaker',{
    about:'tilt a beaker carefully, pour into a flask, and set it upright',
    beats:4,accent:[.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const tilt=U.smooth(U.seg(u,.08,.25))*(1-U.smooth(U.seg(u,.58,.75)));
      const poured=U.smooth(U.seg(u,.25,.58)),reset=U.smooth(U.seg(u,.82,.98));
      const amount=poured*(1-reset),flow=U.smooth(U.seg(u,.25,.29))*(1-U.smooth(U.seg(u,.54,.58)));
      const p=F.stand({dip:.008,width:.08,toe:0});p.spine.lean=.07+.025*tilt;p.head.nod=.25;
      p.breath=.43+.025*Math.sin(TAU*u+U.hash(o.seed||0,708));
      const R=[.20,.685+.060*tilt,.14],L=[.26,.575,-.05],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armL.hand='open';p.armL.fingers=[1,0,0];
      const up=[Math.sin(1.1*tilt),Math.cos(1.1*tilt),0],right=[up[1],-up[0],0];
      const c=V.addk(V.addk(R,right,.034),up,.015),spout=V.addk(V.addk(c,up,.05),right,.035);
      const flask=[.33,.59,.11],inlet=V.add(flask,[0,.063,0]);
      p.props=[
        {piece:"objWorkbench",at:[0,0,0],o:{component:"top",geometry:{["top"]:{type:'box',at:[.34,.265,0],size:[.29,.53,.36],col:'#586bb5',top:'#95b8dc'}}}},
        {piece:"objBeaker",at:"handR",o:{component:"body",geometry:{["body"]:{type:'labGlass',at:c,up,level:.72-.56*amount,col:'#bd69e1'}}}},
        {piece:"objFlask",at:"handR",o:{component:"body",geometry:{["body"]:{type:'labGlass',at:flask,flask:true,level:.14+.52*amount,col:'#bd69e1'}}}},
        {piece:"objLiquidStream",at:"handR",o:{component:"labStream",geometry:{["labStream"]:{type:'labStream',a:spout,b:inlet,flow}}}},
        // A fixed refill spout is reached at the upright home position. The return
        // half-beat visibly refills the beaker while the flask drains to the bench.
        {piece:"objRefillSpout",at:"handL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[.46,.535,.14],b:[.46,.79,.14],r:.006,col:'#8ac8d7'}}}},
        {piece:"objRefillSpout",at:"handR",o:{component:"support",geometry:{["support"]:{type:'stick',a:[.46,.79,.14],b:[.234,.79,.14],r:.006,col:'#8ac8d7'}}}},
        {piece:"objLiquidStream",at:"handR",o:{component:"labStream",geometry:{["labStream"]:{type:'labStream',a:[.234,.79,.14],b:[.234,.75,.14],flow:Math.sin(Math.PI*reset)**2}}}},
        // Narrow drain under the flask.
        {piece:"objDrain",at:"handL",o:{component:"support",geometry:{["support"]:{type:'stick',a:[.33,.535,.11],b:[.33,.485,.11],r:.006,col:'#8ac8d7'}}}},
        {piece:"objGlow",at:"handR",o:{component:"glow",geometry:{["glow"]:{type:'glow',at:inlet,r:.02,a:.12*flow,col:'#eecbff'}}}}
      ];
      p.meta={grips:{R,L},spout,inlet,liquid:[.72-.56*amount,.14+.52*amount],flow};return p;
    }
  });

})();
