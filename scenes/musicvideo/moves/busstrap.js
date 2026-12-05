/* scenes/musicvideo/moves/busstrap.js [FIGURE move, Codex, 2026-12-04]: Four beats: suspended strap, ride sway, catch-step landing on three and reset. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  const arc=(a,b,w)=>[U.lerp(a,b,U.smooth(w)),F.ANKLE+.055*Math.sin(Math.PI*w)**2,.075];
  F.define('busstrap',{
    about:'hold a hanging strap, sway with the bus and catch a lurch on three',
    beats:4,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const catchStep=ease(u,.32,.5)*(1-ease(u,.72,.92)),lurch=U.pulse(u,.5,.18),sway=Math.sin(TAU*u);
      const p=F.stand({toe:0,dip:.015+.025*lurch});p.root.x=.025*sway+.045*catchStep;
      p.root.z=.012*sway;p.spine.lean=.07*sway+.16*lurch;p.head.nod=.09*lurch;
      p.spine.side=.035*sway;p.breath=.35+.025*U.hash(o.seed||0,3904);
      p.legR.ik=u<.32?[0,F.ANKLE,.075]:u<.5?arc(0,.13,(u-.32)/.18):u<.72?[.13,F.ANKLE,.075]:u<.92?arc(.13,0,(u-.72)/.20):[0,F.ANKLE,.075];
      p.armL.swing=-.18*lurch;p.armL.spread=.12+.3*lurch;p.armL.bend=.18;p.armL.hand='open';
      const R=[.055,1.015,.18],r=F.solve(p);grip(p,r,'R',R,[-.4,-.3,1]);
      p.props=[{piece:"objBusStrap",at:"handR",o:{component:"strap",geometry:{"strap":{type:'stick',a:[.055,1.31,.18],b:[.055,1.085,.18],r:.013,col:'#527ec0'}}}},
        {piece:"objBusStrap",at:"handR",o:{component:"loop-left",geometry:{"loop-left":{type:'stick',a:[.055,1.085,.18],b:[.055,1.015,.13],r:.009,col:'#f5ad4d'}}}},
        {piece:"objBusStrap",at:"handR",o:{component:"loop-right",geometry:{"loop-right":{type:'stick',a:[.055,1.085,.18],b:[.055,1.015,.23],r:.009,col:'#f5ad4d'}}}},
        {piece:"objBusStrap",at:"handR",o:{component:"grip",geometry:{"grip":{type:'stick',a:[.055,1.015,.13],b:[.055,1.015,.23],r:.012,col:'#ffd270'}}}}];
      p.meta={grips:{R},strapAnchor:[.055,1.31,.18]};return p;
    }
  });

})();
