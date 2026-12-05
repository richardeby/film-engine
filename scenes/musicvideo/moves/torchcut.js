/* scenes/musicvideo/moves/torchcut.js [FIGURE move, Codex, 2026-12-04]: A four-beat controlled torch pass, eased return above the kerf, and a downward spark fan. opts: seed (small breathing variation). */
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
  
  
  F.define('torchcut',{
    about:'brace the torch in both hands and cut a steady line through steel',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.10,stagger:.035,toe:0,dip:.065});
      const sweep=.055*Math.sin(TAU*u),lift=.025*U.pulse(u,.75,.18);
      p.spine.lean=.32;p.spine.bend=.025;p.head.nod=.37;life(p,u,o);
      const R=[.255,.555+lift,.09+sweep],L=[.325,.535+lift,-.015+sweep],tip=[.46,.425+lift,-.065+sweep];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':box([.47,.385,-.02],[.28,.06,.39],'#687e92')}}},
        {piece:'objMetalSheet',at:'handL',o:{component:'body',geometry:{'body':box([.47,.42,-.02],[.28,.01,.39],'#a4bdcc')}}},
        {piece:'objCuttingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.36,.012,-.17],[.36,.355,-.17],.018,'#238b99')}}},{piece:'objCuttingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.57,.012,.13],[.57,.355,.13],.018,'#238b99')}}},
        {piece:'objCuttingTorch',at:'handR',o:{component:'support',geometry:{'support':bar(V.addk(R,V.sub(R,L),.32),L,.018,'#be762e')}}},{piece:'objCuttingTorch',at:'handL',o:{component:'support',geometry:{'support':bar(L,V.add(tip,[0,.028,0]),.008,'#dbb55e')}}},
        {piece:'objCuttingTorch',at:'handL',o:{component:'support',geometry:{'support':bar(V.add(tip,[0,.028,0]),tip,.011,'#e5ad60')}}},
        {piece:'objCuttingTorch',at:'handR',o:{component:'support',geometry:{'support':bar(R,[.18,.24,.23],.009,'#b93d46')}}},{piece:'objCuttingTorch',at:'ankleR',o:{component:'support',geometry:{'support':bar([.18,.24,.23],[-.18,.018,.24],.009,'#b93d46')}}},
        {piece:'objCuttingTorch',at:'handR',o:{component:'support',geometry:{'support':bar(V.add(R,[0,0,.018]),[.19,.24,.25],.007,'#268b7b')}}},{piece:'objCuttingTorch',at:[0,0,0],o:{component:'support',geometry:{'support':bar([.19,.24,.25],[-.18,.018,.27],.007,'#268b7b')}}},
        {piece:'objGlow',at:'handL',o:{component:'glow',geometry:{'glow':{type:'glow',at:tip,r:.045,col:'#ffdf82',a:.85*(1-lift/.027)}}}},
        {piece:'objSparks',at:'handL',o:{component:'torchcut-sparks',geometry:{'torchcut-sparks':{type:'torchcut_sparks',at:tip,u,power:1-lift/.027}}}},
        {piece:'objVisor',at:'handR',o:{component:'body',geometry:{'body':box(V.add(r.head,[.077,.008,0]),[.035,.052,.16],'#263f4d')}}}];
      p.props.push({piece:'objHardHat',at:'handR',o:{component:'torchcut-hat',geometry:{'torchcut-hat':{type:'torchcut_hat',at:V.add(r.head,[0,.035,0])}}}});
      for(const side of ['R','L'])p.props.push({piece:'objGlove',at:'hand'+side,o:{component:'detail',geometry:{'detail':{type:'ball',at:'hand'+side,r:.027,col:'#554e48',hi:'#86735a'}}}});
      p.meta={grips:{R,L},tip,workTop:.425};return p;
    }
  });
})();
