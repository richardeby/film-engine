/* Earth asset review page: one deliberately composed STILL per frame, 0–15.
   Not a film. Each asset has two views at fixed animation times. Matching
   frame descriptions live in assets/earth/showcase.json. No audio or narrator. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN;
  const frames=[
    ['earthLayers','structure',2.0,'mantle'],
    ['earthLayers','temperature',2.8,'innerCore'],
    ['plateTectonics','creation',2.1,'subduction'],
    ['plateTectonics','collision',2.6,'transform'],
    ['volcano','section',2.2,'conduit'],
    ['volcano','types',2.4,'stratovolcano'],
    ['earthquake','fault',1.3,'focus'],
    ['earthquake','shadow',2.1,'outerCore'],
    ['rockCycle','cycle',2.6,'metamorphism'],
    ['rockCycle','pathways',3.0,'melting'],
    ['waterCycle','surface',2.3,'precipitation'],
    ['waterCycle','groundwater',3.2,'infiltration'],
    ['carbonCycle','stocks',2.5,'ocean'],
    ['carbonCycle','flows',3.1,'combustion'],
    ['weatherClimate','weather',2.6,'warmFront'],
    ['weatherClimate','greenhouse',2.9,'gases'],
    ['earthPolarVortex','',0,null,1],
    ['earthPolarVortex','',0,null,0],
    ['earthPolarVortex','',0,null,.5],
    ['earthSnowflake','',0,null,1],
    ['earthSnowflake','',0,null,0],
    ['earthSnowflake','',0,null,.5],
    ['earthSleetFreezingRain','',0,null,1], // Attached result tags on pellets and two clear branch coats.
    ['earthSleetFreezingRain','',0,null,0], // Matching branches, flakes and attached temperature tags.
    ['earthSleetFreezingRain','',0,null,.5], // Refrozen pellet and liquid with attached full-size tags.
    ['earthLakeEffectSnow','',0,null,1],
    ['earthLakeEffectSnow','',0,null,0],
    ['earthLakeEffectSnow','',0,null,.5],
    ['earthOxbowLake','',0,null,1],
    ['earthOxbowLake','',0,null,0],
    ['earthOxbowLake','',0,null,.5]
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const index=Number.isFinite(frame)?Math.max(0,Math.min(frames.length-1,Math.floor(frame))):0;
      const [name,mode,time,highlight,p=1]=frames[index];
      F.ground(ctx,1280,720,time,{motes:{n:32,seed:81,alpha:0.35}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},{p,t:time,mode,labels:true,highlight,waveAge:0.72});
    }
  };
})();
