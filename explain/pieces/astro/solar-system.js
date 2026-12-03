/* EXPLAIN.solarSystem.draw(ctx, V, {p=1,t=0,labels=true,highlight:'Earth',
     scale:'schematic'|'true', yearsPerSecond=.05, labelMode:'direct'|'table',
     tableMode:'large'|'full',value:'au'|'diameter'}). Default: direct labels in
   schematic mode, large two-column table in true mode. Direct labels sit next
   to enlarged planet keys; a true-scale map always retains subpixel bodies.
   True mode uses ONE length scale for physical mean diameters and orbital radii;
   no minimum disk size. Crosshairs locate subpixel bodies; never scaled bodies.
   Circular, coplanar orbits and illustrative starting longitudes in both modes.
   data: mean diameter km, semimajor axis AU, period Earth years. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.astro, C = F.C;
  const data = [
    {name:'Mercury', au:.387, diameter:4879, years:.24085},
    {name:'Venus', au:.723, diameter:12104, years:.6152},
    {name:'Earth', au:1, diameter:12742, years:1},
    {name:'Mars', au:1.524, diameter:6779, years:1.8808},
    {name:'Jupiter', au:5.203, diameter:139820, years:11.862},
    {name:'Saturn', au:9.537, diameter:116460, years:29.457},
    {name:'Uranus', au:19.191, diameter:50724, years:84.017},
    {name:'Neptune', au:30.069, diameter:49244, years:164.79},
  ];
  const AU_KM = 149597870.7, SUN_R = 695700;
  function geometry(o = {}) {
    const real = o.scale === 'true', rate = H.num(o.yearsPerSecond, .05), t = H.num(o.t, 0), unit = 232 / data[7].au;
    return data.map((d, i) => {
      const radius = real ? d.au * unit : 46 + i * 26.5;
      const angle = .65 + i * .83 + F.TAU * t * rate / d.years;
      return {x:300 + radius * Math.cos(angle), y:374 - radius * Math.sin(angle), orbit:radius,
        r:real ? d.diameter / 2 / AU_KM * unit : [8,12,13,10,28,24,19,19][i]};
    });
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const real = o.scale === 'true', g = geometry(o), unit = 232 / data[7].au;
    const direct=o.labelMode==='direct'||(!o.labelMode&&!real),large=o.tableMode!=='full',diam=o.value==='diameter';
    H.leaf(ctx, "title", 'title', () => (H.title(ctx, s, 'The solar system', real ? 'TO SCALE: the orbital map uses one common length scale.' : 'NOT TO SCALE: sizes and orbit spacing are expanded.')));
    for (let i = 7; i >= 0; i--) H.scope(ctx, data[i].name, 'region', () => (H.ellipse(ctx, 300, 374, g[i].orbit, g[i].orbit, C.blueLt, 1.5, .32 * F.ease.out(window.EXPLAIN.parts.progress(H.part(s, i, 8))))));
    if (real) H.leaf(ctx, "Sun", 'region', () => (H.circle(ctx, 300, 374, SUN_R / AU_KM * unit, C.amber, F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    else H.reference(ctx, "Sun", 'region', () => (H.sun(ctx, 300, 374, 25, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), s.t)));
    data.forEach((d, i) => { return H.scope(ctx, d.name, 'row', () => {
      const q = g[i], p = window.EXPLAIN.parts.progress(H.part(s, i, 8)), on = H.active(s, d.name);
      if (real) {
        H.reference(ctx, d.name + "/body", 'region', () => (H.circle(ctx, q.x, q.y, q.r, i % 2 ? C.tealLt : C.blueLt, F.ease.out(p))));
        H.reference(ctx, d.name + "/crosshair", 'edge', () => (H.line(ctx, [[q.x - 4,q.y],[q.x + 4,q.y]], on ? C.coral : C.blueLt, 1, .7 * F.ease.out(p))));
        H.reference(ctx, d.name + "/crosshair", 'edge', () => (H.line(ctx, [[q.x,q.y - 4],[q.x,q.y + 4]], on ? C.coral : C.blueLt, 1, .7 * F.ease.out(p))));
      } else {
        H.reference(ctx, d.name + "/body", 'region', () => (H.solarPlanet(ctx,q.x,q.y,q.r,d.name,p,[300-q.x,374-q.y])));
      }
      if (on) H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx, q.x, q.y, real ? 3 : q.r, p, s.t)));
      if(direct){
        const col=i<4?0:1,row=i%4,x=col?970:650,y=235+row*120,lx=col?1040:715;
        // Enlargement is explicit, separate from the orbit map's scale contract.
        H.reference(ctx, d.name + "/key", 'region', () => (H.solarPlanet(ctx,x,y,[19,25,26,22,31,24,28,28][i],d.name,p,[300-q.x,374-q.y])));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.name,lx,y-10,p,{size:44,color:on?C.coral:C.text})));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,diam?d.diameter.toLocaleString('en-US')+' km':d.au+' AU',lx,y+42,p,{size:diam?36:40,color:C.tealLt})));
      }else{
        const y=231+i*53;
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.name,638,y,p,{size:large?44:38,color:on?C.coral:C.text})));
        if(large)H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,diam?d.diameter.toLocaleString('en-US'):String(d.au),1215,y,p,{size:44,align:'right',color:C.tealLt})));
        else{
          H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,String(d.au),923,y,p,{size:36,align:'right',color:C.tealLt})));
          H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,d.diameter.toLocaleString('en-US'),1215,y,p,{size:36,align:'right',color:C.blueLt})));
        }
      }
    }); });
    if(direct)H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,diam?'Enlarged keys: mean diameter':'Enlarged keys: orbit radius',638,174,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36,color:C.textDim})));
    else{
      H.leaf(ctx, "Planet", 'label', () => (H.content(ctx,s,'Planet',638,177,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:40})));
      if(!large)H.leaf(ctx, "Orbit (AU)", 'label', () => (H.content(ctx,s,'Orbit (AU)',923,177,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36,align:'right'})));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,large?(diam?'Mean diameter (km)':'Orbit (AU)'):'Diameter (km)',1215,177,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:large?40:36,align:'right'})));
    }
    H.reference(ctx, "Sun", 'label', () => (H.key(ctx,s,{x:83,y:645,text:'Sun',color:C.amber})));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,real?'Crosshairs = centres':'1 AU = 149.6 million km',56,696,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36})));
    H.leaf(ctx, "Circular model; illustrative angles", 'label', () => (H.text(ctx,s,'Circular model; illustrative angles',638,696,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36,color:C.textDim})));
    H.end(ctx);
  }
  EX.solarSystem = {draw, geometry, data, AU_KM, SUN_R}; EX.parts.attach(EX.solarSystem, "solarSystem"); EX.pieces.solarSystem = EX.solarSystem;
})();
