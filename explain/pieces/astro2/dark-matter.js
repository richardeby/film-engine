/* [astro2] EXPLAIN.darkMatter.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'rotation'|'lensing', beta:0.35, highlight:'observed'|'visible'|'lens'|'images'}).
   Rotation curves are illustrative dimensionless models, NOT measurements.
   Lensing is the two-image, positive-offset ideal point lens, beta/theta_E=0.1..1.
   .rotation(r) -> {visible,observed}; .pointLens(beta) -> {plus,minus,muPlus,muMinus}.
   All masses lens. Neither this diagram nor one lens alone identifies dark matter.
   Static source geometry unless beta changes; t adds light accents only. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = EX.astro2;
  function rotation(r) {
    r = A.num(r, 0, 0, 1e6);
    return {visible: r <= 1 ? r : 1 / Math.sqrt(r), observed: Math.min(r, 1)};
  }
  function pointLens(beta = 0.35) {
    const b = A.num(beta, 0.35, 0.1, 1), root = Math.sqrt(b * b + 4), total = (b * b + 2) / (b * root);
    return {plus: (b + root) / 2, minus: (b - root) / 2, muPlus: (total + 1) / 2, muMinus: (total - 1) / 2};
  }
  function curves(ctx, s) {
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Dark matter: galaxy rotation curves', 'Outer stars often orbit faster than visible mass predicts')));
    const visible = [], observed = [];
    for (let i = 0; i <= 120; i++) { const r = i / 20, v = rotation(r); visible.push([r, v.visible]); observed.push([r, v.observed]); }
    const xy = A.reference(ctx, "chart", 'region', () => (A.chart(ctx, s, {x: 120, y: 220, w: 620, h: 320, xmax: 6, ymax: 1.2,
      xTicks: [0, 2, 4, 6], yTicks: [0, 1], xLabel: 'Radius (relative units)', yLabel: 'Orbital speed (relative)',
      series: [{id:"observed",points: observed, color: C.coral, width: 5 + 2 * A.light(s, 'observed')},
        {id:"visible",points: visible, color: C.tealLt, dash: [10, 7], width: 4 + 2 * A.light(s, 'visible')}]})));
    A.reference(ctx, "Typical outer curve", 'label', () => (A.callout(ctx, s, 'Typical outer curve', 'Stays nearly flat', ...xy(5.2, 1), 825, 260, {color: C.coral})));
    A.reference(ctx, "Visible-mass model", 'label', () => (A.callout(ctx, s, 'Visible-mass model', 'Speed falls outward', ...xy(4.8, rotation(4.8).visible), 825, 458, {i: 1, n: 2})));
    A.leaf(ctx, "Schematic curves; unseen mass inferred using gravity.", 'label', () => (A.note(ctx, s, 'Schematic curves; unseen mass inferred using gravity.')));
  }
  function lensing(ctx, s) {
    const b = A.num(s.beta, 0.35, 0.1, 1), L = pointLens(b), cx = 410, cy = 365, unit = 142;
    const plus = cx + unit * L.plus, minus = cx + unit * L.minus, source = cx + unit * b;
    A.leaf(ctx, "title", 'title', () => (A.title(ctx, s, 'Dark matter and gravitational lensing', 'All mass bends light, including dark matter')));
    A.scope(ctx, "lens", 'region', () => (A.pop(ctx, cx, cy, window.EXPLAIN.parts.progress(A.build(s, 0, 3)), () => {
      // The dashed circle is an ANGULAR ruler, not a halo or a physical shell.
      ctx.save(); ctx.setLineDash([6, 8]); A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, cx, cy, unit, unit, null, F.rgba(C.blueLt, 0.5), 2))); ctx.restore();
      A.reference(ctx, 'lens', 'region', () => (A.galaxy(ctx, cx, cy, 39, A.light(s, 'lens') ? C.coral : C.tealLt, s.t)));
      A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[cx, cy + 80], [cx + unit, cy + 80]], C.blueLt, 2)));
    })));
    A.scope(ctx, "source", 'region', () => (A.pop(ctx, source, cy, window.EXPLAIN.parts.progress(A.build(s, 1, 3)), () => {
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, source, cy, 9, 9, null, C.blueLt, 2)));
      A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[source - 13, cy - 13], [source + 13, cy + 13]], C.blueLt, 2)));
    })));
    [ [plus, L.muPlus], [minus, L.muMinus] ].forEach((v, i) => A.scope(ctx, 'images', 'region', () => (A.pop(ctx, v[0], cy, window.EXPLAIN.parts.progress(A.build(s, 2, 3)), () => {
      const r = 8 * Math.sqrt(v[1]);
      A.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, v[0], cy, r * 3, C.amber, 0.25 + 0.1 * A.light(s, 'images'))));
      A.leaf(ctx, "ellipse", 'region', () => (A.ellipse(ctx, v[0], cy, r, r, i ? C.coral : C.amber)));
    }))));
    A.reference(ctx, "Unlensed source", 'label', () => (A.callout(ctx, s, 'Unlensed source', 'Position without bending', source, cy, 800, 205, {color: C.blueLt})));
    A.reference(ctx, "Two apparent images", 'label', () => (A.callout(ctx, s, 'Two apparent images', 'Of one background source', plus, cy, 800, 392, {color: C.amber, i: 1, n: 3})));
    A.reference(ctx, "Foreground mass", 'label', () => (A.callout(ctx, s, 'Foreground mass', '', cx, cy, 64, 567, {i: 2, n: 3})));
    A.leaf(ctx, "Einstein angle θE", 'label', () => (A.text(ctx, s, 'Einstein angle θE', cx + 20, cy + 127, {size: 36, color: C.blueLt})));
    A.leaf(ctx, "Ideal point lens; projected sky angles exaggerated.", 'label', () => (A.note(ctx, s, 'Ideal point lens; projected sky angles exaggerated.', 643)));
    A.leaf(ctx, "Lensing measures total mass, not its composition.", 'label', () => (A.note(ctx, s, 'Lensing measures total mass, not its composition.')));
  }
  function draw(ctx, V, o = {}) { A.stage(ctx, V, o, s => s.mode === 'lensing' ? lensing(ctx, s) : curves(ctx, s)); }
  EX.darkMatter = {draw, rotation, pointLens}; EX.parts.attach(EX.darkMatter, "darkMatter"); EX.pieces.darkMatter = EX.darkMatter;
})();
