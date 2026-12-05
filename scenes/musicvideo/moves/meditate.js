/* scenes/musicvideo/moves/meditate.js [FIGURE move, Codex, 2026-12-04]:
   Eight-beat cross-legged breath with still head and hands on knees. opts: seed, t. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('meditate',{about:'rest cross legged with open palms and take one slow deep breath',beats:8,accent:[],hold:[0,1],travel:0,views:['front','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.y=.105;p.spine.lean=.035;p.head.nod=.04;p.breath=.42+.35*Math.sin((o.t===undefined?U.TAU*u:o.t*.7)+.15*U.hash(o.seed||0,2505));
      Object.assign(p.legR,{ik:[.20,.14,-.08],knee:[.6,-.15,1],yaw:-.5});Object.assign(p.legL,{ik:[.14,.060,.08],knee:[.6,-.15,-1],yaw:.5});
      const r=F.solve(p),grips={};
      for(const [s,z] of [['L',-1],['R',1]]){const at=V.add(r['leg'+s].knee,[0,.052,0]),h=[-.7,-.4,z*.7],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open',fingers:[1,.15,0]});grips[s]=at;}
      p.meta={grips};return p;
    }});
})();
