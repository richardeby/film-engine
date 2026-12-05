/* scenes/musicvideo/moves/thermometer.js [FIGURE move, Codex, 2026-12-04]:
   Raise the thermometer, measure on beat two, read and nod, lower. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,p:[.12,.56,.17]},{u:.25,p:[.25,.86,.04]},{u:.37,p:[.25,.86,.04]},{u:.5,p:[.23,.70,.15]},{u:.75,p:[.23,.70,.15]},{u:1,p:[.12,.56,.17]}].map(k=>({...k,stop:true}));
  F.define('thermometer',{about:'aim a forehead thermometer, take a reading and give a quiet nod',beats:4,accent:[.25,.75],hold:[.52,.66],travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({dip:.007,toe:0});p.head.nod=.04+.22*U.pulse(u,.65,.24)+.08*U.pulse(u,.75,.08);p.breath=.3+.03*U.hash(o.seed||0,2504);
      const at=[0,1,2].map(i=>U.track(K,u,k=>k.p[i])),r=F.solve(p),h=[-.6,-.5,1],q=F.ik(r.armR.sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armR,{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});p.armL.hand='open';p.armL.bend=.1;
      p.props=[{piece:"objThermometer",at:"handR",o:{component:"handle",geometry:{"handle":{type:'stick',a:V.add(at,[0,-.03,0]),b:V.add(at,[0,.045,0]),r:.018,col:'#24bec4'}}}},
        {piece:"objThermometer",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:V.add(at,[.025,.055,0]),size:[.11,.048,.045],col:'#36cdd2',top:'#9befeb'}}}},
        {piece:"objThermometer",at:"handR",o:{component:"sensor",geometry:{"sensor":{type:'plate',at:V.add(at,[.082,.055,0]),axis:[1,0,0],r:.019,th:.008,col:'#304b8f'}}}},
        {piece:"objThermometer",at:"handR",o:{component:"light",geometry:{"light":{type:'glow',at:V.add(at,[.09,.055,0]),r:.037,col:'#78ffe2',a:.65*U.pulse(u,.25,.045)}}}}];p.meta={grips:{R:at}};return p;
    }});
})();
