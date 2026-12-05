/* scenes/musicvideo/moves/frisbee.js [FIGURE move, Codex, 2026-12-04]: Four-beat backhand: coil, release on beat three, hold and reload a fresh disc. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[[0,.17,-.12,.10,0],[.22,.17,-.08,-.09,-.32],[.36,.17,-.08,-.09,-.32],[.5,.23,-.09,.24,.24],[.59,.17,-.08,.31,.35],[.72,.17,-.08,.31,.35],[.94,.17,-.12,.10,0],[1,.17,-.12,.10,0]].map(a=>({u:a[0],x:a[1],y:a[2],z:a[3],tw:a[4],stop:true}));
  
  function body(u,o){const p=F.stand({width:.115,stagger:.06,toe:0,dip:.025});p.spine.twist=U.track(K,u,'tw');p.root.z=.06*p.spine.twist;p.spine.lean=.04;p.head.turn=.16*p.spine.twist;p.breath=.4;
    Object.assign(p.armR,{ik:['x','y','z'].map(f=>U.track(K,u,f)),elbow:[-.6,-.8,.8],hand:u<.5||u>.86?'fist':'open'});p.armL.swing=.1;p.armL.bend=.55;p.armL.spread=.2+.02*U.hash(o.seed||0,17003);p.armL.hand='open';return p;}
  const offset=[.035,0,.067],contact=V.add(F.solve(body(.5,{})).armR.hand,offset);
  F.define('frisbee',{
    about:'coil across the chest and release a level backhand disc on beat three',
    beats:4,accent:[.5],hold:[.60,.72],travel:0,views:['front','3q'],
    pose(u,o){const p=body(u,o),r=F.solve(p),held=V.add(r.armR.hand,offset);let at=held,alpha=1;
      if(u>=.5&&u<.78){const t=(u-.5)/.28;at=V.add(contact,[.85*t,0,2.2*t]);alpha=1-U.smooth(U.seg(t,.72,1));}
      else if(u>=.78){const t=U.smooth(U.seg(u,.78,.94));at=V.lerp(V.add(contact,[.85,0,2.2]),held,t);alpha=U.smooth(U.seg(u,.94,1));}
      p.props=[{piece:"objFrisbee",at:"handR",o:{component:"frisbee-disc",geometry:{"frisbee-disc":{type:'frisbee_disc',at,alpha}}}}];p.meta={grips:u<.5||u>=.94?{R:r.armR.hand}:{},disc:at,release:contact};return p;}
  });
})();
