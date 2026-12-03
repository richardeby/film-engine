/* EXPLAIN.oceanMolecule.draw(ctx, V, {kind:'CO2', p:1, t:0, labels:true,
   highlight:'O', alpha:1, formula:true}). Local origin is the molecule centre;
   V.s scales its roughly 240 x 190 unit footprint. Atoms enter with a stagger;
   t gives a small rigid bob, never changing bonds. highlight: element symbol
   or {element:amount}. library contains CO2,H2O,H2CO3,HCO3,CO3,H,Ca,O2,H2S.
   Unknown kind falls back to H2O. Formula/charge text is at y=120. Diagrams are
   conventional 2D structures, not electron distributions or molecular scale. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.oceanHelpers, C = F.C;
  const library = {
    CO2: { formula: 'CO₂', atoms: [['O',-78,0],['C',0,0],['O',78,0]], bonds: [[0,1,2],[1,2,2]] },
    H2O: { formula: 'H₂O', atoms: [['O',0,-15],['H',-59,31],['H',59,31]], bonds: [[0,1,1],[0,2,1]] },
    H2CO3: { formula: 'H₂CO₃', atoms: [['C',0,0],['O',0,-73],['O',-65,38],['O',65,38],['H',-110,5],['H',110,5]], bonds: [[0,1,2],[0,2,1],[0,3,1],[2,4,1],[3,5,1]] },
    HCO3: { formula: 'HCO₃⁻', atoms: [['C',0,0],['O',0,-73],['O',-65,38],['O',65,38],['H',110,5]], bonds: [[0,1,2],[0,2,1],[0,3,1],[3,4,1]] },
    CO3: { formula: 'CO₃²⁻', atoms: [['C',0,0],['O',0,-73],['O',-65,38],['O',65,38]], bonds: [[0,1,2],[0,2,1],[0,3,1]] },
    H: { formula: 'H⁺', atoms: [['H',0,0]], bonds: [] },
    Ca: { formula: 'Ca²⁺', atoms: [['Ca',0,0]], bonds: [] },
    O2: { formula: 'O₂', atoms: [['O',-39,0],['O',39,0]], bonds: [[0,1,2]] },
    H2S: { formula: 'H₂S', atoms: [['S',0,-10],['H',-52,42],['H',52,42]], bonds: [[0,1,1],[0,2,1]] },
  };
  const colors = { C: C.tealDk, O: C.blue, H: C.teal, Ca: C.blue, S: C.tealDk };
  function draw(ctx, V, options = {}) {
    const o = H.options(options), M = Object.prototype.hasOwnProperty.call(library,o.kind) ? library[o.kind] : library.H2O;
    if (!H.begin(ctx, V, o)) return;
    ctx.translate(0, Math.sin(o.t * 1.2) * 2);
    M.bonds.forEach(([a,b,order], i) => window.EXPLAIN.parts.part(ctx,String('bond-'+(a+1)+'-'+(b+1)),'edge',()=> (H.item(ctx, o, 0, 1, 0, 0, (p) => {
      const A = M.atoms[a], B = M.atoms[b], dx = B[1]-A[1], dy = B[2]-A[2], d = Math.hypot(dx,dy) || 1;
      for (let k = 0; k < order; k++) {
        const off = order === 2 ? (k-0.5)*9 : 0;
        H.path(ctx, [[A[1]-dy/d*off,A[2]+dx/d*off], [F.lerp(A[1],B[1],F.ease.out(p))-dy/d*off,F.lerp(A[2],B[2],F.ease.out(p))+dx/d*off]], C.blueLt, 4);
      }
    }))));
    M.atoms.forEach(([element,x,y], i) => window.EXPLAIN.parts.part(ctx,String(element+'-'+(i+1)),'node',()=> (H.item(ctx, o, i, M.atoms.length, x, y, () => {
      H.dot(ctx, x, y, element === 'H' ? 26 : 31, H.color(o, element, colors[element]));
      H.ellipse(ctx, x, y, element === 'H' ? 26 : 31, element === 'H' ? 26 : 31, C.tealLt, false, 2);
      H.content(ctx, o, element, x, y+12, { align:'center', size:36 });
    }))));
    if (o.formula !== false) H.content(ctx, o, M.formula, 0, 120, {align:'center', size:42});
    ctx.restore();
  }
  H.register('oceanMolecule', {draw, library});
})();
