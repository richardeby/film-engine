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
/* Bare review B: same frames as assets/fungi/showcase.json; every piece call forces labels:false. Claude renders. */
/* Fungi asset review: thirteen stills, not a film. One frame per labelled state.
   Fixed subject time, no audio, no fetch. Index: assets/fungi/showcase.json. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const cards=[
    {piece:'fungiOverview',label:'What a fungus is',options:{}},
    {piece:'fungiAnatomy',label:'Gilled mushroom with ring and volva',options:{}},
    {piece:'fungiAnatomy',label:'Optional structures absent',options:{ring:false,volva:false}},
    {piece:'fungiLifeCycle',label:'Mushroom-forming life cycle',options:{}},
    {piece:'fungiLifeCycle',label:'Hyphae and mycelium highlighted',options:{highlight:['hyphae','mycelium']}},
    {piece:'fungiDecomposition',label:'External digestion and nutrient cycling',options:{}},
    {piece:'fungiMycorrhiza',label:'Root-fungus exchange',options:{mode:'exchange'}},
    {piece:'fungiMycorrhiza',label:'Shared network; contested claims',options:{mode:'network'}},
    {piece:'fungiLichen',label:'Layered lichen partnership',options:{}},
    {piece:'fungiYeast',label:'Yeast; small bud',options:{bud:.25}},
    {piece:'fungiYeast',label:'Yeast; larger bud',options:{bud:.85,highlight:'yeast/bud'}},
    {piece:'fungiPenicillin',label:'Fleming and penicillin, 1928',options:{}},
    {piece:'fungiWarning',label:'Never identify edible mushrooms from pictures',options:{}},
  ];
  window.SCENE={explain:true,fps:24,duration:cards.length/24,
    info:()=>({kind:'asset review stills; no film',visualReview:'pending',frames:cards.map((c,frame)=>({frame,label:c.label}))}),
    draw(ctx,t,frame){
      const i=Math.max(0,Math.min(cards.length-1,Math.floor(Number.isFinite(frame)?frame:0))),card=cards[i];
      F.ground(ctx,1280,720,2.25,{motes:{n:24,seed:74},pool:.25});
      EX[card.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, Object.assign({p:1,t:2.25,labels:true},card.options), {labels:false}));
    }
  };
})();

})(window);
