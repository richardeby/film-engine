/* scenes/musicvideo/moves/readbook.js [FIGURE move, Codex, 2026-12-04]: Plain open pages; the right hand carries the turning page across beat one. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const right=V.norm([.3,0,.954]),up=V.norm([.8,.6,0]),normal=V.norm(V.cross(right,up));
  F.define('readbook',{
    about:'read an open book and turn a page across the downbeat',
    beats:4,accent:[0],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.006,toe:0});p.spine.lean=.045;p.head.nod=.38;
      p.head.turn=.035*Math.sin(TAU*u);p.breath=.4+.06*Math.sin(TAU*u+U.hash(o.seed||0,604));
      const r=F.solve(p),at=V.add(r.neck,[.22,-.15,.025]);
      // Turn straddles phase zero; the visible sheet is edge-on at either end.
      const v=u>.88?u-1:u,fl=U.smooth(U.seg(v,-.12,.12)),angle=Math.PI*U.ease.inOut(fl);
      const home=V.addk(V.addk(at,right,.085),up,.01);
      const page=V.addk(V.addk(V.addk(at,right,.085*Math.cos(angle)),normal,.085*Math.sin(angle)),up,.01);
      const ret=U.smooth(U.seg(u,.12,.3)),moving=u>.88||u<.12;
      const R=moving?page:(u<.3?V.lerp(V.addk(V.addk(at,right,-.085),up,.01),home,ret):home);
      const L=V.addk(V.addk(at,right,-.085),up,-.055);
      grip(p,r,'L',L);grip(p,r,'R',R);p.armR.hand='open';p.armR.fingers=[.2,0,-1];
      p.props=[{piece:'objBook',at:'handR',o:{component:'body',geometry:{'body':{type:'book',at,right,up,w:.085,h:.125,ink:0,inkL:0,flip:moving?fl:0,col:'#ef6b83',page:'#fff1cc',depth:-.025}}}}];
      p.meta={grips:{L,R}};return p;
    }
  });
})();
