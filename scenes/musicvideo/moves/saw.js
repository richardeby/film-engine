/* scenes/musicvideo/moves/saw.js [FIGURE move, Codex, 2026-12-04]: Long rip-saw strokes on each beat; a fixed board, planted feet and a rocking shoulder. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  
  F.define('saw',{
    about:'hold a plank steady and saw long strokes with a rocking shoulder',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const k=.5+.5*Math.cos(TAU*2*u),p=F.stand({dip:.012,width:.09,toe:0});
      p.root.x=.012*(k-.5);p.spine.lean=.08+.08*k;p.spine.twist=-.035+.07*k;
      p.head.nod=.30;p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,702));
      const R=[.12+.13*k,.612,.08],L=[.27,.572,-.09],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armL.hand='open';p.armL.fingers=[1,-.1,0];
      const a=V.add(R,[.028,.005,0]),b=V.add(a,[.25,-.01,0]);
      p.props=[
        {piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.34,.255,-.045],size:[.16,.51,.32],col:'#547bb8'}}}},
        {piece:'objPlank',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.36,.54,-.02],size:[.48,.04,.27],col:'#e5a44d',top:'#ffc774'}}}},
        {piece:'objSaw',at:'handR',o:{component:'blade',geometry:{'blade':{type:'workSawBlade',a,b}}}},
        {piece:'objSaw',at:'handR',o:{component:'handle',geometry:{'handle':{type:'stick',a:V.add(R,[-.016,-.028,0]),b:V.add(R,[.016,.028,0]),r:.016,col:'#f06c54'}}}},
        {piece:'objSaw',at:'handR',o:{component:'brace',geometry:{'brace':{type:'stick',a:V.add(R,[.016,.028,0]),b:a,r:.009,col:'#f8ac62'}}}}
      ];p.meta={grips:{R,L},blade:[a,b]};return p;
    }
  });

})();
