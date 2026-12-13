/* EXPLAIN.plateTectonics.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'creation'|'collision'|'divergent'|'subduction'|'mountains'|'transform'})
   creation = divergent + subduction; collision = mountains + transform.
   Single modes occupy the left panel (for composing with other assets).
   Highlights: divergent, subduction, mountains, transform, convection.
   Arrows animate direction, not displacement or real rates. Convection is
   explicitly a simplified solid-mantle flow pattern, not the sole driver. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function panel(ctx,o,type,x) { return K.scope(ctx,{...O.region,id:type},() => {
    ctx.save(); ctx.translate(x,0);
    const titles={divergent:'Divergent',subduction:'Convergent · subduction',mountains:'Convergent · collision',transform:'Transform · map view'};
    K.scope(ctx,{...O.label,id:type},() => (H.label(ctx,o,type,titles[type],270,132,{align:'center'})));
    K.scope(ctx,{...O.region,id:"panel"},() => (H.part(ctx,o,0,3,270,380,()=>H.box(ctx,12,212,536,356,C.ink))));
    if(type==='transform') {
      K.scope(ctx,{...O.region,id:"plates"},() => (H.part(ctx,o,0,2,270,380,()=>{
        H.box(ctx,30,242,231,292,H.color(o,type,C.tealDk));
        H.box(ctx,279,242,251,292,H.color(o,type,C.blue));
        for(let i=0;i<5;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
          H.line(ctx,[[46,278+i*48],[250,278+i*48]],C.teal,3);
          H.line(ctx,[[290,300+i*48],[514,300+i*48]],C.blueLt,3);
        }); }
        H.line(ctx,[[270,235],[270,540]],C.coral,5);
      })));
      K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[205,468],[205,306]],{color:C.amber})));
      K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[340,306],[340,468]],{color:C.amber})));
      K.scope(ctx,{...O.ref,id:'fault'},() => (H.call(ctx,o,'fault','Slide past',270,390,50,602)));
    } else {
      K.scope(ctx,{...O.region,id:"mantle"},() => (H.part(ctx,o,0,3,270,410,()=>{
        H.box(ctx,30,354,500,180,C.tealDk,8);
        for(let j=0;j<4;j++) K.scope(ctx,{...O.region,id:"detail-" + j},() => (H.line(ctx,[[50,398+j*32],[510,398+j*32]],F.rgba(C.teal,0.5),2)));
      })));
      if(type==='divergent') {
        K.scope(ctx,{...O.region,id:"plates"},() => (H.part(ctx,o,1,3,270,326,()=>{
          H.poly(ctx,[[30,296],[245,296],[256,352],[30,352]],H.color(o,type,C.blue));
          H.poly(ctx,[[285,296],[530,296],[530,352],[274,352]],H.color(o,type,C.blue));
          H.poly(ctx,[[256,354],[266,292],[274,354]],C.amber);
          H.line(ctx,[[30,297],[244,297]],C.tealLt,8);
          H.line(ctx,[[286,297],[530,297]],C.tealLt,8);
        })));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[235,263],[112,263]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[300,263],[430,263]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:'convection'},() => (H.flow(ctx,o,'convection',[[244,400],[167,414],[132,465],[189,497],[244,465]],{dash:[8,8],count:2})));
        K.scope(ctx,{...O.route,id:'convection'},() => (H.flow(ctx,o,'convection',[[290,400],[367,414],[403,465],[346,497],[290,465]],{dash:[8,8],count:2})));
        K.scope(ctx,{...O.route,id:'magma'},() => (H.flow(ctx,o,'magma',[[266,443],[266,363]],{color:C.amber,energy:true})));
        K.scope(ctx,{...O.ref,id:'newCrust'},() => (H.call(ctx,o,'newCrust','New crust',266,300,45,602)));
      } else if(type==='subduction') {
        K.scope(ctx,{...O.region,id:"subduction"},() => (H.part(ctx,o,1,3,270,340,()=>{
          // Oceanic lithosphere bends beneath the overriding continent.
          H.poly(ctx,[[30,300],[224,300],[420,479],[397,508],[209,350],[30,350]],H.color(o,type,C.blue));
          H.poly(ctx,[[235,293],[331,270],[370,235],[407,274],[530,282],[530,353],[300,353]],C.teal);
          H.line(ctx,[[30,299],[221,299]],C.blueLt,7);
          H.line(ctx,[[236,292],[330,270],[370,235],[408,274],[529,282]],C.tealLt,5);
          H.ellipse(ctx,366,393,36,17,F.rgba(C.amber,0.6));
        })));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[77,265],[181,265]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[493,237],[434,237]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[270,357],[364,445]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:'melt'},() => (H.flow(ctx,o,'melt',[[365,388],[370,275]],{color:C.amber,energy:true})));
        K.scope(ctx,{...O.ref,id:'slab'},() => (H.call(ctx,o,'slab','Descending oceanic plate',388,462,38,602)));
      } else {
        K.scope(ctx,{...O.region,id:"mountains"},() => (H.part(ctx,o,1,3,270,324,()=>{
          H.poly(ctx,[[30,302],[194,302],[224,270],[250,291],[281,229],[315,282],[347,302],[530,302],
            [530,363],[345,363],[302,405],[239,399],[197,363],[30,363]],H.color(o,type,C.teal));
          for(let j=0;j<3;j++) K.scope(ctx,{...O.region,id:"detail-" + j},() => (H.line(ctx,[[42,325+j*12],[193,325+j*12],[248,306+j*15],
            [284,279+j*17],[347,325+j*12],[519,325+j*12]],C.tealDk,3)));
        })));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[75,262],[192,262]],{color:C.amber})));
        K.scope(ctx,{...O.route,id:type},() => (H.flow(ctx,o,type,[[475,262],[363,262]],{color:C.amber})));
        K.scope(ctx,{...O.ref,id:'thickening'},() => (H.call(ctx,o,'thickening','Crust thickens',281,250,46,602)));
      }
    }
    ctx.restore();
  }); }
  function draw(ctx,V,o={}) {
    o=K.state({...o,p:pr(o.p || bd(o.p))}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Plate tectonics · motion at boundaries')));
    const mode=o.mode||'creation';
    if(mode==='creation'){panel(ctx,o,'divergent',38);panel(ctx,o,'subduction',668);}
    else if(mode==='collision'){panel(ctx,o,'mountains',38);panel(ctx,o,'transform',668);}
    else panel(ctx,o,['divergent','subduction','mountains','transform'].includes(mode)?mode:'divergent',38);
    K.scope(ctx,O.note,() => (H.note(ctx,o,mode==='creation'?'Dashed mantle flow: simplified. Mantle is mostly solid.':'Schematic geometry; arrows show direction, not speed.')));
    });
  }
  K.register('plateTectonics',{draw:draw});
})();
