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
/* Bare review B: same frames as assets/strength/showcase.json; every piece call forces labels:false. Claude renders. */
/* Strength asset review: 27 discrete stills, NOT a film or narrated sequence.
   Frame descriptions are mirrored in assets/strength/showcase.json.
   Fixed p=1 and explicit animation moments make random-access review repeatable.
   Render/review externally; this pack was built without a browser. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN;
  const frames=[
    ['muscleMap',{view:'front',highlight:'quads'}],
    ['muscleMap',{view:'back',highlight:'lats'}],
    ['squat',{phase:0}],['squat',{phase:1}],
    ['deadlift',{phase:0}],['deadlift',{phase:1}],
    ['benchPress',{phase:0}],['benchPress',{phase:1}],
    ['overheadPress',{phase:0}],['overheadPress',{phase:1}],
    ['row',{phase:0}],['row',{phase:1}],
    ['pullUp',{phase:0}],['pullUp',{phase:1}],
    ['progressiveOverload',{mode:'load',highlight:'4'}],
    ['progressiveOverload',{mode:'reps',highlight:'5'}],
    ['setsReps',{mode:'ranges',highlight:'growth'}],
    ['setsReps',{mode:'count',sets:3,reps:8,completed:18,highlight:'2'}],
    ['effortScale',{rpe:8}],
    ['restPeriods',{seconds:180,elapsed:60,highlight:'heavy'}],
    ['trainingSplits',{highlight:'upperLower'}],
    ['periodisation',{mode:'linear',highlight:'5'}],
    ['periodisation',{mode:'undulating',highlight:'4'}],
    ['warmupRamp',{highlight:'3'}],
    ['recovery',{mode:'habits',highlight:'protein'}],
    ['recovery',{mode:'curve',cursor:0.67,highlight:'adaptation'}],
    ['dataChart',{title:'A reusable data chart',subtitle:'Illustrative values | arbitrary units',data:[{x:1,y:2},{x:2,y:4},{x:3,y:3},{x:4,y:5},{x:5,y:4},{x:6,y:6}],yMin:0,yMax:6,xLabel:'Observation',yLabel:'Value (arbitrary)',note:'Generic data; this frame makes no training claim.',highlight:'3',values:true}]
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame){
      const index=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,frames.length-1),entry=frames[index];
      F.ground(ctx,1280,720,2.4,{motes:{n:34,seed:91}});
      E[entry[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:2.4,labels:true},entry[1]), {labels:false}));
    },
    info(){return {kind:'asset review',frames:frames.length,pieces:frames.map(f=>f[0])};}
  };
})();

})(window);
