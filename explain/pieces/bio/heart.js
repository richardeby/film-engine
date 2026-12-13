/* EXPLAIN.heart.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   style:'map'|'anatomy',mode:'chambers'|'circulation',flow=1}).
   Map is the default. Anatomy is a schematic anterior cutaway with the great
   vessels and a visibly thicker left ventricular wall. Four chambers/valves.
   Right heart is viewer-left. This is a routing diagram, NOT cardiac-cycle
   timing: arrows and particles show normal net direction; valve chevrons are
   directional symbols, not animated leaflet positions. Blue=oxygen-poor,
   coral-red=oxygen-rich. Highlights use IDs from routes plus ra,rv,la,lv,
   tricuspid,pulmonary,mitral,aortic,lungs,body. routes is exported for reuse. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  const routes=[
    {id:'venaCava',from:'body',to:'ra',oxygen:'poor',pts:[[-90,236],[-337,236],[-337,-75],[-160,-75]]},
    {id:'tricuspid',from:'ra',to:'rv',oxygen:'poor',pts:[[-110,-35],[-110,80]]},
    {id:'pulmonaryArtery',from:'rv',to:'lungs',oxygen:'poor',pts:[[-160,110],[-263,110],[-263,-217],[-90,-217]]},
    {id:'pulmonaryVein',from:'lungs',to:'la',oxygen:'rich',pts:[[90,-217],[263,-217],[263,-75],[160,-75]]},
    {id:'mitral',from:'la',to:'lv',oxygen:'rich',pts:[[110,-35],[110,80]]},
    {id:'aorta',from:'lv',to:'body',oxygen:'rich',pts:[[160,110],[337,110],[337,236],[90,236]]},
  ];
  const valves={tricuspid:[-110,20,Math.PI/2],pulmonary:[-205,110,Math.PI],
    mitral:[110,20,Math.PI/2],aortic:[205,110,0]};
  function map(ctx,V,o) {
    const loop=o.mode==='circulation', flow=K.unit(o.flow,1);
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('region-1'), 'region', 0, () => (B.part(ctx,o,0,8,0,0,()=>{
      // Rounded shell and septum; left ventricle has the thicker symbolic wall.
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-190,-145,380,330,B.shade(ctx,0,0,260,C.tealDk),C.teal,55,4)));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-182,-137,364,314,null,F.rgba(C.tealLt,0.18),50,3)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,-142],[0,178]],C.tealLt,10)));
    })));
    const chambers=[['ra',-110,-80,C.blue],['rv',-110,115,C.blue],['la',110,-80,C.coral],['lv',110,115,C.coral]];
    chambers.forEach(([id,x,y,col],i)=>window.EXPLAIN.parts.items(ctx, String(id), 'region', i+1, () => (B.part(ctx,o,i+1,8,x,y,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,x-67,y-48,134,96,B.shade(ctx,x,y,105,B.color(o,id,F.mixHex(C.navy,col,0.32))),col,29,id==='lv'?10:4)));
      for(let j=0;j<3;j++)window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-46+j*30,y+26],[x-40+j*30,y+34]],F.rgba(col,0.3),2)));
    }))));
    if(loop) window.EXPLAIN.parts.items(ctx, String('lungs'), 'region', 2, () => (B.part(ctx,o,2,8,0,-217,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-90,-245,180,56,B.color(o,'lungs',C.tealDk),C.tealLt,26)));
       window.EXPLAIN.parts.leaf(ctx, "label-lungs", 'label', () => (B.text(ctx,'Lungs',0,-205,C.text,36)));
      // Each box represents a capillary bed; exchange is not inside a chamber.
    })));
    if(loop) window.EXPLAIN.parts.items(ctx, String('body'), 'region', 3, () => (B.part(ctx,o,3,8,0,236,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-90,208,180,56,B.color(o,'body',C.tealDk),C.tealLt,26)));
       window.EXPLAIN.parts.leaf(ctx, "label-body", 'label', () => (B.text(ctx,'Body',0,248,C.text,36)));
    })));
    routes.forEach((r,i)=>window.EXPLAIN.parts.items(ctx, String(r.id), 'region', i+2, () => (B.part(ctx,o,i+2,8,0,0,()=>{
      const col=B.color(o,r.id,r.oxygen==='poor'?C.blue:C.coral);
      // In the chamber study, use inlet/outlet stubs so its labels have clear
      // access. The circulation study retains the original complete loops.
      const stubs={venaCava:[[-110,-205],[-110,-130]],pulmonaryVein:[[110,-205],[110,-130]],
        pulmonaryArtery:[[-160,110],[-235,110]],aorta:[[160,110],[235,110]]};
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (B.flow(ctx,loop?r.pts:(stubs[r.id]||r.pts),o.t*flow,col,flow>0?4:0,0.10,F.ease.out(o.p))));
    }))));
    Object.entries(valves).forEach(([id,a],i)=>window.EXPLAIN.parts.items(ctx, String(id), 'region', i+4, () => (B.part(ctx,o,i+4,8,a[0],a[1],()=>{
      ctx.save(); ctx.translate(a[0],a[1]); ctx.rotate(a[2]);
      // Gate-shaped symbol points along the permitted flow direction.
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-8,-18],[7,-7]],B.color(o,id,C.amberCore),5)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-8,18],[7,7]],B.color(o,id,C.amberCore),5))); ctx.restore();
    }))));
    if(loop&&flow>0){
      // Two laps of the connected circuits. Existing route dots are fixed
      // landmarks; a single shared tracer follows their original arrows.
      const legs=[
        {at:0,end:1.25,path:[[-90,236],...F.sample(routes[0].pts,false,12),[-110,-75]],target:[-110,-75]},
        {at:1.25,end:1.95,path:[[-110,-75],...routes[1].pts,[-110,115]],target:[-110,115]},
        {at:1.95,end:3.05,path:[[-110,115],...F.sample(routes[2].pts,false,12)],target:[-74,-217]},
        {at:3.05,end:3.65,path:[[-90,-217],[-70,-174],[70,-174],[90,-217]],exchange:'lungs'},
        {at:3.65,end:4.65,path:[...F.sample(routes[3].pts,false,12),[110,-75]],target:[110,-75]},
        {at:4.65,end:5.35,path:[[110,-75],...routes[4].pts,[110,115]],target:[110,115]},
        {at:5.35,end:6.15,path:[[110,115],...F.sample(routes[5].pts,false,12)],target:[74,236]},
        {at:6.15,end:6.8,path:[[90,236],[70,181],[-70,181],[-90,236]],exchange:'body'},
      ];
      // At tight outer bends, keep the larger tracer on the inner edge of
      // the wide vessel rail, clear of labels and within the original plate.
      legs.forEach((leg,i)=>{leg.path=leg.path.map(([x,y])=>[
        i===0?F.clamp(x,-350,0):i===4?F.clamp(x,0,268):x,F.clamp(y,-230,248)]);});
      for(let lap=0;lap<2;lap++){
        const start=1+lap*6.8,u=o.clock-start;
        for(const leg of legs){
          const travelEnd=leg.end-(leg.target ? .2 : 0),q=F.smooth(F.seg(u,leg.at,travelEnd));
          const point=EX.motion.moverPoint(leg.path,q);
          EX.motion.mover(ctx,o.clock,{start:start+leg.at,end:start+leg.end,
            position:t=>EX.motion.moverPoint(leg.path,F.smooth(F.seg(t-start,leg.at,travelEnd))),
            alpha:lap===0&&leg.at===0?F.smooth(F.seg(u,0,.25)):
              lap===1&&leg.end===6.8?1-F.smooth(F.seg(u,6.55,6.8)):1});
          if(u>=leg.at&&u<leg.end){
            const rich=leg.exchange==='lungs'?q:leg.exchange==='body'?1-q:+(leg.at>=3.65);
            // not yet in EXPLAIN.motion: a blood tracer needs an oxygenation
            // inset; the amber carrier and all travel remain the shared mover.
            EX.parts.unowned(ctx,()=>K.marker(ctx,{x:point[0],y:point[1],rx:6,
              fill:EX.motion.mixColor(C.blue,C.coral,rich),
              alpha:lap===0&&leg.at===0?F.smooth(F.seg(u,0,.25)):
                lap===1&&leg.end===6.8?1-F.smooth(F.seg(u,6.55,6.8)):1}));
          }
          if(leg.target)EX.motion.arrival(ctx,F.seg(u,travelEnd,leg.end),{x:leg.target[0],y:leg.target[1],r:23});
        }
      }
    }
    ctx.restore();
    const edge=(id,target,side)=>{
      const path=F.sample(routes.find(r=>r.id===id).pts,false,12);
      const q=path.reduce((best,p)=>Math.hypot(p[0]-target[0],p[1]-target[1])<Math.hypot(best[0]-target[0],best[1]-target[1])?p:best);
      return [q[0]+side*7,q[1]];
    };
    const specs=loop?[
      ['pulmonaryArtery','Pulmonary',...edge('pulmonaryArtery',[-263,-140],-1),-590,-170,'right','arteries'],
      ['venaCava','Venae cavae',...edge('venaCava',[-337,180],-1),-590,172],
      ['pulmonaryVein','Pulmonary veins',...edge('pulmonaryVein',[263,-140],1),590,-170],
      ['aorta','Aorta',...edge('aorta',[337,180],1),590,172],
    ]:[
      ['ra','Right atrium',-177,-80,-590,-145],
      ['tricuspid','Tricuspid valve',-126,17,-590,-35,'right',null,[[-190,17]]],
      ['pulmonary','Pulmonary valve',-210,92,-590,75],
      ['rv','Right ventricle',-110,163,-590,185,'right',null,[[-110,195]]],
      ['la','Left atrium',177,-80,590,-145],
      ['mitral','Mitral valve',126,17,590,-35,'left',null,[[190,17]]],
      ['aortic','Aortic valve',210,92,590,75],
      ['lv','Left ventricle',110,168,590,185,'left',null,[[110,195]]],
    ];
    B.labels(ctx,V,o,specs);
  }
  const anatomyValves={tricuspid:[-116,8,Math.PI/2],pulmonary:[-13,8,-Math.PI/2],
    mitral:[105,-13,Math.PI/2],aortic:[35,-20,-Math.PI/2]};
  const anatomyRoutes=[
    {id:'superiorVenaCava',from:'body',to:'ra',oxygen:'poor',pts:[[-175,-238],[-175,-172],[-153,-113]]},
    {id:'inferiorVenaCava',from:'body',to:'ra',oxygen:'poor',pts:[[-90,228],[-100,135],[-158,-55]]},
    {id:'pulmonaryArtery',from:'rv',to:'lungs',oxygen:'poor',pts:[[-35,40],[-13,8],[-15,-43],[28,-65],[78,-88],[88,-165]]},
    {id:'pulmonaryVein',from:'lungs',to:'la',oxygen:'rich',pts:[[265,-83],[224,-83],[172,-78]]},
    {id:'aorta',from:'lv',to:'body',oxygen:'rich',pts:[[35,-20],[42,-149],[77,-213],[145,-218],[190,-166],[192,17]]},
    {id:'tricuspid',from:'ra',to:'rv',oxygen:'poor',pts:[[-116,-43],[-116,8],[-85,66]]},
    {id:'mitral',from:'la',to:'lv',oxygen:'rich',pts:[[112,-42],[105,-13],[95,87]]},
  ];
  // Front-view projection: the main pulmonary trunk rises on the viewer's
  // right of the aortic root. Its right/left arterial branches leave a shared
  // bifurcation; the posterior branches are partly occluded by the great vessels.
  const pulmonaryBranches=[[[88,-165],[5,-185],[-108,-197],[-235,-195]],
    [[88,-165],[155,-173],[222,-165],[278,-157]]];
  const lowerPulmonaryVein=[[260,-48],[220,-48],[165,-46]];
  function vessel(ctx,pts,color,width=40) {
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,pts,F.mixHex(color,C.ink,0.5),width+7,true)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,pts,color,width,true)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,pts.map(([x,y])=>[x-6,y-3]),F.rgba(C.blueLt,0.26),5,true)));
  }
  function anatomy(ctx,V,o) {
    const flow=K.unit(o.flow,1), loop=o.mode==='circulation';
    // Emphasis stays within the oxygenation colour families for these vessels.
    const pulmonaryBlue=F.mixHex(C.blue,C.blueLt,0.35*B.hot(o,'pulmonaryArtery'));
    const pulmonaryRed=F.mixHex(C.coral,C.amberCore,0.12*B.hot(o,'pulmonaryVein'));
    B.begin(ctx,V,o);
    // Posterior vessels first. The heart cutaway occludes the caval courses.
    B.part(ctx,o,0,10,0,-130,()=>{
      pulmonaryBranches.forEach(pts=>window.EXPLAIN.parts.part(ctx, 'pulmonary-branch', 'group', () => (EX.parts.fragment(ctx, 'pulmonaryArtery', 'region', null, () => vessel(ctx,pts,pulmonaryBlue,27)))));
      EX.parts.named(ctx, 'superiorVenaCava', 'region', null, () => vessel(ctx,anatomyRoutes[0].pts,B.color(o,'superiorVenaCava',C.blue),39));
      EX.parts.named(ctx, 'inferiorVenaCava', 'region', null, () => vessel(ctx,anatomyRoutes[1].pts,B.color(o,'inferiorVenaCava',C.blue),38));
      EX.parts.named(ctx, 'aorta', 'region', null, () => vessel(ctx,anatomyRoutes[4].pts,B.color(o,'aorta',C.coral),40));
      for(const x of [83,115,145]) EX.parts.link(ctx, 'aortic-branch', 'region', 'aorta', () => vessel(ctx,[[x,-216],[x-3,-250]],C.coral,13));
    });
    window.EXPLAIN.parts.items(ctx, String('region-24'), 'region', 1, () => (B.part(ctx,o,1,10,0,35,()=>{
      const shell=[[-215,-72],[-195,-137],[-133,-158],[-68,-130],[-18,-111],
        [58,-131],[135,-148],[198,-94],[213,-13],[199,82],[153,174],
        [83,239],[14,202],[-81,145],[-174,62]];
      window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,shell,B.shade(ctx,-20,0,270,C.tealDk),C.tealLt,4)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-188,-108],[-198,-55],[-175,32],[-111,96]],F.rgba(C.tealLt,0.18),6,true)));
    })));
    const chambers=[
      {id:'ra',color:C.blue,pts:[[-175,-145],[-115,-150],[-65,-110],[-85,-66],[-143,-43],[-194,-80]],c:[-135,-95]},
      {id:'la',color:C.coral,pts:[[65,-116],[130,-130],[185,-93],[170,-48],[105,-36],[63,-55]],c:[120,-80]},
      {id:'rv',color:C.blue,pts:[[-147,28],[-90,15],[-28,27],[5,85],[47,166],[60,211],[-30,173],[-107,113],[-156,54]],c:[-65,90]},
      {id:'lv',color:C.coral,pts:[[50,25],[111,20],[155,50],[158,95],[137,150],[84,202],[51,166],[33,105],[28,50]],c:[94,95]},
    ];
    chambers.forEach((ch,i)=>window.EXPLAIN.parts.items(ctx, String(ch.id), 'region', i+2, () => (B.part(ctx,o,i+2,10,...ch.c,()=>{
      // Thick continuous myocardium around the LV; RV/atrial rims are thinner.
      if(ch.id==='lv')window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,ch.pts,null,F.mixHex(C.teal,C.tealLt,0.22),25)));
      window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,ch.pts,B.shade(ctx,...ch.c,135,B.color(o,ch.id,F.mixHex(C.navy,ch.color,0.42))),ch.color,ch.id==='lv'?5:3)));
      if(ch.id==='lv'||ch.id==='rv')for(let j=0;j<4;j++) { const _partToken30 = window.EXPLAIN.parts.begin(ctx, 'ventricle-ridge-' + j, 'group'); try {
        const x=ch.c[0]-20+j*13,y=ch.c[1]+18+j*8;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-8,y-10],[x,y+6],[x+9,y-6]],F.rgba(ch.color,0.3),2,true)));
      } finally { window.EXPLAIN.parts.end(_partToken30); } }
    }))));
    B.part(ctx,o,6,10,-45,-85,()=>{
      // Exposed ascending aortic root is behind the pulmonary trunk.
      EX.parts.link(ctx, 'aortic-root', 'region', 'aorta', () => vessel(ctx,[[35,-20],[40,-100],[42,-149]],B.color(o,'aorta',C.coral),32));
      EX.parts.fragment(ctx, 'pulmonaryArtery', 'region', null, () => vessel(ctx,anatomyRoutes[2].pts,pulmonaryBlue,36));
      // Two separately visible red entries, continuing into the LA cavity.
      EX.parts.fragment(ctx, 'pulmonaryVein', 'region', null, () => vessel(ctx,anatomyRoutes[3].pts,pulmonaryRed,17));
      EX.parts.fragment(ctx, 'pulmonaryVein', 'region', null, () => vessel(ctx,lowerPulmonaryVein,pulmonaryRed,17));
    });
    // Short flow arrows are separated across the cutaway's annotation gaps.
    for(const id of ['tricuspid','mitral']) EX.parts.fragment(ctx,id,'region',null,()=>{});
    const arrows=[
      ['superiorVenaCava',[[-175,-229],[-175,-179]],C.blueLt],
      ['inferiorVenaCava',[[-90,223],[-94,178]],C.blueLt],
      ['pulmonaryArtery',[[-14,-12],[-12,-40],[30,-64],[77,-89],[88,-151]],C.blueLt],
      ['aorta',[[44,-110],[63,-190],[123,-218],[177,-185],[191,-64]],C.amberCore],
      ['pulmonaryVein',[[251,-83],[186,-79]],C.amberCore],
      ['tricuspid',[[-120,-84],[-117,-38]],C.blueLt],
      ['tricuspid',[[-111,34],[-80,82],[-35,58]],C.blueLt],
      ['mitral',[[112,-87],[107,-39]],C.amberCore],
      ['mitral',[[100,45],[102,116],[68,85],[48,44]],C.amberCore],
      ['pulmonaryArtery',[[13,-185],[-88,-196],[-140,-196]],C.blueLt],
      ['pulmonaryArtery',[[220,-165],[266,-159]],C.blueLt],
      ['pulmonaryVein',[[247,-48],[180,-47]],C.amberCore],
    ];
    arrows.forEach(([id,pts,col],i)=>window.EXPLAIN.parts.link(ctx, 'flow-' + i, 'edge', id, () => (B.part(ctx,o,6,10,0,0,()=>{
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,pts,1,{color:col,width:3,head:8})));
      if(flow>0){const pth=F.poly(F.sample(pts,false,12)),q=F.at(pth,F.mod(o.t*flow*0.16+i*0.19,1));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,q[0],q[1],3,3,col)));}
    }))));
    Object.entries(anatomyValves).forEach(([id,a],i)=>window.EXPLAIN.parts.items(ctx, String(id), 'region', i+6, () => (B.part(ctx,o,i+6,10,...a.slice(0,2),()=>{
      ctx.save();ctx.translate(a[0],a[1]);ctx.rotate(a[2]);
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-8,-17],[7,-6]],B.color(o,id,C.amberCore),5)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-8,17],[7,6]],B.color(o,id,C.amberCore),5)));ctx.restore();
    }))));
    ctx.restore();
    const vessels=[['superiorVenaCava','Superior vena cava',-195,-215,-590,-225],
      ['inferiorVenaCava','Inferior vena cava',-111,211,-590,210],
      ['aorta','Aorta',150,-241,590,-225]];
    B.labels(ctx,V,o,loop?[...vessels,
      ['pulmonaryArtery','Pulmonary trunk',-33,-24,-590,-55,'right',null,[[-60,-25],[-210,-25]]],
      ['pulmonaryVein','Pulmonary veins',268,-83,590,-80],
    ]:[...vessels,
      ['ra','Right atrium',-192,-94,-590,-140,'right',null,[[-221,-115]]],
      ['pulmonary','Pulmonary valve',-30,16,-590,-55,'right',null,[[-51,-12],[-210,-25]]],
      ['tricuspid','Tricuspid valve',-133,5,-590,40,'right',null,[[-192,12]]],
      ['rv','Right ventricle',-145,79,-590,125],
      ['la','Left atrium',170,-106,590,-140],
      ['mitral','Mitral valve',122,-16,590,-55,'left',null,[[195,-23]]],
      ['aortic','Aortic valve',49,-23,590,40,'left',null,[[57,4],[188,4]]],
      ['lv','Left ventricle',149,142,590,135],
    ]);
  }
  function draw(ctx,V,o) {
    o=B.state(o);
    if(o.style!=='anatomy'&&o.mode==='circulation')o={...o,clock:F.clamp(o.t,0,16),p:1,t:16};
    if(!EX.parts.build(o.p)||!o.alpha)return;
    if(o.style==='anatomy')anatomy(ctx,V,o);else map(ctx,V,o);
  }
  K.register('heart',{draw,routes,valves,anatomyRoutes,anatomyValves});
})();
