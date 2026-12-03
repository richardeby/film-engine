/* EXPLAIN.tsunami.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'source'|'shoaling',travel:0..1}). Highlights: fault, water, deep,
   shallow. Optional travel drives the shoaling pulse; otherwise t drives it.
   speed(depthMeters) -> km/h from sqrt(g*h), nonnegative depth.
   Long-wave shallow-water approximation, valid when wavelength >> depth.
   No inundation model; heights, depths, wavelength and time are exaggerated. */
(function () {
  'use strict';
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const speed = (depth) => Math.sqrt(9.81 * Math.max(0, H.num(depth, 0))) * 3.6;
  function draw(ctx, V, o = {}) {
    const q = H.begin(ctx, V, o); if (!q) return;
    const source = o.mode !== 'shoaling';
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, source ? 'Tsunami • displacing the water column' : 'Tsunami • faster deep, taller near shore', q)));
    const left = 75, right = 1205, sea = 325;
    H.leaf(ctx, "box", 'region', () => (H.box(ctx, left, sea, right - left, 270, C.blue, 0.5, 14)));
    if (source) {
      H.leaf(ctx, "area", 'region', () => (H.area(ctx, [[75, 535], [483, 535], [618, 511], [1205, 511], [1205, 603], [75, 603]], C.tealDk)));
      H.reference(ctx, 'fault', 'edge', () => (H.line(ctx, [[471, 603], [618, 511]], H.color(o, 'fault', C.coral), 7)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[75, 535], [483, 535], [618, 511], [1205, 511]], C.tealLt, 4)));
      const lift = 23, pts = [];
      for (let x = left; x <= right; x += 8) pts.push([x, sea - lift * Math.exp(-(((x - 615) / 130) ** 2))]);
      H.reference(ctx, 'water', 'edge', () => (H.line(ctx, pts, H.color(o, 'water', C.blueLt), 5)));
      H.reference(ctx, "flow", 'edge', () => (H.flow(ctx, [[615, 493], [615, 440], [615, 350]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), q.t, C.tealLt, 4)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[550, 297], [360, 297], [230, 297]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.tealLt, width: 4 })));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[680, 297], [845, 297], [1010, 297]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.tealLt, width: 4 })));
      H.reference(ctx, "Seafloor shifts", 'label', () => (H.call(ctx, q, { x: 557, y: 551, lx: 90, ly: 432, text: 'Seafloor shifts', sub: 'Vertical displacement', color: C.coral })));
      H.reference(ctx, "Water column displaced", 'label', () => (H.call(ctx, q, { x: 616, y: 312, lx: 710, ly: 142, text: 'Water column displaced', sub: 'Waves spread outward' })));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Some large undersea earthquakes shift the seafloor vertically.',
        'Schematic snapshot • not every undersea earthquake makes a tsunami.'], q)));
    } else {
      const bottom = [[75, 584], [590, 584], [790, 530], [970, 440], [1130, 350], [1205, 317]];
      H.leaf(ctx, "area", 'region', () => (H.area(ctx, bottom.concat([[1205, 605], [75, 605]]), C.tealDk)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, bottom, C.tealLt, 4)));
      // Phase coordinate stretches in deep water and compresses on the shelf.
      // Equal increments in phase need progressively smaller distances rightward.
      const phaseAt = (x) => (x - 75) / 310 + 4 * Math.max(0, (x - 650) / 550) ** 2;
      const progress = Number.isFinite(o.travel) ? H.unit(o.travel) : F.mod(q.t * 0.12, 1);
      const centerPhase = F.lerp(0.8, 5.6, progress), pts = [];
      // Stop offshore: breaking, shoreline interaction and run-up are not modeled.
      for (let x = 75; x <= 1100; x += 4) {
        const near = F.clamp((x - 650) / 550), phase = phaseAt(x), envelope = Math.exp(-(((phase - centerPhase) / 1.05) ** 2));
        const height = F.lerp(9, 45, near ** 1.4);
        pts.push([x, sea - Math.cos((phase - centerPhase) * F.TAU) * envelope * height]);
      }
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, C.blueLt, 5)));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[230, 394], [540, 394]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: H.color(o, 'deep', C.tealLt), width: 5 })));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[1000, 387], [1060, 387]], window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: H.color(o, 'shallow', C.tealLt), width: 5 })));
      H.reference(ctx, "Deep ocean", 'label', () => (H.call(ctx, q, { x: 352, y: 326, lx: 95, ly: 143, text: 'Deep ocean', sub: '4,000 m → ~710 km/h' })));
      H.reference(ctx, "Shallow water", 'label', () => (H.call(ctx, q, { x: 1065, y: 326, lx: 770, ly: 143, text: 'Shallow water', sub: '10 m → ~36 km/h' })));
      H.leaf(ctx, "text", 'label', () => ((q.labels && H.text(ctx, 'c ≈ √(g × depth)', 100, 505, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { color: C.textDim }))));
      H.leaf(ctx, "note", 'label', () => (H.note(ctx, ['Shoaling slows and shortens waves; height often increases.',
        'Exaggerated section • speed examples are calculated, not site depths.'], q)));
    }
    ctx.restore();
  }
  H.register('tsunami', { draw, speed });
})();
