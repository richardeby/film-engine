/* scenes/musicvideo/moves/readmap.js [FIGURE move, Codex, 2026-12-04]: Read a broad folded map, rotate it, glance around and return. Eight beats. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const env=(u,a,b,c,d)=>U.smooth(U.seg(u,a,b))*(1-U.smooth(U.seg(u,c,d)));
  function grip(p,r,side,at,hint){
    const key='arm'+side,h=hint||[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('readmap',{about:'turn a broad folded map, tilt the head and glance around for a landmark',
    beats:8,accent:[.25,.5],hold:null,travel:0,views:['3q','front'],
    pose(u,o){
      const turn=env(u,.12,.25,.48,.63),look=env(u,.60,.70,.84,.96),p=F.stand({dip:.008});
      const a=.35*turn,rt=[0,Math.sin(a),Math.cos(a)],up=V.norm([-.25,Math.cos(a),-Math.sin(a)]);
      p.head.nod=.28*(1-look);p.head.tilt=-.15*turn;p.head.turn=.65*look;
      p.spine.twist=.045*look;p.breath=.35+.04*Math.sin(TAU*u+U.hash(o.seed||0,1503));
      const c=[.23,.69+.012*turn,0],R=V.addk(V.addk(c,rt,.18),up,-.07),L=V.addk(V.addk(c,rt,-.18),up,-.07),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objMap',at:'handR',o:{component:'readmap-paper',geometry:{'readmap-paper':{type:'readmap_paper',at:c,right:rt,up}}}}];p.meta={grips:{R,L},angle:a};return p;
    }});

})();
