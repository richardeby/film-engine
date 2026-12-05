/* scenes/musicvideo/moves/violin.js [FIGURE move, Codex, 2026-12-04]: Violin at the left shoulder, one long bow stroke per beat over four beats. opts: seed, col. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,H=V.norm([.15,.65,.745]);
  const raw=[1,.06,-.24],N=V.norm(V.addk(raw,H,-V.dot(raw,H))),A=V.norm(V.cross(N,H)),B=A;
  
  
  
  function grip(p,r,s,at){
    const h=[-.55,-.7,s==='R'?1:-1],key='arm'+s,q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  F.define('violin',{
    about:'cradle a violin under the chin and draw a long bow on each beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.08,dip:.009,toe:0}),s=Math.sin(U.TAU*2*u);
      p.spine.lean=.025+.025*s;p.spine.side=-.025;p.head.tilt=-.13;p.head.turn=-.20;p.head.nod=.14;
      p.breath=.4+.03*U.hash(o.seed||0,1102);
      const r=F.solve(p),at=V.add(r.neck,[.10,.014,-.105]);
      const bridge=V.addk(at,H,.026),R=V.addk(bridge,B,.16+.06*Math.cos(U.TAU*2*u)),L=V.addk(at,N,.195);
      grip(p,r,'L',L);grip(p,r,'R',R);
      const bowA=V.addk(R,B,-.32),bowB=V.addk(R,B,.055);
      p.props=[{piece:'objViolin',at:'handL',o:{component:'violin-body',geometry:{'violin-body':{type:'violin_body',at,col:o.col}}}},
        {piece:'objViolinBow',at:'handL',o:{component:'stick',geometry:{'stick':{type:'stick',a:bowA,b:bowB,r:.0035,col:'#eab577'}}}},
        {piece:'objViolinBow',at:'handL',o:{component:'hair',geometry:{'hair':{type:'stick',a:V.addk(bowA,H,-.004),b:V.addk(bowB,H,-.004),r:.0016,col:'#fff4ca'}}}},
        {piece:'objViolinBow',at:'handR',o:{component:'frog',geometry:{'frog':{type:'block',at:R,axis:B,len:.026,r:.009,col:'#61466f'}}}}];
      p.meta={grips:{L,R},bridge};return p;
    }
  });
})();
