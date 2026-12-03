/* EXPLAIN.transit.draw(ctx,V,{p,t,labels,alpha,highlight,phase,radiusRatio})
   phase: 0..1 across ONE central transit window; default mod(t/8,1).
   radiusRatio: Rp/Rstar, clamped .02..0.3, default .15. Highlights star,
   planet, dip. Uniform disc, opaque planet, exact circle-overlap flux.
   sample(phase,radiusRatio) returns {separation,flux,depth}; no limb darkening. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const ratio = r => F.clamp(H.num(r, 0.15), 0.02, 0.3);
  function sample(phase, radiusRatio) {
    const r = ratio(radiusRatio), separation = (H.unit(phase, 0.5) - 0.5) * 3.2, d = Math.abs(separation);
    let area = 0;
    if (d <= 1 - r) area = Math.PI * r * r;
    else if (d < 1 + r) {
      const a = Math.acos(F.clamp((d * d + 1 - r * r) / (2 * d), -1, 1));
      const b = Math.acos(F.clamp((d * d + r * r - 1) / (2 * d * r), -1, 1));
      area = a + r * r * b - 0.5 * Math.sqrt(Math.max(0, (-d + 1 + r) * (d + 1 - r) * (d - 1 + r) * (d + 1 + r)));
    }
    return { separation, flux: 1 - area / Math.PI, depth: r * r };
  }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const phase = H.unit(o.phase, F.mod(o.t / 8, 1)), r = ratio(o.radiusRatio), s = sample(phase, r);
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Finding planets: transit', 'A planet blocks part of the star’s light')));
    H.item(ctx, o, 0, 3, 360, 310, () => {
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 0, 0, 175, C.amber, 0.2)));
      H.reference(ctx, "star", 'region', () => (H.circle(ctx, 0, 0, 105, C.amberCore))); // uniform surface brightness, as in sample()
      H.reference(ctx, "track", 'edge', () => (H.line(ctx, [[-185, 0], [185, 0]], C.blueLt, 2, 0.35)));
      H.reference(ctx, "planet", 'region', () => (H.circle(ctx, 105 * s.separation, 0, 105 * r, C.ink)));
      if (H.hot(o, 'planet')) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 105 * s.separation, 0, 105 * r + 6)));
    });
    H.reference(ctx, 'star', 'label', () => (H.callout(ctx, o, 'star', 322, 237, 70, 180, 'Star')));
    H.reference(ctx, 'planet', 'label', () => (H.callout(ctx, o, 'planet', 360 + 105 * s.separation, 310, 620, 230, 'Planet', 'View toward the star')));
    const depthPercent = (100 * r * r).toFixed(2);
    H.reference(ctx, "Depth ≈ (Rp / Rstar)²", 'label', () => (H.label(ctx, o, 'Depth ≈ (Rp / Rstar)²', 620, 364)));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, o, 'Central dip: ' + depthPercent + '%', 620, 420, { color: C.amber })));
    const data = Array.from({ length: 241 }, (_, i) => [i / 240, sample(i / 240, r).flux]);
    const q = window.EXPLAIN.parts.progress(H.build(o, 2, 3)), ymin = 1 - r * r * 1.45;
    const map = H.reference(ctx, "chart", 'region', () => (H.chart(ctx, data, [195, 480, 920, 125], [0, 1, ymin, 1.002], H.hot(o, 'dip') ? C.coral : C.amber, q)));
    const xy = map(phase, s.flux);
    if (q > 0) { H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xy[0], 474], [xy[0], 612]], C.tealLt, 2, F.ease.out(q)))); H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, xy[0], xy[1], 7, C.tealLt))); }
    H.leaf(ctx, "1.00", 'label', () => (H.content(ctx, o, '1.00', 175, map(0, 1)[1] + 12, { align: 'right' })));
    H.leaf(ctx, "Relative light", 'label', () => (H.content(ctx, o, 'Relative light', 195, 655))); H.leaf(ctx, "Time →", 'label', () => (H.content(ctx, o, 'Time →', 1115, 655, { align: 'right' })));
    H.leaf(ctx, "Simplified: central crossing, uniform star; vertical dip scale enlarged.", 'label', () => (H.note(ctx, o, 'Simplified: central crossing, uniform star; vertical dip scale enlarged.')));
    ctx.restore();
  }
  EX.transit = { draw, sample }; EX.parts.attach(EX.transit, "transit"); EX.pieces.transit = EX.transit;
})();
