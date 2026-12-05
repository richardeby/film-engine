/* scenes/musicvideo/moves/signaltruck.js [FIGURE move, Codex, 2026-12-04]: Eight beats: two beckons, a firm stop held for one beat, a direction signal, then relaxed reset. opts: seed (small breathing variation). 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({piece:"objSafetyBarrier",at:"pelvis",o:{component:"support",geometry:{"support":{type:'stick',a,b,r,col,...extra}}}});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  const K=[
    {u:0,R:[.25,-.07,.17],L:[.25,-.07,-.17]},
    {u:.125,R:[.10,-.015,.20],L:[.10,-.015,-.20]},
    {u:.25,R:[.25,-.07,.17],L:[.25,-.07,-.17]},
    {u:.375,R:[.10,-.015,.20],L:[.10,-.015,-.20]},
    {u:.5,R:[.275,.015,.16],L:[.055,-.27,-.12]},
    {u:.625,R:[.275,.015,.16],L:[.055,-.27,-.12]},
    {u:.75,R:[.04,-.015,.36],L:[.055,-.27,-.12]},
    {u:.875,R:[.055,-.27,.12],L:[.055,-.27,-.12]},
    {u:1,R:[.25,-.07,.17],L:[.25,-.07,-.17]}
  ].map(k=>({...k,stop:true}));
  F.define('signaltruck',{
    about:'beckon the driver closer, hold a clear stop palm and point the turn',
    beats:8,accent:[.125,.375,.5,.75],hold:[.5,.625],travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({width:.09,toe:0,dip:.01});p.spine.lean=.02+.025*U.pulse(u,.375,.12);
      p.head.turn=.22*U.pulse(u,.75,.13);p.head.nod=.025;life(p,u,o);
      for(const s of ['R','L']){
        p['arm'+s].ik=[0,1,2].map(j=>U.track(K,u,k=>k[s][j]));
        p['arm'+s].elbow=[-.55,-.8,s==='R'?.8:-.8];p['arm'+s].hand='open';
        p['arm'+s].fingers=u>=.45&&u<=.66?[0,1,0]:[.3,1,0];
      }
      if(u>.69&&u<.82){p.armR.hand='point';p.armR.fingers=[0,0,1];}
      const r=F.solve(p);
      p.props=[{piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{"torchcut-hat":{type:'signaltruck_hat',at:V.add(r.head,[0,.035,0])}}}},
        bar(V.add(r.armL.sh,[.035,-.025,0]),V.add(r.waist,[.05,0,-.06]),.016,'#f4d743'),
        bar(V.add(r.armR.sh,[.035,-.025,0]),V.add(r.waist,[.05,0,.06]),.016,'#f4d743'),
        bar(V.add(r.waist,[.05,.018,-.07]),V.add(r.waist,[.05,.018,.07]),.012,'#d8f4c6')];
      return p;
    }
  });
})();
