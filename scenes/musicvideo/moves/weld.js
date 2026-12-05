/* scenes/musicvideo/moves/weld.js [FIGURE move, Codex, 2026-12-04]: Four beats of small guided weld weaves with a lowered shield and blue arc. opts: seed (small breathing variation). */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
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
  
  F.define('weld',{
    about:'guide a small weld weave with the shield down and both hands steady',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.095,stagger:.025,toe:0,dip:.045});p.spine.lean=.25;p.head.nod=.3;life(p,u,o);
      const z=.055*Math.sin(TAU*u),x=.006*Math.sin(TAU*8*u),R=[.265+x,.595,.09+z],L=[.305+x,.58,-.005+z],tip=[.405+x,.515,z];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':box([.43,.475,0],[.27,.05,.38],'#216d8a')}}},{piece:'objMetalSheet',at:'handL',o:{component:'body',geometry:{'body':box([.43,.5075,-.07],[.24,.015,.13],'#91aaba')}}},{piece:'objMetalSheet',at:'handL',o:{component:'body',geometry:{'body':box([.43,.5075,.07],[.24,.015,.13],'#6c859b')}}},
        {piece:'objWeldingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.48,.012,-.15],[.48,.45,-.15],.018,'#247b92')}}},{piece:'objWeldingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.48,.012,.15],[.48,.45,.15],.018,'#247b92')}}},
        {piece:'objWeldingTorch',at:'handR',o:{component:'support',geometry:{'support':bar(V.addk(R,V.sub(R,L),.30),L,.023,'#c74538')}}},{piece:'objWeldingTorch',at:'handL',o:{component:'support',geometry:{'support':bar(L,tip,.009,'#91a9b9')}}},
        {piece:'objWeldingTorch',at:'handR',o:{component:'support',geometry:{'support':bar(R,[.16,.28,.23],.01,'#35485d')}}},{piece:'objWeldingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.16,.28,.23],[-.15,.02,.25],.01,'#35485d')}}},
        {piece:'objGlow',at:'handL',o:{component:'glow',geometry:{'glow':{type:'glow',at:tip,r:.057,col:'#b9f5ff',a:.75+.2*U.dip(u,4)}}}},
        {piece:'objSparks',at:'handL',o:{component:'torchcut-sparks',geometry:{'torchcut-sparks':{type:'weld_sparks',at:tip,u,power:.75}}}},
        // The shield is deliberately face-covering; its plain inset has no facial marks.
        {piece:'objWeldingMask',at:'handR',o:{component:'body',geometry:{'body':box(V.add(r.head,[.048,-.005,0]),[.15,.185,.18],'#243950',{depth:-.015})}}},
        {piece:'objWeldingMask',at:'handR',o:{component:'body',geometry:{'body':box(V.add(r.head,[.126,.018,0]),[.012,.047,.125],'#426b7b',{depth:-.02})}}}];
      for(const side of ['R','L'])p.props.push({piece:'objGlove',at:'hand'+side,o:{component:'detail',geometry:{'detail':{type:'ball',at:'hand'+side,r:.03,col:'#a47742',hi:'#d4b578'}}}});
      p.meta={grips:{R,L},tip,workTop:.515};return p;
    }
  });
})();
