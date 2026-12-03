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
/* Bare review B: same frames as assets/survival/showcase.json; every piece call forces labels:false. Claude renders. */
/* Survival pack: 23 independently reviewable stills, not a narrated film.
   Full labels, fixed subject t, explicit design coordinates. No DOM/assets.
   Render only frames listed in assets/survival/showcase.json for review. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT;
  const frames=[
    ['survivalOverview',{},'Priorities and the rough rule of threes'],
    ['survivalShelterDesert',{},'Desert shade and ventilation'],
    ['survivalShelterSnow',{},'Snow shelter cutaway and ventilation'],
    ['survivalShelterJungle',{},'Raised hammock, fly and insect net'],
    ['survivalShelterTemperate',{},'Temperate lean-to and ground insulation'],
    ['survivalWaterSources',{},'Find and collect water without assuming purity'],
    ['survivalWaterBoil',{},'Rolling boil and elevation-dependent time'],
    ['survivalWaterBoil',{phase:'cool'},'Cool, cover and store treated water'],
    ['survivalWaterFilter',{},'Filter capabilities and limits'],
    ['survivalWaterChemical',{},'Chemical treatment follows the product label'],
    ['survivalWaterChemical',{phase:'wait',highlight:'contact-time'},'Full contact time, no universal timer'],
    ['survivalFire',{},'Fire triangle: heat, fuel and oxygen'],
    ['survivalFire',{mode:'lay'},'Tinder, kindling and larger fuel'],
    ['survivalSignalling',{t:.65},'Three signals and a signal mirror'],
    ['survivalSignalling',{mode:'ground'},'V assistance and X medical aid'],
    ['survivalNavigation',{},'Big Dipper pointer stars and Polaris'],
    ['survivalNavigation',{mode:'sun',day:.5},'Equinox Sun path at 40 degrees north'],
    ['survivalExposure',{},'Heat illness signs and first steps'],
    ['survivalExposure',{mode:'cold'},'Hypothermia signs and first steps'],
    ['survivalClothing',{},'Base, insulating and shell layers'],
    ['survivalClothing',{mode:'cotton'},'Wet cotton and cooling in cold weather'],
    ['survivalClimate',{},'Simplified thermal latitude zones'],
    ['survivalClimate',{mode:'examples'},'Selected climate-environment examples'],
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    reviewFrames:frames.map((r,frame)=>({frame,label:r[2]})),
    survivalCases:frames.map(r=>({name:r[0],options:r[1]})),
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.length}),
    draw(ctx,t,frame){const i=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,frames.length-1)),r=frames[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:20,seed:735,alpha:.3}});
      E[r[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:2.4,labels:true},r[1]), {labels:false}));
    }};
})();

})(window);
