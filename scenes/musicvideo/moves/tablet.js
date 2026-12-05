/* scenes/musicvideo/moves/tablet.js [FIGURE move, Codex, 2026-12-04]: Draw, inspect and lift the stylus for the return; opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';

  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const windowAt=(u,a,b,c,d)=>ease(u,a,b)*(1-ease(u,c,d));
  function grip(p,r,side,at,shape='fist') {
    const key='arm'+side,h=[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:shape});
  }
  function body(u,o,lean=.055) {
    const p=F.stand({width:.078,toe:0,dip:.008});
    p.spine.lean=lean;p.head.nod=.24;
    p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,1601));
    return p;
  }
  function bench(top=.55) {
    return [{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'},
      ...[-.215,.175].map(z=>({type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}))];
  }
  const stick=(a,b,r,col)=>({piece:"objStylus",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a,b,r,col}}}});

  // Project the actual plane, including the marks; no screen-facing labels.
  

  const RIGHT=V.norm([-.35,0,1]),UP=V.norm([.78,.62,.273]),NORMAL=V.norm(V.cross(RIGHT,UP)),C=[.23,.65,-.025];
  const pt=(x,y,h=0)=>V.addk(V.addk(V.addk(C,RIGHT,x),UP,y),NORMAL,h);
  
  F.define('tablet',{
    about:'draw a flowing stroke on a glowing tablet and inspect the sketch',
    beats:4,accent:[0,.25,.5,.75],hold:[.70,.76],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o),go=ease(u,.04,.62),ret=ease(u,.79,1),s=go*(1-ret);
      p.head.nod=.40+.04*Math.sin(TAU*u);p.head.tilt=.045*Math.sin(TAU*u);
      const lift=.038*windowAt(u,.62,.69,.9,1),tip=pt(-.078+.156*s,.04*Math.sin(TAU*s),.004+lift);
      const R=V.add(tip,[-.025,.042,.025]),L=pt(-.108,-.025,-.008),r=F.solve(p);
      grip(p,r,'L',L);grip(p,r,'R',R);
      p.props=[{piece:"objTablet",at:"handR",o:{component:"tablet-screen",geometry:{"tablet-screen":{type:'tablet_screen',at:C,progress:go*(1-ease(u,.85,1)),ink:ease(u,.04,.08)*(1-ease(u,.85,1))}}}},
        stick(V.addk(R,V.norm(V.sub(R,tip)),.022),tip,.0045,'#fff2c5')];
      p.meta={grips:{L,R},stylusTip:tip};return p;
    }
  });
})();
