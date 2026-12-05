/* scenes/musicvideo/moves/yoyo.js [FIGURE move, Codex, 2026-12-04]: Drop, sleep and
   retrieve a yo-yo on beat two, then relax into the next cast. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,d:.04,s:.32},{u:.20,d:.46,s:.12},{u:.34,d:.46,s:.13},
    {u:.5,d:.04,s:.48},{u:.70,d:.04,s:.32},{u:1,d:.04,s:.32}].map(k=>({...k,stop:true}));
  F.define('yoyo',{
    about:'cast a yo-yo, let it sleep, flick it back into the hand on beat two',
    beats:2,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.012+.008*U.dip(u,2)});
      p.spine.lean=.025;p.head.nod=.20+.06*Math.sin(U.TAU*u);
      p.armR.swing=U.track(K,u,'s');p.armR.bend=1.15;p.armR.spread=.22;p.armR.hand='fist';
      p.armL.swing=-.1;p.armL.bend=.25;p.armL.hand='open';
      p.breath=.4+.04*U.hash(o.seed||0,2209);
      const r=F.solve(p),h=r.armR.hand,d=U.track(K,u,'d'),at=V.add(h,[.008,-d,0]);
      const spin=U.TAU*8*U.smooth(U.seg(u,0,.5));
      p.props=[{piece:'objYoyo',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:h,b:at,r:.002,col:'#ffe8a5'}}}},
        {piece:'objYoyo',at:'handR',o:{component:'disc',geometry:{'disc':{type:'plate',at,axis:[0,0,1],r:.032,th:.023,col:'#ff4c91',ring:'#ffd06c'}}}},
        {piece:'objYoyo',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.add(at,[0,0,.014]),b:V.add(at,[.022*Math.cos(spin),.022*Math.sin(spin),.014]),r:.0025,col:'#fff0a3'}}}}];
      p.meta={grips:{R:h},stringTop:h,yo:at};return p;
    }
  });
})();
