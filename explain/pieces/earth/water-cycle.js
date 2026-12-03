/* EXPLAIN.waterCycle.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'surface'|'groundwater'})
   Highlights: evaporation, transpiration, condensation, precipitation, runoff,
   infiltration; groundwater adds percolation, waterTable, groundwater, discharge.
   Material markers show direction, not water parcels to scale. No budgets,
   real catchment geometry, travel times or soil saturation simulation. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.earthKit, C=F.C;
  function surface(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'The water cycle · connected pathways')));
    H.part(ctx,o,0,3,640,490,()=>{
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[48,529],[256,486],[459,350],[580,419],[721,494],[820,546],[1232,546],
        [1232,633],[48,633]],C.tealDk)));
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[808,545],[1232,545],[1232,633],[868,633]],C.blue)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[459,350],[580,419],[721,494],[820,546]],C.tealLt,5)));
      H.leaf(ctx, "tree", 'region', () => (H.tree(ctx,255,483,0.85)));H.leaf(ctx, "tree", 'region', () => (H.tree(ctx,174,505,0.62)));
      for(let i=0;i<5;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx,[[895+i*58,571],[927+i*58,571]],C.blueLt,3)));
      H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx,750,210,1.2,o.t)));
      H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,1090,175,35,C.amber)));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,1090,175,67,C.amber,0.28)));
    });
    H.reference(ctx, 'evaporation', 'edge', () => (H.flow(ctx,o,'evaporation',[[1025,536],[1020,397],[914,262]],{color:C.blueLt})));
    H.reference(ctx, 'transpiration', 'edge', () => (H.flow(ctx,o,'transpiration',[[255,411],[301,306],[464,225],[635,210]],{color:C.tealLt})));
    H.reference(ctx, 'precipitation', 'edge', () => (H.flow(ctx,o,'precipitation',[[756,255],[708,350],[661,438]],{color:C.blueLt,count:5})));
    H.reference(ctx, 'runoff', 'edge', () => (H.flow(ctx,o,'runoff',[[491,388],[584,449],[715,515],[827,556]],{color:C.blueLt})));
    H.reference(ctx, 'infiltration', 'edge', () => (H.flow(ctx,o,'infiltration',[[386,392],[401,451],[421,520],[435,606]],{color:C.blueLt})));
    H.scope(ctx, "cloud", 'region', () => (H.part(ctx,o,2,3,750,210,()=>{
      // Cloud droplets form: the symbol is enlarged, not visible water vapour.
      for(let i=0;i<8;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.disk(ctx,690+i*17,214+8*Math.sin(i+o.t),3,C.text)));
    })));
    H.reference(ctx, 'condensation', 'label', () => (H.call(ctx,o,'condensation','Condensation',750,202,488,132)));
    H.reference(ctx, 'transpiration', 'label', () => (H.call(ctx,o,'transpiration','Transpiration',275,363,48,276)));
    H.reference(ctx, 'evaporation', 'label', () => (H.call(ctx,o,'evaporation','Evaporation',1021,435,960,355)));
    H.reference(ctx, 'precipitation', 'label', () => (H.call(ctx,o,'precipitation','Precipitation',711,346,502,305)));
    H.reference(ctx, 'infiltration', 'label', () => (H.call(ctx,o,'infiltration','Infiltration',391,400,48,604)));
    H.reference(ctx, 'runoff', 'label', () => (H.call(ctx,o,'runoff','Runoff',717,515,851,604)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Sunlight supplies energy; gravity drives rain and downhill flow.')));
  }
  function groundwater(ctx,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Water below ground · pores and fractures')));
    H.part(ctx,o,0,3,640,440,()=>{
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[55,304],[441,304],[738,380],[976,449],[1225,449],[1225,620],[55,620]],C.tealDk)));
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[55,420],[430,428],[740,441],[978,447],[1225,447],[1225,620],[55,620]],C.blue)));
      H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[978,447],[1225,447],[1225,531],[978,531]],C.blue)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[55,420],[430,428],[740,441],[978,447]],C.blueLt,3,[8,7])));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[55,304],[441,304],[738,380],[976,449]],C.tealLt,5)));
      for(let i=0;i<75;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
        const x=72+(i%25)*34,y=520+Math.floor(i/25)*35;
        H.leaf(ctx, "disk", 'region', () => (H.disk(ctx,x,y,4,F.rgba(C.tealDk,0.65))));
      }); }
      H.leaf(ctx, "cloud", 'region', () => (H.cloud(ctx,243,172,0.8,o.t)));
      for(let i=0;i<6;i++)H.scope(ctx, "detail-" + i, 'region', () => (H.line(ctx,[[180+i*23,219],[175+i*23,247]],C.blueLt,3)));
    });
    H.reference(ctx, 'infiltration', 'edge', () => (H.flow(ctx,o,'infiltration',[[260,278],[260,342]],{color:C.blueLt,count:2})));
    H.reference(ctx, 'percolation', 'edge', () => (H.flow(ctx,o,'percolation',[[260,361],[283,413],[309,461]],{color:C.blueLt,count:3})));
    H.reference(ctx, 'groundwater', 'edge', () => (H.flow(ctx,o,'groundwater',[[365,556],[579,562],[780,560],[963,520]],{color:C.tealLt,count:4})));
    H.reference(ctx, 'discharge', 'edge', () => (H.flow(ctx,o,'discharge',[[963,520],[1011,488]],{color:C.tealLt,count:1})));
    H.reference(ctx, 'infiltration', 'label', () => (H.call(ctx,o,'infiltration','Infiltration',260,310,434,177)));
    H.reference(ctx, 'percolation', 'label', () => (H.call(ctx,o,'percolation','Percolation',282,407,58,407)));
    H.reference(ctx, 'waterTable', 'label', () => (H.call(ctx,o,'waterTable','Water table',681,438.5,705,279,{sub:'Top of saturated zone'})));
    H.reference(ctx, 'discharge', 'label', () => (H.call(ctx,o,'discharge','Discharge',1003,494,994,396)));
    H.reference(ctx, 'groundwater', 'label', () => (H.call(ctx,o,'groundwater','Groundwater flow',634,562,408,627)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,o,'Simplified water table and flow; groundwater is not a vast cave.')));
  }
  function draw(ctx,V,o={}) {
    o=H.options(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='groundwater')groundwater(ctx,o);else surface(ctx,o);
    ctx.restore();
  }
  H.register('waterCycle',draw);
})();
