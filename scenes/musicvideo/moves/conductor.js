/* scenes/musicvideo/moves/conductor.js [FIGURE move, Codex, 2026-12-04]: Four-beat down, left, right, up baton pattern with a rising dynamics hand. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,y:-.21,z:.12},{u:.25,y:-.08,z:-.04},{u:.5,y:-.07,z:.29},{u:.75,y:.17,z:.26},{u:1,y:-.21,z:.12}].map(k=>({...k,stop:true}));
  F.define('conductor',{
    about:'a clear four beat baton pattern while the left palm shapes the phrase',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','side'],
    pose(u,o){
      const p=F.stand({width:.085,toe:0,dip:.006+.012*U.pulse(u,0,.15)});
      const down=U.pulse(u,0,.16),rise=.5-.5*Math.cos(U.TAU*u);
      p.spine.lean=.02+.09*down;p.head.nod=.02+.12*down;p.breath=.4+.12*rise;
      p.armR.ik=[.13,U.track(K,u,'y'),U.track(K,u,'z')];p.armR.elbow=[-.7,-.5,1];p.armR.hand='fist';
      p.armL.ik=[.10,-.20+.23*rise,-.20-.015*U.hash(o.seed||0,1103)];p.armL.elbow=[-.6,-.8,-1];p.armL.hand='open';p.armL.fingers=[.3,1,0];
      const r=F.solve(p),axis=V.norm([.75,.35+.5*rise,.14]);
      p.props=[{piece:"objBaton",at:"handR",o:{component:"shaft",geometry:{"shaft":{type:'stick',a:'handR',b:V.addk(r.armR.hand,axis,.19),r:.0035,col:'#fff0b5'}}}},
        {piece:"objBaton",at:"handR",o:{component:"handle",geometry:{"handle":{type:'block',at:'handR',axis,len:.035,r:.007,col:'#e4a352'}}}}];
      p.meta={grips:{R:r.armR.hand}};return p;
    }
  });
})();
