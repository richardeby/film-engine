/* scenes/musicvideo/moves/pipette.js [FIGURE move, Codex, 2026-12-04]: Four-beat lab transfer.
   Release a plunger in the bottle, clear its rim, move to the rack, dispense on beat three. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:.23,y:.615,z:.12,pl:1,liq:0},{u:.125,x:.23,y:.615,z:.12,pl:0,liq:1},
    {u:.25,x:.23,y:.68,z:.12,pl:0,liq:1},{u:.375,x:.25,y:.68,z:-.12,pl:0,liq:1},
    {u:.46,x:.25,y:.625,z:-.12,pl:0,liq:1},{u:.5,x:.25,y:.625,z:-.12,pl:1,liq:0},
    {u:.625,x:.25,y:.68,z:-.12,pl:1,liq:0},{u:.80,x:.23,y:.68,z:.12,pl:1,liq:0},
    {u:.95,x:.23,y:.615,z:.12,pl:1,liq:0},{u:1,x:.23,y:.615,z:.12,pl:1,liq:0}].map(k=>({...k,stop:true}));
  F.define('pipette',{
    about:'draw liquid from a bottle, clear the rim and dispense into a test tube',
    beats:4,accent:[.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const tip=['x','y','z'].map(f=>U.track(K,u,f)),pl=U.track(K,u,'pl'),liq=U.track(K,u,'liq');
      const p=F.stand({toe:0,dip:.008});p.spine.lean=.07;p.spine.twist=-.06*U.smooth(U.seg(u,.25,.375))*(1-U.smooth(U.seg(u,.625,.80)));
      p.head.nod=.31;p.head.turn=tip[2]*1.5;p.breath=.4+.025*U.hash(o.seed||0,10006);
      const r=F.solve(p),R=V.add(tip,[0,.115,0]),L=[.19,.58,-.20];
      for(const [s,at] of [['R',R],['L',L]]){const h=[-.55,-.7,s==='R'?1:-1],key='arm'+s;
        const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
        Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:s==='R'?'fist':'open'});}
      p.props=[{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':{type:'box',at:[.32,.532,0],size:[.29,.035,.52],col:'#5463a6',top:'#839ccf'}}}},
        {piece:'objPipette',at:'handR',o:{component:'body',geometry:{'body':{type:'stick',a:V.add(tip,[0,.025,0]),b:V.add(tip,[0,.13,0]),r:.018,col:'#f0b554'}}}},
        {piece:'objPipette',at:'handR',o:{component:'tip',geometry:{'tip':{type:'stick',a:tip,b:V.add(tip,[0,.035,0]),r:.004,col:'#a7e4e3'}}}},
        {piece:'objPipette',at:'handR',o:{component:'plunger',geometry:{'plunger':{type:'stick',a:V.add(tip,[0,.13,0]),b:V.add(tip,[0,.153-.018*pl,0]),r:.005,col:'#a9c6d9'}}}},
        {piece:'objPipette',at:'handR',o:{component:'button',geometry:{'button':{type:'plate',at:V.add(tip,[0,.157-.018*pl,0]),axis:[0,1,0],r:.015,th:.008,col:'#e46e9b'}}}},
        {piece:'objPipette',at:'handR',o:{component:'liquid',geometry:{'liquid':{type:'stick',a:V.add(tip,[0,.035,0]),b:V.add(tip,[0,.035+.055*liq,0]),r:.009,col:'#3acbc2'}}}},
        {piece:'objSampleBottle',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:[.23,.575,.12],b:[.23,.615,.12],r:.038,col:'#58adca'}}}},
        {piece:'objSampleBottle',at:'handR',o:{component:'disc',geometry:{'disc':{type:'plate',at:[.23,.636,.12],axis:[0,1,0],r:.022,th:.009,col:'#84dae3',ring:'#255b88'}}}},
        {piece:'objTestTubeRack',at:'handL',o:{component:'base',geometry:{'base':{type:'box',at:[.25,.562,-.13],size:[.12,.023,.25],col:'#df7c97'}}}}];
      for(const x of [.218,.282])p.props.push({piece:'objTestTubeRack',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[x,.611,-.25],b:[x,.611,0],r:.007,col:'#eb9eaf'}}}});
      for(const z of [-.24,-.16,-.08,0])p.props.push({piece:'objTestTubeRack',at:z===0?'handR':'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.21,.611,z],b:[.29,.611,z],r:.006,col:'#eb9eaf'}}}});
      for(const z of [-.24,0])p.props.push({piece:'objTestTubeRack',at:z===0?'handR':'handL',o:{component:'support',geometry:{'support':{type:'stick',a:[.25,.575,z],b:[.25,.611,z],r:.008,col:'#ba5e88'}}}});
      for(const z of [-.20,-.12,-.04]){
        p.props.push({type:'stick',a:[.25,.59,z],b:[.25,.648,z],r:.014,col:'#a4dce3'},
          {type:'plate',at:[.25,.649,z],axis:[0,1,0],r:.016,th:.005,col:'#4b829f',ring:'#a4dce3'});
      }
      for(const z of [-.23,.23])p.props.push({piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.43,.257,z],size:[.025,.514,.025],col:'#48558c'}}}});
      // A short thumb joins the mitten to the plunger; use the actual figure's skin.
      p.props.push({piece:'objThumbOverlay',at:'handR',o:{component:'pipette-thumb',geometry:{'pipette-thumb':{type:'pipette_thumb',a:V.add(R,[.005,.005,.008]),b:V.add(tip,[.005,.169-.018*pl,.008])}}}});
      p.meta={grips:{R,L},tip,plunger:pl,liquid:liq};return p;
    }
  });
})();
