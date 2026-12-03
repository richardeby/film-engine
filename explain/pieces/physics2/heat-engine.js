/* EXPLAIN.heatEngine.draw(ctx,V,{p,t,alpha,labels,highlight:{heat,work,cold},
     hotK:600 [200,2000], coldK:300 [1,hotK-1], heatJ:1000 [1,1e6],
     efficiency:optional [0,Carnot]}). model(o) returns reservoirs, energy per
   cycle and Carnot bound. Default is ideal reversible engine at the bound.
   Flows have widths proportional to energies; pulses are symbolic, not molecules. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  function model(o = {}) {
    const hotK = H.bound(o.hotK, 600, 200, 2000), coldK = H.bound(o.coldK, Math.min(300, hotK / 2), 1, hotK - 1);
    const carnot = 1 - coldK / hotK, efficiency = H.bound(o.efficiency, carnot, 0, carnot), heatJ = H.bound(o.heatJ, 1000, 1, 1e6);
    return { hotK, coldK, carnot, efficiency, heatJ, workJ: heatJ * efficiency, coldJ: heatJ * (1 - efficiency) };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o);
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Heat engines and the Carnot limit', 'A cycle: QH = W + QC   •   temperatures must be in kelvin')));
    H.part(ctx, s, 0, 4, () => {
      H.reference(ctx, "hot", 'region', () => (H.box(ctx, 75, 250, 235, 135, C.tealDk))); H.reference(ctx, "engine", 'region', () => (H.box(ctx, 500, 250, 250, 135, C.teal)));
      H.reference(ctx, "work-output", 'region', () => (H.box(ctx, 930, 250, 260, 135, C.blue))); H.reference(ctx, "cold", 'region', () => (H.box(ctx, 510, 480, 230, 88, C.blue)));
    });
    const paths = [
      { pts: [[325, 317], [475, 317]], val: 1, key: 'heat', col: C.amber },
      { pts: [[770, 317], [905, 317]], val: m.efficiency, key: 'work', col: C.coral },
      { pts: [[625, 400], [625, 458]], val: 1 - m.efficiency, key: 'cold', col: C.amber }
    ];
    paths.forEach((a, i) => H.scope(ctx, a.key, 'region', () => (H.part(ctx, s, i + 1, 4, () => {
      if (a.val <= 0) return;
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, a.pts, 1, { width: 28 * a.val, head: 16, color: H.accent(s, a.key, a.col) })));
      const q = F.at(F.poly(a.pts), F.mod(s.t * 0.45 + i * 0.23, 1));
      H.leaf(ctx, "photon", 'region', () => (H.photon(ctx, q[0], q[1], s.t, a.col)));
    }))));
    H.reference(ctx, "hot", 'label', () => (H.content(ctx, s, 'hot reservoir', 192, 215, { align: 'center' })));
    H.reference(ctx, "hot", 'label', () => (H.content(ctx, s, H.fixed(m.hotK, 0) + ' K', 192, 330, { align: 'center' })));
    H.reference(ctx, "engine", 'label', () => (H.content(ctx, s, 'engine', 625, 330, { align: 'center' })));
    H.reference(ctx, "work-output", 'label', () => (H.content(ctx, s, 'work output', 1060, 215, { align: 'center' })));
    H.reference(ctx, "work-output", 'label', () => (H.content(ctx, s, H.fixed(m.workJ, 0) + ' J', 1060, 330, { align: 'center' })));
    H.reference(ctx, "heat", 'label', () => (H.content(ctx, s, H.fixed(m.heatJ, 0) + ' J in', 85, 450)));
    H.reference(ctx, "cold", 'label', () => (H.content(ctx, s, H.fixed(m.coldK, 0) + ' K', 625, 535, { align: 'center' })));
    H.reference(ctx, "cold", 'label', () => (H.content(ctx, s, 'cold', 370, 535)));
    H.reference(ctx, "cold", 'label', () => (H.call(ctx, s, 'QC = ' + H.fixed(m.coldJ, 0) + ' J', 625, 445, 840, 500)));
    H.reference(ctx, "efficiency", 'label', () => (H.label(ctx, s, 'η = ' + H.fixed(m.efficiency * 100, 1) + '%', 70, 600)));
    H.reference(ctx, "Carnot-limit", 'label', () => (H.label(ctx, s, 'η ≤ 1 − TC/TH = ' + H.fixed(m.carnot * 100, 1) + '%', 500, 600)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, m.efficiency === m.carnot ? 'Ideal reversible limit; real engines fall below it.' : 'Below the reversible limit; heat and work are per cycle.')));
    ctx.restore();
  }
  H.register('heatEngine', { draw, model });
})();
