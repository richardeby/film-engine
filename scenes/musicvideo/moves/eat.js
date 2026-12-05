/* scenes/musicvideo/moves/eat.js [FIGURE move, Codex, 2026-12-04]: Seated four-beat meal.
   Pick a bite, raise a fork beside the jaw on beat three, chew and return to the plate. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU;
  const K=[{u:0,k:0},{u:.18,k:0},{u:.5,k:1},{u:.61,k:1},{u:.86,k:0},{u:1,k:0}].map(k=>({...k,stop:true}));
  function grip(p,r,s,at){const h=[-.55,-.7,s==='R'?.9:-.9],key='arm'+s;
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  F.define('eat',{
    about:'sit at a plate, raise a fork beside the jaw, chew and reach for another bite',
    beats:4,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const k=U.track(K,u,'k'),chew=U.bump(u,.68,.16),p=F.stand({toe:0,width:.075});
      p.root.x=-.17;p.root.y=.32;p.spine.lean=.12-.06*k;
      p.head.nod=.22-.14*k+.035*chew*Math.sin(T*8*u);p.breath=.4+.025*U.hash(o.seed||0,10005);
      const r=F.solve(p),tip=V.lerp([.17,.499,.07],V.add(r.head,[.035,-.060,.115]),k);
      const angle=-.80+3.20*k,axis=V.norm([Math.cos(angle),Math.sin(angle),-.15*k]);
      const R=V.addk(tip,axis,-.085),L=[.08,.487,-.13];grip(p,r,'R',R);grip(p,r,'L',L);p.armL.hand='open';
      p.props=[{piece:"objSeat",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.22,.125,0],size:[.23,.25,.30],col:'#6553ab',top:'#8f7ed2',depth:.08}}}},
        {piece:"objTable",at:"handR",o:{component:"top",geometry:{"top":{type:'box',at:[.28,.432,0],size:[.36,.032,.43],col:'#b16c48',top:'#eba467'}}}},
        {piece:"objPlate",at:"handR",o:{component:"body",geometry:{"body":{type:'plate',at:[.18,.458,.015],axis:[0,1,0],r:.092,th:.012,col:'#4bafce',ring:'#b0e8e6'}}}},
        {piece:"objFork",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(R,axis,-.025),b:tip,r:.005,col:'#bdd9e3'}}}}];
      for(const z of [-.18,.18])p.props.push({piece:"objTable",at:[0,0,0],o:{component:z < 0 ? 'leg-left' : 'leg-right',geometry:{[z < 0 ? 'leg-left' : 'leg-right']:{type:'box',at:[.40,.208,z],size:[.025,.416,.025],col:'#986045'}}}});
      for(let j=0;j<3;j++)p.props.push({piece:"objFork",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.add(tip,[0,0,(j-1)*.007]),b:V.add(V.addk(tip,axis,.025),[0,0,(j-1)*.007]),r:.0025,col:'#d9edf0'}}}});
      for(let j=0;j<4;j++)p.props.push({piece:"objFood",at:j===0 ? 'handL' : 'handR',o:{component:"detail",geometry:{"detail":{type:'ball',at:[.15+(j%2)*.045,.48,-.025+Math.floor(j/2)*.035],r:.016,col:j%2?'#f29b48':'#80bc62'}}}});
      const biteScale=1-U.smooth(U.seg(u,.55,.62))+U.smooth(U.seg(u,.90,1));
      p.props.push({piece:"objFood",at:"handR",o:{component:"detail",geometry:{"detail":{type:'ball',at:V.addk(tip,axis,.016),r:Math.max(.000001,.015*biteScale),col:'#ed9750'}}}});
      p.meta={grips:{R,L},forkTip:tip,seatTop:.25};return p;
    }
  });
})();
