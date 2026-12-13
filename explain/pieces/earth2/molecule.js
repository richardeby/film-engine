/* EXPLAIN.earth2Molecule.draw(ctx,V,{kind:'O3',x:640,y:360,size:1,p,t,alpha,
   labels:true,highlight:'O'|'C'|'Cl'|'F'}). Small reusable schematic library:
   O, O2, O3, CO2, Cl, ClO, CFC11, CCl2F. Default/fallback O3.
   library[kind]={atoms:[[symbol,x,y]],bonds:[[i,j],...]}; atom labels are
   element symbols. Bonds/connectivity only: no bond order, resonance or 3D
   molecular geometry implied. Coordinates/radii are not to scale. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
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
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const d = library[o.kind] || library.O3, x = K.number(o.x,{fallback:640}), y = K.number(o.y,{fallback:360}), s = Math.max(0.05, K.number(o.size,{fallback:1}));
    ctx.translate(x, y + Math.sin(q.t * 1.2) * 2); ctx.scale(s, s);
    for (const b of d.bonds) K.scope(ctx,O.line,() => (K.path(ctx,{points:[[d.atoms[b[0]][1], d.atoms[b[0]][2]], [d.atoms[b[1]][1], d.atoms[b[1]][2]]],stroke:F.rgba(C.blueLt,F.ease.out(pr(q.p || bd(q.p)))),width:9,dash:[]})));
    d.atoms.forEach((a, i) => K.scope(ctx,{id:"atom-" + a[0] + "-" + i,kind:'node',naming:'legacy'},() => (H.part(ctx, pr(q.p || bd(q.p)), i, d.atoms.length, a[1], a[2], (p) => {
      K.marker(ctx,{x:a[1],y:a[2],rx:30,fill:F.rgba(H.color(o,a[0],colors[a[0]]),1),isolate:false});
      K.marker(ctx,{x:a[1] - 10,y:a[2] - 11,rx:7,fill:F.rgba(C.text,0.16),isolate:false,part:O.dot});
      K.scope(ctx,O.text,() => (H.text(ctx, a[0], a[1], a[2] + 12, p, { align: 'center' })));
    }))));
    });
  }
  K.register('earth2Molecule',{ draw, library });
})();
