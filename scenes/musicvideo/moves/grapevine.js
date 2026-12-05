/* scenes/musicvideo/moves/grapevine.js [FIGURE move, Codex, 2026-12-04]: Eight-beat grapevine right then left; cross behind, side, touch and clap on four/eight. opts: seed. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const EVENTS=[{end:0,s:'R',at:[0,F.ANKLE,.10]},
    {end:.125,s:'L',at:[-.16,F.ANKLE,.17]},{end:.25,s:'R',at:[0,F.ANKLE,.33]},
    {end:.375,s:'L',at:[0,F.ANKLE,.22]},{end:.5,s:'L',at:[0,F.ANKLE,.04]},
    {end:.625,s:'R',at:[-.16,F.ANKLE,-.03]},{end:.75,s:'L',at:[0,F.ANKLE,-.19]},
    {end:.875,s:'R',at:[0,F.ANKLE,-.08]}];
  F.define('grapevine',{
    about:'side, cross behind, side and touch with a clap, then back the other way',
    beats:8,accent:[0,.125,.25,.375,.5,.625,.75,.875],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const t=u<.90?u:u-1,feet={L:[0,F.ANKLE,-.19],R:[0,F.ANKLE,-.08]};let moving=0,lift=0;
      for(const e of EVENTS){
        if(t<e.end-.095)break;
        const w=U.seg(t,e.end-.095,e.end),q=U.smooth(U.seg(w,.22,.78));
        const at=V.lerp(feet[e.s],e.at,q);lift=.075*Math.sin(Math.PI*w)**2;at[1]+=lift;feet[e.s]=at;
        moving=e.s==='R'?1:-1;if(t<e.end)break;
      }
      const p=F.stand({toe:0,dip:.035});p.legL.ik=feet.L;p.legR.ik=feet.R;
      p.legL.knee=[1,.05,-.65];p.legR.knee=[1,.05,.65];
      p.root.x=(feet.L[0]+feet.R[0])*.5;p.root.z=(feet.L[2]+feet.R[2])*.5;
      const clap=Math.max(U.pulse(u,.375,.065),U.pulse(u,.875,.065));
      p.spine.lean=.025+.035*clap;p.head.nod=.04+.12*clap;p.spine.side=.025*moving*lift/.075;
      p.breath=.4+.03*U.hash(o.seed||0,1112);
      for(const [s,sg] of [['L',-1],['R',1]]){
        Object.assign(p['arm'+s],{ik:[.04+.18*clap-sg*moving*.04*lift/.075,-.275+.19*clap,sg*(.13-.10*clap)],elbow:[-.55,-.8,sg*.8],hand:'open',fingers:[1,0,-sg*.5]});
      }
      p.meta={feet,clap};return p;
    }
  });
})();
