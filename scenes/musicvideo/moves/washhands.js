/* scenes/musicvideo/moves/washhands.js [FIGURE move, Codex, 2026-12-04]: Four-beat hand wash.
   Soap press on beat one, meeting palms rub beneath a tap, lift and shake off. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.8:-.8],k='arm'+s;
    const q=F.ik(r[k].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
    Object.assign(p[k],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'open'});}
  F.define('washhands',{
    about:'press soap, rub palms beneath the tap and shake the water from both hands',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,dip:.01});p.spine.lean=.09;p.head.nod=.33;p.breath=.4+.03*U.hash(o.seed||0,10004);
      const press=U.pulse(u,0,.055),reach=1-U.smooth(U.seg(Math.min(u,1-u),.05,.17));
      const shake=U.bump(u,.79,.16),rub=U.smooth(U.seg(u,.10,.20))*(1-U.smooth(U.seg(u,.60,.70)));
      p.root.y-=.008*press+.003*rub;p.spine.lean+=.02*press-.03*shake;p.head.nod-=.10*shake;
      const c=[.23,.615+.07*shake,0],r=F.solve(p),R=V.add(c,[.01*rub*Math.sin(T*8*u),.006*rub*Math.cos(T*8*u)+.015*shake*Math.sin(T*12*u),.018+.085*shake]);
      const L=V.lerp(V.add(c,[-.01*rub*Math.sin(T*8*u),-.006*rub*Math.cos(T*8*u)-.015*shake*Math.sin(T*12*u),-.018-.085*shake]),[.20,.677-.012*press,-.16],reach);
      grip(p,r,'R',R);grip(p,r,'L',L);
      // Open mittens follow the forearms so the hand-centre contacts remain exact.
      p.props=[{piece:'objSink',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:[.31,.525,0],size:[.28,.035,.46],col:'#437ea8',top:'#87cddc'}}}},
        {piece:'objSink',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:[.29,.548,0],size:[.18,.012,.22],col:'#264d80'}}}},
        {piece:'objSink',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:[.29,.554,0],size:[.14,.006,.18],col:'#55b9d5'}}}},
        {piece:'objSink',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:[.40,.55,0],b:[.40,.74,0],r:.013,col:'#84b7d2'}}}},
        {piece:'objSink',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:[.40,.74,0],b:[.24,.74,0],r:.013,col:'#bbddeb'}}}},
        {piece:'objSink',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:[.24,.74,0],b:[.24,.70,0],r:.013,col:'#bbddeb'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.20,.579,-.16],size:[.055,.067,.055],col:'#e98eae',top:'#ffc0ce'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'pump',geometry:{'pump':{type:'stick',a:[.20,.61,-.16],b:[.20,.65-.012*press,-.16],r:.006,col:'#6b65a0'}}}},
        {piece:'objSoapDispenser',at:'handL',o:{component:'spout',geometry:{'spout':{type:'box',at:[.20,.65-.012*press,-.16],size:[.065,.012,.025],col:'#ffc5da'}}}}];
      for(const z of [-.20,.20])p.props.push({piece:'objSink',at:[0,0,0],o:{component:'body',geometry:{'body':{type:'box',at:[.40,.25,z],size:[.025,.50,.025],col:'#426184'}}}});
      for(let j=0;j<5;j++){const v=4*u+j/5,fade=Math.max(0,Math.sin(T*v))**2*(1-shake);
        p.props.push({piece:'objWaterDrops',at:'handR',o:{component:'glow',geometry:{'glow':{type:'glow',at:[.24,.63+.07*Math.cos(T*v),.008*Math.sin(j*2)],r:.008,col:'#70e6ff',a:.8*fade,rim:false}}}});}
      p.meta={grips:{R,L},tap:[.24,.70,0],soapPress:press};return p;
    }
  });
})();
