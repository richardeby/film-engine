/* scenes/musicvideo/moves/openfridge.js [FIGURE move, Codex, 2026-12-04]: Pull a hinged fridge door, inspect and take out a bottle, replace it, then close with a hip bump on beat seven. opts: seed. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,HINGE=[.42,.49,-.28];
  const doorPoint=(angle,dx,y,dz=0)=>V.add(HINGE,V.rotY([dx,y-.49,dz],angle));
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.85:-.85],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  
  F.define('openfridge',{
    about:'open the fridge, inspect a bottle and bump the door shut with a hip',
    beats:8,accent:[.25,.5,.75],hold:[.75,.875],travel:0,views:['side','back-3q'],
    pose(u,o){
      const open=U.smooth(U.seg(u,.04,.25))*(1-U.smooth(U.seg(u,.65,.75))),angle=-1.12*open,look=U.smooth(U.seg(u,.22,.36))*(1-U.smooth(U.seg(u,.64,.72))),bump=U.pulse(u,.75,.15),p=F.stand({toe:0,dip:.025});
      p.root.x=.055+.025*look;p.root.z=-.055*look-.17*bump;p.root.y-=.04*bump;
      p.spine.lean=.08+.08*look;p.head.turn=-.45*open;p.head.nod=.13+.18*look;p.spine.side=-.08*look+.12*bump;p.breath=.4+.03*U.hash(o.seed||0,1911);
      const r=F.solve(p),handle=doorPoint(angle,-.34,.68,.025),Lrest=V.add(r.armL.sh,[.065,-.28,-.025]),Rrest=V.add(r.armR.sh,[.065,-.28,.025]);
      const left=1-U.smooth(U.seg(u,.27,.36)),L=V.lerp(Lrest,handle,left),take=U.smooth(U.seg(u,.375,.5))*(1-U.smooth(U.seg(u,.55,.625))),bottle=V.lerp([.22,.645,-.235],[.22,.65,.11],take),right=U.smooth(U.seg(u,.26,.36))*(1-U.smooth(U.seg(u,.625,.67))),R=V.lerp(Rrest,bottle,right);
      // Return to the handle only after the closed-door hold, ready for the next cycle.
      const reset=U.smooth(U.seg(u,.88,1));grip(p,r,'L',V.lerp(L,handle,reset));grip(p,r,'R',R);
      const col='#537cb4';
      p.props=[{piece:"objFridge", at:[0,0,0], o:{component:"back", geometry:{"back":{type:'box',at:[.21,.49,-.59],size:[.44,.98,.035],col,top:'#8fc6e1'}}}},
        {piece:"objFridge", at:[0,0,0], o:{component:"interior", geometry:{"interior":{type:'box',at:[.21,.51,-.565],size:[.38,.87,.015],col:'#b5ebed',top:'#e4ffff'}}}},
        {piece:"objFridge", at:"handL", o:{component:"wall-left", geometry:{"wall-left":{type:'box',at:[-.01,.49,-.44],size:[.03,.98,.32],col,top:'#8fc6e1'}}}},
        {piece:"objFridge", at:[0,0,0], o:{component:"wall-right", geometry:{"wall-right":{type:'box',at:[.43,.49,-.44],size:[.03,.98,.32],col,top:'#8fc6e1'}}}},
        {piece:"objFridge", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.21,.965,-.44],size:[.44,.03,.32],col,top:'#8fc6e1'}}}},
        {piece:"objFridge", at:[0,0,0], o:{component:"bottom", geometry:{"bottom":{type:'box',at:[.21,.015,-.44],size:[.44,.03,.32],col,top:'#8fc6e1'}}}}];
      for(const y of [.29,.55,.77])p.props.push({piece:"objFridge", at:[[0,0,0],"handL","handL"][y===.29?0:y===.55?1:2], o:{component:["shelf-low","shelf-middle","shelf-high"][y===.29?0:y===.55?1:2], geometry:{[["shelf-low","shelf-middle","shelf-high"][y===.29?0:y===.55?1:2]]:{type:'box',at:[.21,y,-.395],size:[.40,.012,.36],col:'#82c5d4',top:'#cef7ef'}}}});
      p.props.push({piece:"objFridge", at:"handL", o:{component:"light", geometry:{"light":{type:'glow',at:[.21,.79,-.32],r:.25,col:'#a9f3ff',a:.30*open}}}},
        {piece:"objBottle", at:"handL", o:{component:"openfridge-bottle", geometry:{"openfridge-bottle":{type:'openfridge_bottle',at:bottle}}}},
        {piece:"objFridge", at:"handL", o:{component:"panel", geometry:{"panel":{type:'box',at:doorPoint(angle,-.21,.49),size:[.42,.96,.035],yaw:angle,col:'#6c9acb',top:'#a5d9e9'}}}},
        {piece:"objFridge", at:"handL", o:{component:"handle", geometry:{"handle":{type:'stick',a:V.add(handle,[0,-.055,0]),b:V.add(handle,[0,.055,0]),r:.012,col:'#e4be6a'}}}});
      p.meta={grips:{L:V.lerp(L,handle,reset),R},handle,doorAngle:angle,bottle,bottleHeld:right,hipBump:bump};return p;
    }
  });
})();
