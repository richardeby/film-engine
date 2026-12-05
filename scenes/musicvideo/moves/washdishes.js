/* scenes/musicvideo/moves/washdishes.js [FIGURE move, Codex, 2026-12-04]: Four beats: scrub circles, rinse, rack, fetch. Replacement plates exchange inside sink and rack. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function table(x=.29,y=.55,z=0,w=.50) {
    return [{piece:'objCounter',at:'handL',o:{component:'top',geometry:{'top':{type:'box',at:[x,y-.018,z],size:[.29,.036,w],col:'#3b8d9c',top:'#78bfc5'}}}},
      ...[-1,1].map(s=>({piece:'objCounter',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[x+.10,(y-.036)/2,z+s*(w/2-.025)],size:[.025,y-.036,.025],col:'#416a89'}}}}))];
  }
  
  const K=[{u:0,p:[.245,.63,-.085]},{u:.12,p:[.245,.65,-.085]},{u:.43,p:[.245,.65,-.085]},
    {u:.5,p:[.30,.64,-.13]},{u:.61,p:[.30,.64,-.13]},{u:.75,p:[.22,.59,-.235]},
    {u:.83,p:[.22,.59,-.235]},{u:.92,p:[.245,.63,-.085]},{u:1,p:[.245,.63,-.085]}].map(k=>({...k,stop:true}));
  F.define('washdishes',{about:'scrub a plate in circles, rinse it and slide it into the drying rack',beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.085,dip:.012,toe:0});p.spine.lean=.10;p.head.nod=.34;p.spine.twist=-.07*U.pulse(u,.75,.16);
      p.breath=.4+.025*Math.sin(TAU*u+U.hash(o.seed||0,1302));
      const L=[0,1,2].map(j=>U.track(K,u,k=>k.p[j])),scrub=U.smooth(U.seg(u,.02,.10))*(1-U.smooth(U.seg(u,.39,.48)));
      const center=V.add(L,[.045,.045,.018]);
      const R=V.lerp([.18,.61,.14],V.add(center,[.018*Math.sin(TAU*8*u),.015*Math.cos(TAU*8*u),.038]),scrub);
      const r=F.solve(p);grip(p,r,'L',L);grip(p,r,'R',R);
      p.props=table(.31,.55,-.09,.62);
      p.props.push({piece:'objSink',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.31,.552,-.035],size:[.24,.008,.25],col:'#284f77',top:'#347b9e'}}}},
        {piece:'objSink',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.41,.56,-.17],b:[.41,.76,-.17],r:.012,col:'#84d6da'}}}},
        {piece:'objSink',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.41,.76,-.17],b:[.335,.76,-.17],r:.012,col:'#84d6da'}}}},
        {piece:'objSponge',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:V.add(R,[0,0,-.013]),size:[.055,.035,.025],col:'#f3c845',top:'#9bd65a'}}}});
      const alpha=1-U.smooth(U.seg(u,.78,.83))*(1-U.smooth(U.seg(u,.94,1)));
      p.props.push({piece:'objPlate',at:'handL',o:{placement:{type:'washdishes_plate',at:center,axis:[0,0,1],alpha,rim:false}}});
      // Thin rails, with permanent dishes hiding the newly racked plate exchange.
      for(const z of [-.34,-.30,-.26]){
        p.props.push({piece:'objDishRack',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.16,.56,z],b:[.34,.56,z],r:.006,col:'#e68763'}}}},
          {piece:'objDishRack',at:'handL',o:{component:'disc',geometry:{'disc':{type:'plate',at:[.265,.635,z],axis:[0,0,1],r:.07,th:.006,col:'#dbebd1',ring:'#36b3be'}}}});
      }
      for(let j=0;j<9;j++){const t=j/8,at=[.335,.75-.16*t,-.17];p.props.push({piece:'objWaterDrops',at:'handL',o:{component:'glow',geometry:{'glow':{type:'glow',at,r:.009,a:.42,col:'#9eeafa'}}}});}
      p.meta={grips:{R,L},plateGrip:L,plate:center,rackAt:[.265,.635,-.26]};return p;
    }});

})();
