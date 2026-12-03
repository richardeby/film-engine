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
/* Bare review B: same frames as assets/qcomp/showcase.json; every piece call forces labels:false. Claude renders. */
/* Fifteen independent review stills, not a film. No narration or sound.
   assets/qcomp/showcase.json mirrors info().frames. Fixed subject time;
   all p=1. Load with index.html?scene=_assets-qcomp; Claude renders. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT;
  const frames=[
    {piece:'qcompBitQubit',label:'Bit 0 and a coherent qubit: 75% / 25% Z readout',o:{theta:Math.PI/3,phi:Math.PI/4,highlight:'phase'}},
    {piece:'qcompBitQubit',label:'Selected qubit outcome 1: prior chances and post-readout state',o:{theta:Math.PI/3,phi:Math.PI/4,measured:true,outcome:1,highlight:'measurement'}},
    {piece:'qcompGates',label:'X, H, Z and CNOT: first simple state examples',o:{example:0,highlight:'z'}},
    {piece:'qcompGates',label:'X, H, Z and CNOT: reverse examples and inactive control',o:{example:1,highlight:'cnot'}},
    {piece:'qcompBell',label:'After H: 00 and 10, no entanglement yet',o:{step:1,highlight:'h'}},
    {piece:'qcompBell',label:'After CNOT: Bell state, 00 and 11 each 50%',o:{step:2,highlight:'cnot'}},
    {piece:'qcompGrover',label:'Second oracle: negative marked amplitude, chances unchanged',o:{step:3,marked:5}},
    {piece:'qcompGrover',label:'Second diffusion: marked 101 has 94.53125% success',o:{step:4,marked:5}},
    {piece:'qcompShor',label:'Order four for 2 mod 15 leads to factors 3 and 5',o:{mode:'period',step:3,highlight:'factors'}},
    {piece:'qcompShor',label:'Why RSA factoring helps: n=3233, factors 61 and 53, d=2753',o:{mode:'rsa',step:3}},
    {piece:'qcompErrorCorrection',label:'Pure dephasing: unchanged Z chances, reduced X interference',o:{mode:'dephase',tau:2,highlight:'vector'}},
    {piece:'qcompErrorCorrection',label:'Three physical qubits: one X error and its two parity checks',o:{mode:'code',step:2,errorQubit:1,highlight:'syndrome'}},
    {piece:'qcompHardware',label:'Superconducting, trapped-ion, photonic and neutral-atom families',o:{}},
    {piece:'qcompSpeedups',label:'Proved algorithm and query claims, with their assumptions',o:{page:0}},
    {piece:'qcompSpeedups',label:'Suspected applications, parity limit and dated evidence boundary',o:{page:1}}
  ];
  window.SCENE={explain:true,fps:24,duration:frames.length/24,assets:frames,
    info:()=>({kind:'asset review stills',visualReview:'pending',frames:frames.map((f,i)=>({frame:i,label:f.label}))}),
    draw(ctx,t,frame){
      const i=EX.qcompKit.int(frame,0,0,frames.length-1),f=frames[i];
      F.ground(ctx,1280,720,2.4,{motes:{n:24,seed:73,alpha:.4}});
      EX[f.piece].draw(ctx,{ox:0,oy:0,s:1},Object.assign({}, {p:1,t:2.4,labels:true,...f.o}, {labels:false}));
    }
  };
})();

})(window);
