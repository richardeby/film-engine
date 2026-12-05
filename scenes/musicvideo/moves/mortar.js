/* scenes/musicvideo/moves/mortar.js [FIGURE move, Codex, 2026-12-04]: Two circular grinds with downbeat presses; opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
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
    return [{piece:"objWorkbench", at:"handL", o:{component:"top", geometry:{"top":{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:"objWorkbench", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  
  F.define('mortar',{
    about:'steady the mortar and grind circles with a firm press on each beat',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const press=U.dip(u,2),a=TAU*2*u,p=body(u,o,.065+.035*press);
      p.head.nod=.31;p.root.y-=.004*press;p.spine.twist=.025*Math.sin(a);
      const C=[.26,.601,-.025],tip=[.26+.031*Math.cos(a),.584+.008*(1-press),-.025+.026*Math.sin(a)];
      const R=V.add(tip,[-.032,.105,.018]),L=V.add(C,[-.012,-.006,-.071]),r=F.solve(p);
      grip(p,r,'L',L);grip(p,r,'R',R);
      p.props=[...bench(.55),{piece:"objMortar", at:"handL", o:{component:"mortar-bowl", geometry:{"mortar-bowl":{type:'mortar_bowl',at:C}}}},{piece:"objPestle", at:"handL", o:{component:"support", geometry:{"support":stick(tip,V.addk(R,V.norm(V.sub(R,tip)),.025),.014,'#ffc774')}}}];
      p.meta={grips:{L,R},pestleTip:tip,bowl:C};return p;
    }
  });
})();
