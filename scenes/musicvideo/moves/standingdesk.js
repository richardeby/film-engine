/* scenes/musicvideo/moves/standingdesk.js [FIGURE move, Codex, 2026-12-04]: Eight alternating typing taps, phone glance and planted weight shift; opts: seed. 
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
    return [{piece:"objDesk",at:"handL",o:{component:"top",geometry:{"top":{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:"objDesk",at:[0,0,0],o:{component:z<0?'leg-left':'leg-right',geometry:{[z<0?'leg-left':'leg-right']:{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({piece:"objComputer",at:"handL",o:{component:"stand",geometry:{"stand":{type:'stick',a,b,r,col}}}});

  // Project the actual plane, including the marks; no screen-facing labels.
  

  
  F.define('standingdesk',{
    about:'type eighth notes, glance at the phone and shift weight at a tall desk',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const look=windowAt(u,.54,.64,.77,.89),p=body(u,o,.055);
      p.root.z=.012*Math.sin(TAU*u);p.spine.side=.015*Math.sin(TAU*u);
      p.head.nod=.09+.29*look;p.head.turn=-.20+.56*look;
      const r=F.solve(p),L=[.23,.656+.009*(1-U.dip(u,8)),-.065],
        R=[.23,.656+.009*(1-U.dip(u+1/16,8)),.085];
      grip(p,r,'L',L,'open');grip(p,r,'R',R,'open');
      p.armL.fingers=[1,-.25,0];p.armR.fingers=[1,-.25,0];
      p.props=[...bench(.625),
        {piece:"objKeyboard",at:"handL",o:{component:"base",geometry:{"base":{type:'box',at:[.25,.637,.01],size:[.13,.022,.25],col:'#515887',top:'#afb8e9'}}}},
        {piece:"objComputer",at:"handL",o:{component:"base",geometry:{"base":{type:'box',at:[.355,.66,-.17],size:[.09,.025,.12],col:'#4a517a'}}}},
        stick([.38,.66,-.18],[.38,.80,-.18],.012,'#6653af'),
        {piece:"objComputer",at:"handL",o:{component:"neck",geometry:{"neck":{type:'standingdesk_monitor',at:[.38,.855,-.18]}}}},
        {piece:"objMouse",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.30,.637,.17],size:[.10,.014,.055],col:'#7357b7',top:'#86e5d9'}}}}];
      for(let x=0;x<3;x++)for(let z=0;z<7;z++)p.props.push({piece:"objKeyboard",at:["handL","handL","handL","handL","handR","handR","handR","handL","handL","handL","handL","handR","handR","handR","handL","handL","handL","handL","handR","handR","handR"][x*7+z],o:{component:"base",geometry:{"base":{type:'box',at:[.21+x*.032,.65,-.09+z*.032],size:[.023,.003,.022],col:'#556dac'}}}});
      p.meta={grips:{L,R},keyboardTop:.65};return p;
    }
  });
})();
