/* scenes/musicvideo/moves/breakfreeze.js [FIGURE move, Codex, 2026-12-04]: Eight-beat
   chair freeze: crouch, plant right palm, float bent legs by beat 3, hold, set down
   and stand. opts: seed (free arm flourish). Exact hand-centre IK keeps the palm planted. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const PALM=[-.19,.03,.16],POLE=[-.55,-.45,.7];
  const K=[{u:0,y:.49,x:0,lean:0,side:0},{u:.125,y:.18,x:.015,lean:-1.0,side:.18},
    {u:.25,y:.23,x:.015,lean:-1.38,side:.38},{u:.5,y:.23,x:.015,lean:-1.38,side:.38},
    {u:.625,y:.18,x:.015,lean:-1.0,side:.18},{u:.875,y:.49,x:0,lean:0,side:0},
    {u:1,y:.49,x:0,lean:0,side:0}].map(k=>({...k,stop:true}));
  F.define('breakfreeze',{
    about:'drop to a planted palm, float bent legs in a chair freeze, then stand',
    beats:8,accent:[.25],hold:[.25,.5],travel:0,views:['side','3q'],
    pose(u,o){
      const a=.97+.06*U.hash(o.seed||0,3810),p=F.stand({toe:0});
      p.root.y=U.track(K,u,'y');p.root.x=U.track(K,u,'x');p.spine.lean=U.track(K,u,'lean');
      p.spine.side=U.track(K,u,'side');p.head.nod=.16;
      const floating=U.smooth(U.seg(u,.145,.25))*(1-U.smooth(U.seg(u,.5,.60)));
      p.root.z=.025*floating;
      for(const [side,sign] of [['L',-1],['R',1]]){
        const k=floating,travel=U.smooth(U.seg(k,.15,1));
        p['leg'+side].ik=[-.08*travel,F.ANKLE+(.34+(sign<0?.035:0))*k,
          sign*(.075+.13*U.smooth(U.seg(k,.06,.55)))];
        p['leg'+side].knee=[1,0,sign*.1];
      }
      const flourish=U.smooth(U.seg(u,.025,.125))*(1-U.smooth(U.seg(u,.625,.85)));
      Object.assign(p.armL,{swing:.05+.85*flourish,spread:.14+.65*flourish,bend:.3,hand:'open'});
      Object.assign(p.armR,{swing:.05+.8*flourish,spread:.14,bend:.8,hand:'open',fingers:[1,0,0]});
      const contact=U.smooth(U.seg(u,.06,.125))*(1-U.smooth(U.seg(u,.625,.77)));
      p.breath=.3;
      const r=F.solve(p),target=V.lerp(r.armR.hand,PALM,contact);
      const q=F.ik(r.armR.sh,target,F.BONES.upper,F.BONES.fore+F.HAND,POLE);
      p.armR.ik=V.addk(q.end,V.norm(V.sub(q.mid,q.end)),F.HAND);
      p.armR.from='floor';p.armR.elbow=POLE;p.armR.w=1;
      p.armL.spread+=.025*(a-1);
      return p;
    }
  });
})();
