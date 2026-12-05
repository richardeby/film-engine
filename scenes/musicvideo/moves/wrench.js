/* scenes/musicvideo/moves/wrench.js [FIGURE move, Codex, 2026-12-04]: Four beat ratcheting turns around a fixed nut; left hand braces the pipe. opts: seed (small breathing variation). */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  
  F.define('wrench',{about:'brace a pipe and lean into short beat-timed ratchet turns',beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const v=U.fract(4*u),a=.35+.6*(.5-.5*Math.cos(TAU*v)),nut=[.285,.70,-.055];
      const R=V.add(nut,[-.025,-.15*Math.cos(a),.15*Math.sin(a)]),L=[.255,.66,-.155];
      const p=F.stand({width:.085,dip:.012+.004*U.dip(u,4),toe:0});p.spine.lean=.08+.035*U.dip(u,4);p.spine.twist=-.035;p.head.nod=.19;
      p.breath=.4+.025*Math.sin(TAU*u+U.hash(o.seed||0,1309));const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.32,.35,-.24],size:[.10,.70,.07],col:'#536bb8'}}}},
        {piece:'objPipe',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.29,.70,-.24],b:[.29,.70,-.055],r:.028,col:'#55a9ad'}}}},
        {piece:'objPipe',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.255,.57,-.155],b:[.255,.77,-.155],r:.022,col:'#55a9ad'}}}},
        {piece:'objPipe',at:'handL',o:{component:'disc',geometry:{'disc':{type:'plate',at:nut,axis:[1,0,0],r:.024,th:.012,col:'#edb357'}}}},
        {piece:'objWrench',at:'handL',o:{component:'head',geometry:{'head':{type:'wrench_head',at:nut,angle:a}}}},{piece:'objWrench',at:'handL',o:{component:'handle',geometry:{'handle':{type:'stick',a:nut,b:V.addk(R,V.norm(V.sub(R,nut)),.035),r:.012,col:'#b3d5e1'}}}}];
      p.meta={grips:{R,L},nut};return p;
    }});

})();
