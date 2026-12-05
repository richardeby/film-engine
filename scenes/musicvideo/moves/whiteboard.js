/* scenes/musicvideo/moves/whiteboard.js [FIGURE move, Codex, 2026-12-04]: Draw plain flowing strokes on a far-side board; lift the marker for a smooth return and erase. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const at=[.21,.84,-.205];
  const penPoint=s=>[.16+.16*s,.790+.015*Math.sin(TAU*3*s),-.185];
  
  F.define('whiteboard',{
    about:'turn to the far board and draw a flowing line of plain strokes',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const go=U.smooth(U.seg(u,.06,.73)),ret=U.smooth(U.seg(u,.82,1));
      const lift=.05*Math.sin(Math.PI*ret)**2;
      const tip=V.add(u<.82?penPoint(go):V.lerp(penPoint(1),penPoint(0),ret),[0,.02*Math.sin(Math.PI*ret)**2,lift]);
      const p=F.stand({dip:.01,width:.08,toe:0});
      p.spine.twist=-.52;p.hips.yaw=-.12;p.spine.lean=.055;
      p.head.turn=-.55;p.head.nod=.10;p.breath=.43+.035*Math.sin(TAU*u+U.hash(o.seed||0,706));
      p.armL.hand='open';p.armL.swing=.12;p.armL.bend=.4;
      const R=V.add(tip,[-.038,-.025,.07]),r=F.solve(p);grip(p,r,'R',R,[-.6,-.4,.9]);
      p.props=[
        {piece:'objWhiteboard',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at,size:[.42,.33,.026],col:'#6a70ba',top:'#b4dbea',depth:.025}}}},
        {piece:'objWhiteboard',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:V.add(at,[0,0,.015]),size:[.37,.30,.006],col:'#f1f8ec',top:'#ffffff',depth:.02}}}},
        {piece:'objWhiteboard',at:'ankleL',o:{component:'support',geometry:{'support':{type:'stick',a:[.10,.013,-.215],b:[.10,.77,-.215],r:.013,col:'#586890'}}}},
        {piece:'objWhiteboard',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[.37,.013,-.215],b:[.37,.77,-.215],r:.013,col:'#586890'}}}},
        {piece:'objWhiteboard',at:'handR',o:{component:'lessonInk',geometry:{'lessonInk':{type:'lessonInk',at,progress:go,alpha:1-U.smooth(U.seg(u,.84,.98))}}}},
        {piece:'objMarker',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.addk(R,V.norm(V.sub(R,tip)),.025),b:tip,r:.006,col:'#f0ac4c'}}}}
      ];p.meta={grips:{R},markerTip:tip,ink:go,inkAlpha:1-U.smooth(U.seg(u,.84,.98))};return p;
    }
  });

})();
