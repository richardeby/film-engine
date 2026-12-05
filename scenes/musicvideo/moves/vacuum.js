/* scenes/musicvideo/moves/vacuum.js [FIGURE move, Codex, 2026-12-04]: Long forward and back strokes over four beats, with small following steps. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:0},{u:.25,x:1},{u:.5,x:1},{u:.75,x:0},{u:1,x:0}].map(k=>({...k,stop:true}));
  function step(u,a,b,c,d,z){
    const t=U.seg(u,a,b),v=U.seg(u,c,d);
    return [.10*(U.smooth(t)-U.smooth(v)),F.ANKLE+.045*(Math.sin(Math.PI*t)**2+Math.sin(Math.PI*v)**2),z];
  }
  F.define('vacuum',{
    about:'push the vacuum in long strokes and follow it with small steps',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const k=U.track(K,u,'x'),p=F.stand({toe:0,dip:.012});
      p.root.x=.075*k;p.spine.lean=.035+.07*k;p.head.nod=.23;
      p.legR.ik=step(u,.04,.23,.54,.73,.075);p.legL.ik=step(u,.29,.48,.79,.98,-.075);
      p.breath=.4+.03*Math.sin(U.TAU*u+U.hash(o.seed||0,1901));
      p.armL.swing=-.08+.13*k;p.armL.hand='open';
      const a=[.34+.24*k,.035,.18],b=[.13+.15*k,.65,.16],r=F.solve(p),h=[-.55,-.65,.7];
      const q=F.ik(r.armR.sh,b,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armR,{ik:V.addk(b,V.norm(V.sub(q.mid,b)),F.HAND),from:'floor',elbow:h,hand:'fist'});
      p.props=[{piece:'objVacuum',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:a,size:[.19,.07,.24],col:'#e85e76',top:'#ff8790'}}}},
        {piece:'objVacuum',at:[0,0,0],o:{component:'block',geometry:{'block':{type:'block',at:V.lerp(a,b,.38),axis:V.norm(V.sub(b,a)),len:.32,r:.057,col:'#2ca8ba',face:'#82e4dc'}}}},
        {piece:'objVacuum',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.lerp(a,b,.60),b,r:.012,col:'#a6d9e1'}}}},
        {piece:'objVacuum',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.add(b,[0,0,-.038]),b:V.add(b,[0,0,.038]),r:.015,col:'#50427e'}}}}];
      for(const z of [.07,.29])p.props.push({piece:'objVacuum',at:z===.07?'ankleR':[0,0,0],o:{component:'disc',geometry:{'disc':{type:'plate',at:[a[0]-.055,.035,z],axis:[0,0,1],r:.035,th:.016,col:'#394467'}}}});
      p.meta={grips:{R:b},floorHead:a};return p;
    }
  });
})();
