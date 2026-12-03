/* EXPLAIN.weatherClimate.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'weather'|'greenhouse'})
   Highlights: coldFront, warmFront, high, low; greenhouse: sunlight, surface,
   infrared, gases, downward, escape. Weather panels are VERTICAL sections,
   not maps; no hemisphere-dependent rotation implied. Front slopes enlarged.
   Greenhouse gases are sparse symbols, NOT a reflecting atmospheric lid.
   Energy paths are representative; arrow counts/widths are not a budget. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  function front(ctx,o,warm,x) { return H.scope(ctx, warm ? "warmFront" : "coldFront", 'region', () => {
    ctx.save();ctx.translate(x,0);
    const id=warm?'warmFront':'coldFront';
    H.leaf(ctx, id, 'label', () => (H.label(ctx,o,id,warm?'Warm front':'Cold front',45,137)));
    H.scope(ctx, "front", 'region', () => (H.part(ctx,o,warm?1:0,3,280,250,()=>{
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,30,173,520,143,F.rgba(C.coral,0.15),12)));
      const pts=warm?[[185,315],[535,185],[535,315]]:[[30,205],[230,252],[296,315],[30,315]];
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,pts,H.color(o,id,C.blue))));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[30,316],[550,316]],C.tealLt,4)));
      H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx,warm?390:327,190,0.43,o.t)));
    })));
    if(warm)H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[128,279],[247,243],[402,187]],{color:C.coral})));
    else {
      H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[80,280],[246,280]],{color:C.blueLt})));
      H.reference(ctx, 'warmLift', 'edge', () => (H.flow(ctx,o,'warmLift',[[336,294],[351,253],[363,212]],{color:C.coral})));
    }
    H.reference(ctx, id+'Lift', 'label', () => (H.call(ctx,o,id+'Lift',warm?'Warm air rises over cold':'Cold air lifts warm air',warm?284:268,278,45,365)));
    ctx.restore();
  }); }
  function pressure(ctx,o,low,x) { return H.scope(ctx, low ? "low" : "high", 'region', () => {
    ctx.save();ctx.translate(x,0);
    const id=low?'low':'high';
    H.leaf(ctx, id, 'label', () => (H.label(ctx,o,id,low?'Low pressure':'High pressure',45,450)));
    H.scope(ctx, "surface", 'region', () => (H.part(ctx,o,1,3,280,560,()=>H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[35,594],[550,594]],C.tealLt,4))))));
    if(low) {
      H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[65,564],[230,564],[285,535],[285,480]],{color:C.blueLt})));
      H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[520,564],[340,564],[308,535],[308,480]],{color:C.blueLt})));
    } else {
      H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[275,480],[275,535],[232,564],[65,564]],{color:C.blueLt})));
      H.reference(ctx, id, 'edge', () => (H.flow(ctx,o,id,[[302,480],[302,535],[340,564],[520,564]],{color:C.blueLt})));
    }
    H.reference(ctx, id+'Air', 'label', () => (H.call(ctx,o,id+'Air',low?'Air converges, then rises':'Air sinks and spreads out',low?297:290,528,45,635)));
    ctx.restore();
  }); }
  function weather(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Weather · fronts and surface pressure')));
    front(ctx,o,false,26);front(ctx,o,true,661);
    pressure(ctx,o,false,26);pressure(ctx,o,true,661);
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Front colours: blue = colder, coral = warmer. Schematic sections.')));
  }
  function greenhouse(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'The greenhouse effect · infrared absorption')));
    H.part(ctx,o,0,3,640,420,()=>{
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,48,249,1184,270,F.rgba(C.blue,0.10),28)));
      H.reference(ctx, 'surface', 'region', () => (H.box(ctx,48,588,1184,56,H.color(o,'surface',C.tealDk),12)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[50,588],[1230,588]],C.tealLt,5)));
      H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,135,164,45,C.amber)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,135,164,85,C.amber,0.35)));
      for(let i=0;i<16;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const x=310+(i%8)*118,y=290+Math.floor(i/8)*164+5*Math.sin(o.t+i);
        H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,x,y,5,F.rgba(C.blueLt,0.6))));
        H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,x+10,y+5,4,F.rgba(C.blueLt,0.6))));
      }); }
    });
    H.reference(ctx, 'sunlight', 'edge', () => (H.flow(ctx,o,'sunlight',[[178,201],[305,388],[435,578]],{color:C.amber,energy:true})));
    H.reference(ctx, 'infrared', 'edge', () => (H.flow(ctx,o,'infrared',[[598,578],[580,519],[605,463],[582,405],[606,348]],{color:C.coral,energy:true})));
    H.scope(ctx, "gases", 'region', () => (H.part(ctx,o,1,3,610,339,()=>{
      H.reference(ctx, 'gases', 'region', () => (H.disk(ctx,610,339,12,H.color(o,'gases',C.coral))));
      H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,591,339,8,C.blueLt)));H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,629,339,8,C.blueLt)));
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,610,339,45,C.coral,0.27+0.05*Math.sin(o.t*2))));
    })));
    H.reference(ctx, 'escape', 'edge', () => (H.flow(ctx,o,'escape',[[626,325],[690,260],[730,190],[783,135]],{color:C.coral,energy:true,count:2})));
    H.reference(ctx, 'downward', 'edge', () => (H.flow(ctx,o,'downward',[[627,356],[706,425],[717,494],[785,577]],{color:C.coral,energy:true,count:2})));
    // Some wavelengths escape without absorption (the atmospheric window).
    H.reference(ctx, 'escape', 'edge', () => (H.flow(ctx,o,'escape',[[1145,576],[1133,467],[1156,360],[1134,253],[1145,155]],{color:C.coral,energy:true,count:2})));
    H.reference(ctx, 'sunlight', 'label', () => (H.call(ctx,o,'sunlight','Sunlight enters',286,361,55,282,{color:C.amber})));
    H.reference(ctx, 'infrared', 'label', () => (H.call(ctx,o,'infrared','Surface emits infrared',593,481,48,477,{color:C.coral})));
    H.reference(ctx, 'gases', 'label', () => (H.call(ctx,o,'gases','Absorb + re-emit',610,339,791,280,{sub:'Greenhouse gases',color:C.coral})));
    H.reference(ctx, 'downward', 'label', () => (H.call(ctx,o,'downward','Some returns down',729,513,844,508,{color:C.coral})));
    H.leaf(ctx, 'escape', 'label', () => (H.label(ctx,o,'escape','To space',792,133,{color:C.textDim})));
    H.leaf(ctx, 'surface', 'label', () => (H.label(ctx,o,'surface','Surface warms',434,630,{align:'center'})));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Simplified energy paths; some infrared escapes without absorption.')));
  }
  function draw(ctx,V,o={}) {
    o=H.options(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='greenhouse')greenhouse(ctx,o);else weather(ctx,o);
    ctx.restore();
  }
  H.register('weatherClimate',draw);
})();
