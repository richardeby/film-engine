/* scenes/musicvideo/moves/flippapers.js [FIGURE move, Codex, 2026-12-04]: Two successive beat-timed page turns, a long read and a gathered return; opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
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
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  // Project the actual plane, including the marks; no screen-facing labels.
  

  const RIGHT=V.norm([-.3,0,1]),UP=V.norm([.8,.6,.24]),N=V.norm(V.cross(RIGHT,UP)),C=[.20,.60,-.015];
  
  F.define('flippapers',{
    about:'turn successive pages on the beat, stop for a long read and gather them',
    beats:4,accent:[.25,.5],hold:[.52,.78],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o,.09),reset=1-ease(u,.86,1);
      p.spine.lean=.08+.025*(U.pulse(u,.25,.13)+U.pulse(u,.5,.13));
      const turns=[Math.PI*ease(u,.02,.25)*reset,Math.PI*ease(u,.27,.5)*reset];
      const page=u<.26?0:1,turn=turns[page],hinge=V.addk(V.add(C,[0,.002*page,0]),UP,.06);
      const axis=V.sub(V.mul(UP,Math.cos(turn)),V.mul(N,Math.sin(turn)));
      const edge=V.addk(V.addk(hinge,axis,-.113),RIGHT,.085);
      const home=V.addk(V.addk(C,UP,-.053),RIGHT,.085);
      const touch=windowAt(u,.02,.05,.15,.23)+windowAt(u,.27,.30,.40,.48);
      let R=V.lerp(home,edge,touch);
      if(u>=.78)R=V.lerp(home,V.add(edge,[0,-.002,0]),ease(u,.78,.86));
      const L=V.addk(V.addk(C,RIGHT,-.098),UP,.056),r=F.solve(p);
      p.head.nod=.32;
      grip(p,r,'L',L);grip(p,r,'R',R,'open');
      p.props=[{piece:"objPaperStack",at:"handR",o:{component:"flippapers-stack",geometry:{"flippapers-stack":{type:'flippapers_stack',at:C,turns}}}}];
      p.meta={grips:{L,R},pageEdge:edge,pageHeld:touch===1||u>=.86,turns};return p;
    }
  });
})();
