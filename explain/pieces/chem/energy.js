/* EXPLAIN.energyDiagram.draw(ctx, V, {kind:'exothermic'|'endothermic',
   reactants:0, products, transition:80, units:'schematic units', p:1,t:0,
   u:0..1, labels:true, highlight:'reactants'|'transition'|'products', alpha})
   Custom finite energies accepted if transition > both endpoints.
   data(o) returns activation energy and deltaH. Single-step enthalpy model,
   not a kinetic simulation, free-energy plot or calibrated energy measurement. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, K = EX.chemKit, C = F.C;
  function data(o = {}) {
    const reactants = K.finite(o.reactants, 0), products = K.finite(o.products, o.kind === 'endothermic' ? 45 : -55), transition = K.finite(o.transition, 90);
    if (transition <= Math.max(reactants, products)) return { error: 'Transition energy must exceed both endpoints' };
    return { reactants, products, transition, activation: transition - reactants, deltaH: products - reactants };
  }
  function draw(ctx, V, o = {}) {
    if (!K.enter(ctx, V, o)) return;
    const d = data(o); if (d.error) { window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, d.error, o))); ctx.restore(); return d; }
    const p = K.progress(o), lo = Math.min(d.reactants, d.products) - 20, hi = d.transition + 20;
    const yy = value => 535 - (value - lo) / (hi - lo) * 325;
    const yr = yy(d.reactants), yp = yy(d.products), yt = yy(d.transition);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (K.heading(ctx, d.deltaH < 0 ? 'Exothermic · products lower in enthalpy' : d.deltaH > 0 ? 'Endothermic · products higher in enthalpy' : 'No net enthalpy change', o)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[170, 560], [170, 155]], p, { color: C.blueLt, width: 3 })));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[170, 560], [1120, 560]], p, { color: C.blueLt, width: 3 })));
     {
      window.EXPLAIN.parts.leaf(ctx, "label-enthalpy", 'label', () => (K.label(ctx, 'Enthalpy', 48, 120, window.EXPLAIN.parts.progress(K.stage(o)), { size: 36 })));
      window.EXPLAIN.parts.leaf(ctx, "label-reaction-coordinate", 'label', () => (K.label(ctx, 'Reaction coordinate', 480, 617, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)))));
    }
    const curve = [];
    for (let i = 0; i <= 140; i++) {
      const u = i / 140; let energy;
      if (u < 0.15) energy = d.reactants;
      else if (u < 0.5) energy = F.lerp(d.reactants, d.transition, F.smooth((u - 0.15) / 0.35));
      else if (u < 0.85) energy = F.lerp(d.transition, d.products, F.smooth((u - 0.5) / 0.35));
      else energy = d.products;
      curve.push([220 + u * 800, yy(energy)]);
    }
    const path = F.poly(curve), shown = F.sub(path, 0, F.ease.out(p));
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[220, yr], [1125, yr]], C.blueLt, 1.5, 0.3 * p, [7, 9])));
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, [[620, yt], [720, yt]], C.blueLt, 1.5, 0.5 * p, [7, 9])));
    window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glowStroke(ctx, shown, C.teal, 5, 0.5, null)));
    window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => (K.stroke(ctx, shown, C.tealLt, 5)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[720, yr], [720, yt]], window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { color: C.amber, width: 4 })));
    if (Math.abs(yp - yr) > 1) window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[1115, yr], [1115, yp]], window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { color: C.coral, width: 4 })));
    const phase = F.clamp(K.finite(o.u, F.mod(K.time(o) / 6, 1))), idx = Math.round(phase * 140);
    const marker = window.EXPLAIN.parts.hot(null, o.highlight === 'reactants') ? curve[10] : window.EXPLAIN.parts.hot(null, o.highlight === 'transition') ? curve[70] : window.EXPLAIN.parts.hot(null, o.highlight === 'products') ? curve[130] : curve[idx];
    window.EXPLAIN.parts.leaf(ctx, "disc", 'mark', () => (K.disc(ctx, marker[0], marker[1], 8 * F.ease.back(p), C.amber)));
    window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (K.leader(ctx, o, { x: 620, y: yt - 15, route: [[620, 168], [820, 168]], lx: 830, ly: 155, text: 'Transition state', color: C.amber })));
     {
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-reactants", 'label', () => (K.label(ctx, 'Reactants', 220, yr - 28, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)))));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-products", 'label', () => (K.label(ctx, 'Products', 880, yp - 28, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)))));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'Eₐ = ' + d.activation, 245, 175, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { color: C.amber })));
      if (o.labels !== false) window.EXPLAIN.parts.leaf(ctx, "label-activation-energy", 'label', () => (K.label(ctx, 'Activation energy', 245, 218, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { size: 32, color: C.amber })));
      window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (K.label(ctx, 'ΔH = ' + (d.deltaH > 0 ? '+' : '') + d.deltaH, 925, 535, window.EXPLAIN.parts.progress(K.stage(o, 1, 2)), { color: C.coral })));
    }
    window.EXPLAIN.parts.leaf(ctx, "label-note", 'label', () => (K.note(ctx, 'Single-step schematic · ' + (o.units || 'schematic units') + ' · not elapsed time.', o)));
    ctx.restore(); return d;
  }
  K.publish('energyDiagram', { draw, data });
})();
