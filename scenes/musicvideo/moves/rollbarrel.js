/* scenes/musicvideo/moves/rollbarrel.js [FIGURE move, Codex, 2026-12-04]: Two walking steps roll a horizontal drum by half a turn; paired stripes repeat with the stride. opts: seed (small breathing variation). 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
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
  function walk(u,travel,height) {
    const p=F.stand({toe:0});p.root.x=travel*u;p.root.y=height-.006*Math.cos(2*TAU*u);p.root.z=.008*Math.sin(TAU*u);
    for(const [s,off,z] of [['R',0,.075],['L',.5,-.075]]){
      const t=u-off,cycle=Math.floor(t),v=U.fract(t),home=travel*(cycle+off+.22);
      let x=home,y=F.ANKLE;
      if(v>.58){const w=(v-.58)/.42,e=U.smooth(U.seg(w,.12,.88));x+=travel*e;y+=.065*Math.pow(Math.sin(Math.PI*w),2);}
      p['leg'+s].ik=[x,y,z];
    }
    return p;
  }
  
  
  const RAD=.17,TR=Math.PI*RAD;
  F.define('rollbarrel',{
    about:'walk behind a steel drum and push its top as it rolls without skidding',
    beats:2,accent:[0,.5],hold:null,travel:TR,views:['side','3q'],
    pose(u,o){
      const p=walk(u,TR,.405),x=p.root.x;p.spine.lean=1.0;p.spine.bend=0;p.head.nod=-.28;life(p,u,o);
      const center=[x+.405,RAD,0],dx=-.045,y=RAD+Math.sqrt(RAD*RAD-dx*dx);
      const R=[center[0]+dx,y,.10],L=[center[0]+dx,y,-.10],r=F.solve(p);
      grip(p,r,'R',R,'open');grip(p,r,'L',L,'open');p.armR.fingers=p.armL.fingers=[1,-.2,0];
      p.props=[{piece:"objBarrel",at:"handR",o:{component:"rollbarrel-drum",geometry:{["rollbarrel-drum"]:{type:'rollbarrel_drum',at:center,r:RAD,angle:Math.PI*(u+(o.cycle||0))}}}},
        {piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{["torchcut-hat"]:{type:'rollbarrel_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},barrel:center,radius:RAD,angle:Math.PI*(u+(o.cycle||0))};return p;
    }
  });
})();
