/* EXPLAIN.earth2Molecule.draw(ctx,V,{kind:'O3',x:640,y:360,size:1,p,t,alpha,
   labels:true,highlight:'O'|'C'|'Cl'|'F'}). Small reusable schematic library:
   O, O2, O3, CO2, Cl, ClO, CFC11, CCl2F. Default/fallback O3.
   library[kind]={atoms:[[symbol,x,y]],bonds:[[i,j],...]}; atom labels are
   element symbols. Bonds/connectivity only: no bond order, resonance or 3D
   molecular geometry implied. Coordinates/radii are not to scale. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const library = {
    O: { atoms: [['O', 0, 0]], bonds: [] },
    O2: { atoms: [['O', -36, 0], ['O', 36, 0]], bonds: [[0, 1]] },
    O3: { atoms: [['O', -64, 19], ['O', 0, -17], ['O', 64, 19]], bonds: [[0, 1], [1, 2]] },
    CO2: { atoms: [['O', -74, 0], ['C', 0, 0], ['O', 74, 0]], bonds: [[0, 1], [1, 2]] },
    Cl: { atoms: [['Cl', 0, 0]], bonds: [] },
    ClO: { atoms: [['Cl', -39, 0], ['O', 39, 0]], bonds: [[0, 1]] },
    CFC11: { atoms: [['C', 0, 0], ['Cl', -82, 0], ['Cl', 0, -80], ['Cl', 82, 0], ['F', 0, 80]], bonds: [[0, 1], [0, 2], [0, 3], [0, 4]] },
    CCl2F: { atoms: [['C', 0, 0], ['Cl', 0, -80], ['Cl', 82, 0], ['F', 0, 80]], bonds: [[0, 1], [0, 2], [0, 3]] },
  };
  const colors = { O: C.blue, C: C.tealDk, Cl: C.coral, F: C.teal };
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const d = library[o.kind] || library.O3, x = H.num(o.x, 640), y = H.num(o.y, 360), s = Math.max(0.05, H.num(o.size, 1));
    ctx.translate(x, y + Math.sin(q.t * 1.2) * 2); ctx.scale(s, s);
    for (const b of d.bonds) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[d.atoms[b[0]][1], d.atoms[b[0]][2]], [d.atoms[b[1]][1], d.atoms[b[1]][2]]], C.blueLt, 9, F.ease.out(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p))))));
    d.atoms.forEach((a, i) => H.scope(ctx, "atom-" + a[0] + "-" + i, 'node', () => (H.part(ctx, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i, d.atoms.length, a[1], a[2], (p) => {
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, a[1], a[2], 30, H.color(o, a[0], colors[a[0]]))));
      H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, a[1] - 10, a[2] - 11, 7, C.text, 0.16)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx, a[0], a[1], a[2] + 12, p, { align: 'center' })));
    }))));
    ctx.restore();
  }
  H.register('earth2Molecule', { draw, library });
})();
