/* scenes/musicvideo/moves/canoe.js [FIGURE move, Codex, 2026-12-04]: Four seated strokes; switch paddle sides after each pair. A rigid shaft has two exact grips. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  
  function grip(p,r,side,at){const h=[-.5,-.8,side==='R'?.8:-.8],k='arm'+side,q=F.ik(r[k].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[k],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  F.define('canoe',{
    about:'reach and pull a single paddle with two strokes on each side',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const a=T*4*u,stroke=Math.cos(a),lift=.5-.5*stroke;
      // Change sides above the bow during the recovery of strokes two and four.
      const side=1-2*U.smooth(U.seg(u,.36,.49))+2*U.smooth(U.seg(u,.86,.99));
      const p=F.stand({toe:0});p.root.y=.315;p.root.x=-.07;p.spine.lean=.08+.12*Math.sin(a);p.spine.twist=.10*side*stroke;
      p.legL.ik=[.24,.095,-.095];p.legR.ik=[.24,.095,.095];p.head.nod=.1;p.breath=.4+.03*U.hash(o.seed||0,17002);
      const lower=[.09-.06*stroke,.44+.025*lift,.10*side],axis=V.norm([-.16,.88,-.44*side]);
      const upper=V.addk(lower,axis,.12);
      // Carry the same two grips around the bow; neither hand crosses the other.
      const grR=lower,grL=upper,r=F.solve(p);
      grip(p,r,'R',grR);grip(p,r,'L',grL);
      const blade=V.addk(lower,axis,-.30),tip=V.addk(lower,axis,-.40);
      p.props=[{piece:"objCanoe",at:"ankleL",o:{component:"canoe-hull",geometry:{"canoe-hull":{type:'canoe_hull',at:[0,.035,-.012],side:-1,depth:.03}}}},{piece:"objCanoe",at:"ankleR",o:{component:"canoe-hull",geometry:{"canoe-hull":{type:'canoe_hull',at:[0,.035,.012],side:1}}}},
        {piece:"objPaddle",at:"pelvis",o:{component:"support",geometry:{"support":{type:'stick',a:[-.17,.21,-.15],b:[-.17,.21,.15],r:.035,col:'#e8aa55'}}}},
        {piece:"objPaddle",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(upper,axis,.045),b:tip,r:.009,col:'#f3cb79'}}}},
        {piece:"objPaddle",at:"ankleR",o:{component:"block",geometry:{"block":{type:'block',at:blade,axis,len:.18,r:.037,col:'#e9a64c',face:'#ffe093'}}}},
        {piece:"objGlow",at:"ankleR",o:{component:"glow",geometry:{"glow":{type:'glow',at:tip,r:.10,col:'#75ddfa',a:.65*(1-lift)}}}}];
      p.meta={grips:{L:grL,R:grR},blade:tip};return p;
    }
  });
})();
