/* EXPLAIN.hypertrophy.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'balance'|'cells',hour:0..24,fusion:0..1,tension:0..1,
     highlight:'synthesis'|'breakdown'|'satellite'|'nuclei'})
   balance: illustrative daily synthesis/breakdown; no grams or growth prediction.
   cells: satellite-cell contribution to existing fibres, not new-fibre creation.
   fusion defaults to clamp(t/4); tension is a force-arrow cue, not load units.
   series() returns fresh example data for the generic muscleKit.chart. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  function series() {
    const synth = [], breakdown = [];
    for (let h = 0; h <= 24; h += 0.25) {
      let fed = 0;
      for (const meal of [7, 12, 18]) fed += F.bump(h, meal + 1.5, 2.5);
      synth.push([h, 0.29 + 0.46 * fed]); breakdown.push([h, 0.39 - 0.10 * fed]);
    }
    return [{ id: 'synthesis', color: C.tealLt, points: synth }, { id: 'breakdown', color: C.coral, points: breakdown, dash: [10, 7] }];
  }
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o), cells = o.view === 'cells';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Hypertrophy: growing existing fibres', cells ? 'Satellite cells can add nuclei to a muscle fibre' : 'Mechanical tension stimulates remodelling over repeated bouts', o)));
    if (!cells) {
      window.EXPLAIN.parts.leaf(ctx, "tension-fibre", 'region', () => (H.part(ctx, p, 0, 3, 280, 220, () => {
        H.fibre(ctx, 130, 217, 285, 68);
        const force = 35 + 35 * H.unit(o.tension, 0.7);
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[145, 217], [145 - force, 217]], 1, { color: C.amber, width: 4 })));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[401, 217], [401 + force, 217]], 1, { color: C.amber, width: 4 })));
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-mechanical-tension", 'label', () => (H.call(ctx, o, 270, 217, 65, 160, 'Mechanical tension', null, C.amber)));
      window.EXPLAIN.parts.leaf(ctx, "balance-legend", 'legend', () => (H.part(ctx, p, 1, 3, 810, 209, () => {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[650, 175], [702, 175]], C.tealLt, 5)));
        ctx.setLineDash([10, 7]); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[650, 227], [702, 227]], C.coral, 5))); ctx.setLineDash([]);
        {
          window.EXPLAIN.parts.leaf(ctx, "label-protein-synthesis", 'label', () => (H.text(ctx, 'Protein synthesis', 725, 187, 1)));
          window.EXPLAIN.parts.leaf(ctx, "label-protein-breakdown", 'label', () => (H.text(ctx, 'Protein breakdown', 725, 239, 1)));
          window.EXPLAIN.parts.leaf(ctx, "label-relative-rates-schematic-day", 'label', () => ((o.labels && H.text(ctx, 'Relative rates — schematic day', 100, 291, 1, { color: C.textDim }))));
        }
      })));
      H.chart(ctx, { x: 100, y: 316, w: 1060, h: 177 }, Object.assign({}, o, {
        series: series(), xDomain: [0, 24], yDomain: [0, 1],
        xTicks: [0, 6, 12, 18, 24].map(h => ({ value: h, label: String(h) })),
        xLabel: (o.labels === false ? "Hours in a day" : 'Hours in an illustrative day'), cursor: F.clamp(H.num(o.hour, t), 0, 24)
      }));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['Net protein gain requires synthesis to exceed breakdown over time.', 'Simplified day; a brief synthesis peak does not prove muscle growth.'], o)));
    } else {
      const fusion = H.unit(o.fusion, t / 4);
      window.EXPLAIN.parts.leaf(ctx, 'satellite', 'group', () => (H.part(ctx, p, 0, 3, 640, 403, () => {
        // Basal lamina outside the fibre; the resting satellite cell lies between.
        ctx.strokeStyle = F.rgba(C.blueLt, 0.65); ctx.lineWidth = 3; ctx.setLineDash([9, 7]);
        ctx.beginPath(); F.rrect(ctx, 100, 286, 1080, 223, 65); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke())); ctx.setLineDash([]);
        H.fibre(ctx, 120, 401, 1040, 164, { nuclei: false });
        for (let i = 0; i < 7; i++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 210 + i * 140, 460, 18, 8, C.blueLt)));
        window.EXPLAIN.parts.leaf(ctx, 'satellite', 'mark', () => (H.ellipse(ctx, 330, 304, 19, 12, H.selected(o, 'satellite') ? C.coral : C.blue)));
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 330, 304, 7, 6, C.blueLt)));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[355, 297], [465, 254], [576, 254]], fusion, { color: C.blueLt, width: 3 })));
        // Two symbolic progeny: one remains outside, one approaches and fuses.
        if (fusion > 0) {
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 600, 254, 19, 14, C.blue, F.ease.out(fusion))));
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, 600, 254, 7, 7, C.blueLt, F.ease.out(fusion))));
          const u = F.seg(fusion, 0.35, 1), x = F.lerp(650, 800, u), y = F.lerp(254, 340, u);
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, x, y, 20 * (1 - 0.5 * u), 14 * (1 - 0.4 * u), C.blue, 1 - u)));
          window.EXPLAIN.parts.leaf(ctx, 'nuclei', 'mark', () => (H.ellipse(ctx, x, y, 8 + 5 * u, 7, H.selected(o, 'nuclei') ? C.coral : C.blueLt)));
          window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, [[677, 257], [746, 284], [795, 327]], F.seg(fusion, 0.25, 0.9), { color: C.blueLt, width: 3 })));
        }
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-satellite-cell", 'label', () => (H.call(ctx, o, 330, 304, 60, 188, 'Satellite cell', null, C.blueLt, 0, 3)));
      window.EXPLAIN.parts.leaf(ctx, "label-activation-division", 'label', () => (H.call(ctx, o, 600, 254, 490, 188, 'Activation + division', null, C.blueLt, 1, 3)));
      window.EXPLAIN.parts.leaf(ctx, "label-fusion", 'label', () => (H.call(ctx, o, 800, 340, 892, 188, 'Fusion', null, C.blueLt, 2, 3)));
      window.EXPLAIN.parts.leaf(ctx, "label-basal-lamina", 'label', () => (H.call(ctx, o, 1100, 290, 885, 572, 'Basal lamina', null, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "label-fibre-nuclei", 'label', () => (H.call(ctx, o, 350, 460, 60, 572, 'Fibre nuclei', null, C.blueLt)));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, ['Simplified lineage: satellite cells can contribute new myonuclei.', 'Contribution varies; early hypertrophy need not require added nuclei.'], o)));
    }
    H.end(ctx);
  }
  EX.hypertrophy = { draw, series };
  window.EXPLAIN.parts.attach(EX.hypertrophy,'hypertrophy',2); EX.pieces.hypertrophy = EX.hypertrophy;
})();
