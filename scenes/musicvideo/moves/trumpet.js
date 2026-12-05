/* scenes/musicvideo/moves/trumpet.js [FIGURE move, Codex, 2026-12-04]: Four-beat trumpet phrase, valve pulses and lifted bell on the downbeats. opts: seed, col. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  
  function grip(p,r,s,at){
    const h=[-.7,-.8,s==='R'?1:-1],key='arm'+s,q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  F.define('trumpet',{
    about:'breathe into a brass phrase, pulse the valves and lift the bell on beats',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','back-3q'],
    pose(u,o){
      const big=U.dip(u,2),hit=U.dip(u,4),p=F.stand({width:.08,toe:0,dip:.008+.008*big});
      p.breath=.35+.35*U.pulse(u,.91,.11)+.25*U.pulse(u,.41,.10);p.spine.lean=-.025*big;
      p.head.nod=-.06*big;p.head.turn=.08;p.head.tilt=.015*U.hash(o.seed||0,1105);
      const r=F.solve(p),mouth=V.add(V.addk(r.head,r.headFwd,.073),[0,-.037,.012]);
      const axis=V.norm([1,.05+.15*big,.12]),at=(d,y=0,z=0)=>V.add(V.addk(mouth,axis,d),[0,y,z]);
      const R=at(.115,-.005+.003*(1-hit),.025),L=at(.14,-.087,-.022);
      grip(p,r,'R',R);grip(p,r,'L',L);p.armR.hand='open';p.armR.fingers=[1,-.35,0];
      const col=o.col||'#f5ba3f';
      p.props=[{piece:'objTrumpet',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:mouth,b:at(.27),r:.008,col}}}},
        {piece:'objTrumpet',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:at(.035,-.07),b:at(.22,-.07),r:.012,col}}}},
        {piece:'objTrumpet',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:at(.035,-.07),b:at(.015,-.025),r:.012,col}}}},
        {piece:'objTrumpet',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:at(.015,-.025),b:at(.23,-.025),r:.012,col}}}},
        {piece:'objTrumpet',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:at(.22,-.07),b:at(.25,-.025),r:.012,col}}}},
        {piece:'objTrumpet',at:'handR',o:{component:'trumpet-bell',geometry:{'trumpet-bell':{type:'trumpet_bell',at:at(.25,-.025),tip:at(.36,-.025),col}}}},
        ...[.09,.12,.15].flatMap(d=>[
          {piece:'objTrumpet',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:at(d,-.09),b:at(d,-.035),r:.010,col:'#ffd77c'}}}},
          {piece:'objTrumpet',at:'handR',o:{component:'disc',geometry:{'disc':{type:'plate',at:at(d,-.035+.003*(1-hit),.025),axis:[0,1,0],r:.009,th:.003,col:'#fff1b7'}}}}])];
      p.meta={grips:{L,R},mouth};return p;
    }
  });
})();
