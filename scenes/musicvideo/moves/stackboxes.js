/* scenes/musicvideo/moves/stackboxes.js [FIGURE move, Codex, 2026-12-04]: Leg-driven lift onto a waiting base; the finished stack leaves and resets beyond the review frame. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  // One work station: an empty base arrives while the held carton is above it.
  // The completed stack leaves on the floor; its reset is beyond the review frame.
  const K=[{u:0,s:0,h:0,g:0},{u:.125,s:1,h:0,g:1},{u:.20,s:1,h:0,g:1},
    {u:.375,s:0,h:1,g:1},{u:.44,s:0,h:1,g:1},{u:.5,s:.237,h:.32/.495,g:1},
    {u:.55,s:.237,h:.32/.495,g:1},{u:.65,s:0,h:.32/.495,g:0},{u:1,s:0,h:0,g:0}].map(k=>({...k,stop:true}));
  const placeX=.34-.14*U.smooth(U.seg(.32/.495,.35,1));
  function baseX(u){return placeX+(2.8-placeX)*(1-U.smooth(U.seg(u,.375,.44))+U.smooth(U.seg(u,.65,.85)));}
  function carton(u){
    if(u<=.55){
      const h=U.track(K,u,'h');
      return [.34-.14*U.smooth(U.seg(h,.35,1)),.11+.495*h,0];
    }
    if(u<.85)return [baseX(u),.43,0];
    if(u<.90)return [2.8,U.lerp(.43,.11,U.smooth(U.seg(u,.85,.90))),0];
    return [U.lerp(2.8,.34,U.smooth(U.seg(u,.90,1))),.11,0];
  }
  F.define('stackboxes',{
    about:'squat, lift a carton onto a waiting box, and send the stack onward',
    beats:8,accent:[.125,.375,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const s=U.track(K,u,'s'),g=U.track(K,u,'g'),h=U.track(K,u,'h'),p=F.stand({width:.105,toe:0});
      p.root.y=.495-.295*s;p.root.x=-.09*s;p.spine.lean=.85*s;p.head.nod=.08-.32*s;
      p.breath=.45+.08*h+.025*U.hash(o.seed||0,709);
      const at=carton(u),r=F.solve(p),grips={};
      for(const [side,sg] of [['L',-1],['R',1]]){
        // Keep reaching at the release location when the finished stack rolls away.
        const c=u>.55?[placeX,.43,0]:at,contact=V.add(c,[-.015,.05,sg*.13]);
        let a=V.lerp(r['arm'+side].hand,contact,g);
        const d=V.sub(a,r['arm'+side].sh);
        if(g<1&&V.len(d)>.321)a=V.addk(r['arm'+side].sh,V.norm(d),.321);
        grip(p,r,side,a);if(g===1)grips[side]=contact;
      }
      p.props=[
        {piece:"objBox",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[baseX(u),.16,0],size:[.24,.32,.28],col:'#687bc0',top:'#92a7e1'}}}},
        {piece:"objBox",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at,size:[.22,.22,.26],col:'#ed9659',top:'#ffc578'}}}}
      ];
      p.meta={grips,carton:at,base:[baseX(u),.16,0],held:u>=.125&&u<=.55,
        support:u<=.20||u>=.90?'floor':u<=.55?'hands':u<.85?'stack':'offstage transfer'};
      return p;
    }
  });

})();
