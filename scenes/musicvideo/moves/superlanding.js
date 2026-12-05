/* scenes/musicvideo/moves/superlanding.js [FIGURE move, Codex, 2026-12-04]: Eight-beat hero landing.
   Jump, land on 3 with a low knee and floor fist, hold, stand, reset feet. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,k:0,j:0},{u:.08,k:.12,j:0},{u:.16,k:.1,j:.26},{u:.25,k:1,j:0},
    {u:.39,k:1,j:0},{u:.65,k:0,j:0},{u:1,k:0,j:0}].map(k=>({...k,stop:true}));
  const floorFist=[.29,.03,.15];
  F.define('superlanding',{
    about:'jump into a knee down and fist down hero landing then stand tall',
    beats:8,accent:[.25],hold:[.28,.39],travel:0,views:['side','3q'],
    pose(u,o){
      const k=U.track(K,u,'k'),j=U.track(K,u,'j'),p=F.stand({width:.1,dip:.018,toe:0});
      p.root.x=-.065*k;p.root.y=.487-.284*k+j;p.spine.lean=1.28*k;p.head.nod=.3*k;
      p.breath=.32+.025*U.hash(o.seed||0,2606);
      // Both feet travel only during the jump. Reset them one at a time after standing.
      const flight=U.smooth(U.seg(u,.10,.22)),backL=U.smooth(U.seg(u,.70,.77)),backR=U.smooth(U.seg(u,.83,.92));
      const leftX=.19*flight*(1-backL),rightX=-.19*flight*(1-backR);
      const lift=t=>.065*Math.pow(Math.sin(Math.PI*t),2);
      p.legL.ik=[leftX,F.ANKLE+j+lift(U.seg(u,.68,.79)),-.10];
      const pitch=.75*flight*(1-backR),ank=F.footAt(rightX+F.BONES.ball,.10,pitch,'ball');
      p.legR.foot=pitch;p.legR.ik=V.add(ank,[0,j+lift(U.seg(u,.81,.94)),0]);
      // Keep the recovering pelvis between the two wide foot plants.
      p.root.y-=.04*flight*(1-U.smooth(U.seg(u,.81,.94)))*(1-k);
      p.armL.swing=-1.3*k;p.armL.spread=.24;p.armL.bend=.20;p.armL.hand='fist';
      p.armR.swing=.05;p.armR.bend=.22;p.armR.hand='fist';
      const contact=U.smooth(U.seg(u,.16,.25))*(1-U.smooth(U.seg(u,.39,.57)));
      const r=F.solve(p),h=[-.6,0,1],target=V.lerp(r.armR.hand,floorFist,contact);target[1]=Math.max(.03,target[1]);
      const d=V.len(V.sub(target,r.armR.sh));
      // Keep a soft elbow in flight instead of hitting the straight-arm IK singularity.
      const reach=d>.28?.28+.025*(1-Math.exp(-(d-.28)/.025)):d;
      const safe=V.addk(r.armR.sh,V.norm(V.sub(target,r.armR.sh)),reach),q=F.ik(r.armR.sh,safe,F.BONES.upper,F.BONES.fore+F.HAND,h);
      p.armR.ik=V.addk(q.end,V.norm(V.sub(q.mid,q.end)),F.HAND);p.armR.from='floor';p.armR.elbow=h;
      p.armR.w=1;
      p.props=[{piece:"objGlow",at:"ankleR",o:{component:"glow",geometry:{"glow":{type:'glow',at:[.15,.035,0],r:.32,a:.5*U.pulse(u,.25,.035),col:'#50dcff'}}}}];
      p.meta={floorFist,contact:contact===1};return p;
    }
  });
})();
