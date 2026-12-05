/* scenes/musicvideo/moves/paperplane.js [FIGURE move, Codex, 2026-12-04]: Shoulder
   preparation, beat-three launch, watch the glide, reset with a new plane. opts: seed. 
   Shared source geometry uses library pieces; track transforms traverse it. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,s:.2,b:.6,l:0},{u:.25,s:.05,b:2.25,l:-.06},
    {u:.38,s:.05,b:2.25,l:-.06},{u:.5,s:1.25,b:.35,l:.12},
    {u:.65,s:1.35,b:.25,l:.13},{u:.78,s:1.35,b:.25,l:.13},{u:.90,s:.6,b:.35,l:.04},{u:1,s:.2,b:.6,l:0}].map(k=>({...k,stop:true}));
  function body(u,o){
    const p=F.stand({toe:0,dip:.012+.012*U.pulse(u,.5,.15)});
    p.spine.lean=U.track(K,u,'l');p.head.nod=-.09*U.smooth(U.seg(u,.5,.65))*(1-U.smooth(U.seg(u,.78,.98)));
    p.armR.swing=U.track(K,u,'s');p.armR.bend=U.track(K,u,'b');p.armR.spread=.36;p.armR.hand=u<.5?'fist':'open';
    p.armL.swing=-.12;p.armL.bend=.3;p.armL.hand='open';p.breath=.4+.04*U.hash(o.seed||0,2210);return p;
  }
  const release=F.solve(body(.5,{})).armR.hand;
  
  F.define('paperplane',{
    about:'bring a paper plane to the shoulder, launch it gently and watch it glide',
    beats:4,accent:[.5],hold:[.65,.78],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o),h=F.solve(p).armR.hand,t=U.seg(u,.5,.88);
      const fly=V.add(release,[1.65*t,.14*Math.sin(Math.PI*t)-.20*t,.15*Math.sin(Math.PI*t)]);
      const reset=U.smooth(U.seg(u,.88,.97));
      const at=u<=.5?h:V.lerp(fly,h,reset);
      const alpha=u<.5?1:u<.88?1-U.smooth(U.seg(u,.77,.88)):U.smooth(U.seg(u,.97,1));
      p.props=[{piece:"objPaperPlane",at:"handR",o:{component:"paperplane-plane",geometry:{["paperplane-plane"]:{type:'paperplane_plane',at,alpha}}}}];p.meta={grips:u<.5?{R:h}:{},release};return p;
    }
  });
})();
