/* scenes/musicvideo/moves/opendoor.js [FIGURE move, Codex, 2026-12-04]: Eight beats at a left-side door.
   Reach, turn latch, pull about the hinge, look through, close and let go. opts: seed, t. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,a:0,g:0,l:0},{u:.125,a:0,g:1,l:0},{u:.25,a:0,g:1,l:1},
    {u:.5,a:.65,g:1,l:1},{u:.625,a:.65,g:1,l:1},{u:.875,a:0,g:1,l:0},{u:1,a:0,g:0,l:0}].map(k=>({...k,stop:true}));
  const hinge=[-.27,.53,-.35],W=.36;
  F.define('opendoor',{
    about:'reach left, turn the handle, pull a door open, look through and close',
    beats:8,accent:[.25,.5,.875],hold:[.5,.625],travel:0,views:['side','3q'],
    pose(u,o){
      const a=U.track(K,u,'a'),g=U.track(K,u,'g'),l=U.track(K,u,'l'),p=F.stand({toe:0,dip:.009});
      p.spine.twist=-.20*g;p.head.turn=-.65*g;p.head.nod=.05;p.spine.lean=.035+.045*l;
      p.breath=.36+.025*Math.sin((o.t===undefined?U.TAU*u:o.t)+U.hash(o.seed||0,10003));
      const center=V.add(hinge,V.rotY([W/2,0,0],a));
      const latch=V.add(hinge,V.rotY([.29,.055,.035],a));
      const handle=V.add(latch,[.026*Math.cos(.65*l),-.026*Math.sin(.65*l),.018]);
      const r=F.solve(p),rest=V.add(r.armL.sh,[.025,-.28,-.025]),L=V.lerp(rest,handle,g),h=[-.5,-.7,-.8];
      const q=F.ik(r.armL.sh,L,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
      Object.assign(p.armL,{ik:V.addk(L,V.norm(V.sub(q.mid,L)),F.HAND),from:'floor',elbow:h,hand:g>.2?'fist':'open'});
      p.armR.hand='open';p.armR.swing=-.06;p.armR.bend=.22;
      p.props=[{piece:"objDoor", at:"handL", o:{component:"panel", geometry:{"panel":{type:'box',at:center,size:[W,1.04,.025],yaw:a,col:'#2b9da3',top:'#79dad0'}}}},
        {piece:"objDoor", at:"handL", o:{component:"handle", geometry:{"handle":{type:'stick',a:latch,b:handle,r:.012,col:'#ffc766'}}}},
        {piece:"objDoor", at:[0,0,0], o:{component:"frame-left", geometry:{"frame-left":{type:'box',at:[-.29,.55,-.35],size:[.035,1.10,.055],col:'#715ca4'}}}},
        {piece:"objDoor", at:"handL", o:{component:"frame-right", geometry:{"frame-right":{type:'box',at:[.11,.55,-.35],size:[.035,1.10,.055],col:'#715ca4'}}}},
        {piece:"objDoor", at:[0,0,0], o:{component:"lintel", geometry:{"lintel":{type:'box',at:[-.09,1.09,-.35],size:[.435,.035,.055],col:'#9a81cd'}}}}];
      p.meta={grips:{L},handle,hinge,doorYaw:a,contact:g===1};return p;
    }
  });
})();
