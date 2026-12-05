/* scenes/musicvideo/moves/standup.js [FIGURE move, Codex, 2026-12-04]: Four-beat joke.
   Lean into the setup, open both arms and shrug on beat four, recover. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,k:0},{u:.55,k:0},{u:.75,k:1},{u:.83,k:1},{u:1,k:0}].map(k=>({...k,stop:true}));
  F.define('standup',{
    about:'lean into a joke and throw both arms wide for the punchline shrug',
    beats:4,accent:[.75],hold:[.75,.83],travel:0,views:['3q','front'],
    pose(u,o){
      const k=U.track(K,u,'k'),setup=U.pulse(u,.42,.35)*(1-k),p=F.stand({dip:.012+.012*k,toe:0});
      p.spine.lean=.04+.15*setup-.07*k;p.shrug=.65*k;p.head.tilt=-.14*k;p.head.nod=.08*setup-.07*k;
      p.breath=.4+.025*U.hash(o.seed||0,2305);
      Object.assign(p.armR,{ik:[-.025+.035*k,-.005-.025*k,.24+.09*k],elbow:[-.55,-.7,1],hand:'fist'});
      Object.assign(p.armL,{ik:[.12-.06*k,-.20+.16*k,-.18-.15*k],elbow:[-.55,-.7,-1],hand:'open'});
      const r=F.solve(p),h=r.armR.hand,axis=V.norm([.25,1,-.08]);
      p.props=[{type:'stick',a:V.addk(h,axis,-.04),b:V.addk(h,axis,.05),r:.013,col:'#536aa9'},
        {type:'ball',at:V.addk(h,axis,.07),r:.028,col:'#a9e5ed'}];
      p.meta={grips:{R:h},micHead:V.addk(h,axis,.07)};return p;
    }
  });
})();
