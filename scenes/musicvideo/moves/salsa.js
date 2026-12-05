/* scenes/musicvideo/moves/salsa.js [FIGURE move, Codex, 2026-12-04]: Eight-beat salsa basic, forward 1-2-3, hold 4, back 5-6-7, hold 8. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const EVENTS=[{end:0,s:'L',at:[.13,F.ANKLE,-.08]},
    {end:.125,s:'R',at:[0,F.ANKLE,.08]},{end:.25,s:'L',at:[0,F.ANKLE,-.08]},
    {end:.5,s:'R',at:[-.13,F.ANKLE,.08]},{end:.625,s:'L',at:[0,F.ANKLE,-.08]},
    {end:.75,s:'R',at:[0,F.ANKLE,.08]}];
  const H=[{u:0,z:-.03,r:.07},{u:.125,z:.03,r:-.07},{u:.25,z:-.03,r:.07},
    {u:.375,z:-.03,r:.07},{u:.5,z:.03,r:-.07},{u:.625,z:-.03,r:.07},
    {u:.75,z:.03,r:-.07},{u:.875,z:.03,r:-.07},{u:1,z:-.03,r:.07}].map(k=>({...k,stop:true}));
  F.define('salsa',{
    about:'forward and back salsa basic with Cuban hips and pauses on four and eight',
    beats:8,accent:[0,.125,.25,.5,.625,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const t=u<.90?u:u-1,feet={L:[0,F.ANKLE,-.08],R:[0,F.ANKLE,.08]};let lift=0;
      for(const e of EVENTS){
        if(t<e.end-.095)break;
        const w=U.seg(t,e.end-.095,e.end),q=U.smooth(U.seg(w,.2,.8));
        const at=V.lerp(feet[e.s],e.at,q);lift=.055*Math.sin(Math.PI*w)**2;at[1]+=lift;feet[e.s]=at;
        if(t<e.end)break;
      }
      const p=F.stand({toe:0,width:.08,dip:.027});p.legL.ik=feet.L;p.legR.ik=feet.R;
      p.root.x=(feet.L[0]+feet.R[0])*.5;p.root.z=U.track(H,u,'z');
      p.hips.roll=U.track(H,u,'r');p.hips.yaw=.07*Math.sin(U.TAU*u);p.spine.twist=-p.hips.yaw;
      p.spine.lean=.025;p.head.nod=.035;p.breath=.4+.03*U.hash(o.seed||0,1111);
      for(const [s,sg] of [['L',-1],['R',1]])Object.assign(p['arm'+s],{swing:-.12+sg*.12*Math.sin(U.TAU*u),spread:.45,bend:1.95,hand:'open',fingers:[.8,.3,sg*.3]});
      p.meta={feet,stepLift:lift};return p;
    }
  });
})();
