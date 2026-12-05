/* scenes/musicvideo/moves/swim.js [FIGURE move, Codex, 2026-12-04]: Freestyle in
   suspension: long underwater pulls, bent recovery, hip kicks and side breathing. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  F.define('swim',{
    about:'alternate freestyle pulls and high recoveries with a small flutter kick',
    beats:4,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.base();p.ground='fixed';p.root.y=.53;p.spine.lean=1.56;
      p.spine.side=.035*Math.sin(U.TAU*u);p.head.nod=-.18;
      p.head.turn=.85*U.pulse(u,.68,.18);p.breath=.35+.08*Math.sin(U.TAU*u+U.hash(o.seed||0,909));
      for(const [s,z,off] of [['R',1,0],['L',-1,.5]]){
        const t=U.fract(u+off),a=U.TAU*t;
        Object.assign(p['leg'+s],{swing:-1.53+.09*Math.sin(U.TAU*6*u+off*U.TAU),bend:.12+.08*Math.sin(U.TAU*6*u+off*U.TAU-.5),spread:.04,foot:.45,toe:0});
        // Reach forward at entry, sweep underneath, then recover outside the torso.
        const r=F.solve(p),sh=r['arm'+s].sh;
        const at=V.add(sh,[.275*Math.cos(a),-.18*Math.sin(a),z*(.025+.06*(1-Math.sin(a)))]);
        Object.assign(p['arm'+s],{ik:at,from:'floor',elbow:[-.4,.5,z*1.2],hand:'open',fingers:[1,0,0]});
      }
      return p;
    }
  });
})();
