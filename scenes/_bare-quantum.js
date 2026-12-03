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
/* Bare review B: same frames as assets/quantum/showcase.json; every piece call forces labels:false. Claude renders. */
/* Quantum review stills, not a film. One or two complete/key states per asset.
   The asset clock is fixed per card; frame order never changes the result.
   Matching frame inventory: assets/quantum/showcase.json. No audio or narration. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN;
  const assets=[
    ['quantumWavefunction',{mode:'line',t:.65}],
    ['quantumWavefunction',{mode:'box',n:2,t:.16}],
    ['quantumSuperposition',{basis:'Z',theta:Math.PI/2,phi:0,t:1}],
    ['quantumSuperposition',{basis:'X',theta:Math.PI/2,phi:0,measured:true,outcome:0,t:1}],
    ['quantumSternGerlach',{input:'unpolarized',axis:'z',t:1.8}],
    ['quantumSternGerlach',{input:'z-plus',axis:'z',t:1.8}],
    ['quantumEntanglement',{angle:0,t:2}],
    ['quantumEntanglement',{angle:90,t:2}],
    ['quantumTunnelling',{width:1,energy:.4,t:1.7}],
    ['quantumTunnelling',{width:3,energy:.4,t:1.7}],
    ['quantumBoxEnergy',{n:1,lengthNm:1,t:0}],
    ['quantumBoxEnergy',{n:3,lengthNm:1,t:.04}],
    ['quantumPhotoelectric',{lowIntensity:3,highIntensity:1,t:2.25}],
    ['quantumPhotoelectric',{lowIntensity:3,highIntensity:3,t:2.25}],
    ['quantumInterpretations',{stage:'before',outcome:0,t:0}],
    ['quantumInterpretations',{stage:'after',outcome:0,t:1}]
  ];
  window.SCENE={explain:true,fps:24,duration:assets.length/24,assets,
    info:()=>({kind:'asset review stills',visualReview:'pending'}),
    draw(ctx,t,frame){const i=F.clamp(Math.floor(Number.isFinite(frame)?frame:0),0,assets.length-1),entry=assets[i];
      F.ground(ctx,1280,720,0,{motes:{n:16,seed:71,alpha:.3}});
      EX[entry[0]].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,labels:true,...entry[1]}, {labels:false}));
    }
  };
})();

})(window);
