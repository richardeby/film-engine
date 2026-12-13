/* EXPLAIN.weatherClimate.draw(ctx,V,{p,t,labels,highlight,alpha,
     mode:'weather'|'greenhouse'})
   Highlights: coldFront, warmFront, high, low; greenhouse: sunlight, surface,
   infrared, gases, downward, escape. Weather panels are VERTICAL sections,
   not maps; no hemisphere-dependent rotation implied. Front slopes enlarged.
   Greenhouse gases are sparse symbols, NOT a reflecting atmospheric lid.
   Energy paths are representative; arrow counts/widths are not a budget. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function front(ctx,o,warm,x) { return K.scope(ctx,{...O.region,id:warm ? "warmFront" : "coldFront"},() => {
    ctx.save();ctx.translate(x,0);
    const id=warm?'warmFront':'coldFront';
    K.scope(ctx,{...O.label,id:id},() => (H.label(ctx,o,id,warm?'Warm front':'Cold front',45,137)));
    K.scope(ctx,{...O.region,id:"front"},() => (H.part(ctx,o,warm?1:0,3,280,250,()=>{
      H.box(ctx,30,173,520,143,F.rgba(C.coral,0.15),12);
      const pts=warm?[[185,315],[535,185],[535,315]]:[[30,205],[230,252],[296,315],[30,315]];
      H.poly(ctx,pts,H.color(o,id,C.blue));
      H.line(ctx,[[30,316],[550,316]],C.tealLt,4);
      H.cloud(ctx,warm?390:327,190,0.43,o.t);
    })));
    if(warm)K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[128,279],[247,243],[402,187]],{color:C.coral})));
    else {
      K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[80,280],[246,280]],{color:C.blueLt})));
      K.scope(ctx,{...O.route,id:'warmLift'},() => (H.flow(ctx,o,'warmLift',[[336,294],[351,253],[363,212]],{color:C.coral})));
    }
    K.scope(ctx,{...O.ref,id:id+'Lift'},() => (H.call(ctx,o,id+'Lift',warm?'Warm air rises over cold':'Cold air lifts warm air',warm?284:268,278,45,365)));
    ctx.restore();
  }); }
  function pressure(ctx,o,low,x) { return K.scope(ctx,{...O.region,id:low ? "low" : "high"},() => {
    ctx.save();ctx.translate(x,0);
    const id=low?'low':'high';
    K.scope(ctx,{...O.label,id:id},() => (H.label(ctx,o,id,low?'Low pressure':'High pressure',45,450)));
    K.scope(ctx,{...O.region,id:"surface"},() => (H.part(ctx,o,1,3,280,560,()=>H.line(ctx,[[35,594],[550,594]],C.tealLt,4))));
    if(low) {
      K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[65,564],[230,564],[285,535],[285,480]],{color:C.blueLt})));
      K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[520,564],[340,564],[308,535],[308,480]],{color:C.blueLt})));
    } else {
      K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[275,480],[275,535],[232,564],[65,564]],{color:C.blueLt})));
      K.scope(ctx,{...O.route,id:id},() => (H.flow(ctx,o,id,[[302,480],[302,535],[340,564],[520,564]],{color:C.blueLt})));
    }
    K.scope(ctx,{...O.ref,id:id+'Air'},() => (H.call(ctx,o,id+'Air',low?'Air converges, then rises':'Air sinks and spreads out',low?297:290,528,45,635)));
    ctx.restore();
  }); }
  function weather(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'Weather · fronts and surface pressure')));
    front(ctx,o,false,26);front(ctx,o,true,661);
    pressure(ctx,o,false,26);pressure(ctx,o,true,661);
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Front colours: blue = colder, coral = warmer. Schematic sections.')));
  }
  function greenhouse(ctx,o) {
    K.scope(ctx,O.heading,() => (H.title(ctx,o,'The greenhouse effect · infrared absorption')));
    H.part(ctx,o,0,3,640,420,()=>{
      K.scope(ctx,O.box,() => (H.box(ctx,48,249,1184,270,F.rgba(C.blue,0.10),28)));
      K.scope(ctx,{...O.ref,id:'surface'},() => (H.box(ctx,48,588,1184,56,H.color(o,'surface',C.tealDk),12)));
      K.scope(ctx,O.line,() => (H.line(ctx,[[50,588],[1230,588]],C.tealLt,5)));
      K.scope(ctx,O.disk,() => (H.disk(ctx,135,164,45,C.amber)));K.scope(ctx,O.glow,() => (F.glow(ctx,135,164,85,C.amber,0.35)));
      for(let i=0;i<16;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const x=310+(i%8)*118,y=290+Math.floor(i/8)*164+5*Math.sin(o.t+i);
        H.disk(ctx,x,y,5,F.rgba(C.blueLt,0.6));
        H.disk(ctx,x+10,y+5,4,F.rgba(C.blueLt,0.6));
      }); }
    });
    K.scope(ctx,{...O.route,id:'sunlight'},() => (H.flow(ctx,o,'sunlight',[[178,201],[305,388],[435,578]],{color:C.amber,energy:true})));
    K.scope(ctx,{...O.route,id:'infrared'},() => (H.flow(ctx,o,'infrared',[[598,578],[580,519],[605,463],[582,405],[606,348]],{color:C.coral,energy:true})));
    K.scope(ctx,{...O.region,id:"gases"},() => (H.part(ctx,o,1,3,610,339,()=>{
      K.scope(ctx,{...O.ref,id:'gases'},() => (H.disk(ctx,610,339,12,H.color(o,'gases',C.coral))));
      H.disk(ctx,591,339,8,C.blueLt);H.disk(ctx,629,339,8,C.blueLt);
      F.glow(ctx,610,339,45,C.coral,0.27+0.05*Math.sin(o.t*2));
    })));
    K.scope(ctx,{...O.route,id:'escape'},() => (H.flow(ctx,o,'escape',[[626,325],[690,260],[730,190],[783,135]],{color:C.coral,energy:true,count:2})));
    K.scope(ctx,{...O.route,id:'downward'},() => (H.flow(ctx,o,'downward',[[627,356],[706,425],[717,494],[785,577]],{color:C.coral,energy:true,count:2})));
    // Some wavelengths escape without absorption (the atmospheric window).
    K.scope(ctx,{...O.route,id:'escape'},() => (H.flow(ctx,o,'escape',[[1145,576],[1133,467],[1156,360],[1134,253],[1145,155]],{color:C.coral,energy:true,count:2})));
    K.scope(ctx,{...O.ref,id:'sunlight'},() => (H.call(ctx,o,'sunlight','Sunlight enters',286,361,55,282,{color:C.amber})));
    K.scope(ctx,{...O.ref,id:'infrared'},() => (H.call(ctx,o,'infrared','Surface emits infrared',593,481,48,477,{color:C.coral})));
    K.scope(ctx,{...O.ref,id:'gases'},() => (H.call(ctx,o,'gases','Absorb + re-emit',610,339,791,280,{sub:'Greenhouse gases',color:C.coral})));
    K.scope(ctx,{...O.ref,id:'downward'},() => (H.call(ctx,o,'downward','Some returns down',729,513,844,508,{color:C.coral})));
    K.scope(ctx,{...O.label,id:'escape'},() => (H.label(ctx,o,'escape','To space',792,133,{color:C.textDim})));
    K.scope(ctx,{...O.label,id:'surface'},() => (H.label(ctx,o,'surface','Surface warms',434,630,{align:'center'})));
    K.scope(ctx,O.note,() => (H.note(ctx,o,'Simplified energy paths; some infrared escapes without absorption.')));
  }
  function draw(ctx,V,o={}) {
    o=K.state({...o,p:pr(o.p || bd(o.p))});return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    if(o.mode==='greenhouse')greenhouse(ctx,o);else weather(ctx,o);
    });
  }
  K.register('weatherClimate',{draw:draw});
})();
