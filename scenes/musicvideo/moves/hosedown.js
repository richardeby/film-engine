/* scenes/musicvideo/moves/hosedown.js [FIGURE move, Codex, 2026-12-04]: Four beats of a controlled two-handed wand sweep, hose trailing outside the stance and a ground spray fan. opts: seed (small breathing variation). 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({type:'stick',a,b,r,col,...extra});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  
  F.define('hosedown',{
    about:'brace the pressure wand and sweep a bright fan over the ground ahead',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.105,stagger:.04,toe:0,dip:.018}),z=.09*Math.sin(TAU*u);
      p.spine.lean=.07;p.spine.twist=.055*Math.sin(TAU*u);p.head.nod=.23;life(p,u,o);
      const R=[.17,.65,.07+z*.45],L=[.245,.59,.02+z*.65],tip=[.49,.38,-.09+z],hit=[.76,.018,-.18+z*1.5];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:"objHose", at:"handR", o:{component:"support", geometry:{"support":bar(V.add(R,[-.035,.035,.025]),R,.021,'#dd8a28')}}},{piece:"objHose", at:"handR", o:{component:"support", geometry:{"support":bar(R,L,.013,'#304b60')}}},{piece:"objHose", at:"handL", o:{component:"support", geometry:{"support":bar(L,tip,.009,'#9fc6d2')}}},
        {piece:"objHose", at:[0,0,0], o:{component:"support", geometry:{"support":bar(V.add(tip,[-.025,.023,.025]),tip,.015,'#e7bb3b')}}},
        {piece:"objHose", at:"handR", o:{component:"support", geometry:{"support":bar(R,[.12,.25,.25],.012,'#294c70')}}},{piece:"objHose", at:"ankleR", o:{component:"support", geometry:{"support":bar([.12,.25,.25],[-.25,.016,.28],.012,'#294c70')}}},
        {piece:"objWaterSpray", at:[0,0,0], o:{component:"hosedown-spray", geometry:{"hosedown-spray":{type:'hosedown_spray',at:tip,tip:hit,u}}}},
        {piece:"objHardHat", at:"handR", o:{component:"torchcut-hat", geometry:{"torchcut-hat":{type:'hosedown_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},nozzle:tip,hit};return p;
    }
  });
})();
