/* EXPLAIN.fibreTypes.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     view:'properties'|'metabolism',shorten:0..1,highlight:'I'|'IIa'|'IIx'})
   Relative adult human limb-fibre traits, not a diagnostic classification.
   Omit shorten for a small illustrative shortening cycle driven by t.
   Mitochondrial icon counts are symbolic, not measured densities. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.muscleKit;
  const TYPES = [
    { id: 'I', title: 'Type I', speed: 'Slow shortening', fatigue: 'High resistance', fuel: 'More oxidative', mito: 7, col: C.teal },
    { id: 'IIa', title: 'Type IIa', speed: 'Fast shortening', fatigue: 'Intermediate', fuel: 'Mixed capacity', mito: 4, col: C.blue },
    { id: 'IIx', title: 'Type IIx', speed: 'Fastest shortening', fatigue: 'Low resistance', fuel: 'More glycolytic', mito: 2, col: C.tealDk }
  ];
  function draw(ctx, V, o = {}) {
    if (!H.begin(ctx, V, o)) return;
    const p = H.progress(o), t = H.time(o), metabolism = o.view === 'metabolism';
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.header(ctx, 'Muscle fibre types', metabolism ? 'Typical energy-making capacity; all types use several pathways' : 'Shortening speed and fatigue resistance: relative tendencies', o)));
    TYPES.forEach((type, i) => { return window.EXPLAIN.parts.part(ctx, type.id, 'group', () => {
      const x = 48 + i * 408, q = H.selected(o, type.id);
      window.EXPLAIN.parts.leaf(ctx, "panel", 'group', () => (H.part(ctx, p, i, 3, x + 184, 360, () => {
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx, x, 144, 368, 445, C.ink, 26, 0.55)));
        const shortening = H.unit(o.shorten, 0.5 + 0.5 * Math.sin(t * (0.7 + i * 0.35)));
        const w = 298 - shortening * 25;
        H.fibre(ctx, x + (368 - w) / 2, 293, w, 77, { color: q ? C.coral : type.col });
        if (metabolism) {
          for (let k = 0; k < type.mito; k++) {
            const mx = x + 63 + (k % 4) * 78, my = 389 + Math.floor(k / 4) * 50;
            window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx, mx, my, 27, 15, C.tealLt)));
            window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[mx - 16, my], [mx - 8, my - 6], [mx, my + 6], [mx + 8, my - 6], [mx + 16, my]], C.tealDk, 2)));
          }
        }
        {
          if (metabolism) {
            window.EXPLAIN.parts.leaf(ctx, "label-fuel", 'label', () => (H.text(ctx, type.fuel, x + 184, 508, 1, { align: 'center' })));
            window.EXPLAIN.parts.leaf(ctx, "label-mitochondria", 'label', () => (H.text(ctx, (o.labels === false ? 'Mitochondria' : 'Mitochondria*'), x + 184, 558, 1, { align: 'center', color: C.textDim })));
          } else {
            window.EXPLAIN.parts.leaf(ctx, "label-speed", 'label', () => (H.text(ctx, type.speed, x + 184, 404, 1, { align: 'center' })));
            window.EXPLAIN.parts.leaf(ctx, "label-fatigue-resistance", 'label', () => (H.text(ctx, 'Fatigue resistance', x + 184, 468, 1, { align: 'center', color: C.textDim })));
            window.EXPLAIN.parts.leaf(ctx, "label-fatigue", 'label', () => (H.text(ctx, type.fatigue, x + 184, 520, 1, { align: 'center' })));
          }
        }
      })));
      window.EXPLAIN.parts.leaf(ctx, "label-title", 'label', () => (H.cardName(ctx, o, x + 155, 268, x + 32, 205, type.title, null, q ? C.coral : C.tealLt, i, 3)));
    }); });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.footer(ctx, metabolism ? ['*Icon counts are schematic; they are not density measurements.', 'Hybrid fibres exist; training can change metabolic properties.']
      : ['Simplified categories; hybrid fibres and individual variation exist.', 'Human limb fast fibres: IIa and IIx (not a Type IIb category).'], o)));
    H.end(ctx);
  }
  EX.fibreTypes = { draw, types: TYPES.map(a => Object.assign({}, a)) };
  window.EXPLAIN.parts.attach(EX.fibreTypes,'fibreTypes',2); EX.pieces.fibreTypes = EX.fibreTypes;
})();
