/* EXPLAIN.carbonCycle.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'stocks'|'flows'})
   Highlights: atmosphere, ocean, land, soils, fossil, photosynthesis,
   respiration, exchange, burial, combustion. No numeric options silently
   change science: data and scope are documented in FACTS-EARTH.md.
   Stocks: coarse preindustrial reference, Pg C (not Pg CO2).
   Flows: broad gross natural flux ranges, Pg C/yr, not a balanced budget.
   Fossil burning is a separate human-added pathway, not given a current rate. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  function stocks(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Carbon reservoirs · approximate preindustrial stocks')));
    const nodes=[
      {id:'atmosphere',x:422,y:134,w:436,h:115,lines:['Atmosphere','~600 Pg C'],color:C.blue},
      {id:'land',x:48,y:328,w:358,h:115,lines:['Land plants','~500 Pg C']},
      {id:'soils',x:48,y:500,w:358,h:115,lines:['Soils','~2,000 Pg C']},
      {id:'ocean',x:874,y:328,w:358,h:115,lines:['Ocean','~38,000 Pg C'],color:C.blue},
      {id:'fossil',x:874,y:500,w:358,h:115,lines:['Fossil carbon','Coal, oil, gas']}
    ];
    H.leaf(ctx, "graph", 'region', () => (H.graph(ctx,o,nodes,[])));
    H.scope(ctx, "Earth", 'region', () => (H.part(ctx,o,2,3,640,435,()=>{
      H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,640,429,100,C.blue)));
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[591,358],[620,350],[645,375],[620,397],[629,426],[594,449],[568,412]],C.teal)));
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[680,412],[711,426],[699,472],[661,500],[649,469]],C.teal)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[570,432],[711,432]],F.rgba(C.blueLt,0.4),2)));
    })));
    H.reference(ctx, 'unit', 'label', () => (H.call(ctx,o,'unit','1 Pg C',640,429,454,548,{sub:'1 billion tonnes C'})));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Rounded reference (~1750); boxes are not proportional to stocks.')));
  }
  function flows(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Carbon flows · gross natural exchanges')));
    const nodes=[
      {id:'atmosphere',x:448,y:112,w:384,h:90,lines:['Atmosphere'],color:C.blue},
      {id:'land',x:48,y:461,w:350,h:106,lines:['Land plants','+ soils']},
      {id:'ocean',x:882,y:461,w:350,h:106,lines:['Ocean'],color:C.blue},
      {id:'fossil',x:451,y:522,w:378,h:92,lines:['Fossil carbon']}
    ];
    const edges=[
      {id:'photosynthesis',pts:[[455,202],[120,263],[120,442]],color:C.tealLt},
      {id:'respiration',pts:[[365,443],[365,325],[530,212]],color:C.tealLt},
      {id:'exchange',pts:[[770,214],[946,293],[946,440]],color:C.blueLt},
      {id:'exchange',pts:[[1160,441],[1160,278],[834,158]],color:C.blueLt},
      {id:'combustion',pts:[[640,505],[640,222]],color:C.coral,energy:false},
      {id:'burial',pts:[[398,535],[435,565]],color:C.tealLt,speed:0.04,count:1},
      {id:'burial',pts:[[882,535],[845,565]],color:C.tealLt,speed:0.04,count:1}
    ];
    H.leaf(ctx, "graph", 'region', () => (H.graph(ctx,o,nodes,edges)));
    H.reference(ctx, 'photosynthesis', 'label', () => (H.call(ctx,o,'photosynthesis','Photosynthesis',120,312,48,269,{sub:'~100–130 Pg C/yr'})));
    H.reference(ctx, 'respiration', 'label', () => (H.call(ctx,o,'respiration','Respiration + decay',365,390,48,384,{sub:'~100–130 Pg C/yr'})));
    H.reference(ctx, 'exchange', 'label', () => (H.call(ctx,o,'exchange','Air–sea exchange',1160,346,873,279,{sub:'~70–90 each way'})));
    H.reference(ctx, 'combustion', 'label', () => (H.call(ctx,o,'combustion','Fossil burning',640,340,684,399,{sub:'Adds atmospheric carbon',color:C.coral})));
    H.leaf(ctx, 'burial', 'label', () => (H.label(ctx,o,'burial','Burial (geologic time)',48,625)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Fluxes in Pg C/yr; broad ranges, not a balanced or current budget.')));
  }
  function draw(ctx,V,o={}) {
    o=H.options(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='flows')flows(ctx,o);else stocks(ctx,o);
    ctx.restore();
  }
  H.register('carbonCycle',draw);
})();
