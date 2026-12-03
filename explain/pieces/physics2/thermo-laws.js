/* EXPLAIN.thermoLaws.draw(ctx,V,{p,t,alpha,labels,highlight:{law},law:0|1|2|3,
     overview:optional 0|1}). overview=0 shows laws 0+1; =1 shows laws 2+3.
   One reusable law card at a time, with a diagram and its applicable scope.
   First-law convention: heat into system positive, work done BY system positive.
   Third law states perfect-crystal equilibrium limit, not all materials. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const laws = [
    { title: 'Zeroth law: temperature', claim: 'If A and B each equilibrate with C, A and B equilibrate.', note: 'Thermal equilibrium defines a shared temperature.' },
    { title: 'First law: energy is conserved', claim: 'ΔU = Q − W', note: 'Q enters the system; W is work done by the system.' },
    { title: 'Second law: total entropy', claim: 'ΔSisolated ≥ 0', note: 'Entropy can fall locally if it rises enough elsewhere.' },
    { title: 'Third law: the zero-temperature limit', claim: 'Perfect crystal: S → 0 as T → 0 K', note: 'Equilibrium, unique ground state; residual entropy excluded.' }
  ];
  function overview(ctx, s, pair) {
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'The laws of thermodynamics', pair ? 'Direction and the zero-temperature limit' : 'Equilibrium and energy accounting')));
    const entries = pair ? [
      ['2 • Total entropy', 'ΔSisolated ≥ 0', 'Local entropy may decrease.'],
      ['3 • Zero-temperature limit', 'Perfect crystal: S → 0 as T → 0 K', 'Residual entropy is excluded.']
    ] : [
      ['0 • Thermal equilibrium', 'A with C, B with C ⇒ A with B', 'Equilibrium defines a shared temperature.'],
      ['1 • Energy conservation', 'ΔU = Q − W', 'Q in; W done by the system.']
    ];
    entries.forEach((entry, row) => { return H.scope(ctx, 'law', 'region', () => {
      const y = 190 + row * 225;
      H.scope(ctx, "law-card", 'region', () => (H.part(ctx, s, row, 3, () => {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 60, y, 1160, 195, C.ink, 22)));
        if (!pair && row === 0) {
          H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[920, y + 100], [1120, y + 100]], C.tealLt, 4)));
          for (const [i, name] of ['A', 'C', 'B'].entries()) { H.scope(ctx, name, 'region', () => {
            H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 920 + i * 100, y + 100, 36, C.tealDk)));
            H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, name, 920 + i * 100, y + 113, { align: 'center' })));
          }); }
        } else if (!pair) {
          H.reference(ctx, 'law', 'region', () => (H.box(ctx, 950, y + 60, 130, 90, H.accent(s, 'law', C.teal))));
          H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[845, y + 105], [930, y + 105]], 1, { color: C.amber, width: 7 })));
          H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[1100, y + 105], [1180, y + 105]], 1, { color: C.coral, width: 7 })));
          H.leaf(ctx, "U", 'label', () => (H.content(ctx, s, 'U', 1015, y + 118, { align: 'center' })));
          H.leaf(ctx, "Q", 'label', () => (H.content(ctx, s, 'Q', 870, y + 65))); H.leaf(ctx, "W", 'label', () => (H.content(ctx, s, 'W', 1130, y + 65)));
        } else if (row === 0) {
          H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 920, y + 105, 42, C.amber))); H.leaf(ctx, "dot", 'region', () => (H.dot(ctx, 1120, y + 105, 42, C.blue)));
          H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[980, y + 105], [1060, y + 105]], 1, { color: C.amber, width: 7 })));
          H.leaf(ctx, "hot", 'label', () => (H.content(ctx, s, 'hot', 920, y + 175, { align: 'center' })));
          H.leaf(ctx, "cold", 'label', () => (H.content(ctx, s, 'cold', 1120, y + 175, { align: 'center' })));
        } else for (let j = 0; j < 12; j++) H.scope(ctx, "particle-" + j, 'region', () => (H.dot(ctx, 940 + (j % 4) * 65, y + 55 + Math.floor(j / 4) * 50, 11, C.tealLt)));
      })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, entry[0], 85, y + 48, { size: 40 })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, entry[1], 85, y + 107)));
      H.leaf(ctx, "label", 'label', () => ((pair ? H.label : H.content)(ctx, s, entry[2], 85, y + 163, { color: C.textDim, weight: 400 })));
    }); });
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, pair ? 'Third law: equilibrium perfect crystal, unique ground state.' : 'Diagrams show relationships; arrows carry heat and work, not matter.')));
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), law = Math.round(H.bound(o.law, 1, 0, 3)), data = laws[law];
    if (o.overview === 0 || o.overview === 1) { overview(ctx, s, o.overview); ctx.restore(); return; }
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, data.title, data.claim)));
    H.scope(ctx, "law-diagram", 'region', () => (H.part(ctx, s, 0, 3, () => {
      if (law === 0) {
        for (const [x, name] of [[220, 'A'], [640, 'C'], [1060, 'B']]) { H.scope(ctx, name, 'region', () => {
          H.reference(ctx, 'law', 'region', () => (H.box(ctx, x - 85, 300, 170, 140, H.accent(s, 'law', C.teal))));
          H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, name, x, 390, { size: 48, align: 'center' })));
        }); }
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[305, 370], [555, 370]], C.blueLt, 5)));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[725, 370], [975, 370]], C.blueLt, 5)));
      } else if (law === 1) {
        H.reference(ctx, 'law', 'region', () => (H.box(ctx, 500, 280, 280, 190, H.accent(s, 'law', C.teal))));
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[180, 375], [470, 375]], 1, { color: C.amber, width: 12 })));
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[805, 375], [1110, 375]], 1, { color: C.coral, width: 9 })));
        H.leaf(ctx, "Q", 'label', () => (H.content(ctx, s, 'Q', 300, 325, { size: 48 }))); H.leaf(ctx, "W", 'label', () => (H.content(ctx, s, 'W', 930, 325, { size: 48 })));
        H.leaf(ctx, "system: U", 'label', () => (H.content(ctx, s, 'system: U', 640, 390, { align: 'center' })));
      } else if (law === 2) {
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 230, 250, 820, 270, C.ink, 25)));
        H.leaf(ctx, "box", 'region', () => (H.box(ctx, 280, 310, 280, 150, C.amber, 25))); H.leaf(ctx, "box", 'region', () => (H.box(ctx, 720, 310, 280, 150, C.blue, 25)));
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[580, 385], [700, 385]], 1, { color: C.amber, width: 7 })));
        H.leaf(ctx, "hot", 'label', () => (H.content(ctx, s, 'hot', 420, 400, { align: 'center' }))); H.leaf(ctx, "cold", 'label', () => (H.content(ctx, s, 'cold', 860, 400, { align: 'center' })));
      } else {
        for (let row = 0; row < 4; row++) for (let col = 0; col < 9; col++) { H.scope(ctx, "particle-" + col, 'region', () => {
          const x = 340 + col * 75, y = 260 + row * 65;
          if (col < 8) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [x + 75, y]], C.tealDk, 3)));
          if (row < 3) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [x, y + 65]], C.tealDk, 3)));
          H.reference(ctx, 'law', 'region', () => (H.dot(ctx, x, y, 15, H.accent(s, 'law', C.tealLt))));
        }); }
      }
    })));
    const texts = ['same equilibrium T', 'energy accounting', 'isolated whole', 'ideal perfect crystal'];
    H.reference(ctx, "call", 'label', () => (H.call(ctx, s, texts[law], 640, law === 2 ? 260 : 320, 80, 590)));
    if (law === 3) H.leaf(ctx, "0 K is a limit", 'label', () => (H.label(ctx, s, '0 K is a limit', 790, 590)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, data.note)));
    ctx.restore();
  }
  H.register('thermoLaws', { draw, laws });
})();
