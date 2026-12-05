/* scenes/musicvideo/moves/mime.js [FIGURE move, Codex, 2026-12-04]: Eight beats finding an invisible wall.
   Palms share one floor plane, slide vertically and outward, feel its edge and lean. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,y:.69,z:.13,l:0},{u:.125,y:.77,z:.13,l:.1},{u:.25,y:.72,z:.21,l:.2},
    {u:.375,y:.64,z:.24,l:.3},{u:.5,y:.68,z:.25,l:1},{u:.625,y:.73,z:.24,l:.65},
    {u:.75,y:.77,z:.16,l:0},{u:.875,y:.69,z:.13,l:0},{u:1,y:.69,z:.13,l:0}].map(k=>({...k,stop:true}));
  F.define('mime',{
    about:'flat palms trace an invisible pane and discover its outside edge',
    beats:8,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const lean=U.track(K,u,'l'),y=U.track(K,u,'y'),z=U.track(K,u,'z');
      const p=F.stand({width:.09,toe:0,dip:.016+.008*lean});
      p.root.x=.025*lean;p.spine.lean=.04+.13*lean;p.spine.side=.035*lean;
      p.head.turn=.2*Math.sin(U.TAU*u);p.head.nod=.1*lean;
      p.breath=.3+.025*U.hash(o.seed||0,2302);
      const r=F.solve(p),grips={};
      for(const [s,sg] of [['L',-1],['R',1]]){
        const at=[.25,y+(sg<0?-.045:0),sg*z],hint=[-.55,-.7,sg*.9];
        const q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'open',fingers:[0,1,0]});grips[s]=at;
      }
      p.meta={grips,wallX:.25,edgeZ:.25};return p;
    }
  });
})();
