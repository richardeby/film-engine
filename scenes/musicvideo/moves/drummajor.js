/* scenes/musicvideo/moves/drummajor.js [FIGURE move, Codex, 2026-12-04]: Four-beat parade march.
   Alternate high knees with eased landings; right-hand staff spins once per beat. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  F.define('drummajor',{
    about:'march with proud high knees and twirl a gold tipped staff each beat',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.014+.012*U.dip(u,4)}),a=.97+.06*U.hash(o.seed||0,2311);
      for(const [s,offset,sg] of [['R',0,1],['L',.25,-1]]){
        const v=U.fract((u-offset)*2),w=U.seg(v,0,.5),lift=v<.5?Math.sin(Math.PI*w)**2:0;
        const reach=v<.5?Math.sin(Math.PI*U.smooth(U.seg(w,.18,.82)))**2:0;
        p['leg'+s].ik=[.17*reach,F.ANKLE+.19*lift*a,sg*.075];
      }
      p.head.nod=-.18;p.spine.lean=-.025;p.breath=.6;p.root.z=.012*Math.cos(U.TAU*2*u);
      Object.assign(p.armL,{ik:[.015,-.23,-.13],elbow:[-.3,-.3,-1.5],hand:'fist'});
      Object.assign(p.armR,{ik:[.10,-.06,.30],elbow:[-.55,-.75,1],hand:'fist'});
      const r=F.solve(p),h=r.armR.hand,t=U.TAU*4*u,axis=[Math.sin(t),Math.cos(t),0];
      const bottom=V.addk(h,axis,-.28),top=V.addk(h,axis,.28);
      p.props=[{piece:"objMace",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:bottom,b:top,r:.009,col:'#b6ddec'}}}},
        {piece:"objMace",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:top,r:.034,col:'#ffc84e'}}}},
        {piece:"objMace",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:bottom,r:.016,col:'#ca64e8'}}}},
        {piece:"objMace",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:h,r:.018,col:'#775cc5'}}}}];
      p.meta={grips:{R:h},staffEnds:[bottom,top]};return p;
    }
  });
})();
