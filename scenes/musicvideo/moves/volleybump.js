/* scenes/musicvideo/moves/volleybump.js [FIGURE move, Codex, 2026-12-04]: Two-beat forearm pass: load the knees, extend a joined platform on beat two, recover. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[[0,0],[.28,0],[.5,1],[.60,1],[.88,0],[1,0]].map(a=>({u:a[0],k:a[1],stop:true}));
  function body(u,o){const k=U.track(K,u,'k'),p=F.stand({width:.15,dip:.10-.055*k,toe:0});p.spine.lean=.19-.10*k;p.head.nod=-.16;p.head.tilt=.025*U.hash(o.seed||0,17009);p.breath=.4;
    for(const [side,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+side],{ik:[.28+.012*k,-.115+.045*k,sg*.024],elbow:[-.6,-.65,sg*.4],hand:'fist'});return p;}
  const r0=F.solve(body(.5,{})),platform=V.lerp(V.lerp(r0.armL.el,r0.armL.wrist,.70),V.lerp(r0.armR.el,r0.armR.wrist,.70),.5),hit=V.add(platform,[0,.089,0]);
  const BK=[[0,hit[0]+.55,1.45],[.35,hit[0]+.13,1.02],[.5,hit[0],hit[1]],[.72,hit[0]+.6,1.37],[1,hit[0]+.55,1.45]].map(a=>({u:a[0],x:a[1],y:a[2],stop:a[0]===0||a[0]===1}));
  F.define('volleybump',{
    about:'drive through the legs to pop a volleyball from joined forearms',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){const p=body(u,o);let i=0;while(i<BK.length-2&&u>BK[i+1].u)i++;const a=BK[i],b=BK[i+1],t=(u-a.u)/(b.u-a.u);
      const at=[U.lerp(a.x,b.x,t),U.lerp(a.y,b.y,t),0];if(i===2)at[1]+=.15*Math.sin(Math.PI*t);
      // Finish the high return smoothly before the next approach; no ball teleport at the seam.
      if(i===0||i===3){const e=U.smooth(t);at[0]=U.lerp(a.x,b.x,e);at[1]=U.lerp(a.y,b.y,e);}
      p.props=[{piece:'objBall',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'ball',at,r:.065,col:'#ffd66e'}}}}];p.meta={ball:at,contact:hit,platform};return p;}
  });
})();
