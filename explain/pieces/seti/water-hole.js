/* EXPLAIN.waterHole.draw(ctx,V,{p,t,alpha,labels,highlight,frequency})
   frequency optional GHz cursor clamped 1.30..1.85. Highlight H,OH,band.
   Reusable radio-band diagram; x(ghz) maps physical frequency to local px.
   OH marks ~1.612,1.665,1.667,1.720 GHz; close pair deliberately merged by
   normal pixel scale, not spread apart. No invented noise/power curve. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const LINES = [{ id: 'H', f: 1.4204 }, { id: 'OH', f: 1.6122 }, { id: 'OH', f: 1.6654 }, { id: 'OH', f: 1.6674 }, { id: 'OH', f: 1.7205 }];
  const x = ghz => 170 + (ghz - 1.30) / 0.55 * 940;
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'The radio “water hole”', 'A historically proposed SETI search band')));
    H.item(ctx, o, 0, 2, 0, 0, () => {
      H.reference(ctx, 'band', 'region', () => (H.box(ctx, x(1.4204), 290, x(1.7205) - x(1.4204), 205, H.hot(o, 'band') ? C.coral : C.teal, 0.28)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[170, 495], [1110, 495]], C.blueLt, 3)));
      LINES.forEach(d => H.scope(ctx, d.id, 'region', () => (H.line(ctx, [[x(d.f), 310], [x(d.f), 495]], H.hot(o, d.id) ? C.coral : C.amber, 4))));
      if (Number.isFinite(o.frequency)) {
        const xx = x(F.clamp(o.frequency, 1.3, 1.85)); H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx, 285], [xx, 502]], C.coral, 3)));
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, xx, 285, 6, C.coral)));
      }
    });
    H.reference(ctx, 'H', 'label', () => (H.callout(ctx, o, 'H', x(1.4204), 317, 120, 200, 'Hydrogen (H)', 'About 1.42 GHz')));
    H.reference(ctx, 'OH', 'label', () => (H.callout(ctx, o, 'OH', x(1.6674), 317, 790, 200, 'Hydroxyl (OH)', 'Lines to ~1.72 GHz')));
    H.leaf(ctx, "~1.42–1.72 GHz", 'label', () => (H.content(ctx, o, '~1.42–1.72 GHz', 670, 406, { size: 44, align: 'center', color: C.tealLt })));
    [1.3, 1.4, 1.5, 1.6, 1.7, 1.8].forEach(v => { return H.scope(ctx, "frequency-" + v, 'region', () => {
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x(v), 495], [x(v), 505]], C.blueLt, 2, window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, v.toFixed(1), x(v), 550, { align: 'center' })));
    }); });
    H.leaf(ctx, "Frequency (GHz) →", 'label', () => (H.content(ctx, o, 'Frequency (GHz) →', 640, 615, { align: 'center' })));
    H.leaf(ctx, "H + OH suggests “water”; no water or life detection implied.", 'label', () => (H.note(ctx, o, 'H + OH suggests “water”; no water or life detection implied.')));
    ctx.restore();
  }
  EX.waterHole = { draw, x, LINES }; EX.parts.attach(EX.waterHole, "waterHole"); EX.pieces.waterHole = EX.waterHole;
})();
