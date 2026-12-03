/* EXPLAIN.volcano.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'section'|'types'})
   Common states: _helpers.js. Highlights: chamber, conduit, vent, crater,
   layers, shield, stratovolcano, cinderCone. Static plumbing + moving magma
   markers; no explosive-eruption simulation. Idealized sizes and shapes.
   anchor(name,V) returns section anchors; types are qualitative silhouettes. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  const A={chamber:[637,555],conduit:[640,419],vent:[643,293],crater:[615,276],layers:[827,468]};
  function section(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Inside a volcano · idealized cross-section')));
    H.scope(ctx, "cone", 'region', () => (H.part(ctx,o,0,4,640,470,()=>{
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,325,532,630,90,C.tealDk)));
      H.reference(ctx, 'layers', 'region', () => (H.poly(ctx,[[328,535],[454,428],[553,328],[602,261],[619,278],[632,296],
        [648,296],[662,277],[678,261],[725,328],[829,431],[954,535]],H.color(o,'layers',C.teal))));
      for(let i=0;i<4;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const d=i*34;
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[389+d*0.7,507],[530+d*0.35,388+d*0.4],[595,311+d],
          [628,340+d],[655,340+d],[687,311+d],[752-d*0.35,388+d*0.4],[891-d*0.7,507]],
          i%2?C.tealDk:C.blueLt,7)));
      }); }
    })));
    H.scope(ctx, "conduit", 'region', () => (H.part(ctx,o,1,4,640,430,()=>{
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[640,550],[630,490],[643,409],[640,296]],C.ink,28)));
      H.reference(ctx, 'conduit', 'edge', () => (H.line(ctx,[[640,550],[630,490],[643,409],[640,296]],H.color(o,'conduit',C.amber),16)));
      H.reference(ctx, 'chamber', 'region', () => (H.ellipse(ctx,637,555,80,36,H.color(o,'chamber',C.amber))));
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,637,555,100,C.amber,0.19+0.03*Math.sin(o.t*1.7))));
      H.reference(ctx, 'vent', 'region', () => (H.ellipse(ctx,640,292,14,7,H.color(o,'vent',C.amberCore))));
      H.reference(ctx, 'crater', 'edge', () => (H.line(ctx,[[602,261],[619,278],[632,296],[648,296],[662,277],[678,261]],H.color(o,'crater',C.tealLt),6)));
    })));
    H.reference(ctx, 'conduit', 'edge', () => (H.flow(ctx,o,'conduit',[[637,535],[632,491],[643,410],[640,309]],{color:C.amberCore,energy:true,count:4})));
    H.reference(ctx, 'crater', 'label', () => (H.call(ctx,o,'crater','Crater',...A.crater,58,181,{sub:'Bowl at the summit'})));
    H.reference(ctx, 'vent', 'label', () => (H.call(ctx,o,'vent','Vent',...A.vent,966,181,{sub:'Surface opening'})));
    H.reference(ctx, 'conduit', 'label', () => (H.call(ctx,o,'conduit','Conduit',...A.conduit,58,379)));
    H.reference(ctx, 'chamber', 'label', () => (H.call(ctx,o,'chamber','Magma chamber',...A.chamber,58,571)));
    H.reference(ctx, 'layers', 'label', () => (H.call(ctx,o,'layers','Layers',...A.layers,946,455,{sub:'Lava + fragments'})));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Simplified plumbing; magma storage can be a crystal-rich mush.')));
  }
  function types(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Volcano types · characteristic shapes')));
    const data=[
      {id:'shield',name:'Shield',x:235,h:90,w:350,desc:'Fluid lava flows'},
      {id:'stratovolcano',name:'Stratovolcano',x:640,h:230,w:300,desc:'Lava + fragments'},
      {id:'cinderCone',name:'Cinder cone',x:1045,h:142,w:225,desc:'Loose fragments'}
    ];
    data.forEach((d,i)=>{ return H.scope(ctx, d.id, 'row', () => {
      H.leaf(ctx, d.id, 'label', () => (H.content(ctx,o,d.id,d.name,d.x,161,{align:'center'})));
      H.scope(ctx, "volcano", 'region', () => (H.part(ctx,o,i,3,d.x,425,()=>{
        H.leaf(ctx, "box", 'region', () => (H.box(ctx,d.x-180,475,360,26,C.tealDk,8)));
        const y=475-d.h;
        const pts=d.id==='shield'?[[d.x-175,475],[d.x-115,437],[d.x-55,409],[d.x-13,y],[d.x,y+9],
          [d.x+13,y],[d.x+55,409],[d.x+115,437],[d.x+175,475]]:
          [[d.x-d.w/2,475],[d.x-25,y],[d.x,y+19],[d.x+25,y],[d.x+d.w/2,475]];
        H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,pts,H.color(o,d.id,i===1?C.blue:C.teal))));
        if(i===1)for(let k=0;k<5;k++) { H.scope(ctx, "detail-" + k, 'region', () => {
          const yy=301+k*31,half=48+k*17;
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[d.x-half,yy+12],[d.x-5,yy],[d.x+half,yy+12]],C.blueLt,4)));
        }); }
        if(i===2)for(let k=0;k<22;k++) { H.scope(ctx, "ring-" + k, 'region', () => {
          const row=Math.floor(k/6),yy=382+row*25,xx=d.x+(k%6-2.5)*(13+row*4);
          H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,xx,yy,5,3,C.tealDk)));
        }); }
      })));
      H.reference(ctx, d.id+'Shape', 'label', () => (H.call(ctx,o,d.id+'Shape',d.desc,d.x+65,449,d.x-175,560)));
    }); });
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Idealized profiles; heights exaggerated and sizes not comparable.')));
  }
  function draw(ctx,V,o={}) {
    o=H.options(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='types')types(ctx,o);else section(ctx,o);
    ctx.restore();
  }
  H.register('volcano',draw,{anchor:(name,V)=>F.pt(A[name]||[640,430],H.view(V))});
})();
