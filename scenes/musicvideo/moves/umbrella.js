/* scenes/musicvideo/moves/umbrella.js [FIGURE move, Codex, 2026-12-04]: Two short travelling steps under a bobbing dome; seamless falling rain. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  // A short stride: fixed flat contacts, then eased translation under a squared-sine lift.
  function walk(v,S){
    const p=F.stand({toe:0});p.root.x=2*S*v;p.root.y=.486-.007*Math.cos(2*TAU*v);
    p.root.z=.009*Math.sin(TAU*v);
    for(const [key,sg,offset] of [['legR',1,0],['legL',-1,.5]]){
      const t=U.fract(v-offset),cycle=Math.floor(v-offset),x=.5*S+2*S*(cycle+offset);
      const w=U.seg(t,.62,1),e=U.smooth(w);
      p[key].ik=[x+2*S*e,F.ANKLE+.055*Math.pow(Math.sin(Math.PI*w),2),sg*.075];
      p[key].foot=0;
    }
    p.spine.lean=.045;p.spine.twist=.025*Math.cos(TAU*v);return p;
  }

  
  
  F.define('umbrella',{about:'walk under a bright umbrella with little steps and falling rain',
    beats:2,accent:[0,.5],hold:null,travel:.36,views:['side','3q'],
    pose(u,o){
      const p=walk(u,.18);p.head.nod=.03;p.breath=.35+.04*Math.sin(TAU*u+U.hash(o.seed||0,1505));
      p.armL.swing=.24*Math.cos(TAU*u);p.armL.bend=.22;p.armL.hand='open';
      const r=F.solve(p),R=V.add(r.neck,[.11,-.055,.19]);grip(p,r,'R',R);
      const top=V.add(R,[0,.39,0]);
      p.props=[{piece:"objUmbrella",at:"handR",o:{component:"support",geometry:{["support"]:{type:'stick',a:V.add(R,[0,-.07,0]),b:V.add(top,[0,.14,0]),r:.007,col:'#80c8dd'}}}},
        {piece:"objUmbrella",at:[0,0,0],o:{component:"umbrella-canopy",geometry:{["umbrella-canopy"]:{type:'umbrella_canopy',at:top}}}}];
      for(let i=0;i<7;i++){
        const t=U.fract(u*2+i/7),sg=i%2?1:-1;
        p.props.push({piece:"objRain",at:[0,0,0],o:{component:"umbrella-rain",geometry:{["umbrella-rain"]:{type:'umbrella_rain',at:[p.root.x+sg*(.39+.035*(i%3)),1.35-1.15*t,sg*.28],alpha:Math.pow(Math.sin(Math.PI*t),2)*.65}}}});
      }
      p.meta={grips:{R},canopy:top};return p;
    }});

})();
