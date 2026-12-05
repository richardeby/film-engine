/* scenes/musicvideo/moves/anchor.js [FIGURE move, Codex, 2026-12-04]: Eight-beat seated news delivery.
   Square blank papers on beat one, address two cameras and gesture. Far-side desk. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,t:-.23},{u:.2,t:-.23},{u:.375,t:.35},{u:.65,t:.35},{u:.875,t:-.23},{u:1,t:-.23}].map(k=>({...k,stop:true}));
  function grip(p,r,s,at){
    const hint=[-.55,-.65,s==='R'?.8:-.8],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(hint,r.yawC));
    Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'open'});
  }
  F.define('anchor',{
    about:'square the papers on beat one and deliver the news to two cameras',
    beats:8,accent:[0],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const tap=U.pulse(u,0,.09),talk=U.smooth(U.seg(u,.1,.22))*(1-U.smooth(U.seg(u,.76,.9)));
      const turn=U.track(K,u,'t'),p=F.stand({toe:0});p.root.x=-.14;p.root.y=.32;
      p.spine.lean=.07;p.spine.twist=.38*turn;p.head.turn=turn;p.head.nod=.025+.045*U.dip(u,8);
      p.breath=.35+.025*U.hash(o.seed||0,2303);
      const paper=[.065,.48+.035*(1-tap),-.135],L=V.add(paper,[0,.015,-.07]);
      const R=V.lerp(V.add(paper,[0,.015,.07]),[.065,.56+.045*U.dip(u,4),.23],talk),r=F.solve(p);
      grip(p,r,'L',L);grip(p,r,'R',R);p.armL.fingers=[0,1,0];p.armR.fingers=[.5,.6,.4];
      p.props=[{piece:'objSeat',at:'pelvis',o:{component:'body',geometry:{'body':{type:'box',at:[-.20,.125,0],size:[.24,.25,.28],col:'#604dbe',top:'#9271de',depth:.08}}}},
        {piece:'objNewsDesk',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.12,.20,-.31],size:[.64,.40,.30],col:'#277fa9',top:'#55c2dc'}}}},
        {type:'box',at:paper,size:[.014,.16,.16],col:'#d6e9ff',top:'#ffffff'},
        {type:'box',at:V.add(paper,[.009,.003,-.004]),size:[.004,.15,.15],col:'#f5eed0',top:'#fff8df'}];
      p.meta={grips:{L,R},paperBottom:paper[1]-.08,deskTop:.4};return p;
    }
  });
})();
