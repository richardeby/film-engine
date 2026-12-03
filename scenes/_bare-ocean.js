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
/* Bare review B: same frames as assets/ocean/showcase.json; every piece call forces labels:false. Claude renders. */
/* Ocean asset review board: one frozen, fully built state per frame, 0..14.
   NOT a film or a narration timeline. Render the listed stills for review.
   The frame list is also assets/ocean/showcase.json. Draws only through FLAT.
   Piece-local t is intentional: these stills freeze useful animation moments. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.oceanHelpers, C=F.C;
  const frames=[
    ['oceanZones',{mode:'zones',highlight:'hadal'}],
    ['oceanZones',{mode:'conditions',highlight:'light'}],
    ['seafloor',{highlight:'ridge'}],
    ['thermohaline',{highlight:'sinking'}],
    ['gyres',{hemisphere:'both'}],
    ['tides',{kind:'spring',highlight:'high'}],
    ['tides',{kind:'neap',highlight:'moon'}],
    ['oceanWaves',{mode:'deep',t:2.25,highlight:'particle'}],
    ['oceanWaves',{mode:'breaking',highlight:'crest'}],
    ['acidification',{mode:'chemistry',highlight:'hydrogen'}],
    ['acidification',{mode:'shells',highlight:'carbonate'}],
    ['hydrothermalVents',{highlight:'microbes'}],
    ['marineFoodWeb',{highlight:'phyto'}],
    ['oceanMolecule',{}],
    ['oceanChart',{}],
  ];
  window.SCENE={
    explain:true,fps:24,duration:frames.length/24,
    draw(ctx,t,frame) {
      const i=Math.max(0,Math.min(frames.length-1,Math.floor(Number.isFinite(frame)?frame:0))), [name,opt]=frames[i];
      const o=Object.assign({p:1,t:2.8,labels:true},opt);
      F.ground(ctx,1280,720,o.t,{motes:{n:24,seed:47,alpha:0.35}});
      if(name==='oceanMolecule') {
        void 0 /* scene annotation omitted in bare review */;
        [['CO2',240,290],['H2O',640,290],['H2CO3',1040,290]].forEach(([kind,x,y])=>EX.oceanMolecule.draw(ctx,{ox:x,oy:y,s:1},Object.assign({}, {...o,kind}, {labels:false})));
        void 0 /* scene annotation omitted in bare review */;
        void 0 /* scene annotation omitted in bare review */;
        void 0 /* scene annotation omitted in bare review */;
        void 0 /* scene annotation omitted in bare review */;
        void 0 /* scene annotation omitted in bare review */;
        void 0 /* scene annotation omitted in bare review */;
      } else if(name==='oceanChart') {
        void 0 /* scene annotation omitted in bare review */;
        EX.oceanChart.draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {...o,data:[{label:'pH 8.2',value:1},{label:'pH 8.1',value:1.259},{label:'pH 8.0',value:1.585}],box:[190,220,900,320],domain:[0,2],ticks:[0,1,2],title:'H⁺ relative to pH 8.2',highlight:'pH 8.1'}, {labels:false}));
        void 0 /* scene annotation omitted in bare review */;
      } else EX[name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, o, {labels:false}));
    },
  };
})();

})(window);
