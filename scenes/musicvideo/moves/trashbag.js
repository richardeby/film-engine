/* scenes/musicvideo/moves/trashbag.js [FIGURE move, Codex, 2026-12-04]: Brace against a heavy bag, lift it over an open bin on beat three, lower and recover for a seamless repeat. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:-.035,y:.51,z:-.23},{u:.125,x:-.05,y:.51,z:-.25},{u:.25,x:.04,y:.76,z:-.25},{u:.375,x:.25,y:.74,z:-.30},{u:.5,x:.25,y:.59,z:-.30},{u:.625,x:.25,y:.59,z:-.30},{u:.75,x:.25,y:.72,z:-.30},{u:.875,x:-.035,y:.72,z:-.23},{u:1,x:-.035,y:.51,z:-.23}].map(k=>({...k,stop:true}));
  
  F.define('trashbag',{
    about:'heave a heavy trash bag over the bin rim and lower it on the beat',
    beats:4,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const reach=U.smooth(U.seg(u,.15,.5))*(1-U.smooth(U.seg(u,.75,1))),p=F.stand({toe:0,dip:.015});
      p.spine.side=.10*(1-reach);p.root.x=.045*reach;p.spine.lean=.07*reach;p.head.nod=.15+.1*reach;
      p.armR.swing=-.08;p.armR.spread=.18;p.armR.hand='open';p.breath=.4+.035*U.hash(o.seed||0,1905);
      const L=['x','y','z'].map(f=>U.track(K,u,f)),r=F.solve(p),h=[-.55,-.65,-.85],q=F.ik(r.armL.sh,L,F.BONES.upper,F.BONES.fore+F.HAND,h);
      Object.assign(p.armL,{ik:V.addk(L,V.norm(V.sub(q.mid,L)),F.HAND),from:'floor',elbow:h,hand:'fist'});
      p.props=[{piece:'objTrashBag',at:'handL',o:{component:'trashbag-bag',geometry:{'trashbag-bag':{type:'trashbag_bag',at:L}}}}];
      const c=[.25,.2,-.30],col='#399e9c';
      p.props.push({piece:'objBin',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.25,.012,-.30],size:[.26,.024,.26],col:'#286d80'}}}});
      for(const sg of [-1,1])p.props.push({piece:'objBin',at:sg===-1?'ankleL':[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:V.add(c,[sg*.13,0,0]),size:[.012,.4,.27],col}}}},
        {piece:'objBin',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:V.add(c,[0,0,sg*.13]),size:[.26,.4,.012],col,top:'#76d6c7'}}}});
      p.meta={grips:{L},binTop:.4,bagBottom:L[1]-.232};return p;
    }
  });
})();
