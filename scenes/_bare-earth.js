/* Bare scene B: scene captions omitted; both EXPLAIN access paths use the same facade. */
(function (realWindow) {
  'use strict';
  const realExplain = realWindow.EXPLAIN;
  const EXPLAIN = Object.create(realExplain);
  const pieces = Object.create(realExplain.pieces);
  for (const [name, api] of Object.entries(realExplain.pieces)) {
    if (typeof api.draw !== 'function') continue;
    const bare = Object.create(api);
    Object.defineProperty(bare, 'draw', {value: function (ctx, V, options, ...rest) {
      return api.draw(ctx, V, Object.assign({}, options, {labels:false}), ...rest);
    }});
    Object.defineProperty(EXPLAIN, name, {value:bare});
    Object.defineProperty(pieces, name, {value:bare});
  }
  Object.defineProperty(EXPLAIN, 'pieces', {value:pieces});
  const window = new Proxy(realWindow, {
    get(target, key) { return key === 'EXPLAIN' ? EXPLAIN : Reflect.get(target, key); },
    set(target, key, value) { return Reflect.set(target, key, value); }
  });
  // SCENE is published on the real window; captured identifiers stay local.
/* Bare review B: same frames as assets/earth/showcase.json; every piece call forces labels:false. Claude renders. */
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
    ['weatherClimate','greenhouse',2.9,'gases']
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const index=Number.isFinite(frame)?Math.max(0,Math.min(frames.length-1,Math.floor(frame))):0;
      const [name,mode,time,highlight]=frames[index];
      F.ground(ctx,1280,720,time,{motes:{n:32,seed:81,alpha:0.35}});
      EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,t:time,mode,labels:true,highlight,waveAge:0.72}, {labels:false}));
    }
  };
})();

})(window);
