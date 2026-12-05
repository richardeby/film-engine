/* scenes/musicvideo/moves/pickup.js [FIGURE move, Codex, 2026-12-04]: Squat to side grips, stand with the box, then replace it on the same floor spot. 
   Shared source geometry uses library pieces; prop transforms traverse its points. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract by HAND along the solved forearm.
  function grip(p, r, side, at, hint) {
    const key='arm'+side, h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }

  const K=[{u:0,k:0,h:0,g:0},{u:.125,k:1,h:0,g:1},{u:.25,k:1,h:0,g:1},
    {u:.375,k:0,h:1,g:1},{u:.625,k:0,h:1,g:1},{u:.75,k:1,h:0,g:1},
    {u:.875,k:1,h:0,g:1},{u:1,k:0,h:0,g:0}].map(k=>({...k,stop:true}));
  F.define('pickup',{
    about:'squat to pick up a box, stand and hold, then set it back on the floor',
    beats:8,accent:[.125,.375,.75],hold:[.375,.625],travel:0,views:['side','3q'],
    pose(u,o){
      const k=U.track(K,u,'k'),h=U.track(K,u,'h'),g=U.track(K,u,'g'),p=F.stand({width:.105,toe:0});
      p.root.y=.495-.295*k;p.root.x=-.09*k;p.spine.lean=.85*k;p.head.nod=.08-.32*k;
      p.breath=.45+.12*h+.02*U.hash(o.seed||0,607);
      // The floor box sits ahead of the knees; draw it inward as the legs extend.
      const at=[.34-.14*U.smooth(U.seg(h,.35,1)),.11+.48*h,0],r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        const contact=V.add(at,[-.015,.05,sg*.13]);
        // Before contact, move the fist from its relaxed position instead of blending
        // toward an unreachable floor wrist while the torso is still high.
        let a=V.lerp(r['arm'+side].hand,contact,g);
        const shoulder=r['arm'+side].sh,d=V.sub(a,shoulder);
        if(g<1&&V.len(d)>.321)a=V.addk(shoulder,V.norm(d),.321);
        grip(p,r,side,a);grips[side]=contact;
      }
      p.props=[{piece:"objBox",at:[0,0,0],o:{component:"body",geometry:{["body"]:{type:'box',at,size:[.22,.22,.26],col:'#e58156',top:'#ffb66f',depth:-.025}}}}];
      p.meta={grips:g===1?grips:{},held:h>0};return p;
    }
  });
})();
