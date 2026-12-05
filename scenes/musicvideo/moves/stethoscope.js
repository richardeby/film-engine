/* scenes/musicvideo/moves/stethoscope.js [FIGURE move, Codex, 2026-12-04]:
   Listen at two spots on the own chest, pause, return over eight beats. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,v:0},{u:.25,v:0},{u:.375,v:1},{u:.75,v:1},{u:.875,v:0},{u:1,v:0}].map(k=>({...k,stop:true}));
  F.define('stethoscope',{about:'listen carefully at two chest positions with a connected stethoscope',beats:8,accent:[.125,.5],hold:[.5,.75],travel:0,views:['3q','front'],
    pose(u,o){
      const p=F.stand({dip:.008,toe:0}),t=U.track(K,u,'v');p.head.tilt=.12+.025*U.hash(o.seed||0,2501);p.head.nod=.14;p.breath=.3+.08*Math.sin(U.TAU*u);
      const r=F.solve(p),at=[.095,.714-.055*t,.045+.035*t],hint=[-.7,-.4,1];
      const q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});
      p.armL.swing=.05;p.armL.bend=.17;p.armL.hand='open';
      const junction=[.095,.735,0],low=[.12,.60,.025];
      p.props=[{piece:"objStethoscope",at:"handR",o:{component:"chestpiece",geometry:{"chestpiece":{type:'plate',at:V.add(at,[-.025,0,0]),axis:[1,0,0],r:.029,th:.014,col:'#43d7ca'}}}},
        {piece:"objStethoscope",at:"handR",o:{component:"stem",geometry:{"stem":{type:'stick',a:at,b:V.add(at,[-.025,0,0]),r:.008,col:'#d0f4ef'}}}},
        {piece:"objStethoscope",at:"handR",o:{component:"tube-left",geometry:{"tube-left":{type:'stick',a:junction,b:low,r:.006,col:'#23758f'}}}},{piece:"objStethoscope",at:"handR",o:{component:"tube-right",geometry:{"tube-right":{type:'stick',a:low,b:at,r:.006,col:'#23758f'}}}}];
      for(const z of [-1,1]){const ear=V.add(r.head,[-.012,-.01,z*.072]);p.props.push({piece:"objStethoscope",at:"handR",o:{component:z<0?'earpiece-left':'earpiece-right',geometry:{[z<0?'earpiece-left':'earpiece-right']:{type:'stick',a:ear,b:V.add(junction,[0,0,z*.04]),r:.005,col:'#b3dbe3'}}}},{piece:"objStethoscope",at:"handR",o:{component:z<0?'tube-upper-left':'tube-upper-right',geometry:{[z<0?'tube-upper-left':'tube-upper-right']:{type:'stick',a:V.add(junction,[0,0,z*.04]),b:junction,r:.006,col:'#23758f'}}}});}
      p.meta={grips:{R:at}};return p;
    }});
})();
