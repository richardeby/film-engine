/* Astro assets review: 16 independent stills, two per asset; NOT a film.
   Each frame is fully built, with a frozen teaching moment. See showcase.json.
   Render/review is deliberately left to the authorized external reviewer. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,V=F.view(640,360,1);
  const frames=[
    ['solarSystem','Solar system: Sun-lit planet details with direct names and AU values',{scale:'schematic',labelMode:'direct',value:'au',highlight:'Earth',t:0}],
    ['solarSystem','Solar system: true-scale orbital map and large mean-diameter table',{scale:'true',labelMode:'table',tableMode:'large',value:'diameter',highlight:'Earth',t:0}],
    ['moonPhases','Moon phases: first quarter, overhead and Earth views',{phase:.25,t:2}],
    ['moonPhases','Moon phases: waning crescent, overhead and Earth views',{phase:.875,t:2}],
    ['seasons','Seasons: fixed axial direction at four orbital positions',{mode:'orbit',phase:0,t:2}],
    ['seasons','Seasons: June and December noon sunlight at 45 degrees north',{mode:'sunlight',t:2}],
    ['eclipses','Solar eclipse: lunar umbra and penumbra reach Earth',{kind:'solar',highlight:'umbra',t:2}],
    ['eclipses','Lunar eclipse: the Moon inside Earth umbra and penumbra',{kind:'lunar',highlight:'umbra',t:2}],
    ['starLife','Sun-like star: nebula through red giant to white dwarf',{track:'sunlike',stage:.7,t:2}],
    ['starLife','Massive star: supernova with alternative compact remnants',{track:'massive',stage:.85,remnant:'both',t:2}],
    ['milkyWay','Milky Way: barred spiral, Sun radius and disk diameter',{view:'face',highlight:'Sun',t:2}],
    ['milkyWay','Milky Way: schematic edge view with disk and stellar halo',{view:'edge',highlight:'disk',t:2}],
    ['distanceLadder','Distance ladder: five distances on a logarithmic travel-time axis',{mode:'ladder',highlight:'Proxima Centauri',t:2}],
    ['distanceLadder','Distance ladder: a light signal travelling to Proxima Centauri',{mode:'journey',step:2,progress:.65,t:2}],
    ['orbitsGravity','Kepler: equal-time sectors with equal swept areas',{mode:'kepler',phase:.02,eccentricity:.65,t:2}],
    ['orbitsGravity','Gravity well: a sheet explicitly labelled as an analogy',{mode:'well',highlight:'mass',t:2}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,frames.length-1),f=frames[i];
      F.ground(ctx,1280,720,0,{motes:{seed:83,n:45,alpha:.35}});
      EX[f[0]].draw(ctx,V,Object.assign({p:1,labels:true},f[2]));
    },
    info(){return frames.map((f,frame)=>({frame,label:f[1]}));},
  };
})();
