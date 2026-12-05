/* scenes/musicvideo/moves/laptop.js [FIGURE move, Codex, 2026-12-04]: Seated alternating taps at a box desk with a hinged plain laptop. 
   Props switched to shared EXPLAIN objects (job49-switch-c). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  // Rounded projected panel; a shifted inset leaves a dark crescent away from the light.
  

  
  F.define('laptop',{
    about:'sit at a desk and type alternating eighth notes on a laptop',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,width:.075});p.root.x=-.17;p.root.y=.32;
      p.spine.lean=.15;p.head.nod=.27+.025*U.dip(u,2);p.breath=.4+.04*Math.sin(TAU*u+U.hash(o.seed||0,603));
      const r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const a=[.105,.492+.007*(.5+.5*Math.cos(TAU*2*u+(sg<0?Math.PI:0))),sg*.063];
        grip(p,r,side,a);p['arm'+side].hand='open';p['arm'+side].fingers=[1,-.15,0];grips[side]=a;
      }
      p.props=[{piece:"objSeat", at:"pelvis", o:{component:"body", geometry:{"body":{type:'box',at:[-.22,.125,0],size:[.23,.25,.30],col:'#5567a9',depth:.08}}}},
        {piece:"objDesk", at:[0,0,0], o:{component:"top", geometry:{"top":{type:'box',at:[.255,.235,0],size:[.30,.47,.44],col:'#a65ac0',top:'#cc85d4'}}}},
        {piece:"objLaptop", at:"handL", o:{component:"body", geometry:{"body":{type:'laptop',at:[.15,.48,0]}}}}];p.meta={grips};return p;
    }
  });
})();
