/* scenes/musicvideo/moves/locking.js [FIGURE move, Codex, 2026-12-04]: Four-beat funk:
   side point, bent-knee lock, wrist roll, clap then point. opts: seed (body groove). */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U;
  const K=[{u:0,r:[.02,-.015,.37],l:[.04,-.22,-.19],d:.02},
    {u:.17,r:[.02,-.015,.37],l:[.04,-.22,-.19],d:.02},
    {u:.25,r:[.17,-.08,.22],l:[.17,-.08,-.22],d:.085},
    {u:.34,r:[.17,-.08,.22],l:[.17,-.08,-.22],d:.085},
    {u:.5,r:[.04,.015,.30],l:[.07,-.24,-.18],d:.025},
    {u:.64,r:[.04,.015,.30],l:[.07,-.24,-.18],d:.025},
    {u:.75,r:[.23,-.07,.03],l:[.23,-.07,-.03],d:.045},
    {u:.84,r:[.02,-.015,.37],l:[.04,-.22,-.19],d:.02},
    {u:1,r:[.02,-.015,.37],l:[.04,-.22,-.19],d:.02}].map(k=>({...k,stop:true}));
  F.define('locking',{
    about:'side point, low funk lock, wrist roll, then clap and point again',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3802),p=F.stand({width:.11,dip:U.track(K,u,'d')});
      p.root.z=.02*a*Math.cos(U.TAU*u);p.spine.lean=.08;p.head.turn=.28*(1-U.pulse(u,.4,.3));
      p.head.nod=.05+.13*U.dip(u,4);p.breath=.5;
      for(const [s,key,sign] of [['R','r',1],['L','l',-1]])Object.assign(p['arm'+s],{
        ik:[0,1,2].map(j=>U.track(K,u,k=>k[key][j])),elbow:[-.5,-.8,sign],hand:'open'});
      if(u<.21||u>.80)p.armR.hand='point';
      // The hand circles outside the head; fingers rotate with the wrist roll on beat 3.
      const roll=U.smooth(U.seg(u,.40,.62)),q=U.TAU*roll,gate=Math.sin(Math.PI*roll)**2;
      p.armR.ik[0]+=.026*Math.sin(q)*gate;p.armR.ik[1]+=.035*gate;
      p.armR.fingers=[Math.sin(q),Math.cos(q),.15];
      if(p.armR.hand==='point')p.armR.fingers=[0,0,1];
      return p;
    }
  });
})();
