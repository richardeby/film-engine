/* scenes/musicvideo/moves/carrywood.js [FIGURE move, Codex, 2026-12-04]: Carry an
   armful of firewood through two small travelling steps and a load hitch. opts: seed. 
   Shared objects switch reviewed; legacy travel props retained (top-level transform helpers). */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,S=.13;
  function foot(v,x,z){const w=U.seg(v,.62,1);return [x+2*S*U.smooth(w),F.ANKLE+.045*Math.sin(Math.PI*w)**2,z];}
  F.define('carrywood',{
    about:'take careful steps with an armful of logs and hitch the load higher',
    beats:2,accent:[0,.5],hold:null,travel:2*S,views:['3q','side'],
    pose(u,o){
      const hitch=U.pulse(u,.5,.16),p=F.stand({toe:0});
      p.root.x=2*S*u;p.root.y=.485-.007*U.dip(u,2);p.root.z=.008*Math.sin(T*u);
      p.legR.ik=foot(u,.065,.075);p.legL.ik=foot(U.fract(u-.5),u<.5?-.065:.195,-.075);
      p.spine.lean=-.035+.035*hitch;p.shrug=.08+.22*hitch;p.head.nod=.09;
      p.breath=.4+.04*U.hash(o.seed||0,2407);const r=F.solve(p),grips={};
      const c=V.add(r.neck,[.135,-.13+.025*hitch,0]);
      for(const [s,sg] of [['L',-1],['R',1]]){
        const at=V.add(c,[.025,-.034,sg*.135]),hint=[-.7,-.7,sg];
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'open',fingers:[0,.1,-sg]});grips[s]=at;
      }
      p.props=[];
      for(const [x,y,len] of [[-.025,0,.37],[.043,0,.42],[.01,.061,.36]])p.props.push({
        type:'block',at:V.add(c,[x,y,0]),axis:[0,0,1],len,r:.034,col:'#a84f2f',face:'#f3b553'});
      p.meta={grips,load:c};return p;
    }
  });
})();
