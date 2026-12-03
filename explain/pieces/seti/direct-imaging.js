/* EXPLAIN.directImaging.draw(ctx,V,{p,t,alpha,labels,highlight,suppress})
   suppress 0..1 (default 1): remove stellar glare with a symbolic occulting
   mask; not a coronagraph optical simulation. Highlights mask, planet.
   This generic glare/suppression diagram can be used for other faint targets. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const k = H.unit(o.suppress), q = window.EXPLAIN.parts.progress(H.build(o, 1, 2));
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Finding planets: direct imaging', 'Rare • a faint planet beside a much brighter star')));
    H.item(ctx, o, 0, 2, 400, 357, () => {
      H.reference(ctx, "orbit", 'region', () => (H.ring(ctx, 0, 0, 208, C.blueLt, 0.18, 2)));
      H.reference(ctx, "planet", 'region', () => (H.circle(ctx, 182, -95, 10, C.tealLt)));
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, 0, 0, 300, C.amberCore, 0.95 * (1 - k) + 0.025)));
      H.leaf(ctx, "star", 'region', () => (H.star(ctx, 0, 0, 47, C.amberCore, o.t)));
      if (k > 0) { H.reference(ctx, "star", 'region', () => (H.circle(ctx, 0, 0, 68 * F.ease.out(k), C.ink))); H.reference(ctx, "mask-edge", 'region', () => (H.ring(ctx, 0, 0, 68, C.blueLt, k * 0.65))); }
      if (H.hot(o, 'planet')) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 182, -95, 20)));
    });
    H.reference(ctx, 'planet', 'label', () => (H.callout(ctx, o, 'planet', 582, 262, 760, 225, 'Planet light', 'Separated from the star')));
    H.reference(ctx, 'mask', 'label', () => (H.callout(ctx, o, 'mask', 400, 357, 760, 425, 'Suppress starlight', 'Symbolic coronagraph mask')));
    H.leaf(ctx, "Favours wide, bright planets", 'label', () => (H.label(ctx, o, 'Favours wide, bright planets', 640, 603, { align: 'center', i: 1, n: 2 })));
    if (q > 0) H.leaf(ctx, "ring", 'mark', () => (F.ring(ctx, 582, 262, 12, 23, F.mod(o.t * 0.2, 1), C.tealLt, 2, 0.4 * q)));
    H.leaf(ctx, "Schematic contrast; residual glare and optics omitted.", 'label', () => (H.note(ctx, o, 'Schematic contrast; residual glare and optics omitted.')));
    ctx.restore();
  }
  EX.directImaging = { draw }; EX.parts.attach(EX.directImaging, "directImaging"); EX.pieces.directImaging = EX.directImaging;
})();
