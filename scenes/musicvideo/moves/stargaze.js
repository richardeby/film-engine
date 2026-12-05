/* scenes/musicvideo/moves/stargaze.js [FIGURE move, Codex, 2026-12-04]: Lie back,
   cradle the head, point and trace three stars, then rest again. opts: seed, t. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  F.define('stargaze',{
    about:'lie back with hands behind the head and trace a constellation overhead',
    beats:8,accent:[.25,.375,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({x:.29,toe:0,width:.085}),k=U.smooth(U.seg(u,.08,.25))*(1-U.smooth(U.seg(u,.625,.85)));
      p.root.x=0;p.root.y=.105;p.spine.lean=-1.5;p.head.nod=-.12;
      p.legL.knee=p.legR.knee=[.2,1,0];p.breath=.25+.10*Math.sin((o.t===undefined?T*u:o.t)+U.hash(o.seed||0,2409));
      const r=F.solve(p),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const rest=V.add(r.head,[-.07,-.03,sg*.07]);
        const trace=[r.neck[0]+.025+.055*Math.sin(T*2*u),r.neck[1]+.27,.15+.035*Math.cos(T*2*u)];
        const at=s==='L'?rest:V.lerp(rest,trace,k),hint=[-.6,-.2,sg*1.5];
        if(s==='R')at[0]-=.12*Math.sin(Math.PI*k);
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:s==='R'&&k>.25?'point':'open',fingers:s==='R'?[0,1,0]:[0,0,-sg]});
        if(s==='L'||k===0)grips[s]=at;
      }
      p.meta={grips};return p;
    }
  });
})();
