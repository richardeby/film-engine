/* scenes/musicvideo/moves/testtube.js [FIGURE move, Codex, 2026-12-04]: Lift, light check and swirl, then lower vertically into the rack; opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';

  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const windowAt=(u,a,b,c,d)=>ease(u,a,b)*(1-ease(u,c,d));
  function grip(p,r,side,at,shape='fist') {
    const key='arm'+side,h=[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:shape});
  }
  function body(u,o,lean=.055) {
    const p=F.stand({width:.078,toe:0,dip:.008});
    p.spine.lean=lean;p.head.nod=.24;
    p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,1601));
    return p;
  }
  function bench(top=.55) {
    return [{piece:"objWorkbench",at:"handR",o:{component:"top",geometry:{"top":{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:"objWorkbench",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  // A rounded glass silhouette with a shaded side, liquid and a narrow highlight.
  // 'at' is the neck grip; all dimensions are in figure units.
  

  
  F.define('testtube',{
    about:'lift a glowing test tube beside the face, swirl it and return it to the rack',
    beats:4,accent:[.25,.5],hold:[.30,.56],travel:0,views:['side','3q'],
    pose(u,o){
      const lift=windowAt(u,.04,.25,.64,.875),swirl=windowAt(u,.25,.32,.53,.62),a=TAU*8*u;
      const p=body(u,o,.06-.035*lift);p.head.nod=.27-.35*lift;p.head.turn=.12*lift;
      const rest=[.245,.688,-.06],clear=[.245,.805,-.06],high=[.235,.875,.075];
      // Clear the rack vertically before moving sideways; reverse that path to land.
      const R=u<.13?V.lerp(rest,clear,ease(u,.04,.13)):
        u<.64?V.lerp(clear,high,ease(u,.13,.25)):
        u<.77?V.lerp(high,clear,ease(u,.64,.77)):V.lerp(clear,rest,ease(u,.77,.875));
      R[0]+=.009*Math.cos(a)*swirl;R[2]+=.009*Math.sin(a)*swirl;
      const L=[.145,.585,-.15],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');
      const axis=V.norm([.12*Math.sin(a)*swirl,1,.12*Math.cos(a)*swirl]);
      p.props=[...bench(.54),
        {piece:"objTestTubeRack",at:"handR",o:{component:"base",geometry:{"base":{type:'box',at:[.245,.549,-.06],size:[.15,.018,.25],col:'#7153ad',top:'#ab83d3'}}}},
        ...[-.17,.05].map(z=>({piece:"objTestTubeRack",at:z===-.17?'handL':'handR',o:{component:"support",geometry:{"support":stick([.18,.557,z],[.18,.65,z],.008,'#bd91e3')}}})),
        ...[.18,.31].map(x=>({piece:"objTestTubeRack",at:x===.18?'handL':'handR',o:{component:"support",geometry:{"support":stick([x,.648,-.17],[x,.648,.05],.007,'#bc94e1')}}})),
        ...[-.17,-.02,.05].map(z=>({piece:"objTestTubeRack",at:z===-.17?'handL':'handR',o:{component:"support",geometry:{"support":stick([.18,.648,z],[.31,.648,z],.006,'#bc94e1')}}})),
        {piece:"objTestTube",at:"handR",o:{component:"body",geometry:{"body":{type:'testtube_glass',at:R,axis,tilt:.005*Math.sin(a)*swirl,col:'#df5bba',glow:.3*U.dip(u,4)*lift}}}},
        {piece:"objGlow",at:"handR",o:{component:"glow",geometry:{"glow":{type:'glow',at:V.addk(R,axis,-.08),r:.03,col:'#f96bd4',a:.18*U.dip(u,4)*lift}}}}];
      p.meta={grips:{L,R},tubeNeck:R,tubeBottom:V.addk(R,axis,-.13),rackNeck:rest};return p;
    }
  });
})();
