/* EXPLAIN.plateTectonics.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'creation'|'collision'|'divergent'|'subduction'|'mountains'|'transform'})
   creation = divergent + subduction; collision = mountains + transform.
   Single modes occupy the left panel (for composing with other assets).
   Highlights: divergent, subduction, mountains, transform, convection.
   Arrows animate direction, not displacement or real rates. Convection is
   explicitly a simplified solid-mantle flow pattern, not the sole driver. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  function panel(ctx,o,type,x) { return H.scope(ctx, type, 'region', () => {
    ctx.save(); ctx.translate(x,0);
    const titles={divergent:'Divergent',subduction:'Convergent · subduction',mountains:'Convergent · collision',transform:'Transform · map view'};
    H.leaf(ctx, type, 'label', () => (H.label(ctx,o,type,titles[type],270,132,{align:'center'})));
    H.scope(ctx, "panel", 'region', () => (H.part(ctx,o,0,3,270,380,()=>H.leaf(ctx, "box", 'region', () => (H.box(ctx,12,212,536,356,C.ink))))));
    if(type==='transform') {
      H.scope(ctx, "plates", 'region', () => (H.part(ctx,o,0,2,270,380,()=>{
        H.leaf(ctx, "box", 'region', () => (H.box(ctx,30,242,231,292,H.color(o,type,C.tealDk))));
        H.leaf(ctx, "box", 'region', () => (H.box(ctx,279,242,251,292,H.color(o,type,C.blue))));
        for(let i=0;i<5;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[46,278+i*48],[250,278+i*48]],C.teal,3)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[290,300+i*48],[514,300+i*48]],C.blueLt,3)));
        }); }
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[270,235],[270,540]],C.coral,5)));
      })));
      H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[205,468],[205,306]],{color:C.amber})));
      H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[340,306],[340,468]],{color:C.amber})));
      H.reference(ctx, 'fault', 'label', () => (H.call(ctx,o,'fault','Slide past',270,390,50,602)));
    } else {
      H.scope(ctx, "mantle", 'region', () => (H.part(ctx,o,0,3,270,410,()=>{
        H.leaf(ctx, "box", 'region', () => (H.box(ctx,30,354,500,180,C.tealDk,8)));
        for(let j=0;j<4;j++) H.scope(ctx, "detail-" + j, 'region', () => (H.line(ctx,[[50,398+j*32],[510,398+j*32]],F.rgba(C.teal,0.5),2)));
      })));
      if(type==='divergent') {
        H.scope(ctx, "plates", 'region', () => (H.part(ctx,o,1,3,270,326,()=>{
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[30,296],[245,296],[256,352],[30,352]],H.color(o,type,C.blue))));
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[285,296],[530,296],[530,352],[274,352]],H.color(o,type,C.blue))));
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[256,354],[266,292],[274,354]],C.amber)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[30,297],[244,297]],C.tealLt,8)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[286,297],[530,297]],C.tealLt,8)));
        })));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[235,263],[112,263]],{color:C.amber})));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[300,263],[430,263]],{color:C.amber})));
        H.reference(ctx, 'convection', 'edge', () => (H.flow(ctx,o,'convection',[[244,400],[167,414],[132,465],[189,497],[244,465]],{dash:[8,8],count:2})));
        H.reference(ctx, 'convection', 'edge', () => (H.flow(ctx,o,'convection',[[290,400],[367,414],[403,465],[346,497],[290,465]],{dash:[8,8],count:2})));
        H.reference(ctx, 'magma', 'edge', () => (H.flow(ctx,o,'magma',[[266,443],[266,363]],{color:C.amber,energy:true})));
        H.reference(ctx, 'newCrust', 'label', () => (H.call(ctx,o,'newCrust','New crust',266,300,45,602)));
      } else if(type==='subduction') {
        H.scope(ctx, "subduction", 'region', () => (H.part(ctx,o,1,3,270,340,()=>{
          // Oceanic lithosphere bends beneath the overriding continent.
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[30,300],[224,300],[420,479],[397,508],[209,350],[30,350]],H.color(o,type,C.blue))));
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[235,293],[331,270],[370,235],[407,274],[530,282],[530,353],[300,353]],C.teal)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[30,299],[221,299]],C.blueLt,7)));
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[236,292],[330,270],[370,235],[408,274],[529,282]],C.tealLt,5)));
          H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,366,393,36,17,F.rgba(C.amber,0.6))));
        })));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[77,265],[181,265]],{color:C.amber})));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[493,237],[434,237]],{color:C.amber})));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[270,357],[364,445]],{color:C.amber})));
        H.reference(ctx, 'melt', 'edge', () => (H.flow(ctx,o,'melt',[[365,388],[370,275]],{color:C.amber,energy:true})));
        H.reference(ctx, 'slab', 'label', () => (H.call(ctx,o,'slab','Descending oceanic plate',388,462,38,602)));
      } else {
        H.scope(ctx, "mountains", 'region', () => (H.part(ctx,o,1,3,270,324,()=>{
          H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[30,302],[194,302],[224,270],[250,291],[281,229],[315,282],[347,302],[530,302],
            [530,363],[345,363],[302,405],[239,399],[197,363],[30,363]],H.color(o,type,C.teal))));
          for(let j=0;j<3;j++) H.scope(ctx, "detail-" + j, 'region', () => (H.line(ctx,[[42,325+j*12],[193,325+j*12],[248,306+j*15],
            [284,279+j*17],[347,325+j*12],[519,325+j*12]],C.tealDk,3)));
        })));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[75,262],[192,262]],{color:C.amber})));
        H.reference(ctx, type, 'edge', () => (H.flow(ctx,o,type,[[475,262],[363,262]],{color:C.amber})));
        H.reference(ctx, 'thickening', 'label', () => (H.call(ctx,o,'thickening','Crust thickens',281,250,46,602)));
      }
    }
    ctx.restore();
  }); }
  function draw(ctx,V,o={}) {
    o=H.options(o); if(!H.begin(ctx,V,o))return;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Plate tectonics · motion at boundaries')));
    const mode=o.mode||'creation';
    if(mode==='creation'){panel(ctx,o,'divergent',38);panel(ctx,o,'subduction',668);}
    else if(mode==='collision'){panel(ctx,o,'mountains',38);panel(ctx,o,'transform',668);}
    else panel(ctx,o,['divergent','subduction','mountains','transform'].includes(mode)?mode:'divergent',38);
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,mode==='creation'?'Dashed mantle flow: simplified. Mantle is mostly solid.':'Schematic geometry; arrows show direction, not speed.')));
    ctx.restore();
  }
  H.register('plateTectonics',draw);
})();
