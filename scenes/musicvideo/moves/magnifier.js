/* scenes/musicvideo/moves/magnifier.js [FIGURE move, Codex, 2026-12-04]: Scan a specimen below the face, pause, and lift the head in recognition on beat four. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('magnifier',{
    about:'scan a small specimen, pause, then lift the head in recognition',
    beats:4,accent:[.75],hold:[.75,.83],travel:0,views:['side','3q'],
    pose(u,o){
      const found=U.smooth(U.seg(u,.65,.75))*(1-U.smooth(U.seg(u,.83,.98)));
      const scan=Math.sin(TAU*u),p=F.stand({dip:.008,width:.08,toe:0});
      p.spine.lean=.15-.10*found;p.head.nod=.38-.46*found;p.breath=.42+.12*found+.02*U.hash(o.seed||0,705);
      const R=[.215+.025*scan,.655,.14],L=[.22,.57,-.08],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armL.hand='open';p.armL.fingers=[1,0,0];
      const lens=V.add(R,[.035,.068,-.012]),socket=V.add(lens,[0,-.046,0]);
      p.props=[
        {piece:"objWorkbench", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.32,.265,0],size:[.29,.53,.34],col:'#5c72b8',top:'#8abccf'}}}},
        {piece:"objSpecimen", at:"handL", o:{component:"block", geometry:{"block":{type:'block',at:[.29,.552,.04],axis:[.7,0,.7],len:.055,r:.018,col:'#f5ae57',face:'#ffe09c'}}}},
        {piece:"objMagnifier", at:"handR", o:{component:"handle", geometry:{"handle":{type:'stick',a:V.addk(R,V.norm(V.sub(R,socket)),.035),b:socket,r:.01,col:'#e9ae48'}}}},
        {piece:"objMagnifier", at:"handR", o:{component:"lens", geometry:{"lens":{type:'inspectLens',at:lens}}}}
      ];p.meta={grips:{R,L},lens};return p;
    }
  });

})();
