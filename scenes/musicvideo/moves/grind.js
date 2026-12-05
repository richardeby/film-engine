/* scenes/musicvideo/moves/grind.js [FIGURE move, Codex, 2026-12-04]: Four beats of short two-handed grinding passes, guarded disc and sparks directed away. opts: seed (small breathing variation). */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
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
  
  
  
  F.define('grind',{
    about:'work short grinding passes with a firm side grip and sparks cast away',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.105,stagger:.035,toe:0,dip:.035});p.spine.lean=.23;p.head.nod=.3;life(p,u,o);
      const z=.055*Math.sin(TAU*2*u),R=[.255,.61,.105+z],L=[.33,.615,-.055+z],disc=[.39,.57,.055+z],tip=[.39,.51,.055+z];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[({piece:"objWorkbench",at:"handL",o:{component:"top",geometry:{"top":box([.43,.47,0],[.27,.05,.42],'#2d798d')}}}),({piece:"objMetalSheet",at:"handL",o:{component:"body",geometry:{"body":box([.43,.5025,0],[.23,.015,.38],'#a3b5bf')}}}),
        ({piece:"objGrinder",at:[0,0,0],o:{component:"support",geometry:{"support":bar([.49,.012,-.16],[.49,.445,-.16],.018,'#286b83')}}}),({piece:"objGrinder",at:[0,0,0],o:{component:"support",geometry:{"support":bar([.49,.012,.16],[.49,.445,.16],.018,'#286b83')}}}),
        ({piece:"objGrinder",at:"handR",o:{component:"support",geometry:{"support":bar(V.addk(R,V.sub(R,[.365,.61,.055+z]),.30),[.365,.61,.055+z],.027,'#dc6d2f')}}}),
        ({piece:"objGrinder",at:"handR",o:{component:"support",geometry:{"support":bar([.355,.60,.055+z],L,.014,'#25394c')}}}),
        {piece:"objGrinder",at:"handL",o:{component:"grind-disc",geometry:{"grind-disc":{type:'grind_disc',at:disc,angle:TAU*16*u}}}},
        ({piece:"objGrinder",at:"handR",o:{component:"support",geometry:{"support":bar([.335,.608,.067+z],[.425,.608,.067+z],.014,'#25394c')}}}),
        {piece:"objSparks",at:"handL",o:{component:"torchcut-sparks",geometry:{"torchcut-sparks":{type:'grind_sparks',at:tip,u,power:1}}}},
        {piece:"objGlow",at:"handL",o:{component:"glow",geometry:{"glow":{type:'glow',at:tip,r:.027,col:'#ffbd58',a:.8}}}},
        ({piece:"objVisor",at:"handR",o:{component:"body",geometry:{"body":box(V.add(r.head,[.079,.007,0]),[.035,.06,.16],'#385c67')}}})];
      p.props.push({piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{"torchcut-hat":{type:'grind_hat',at:V.add(r.head,[0,.035,0])}}}});
      for(const side of ['R','L'])p.props.push({piece:"objGlove",at:'hand'+side,o:{component:"detail",geometry:{"detail":{type:'ball',at:'hand'+side,r:.027,col:'#554e48',hi:'#86735a'}}}});
      p.meta={grips:{R,L},tip,disc,discRadius:.06,workTop:.51};return p;
    }
  });
})();
