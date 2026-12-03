/* EXPLAIN.habitableZone.draw(ctx,V,{p,t,alpha,labels,highlight,stars})
   stars: up to 3 {id,label,luminosity,color} (L in Suns); default illustrative
   cool M / Sun-like G / hot A main-sequence examples. Highlight: star id.
   zone(L,{innerFlux:1.1,outerFlux:.35}) -> [innerAU,outerAU].
   Fixed solar-relative flux bounds, NOT a stellar-spectrum climate model.
   Fixed 0..6 AU display; custom out-of-range bands are clipped and flagged. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const STARS = [
    { id: 'M', label: 'Cool M star', luminosity: 0.04, color: C.coral },
    { id: 'G', label: 'Sun-like G star', luminosity: 1, color: C.amberCore },
    { id: 'A', label: 'Hot A star', luminosity: 9, color: C.blueLt },
  ];
  function zone(L, limits = {}) {
    const inner = Math.max(1e-9, H.num(limits.innerFlux, 1.1));
    const outer = F.clamp(H.num(limits.outerFlux, 0.35), 1e-10, inner);
    L = Math.max(0, H.num(L, 1)); return [Math.sqrt(L / inner), Math.sqrt(L / outer)];
  }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const stars = Array.isArray(o.stars) && o.stars.length ? o.stars.slice(0, 3) : STARS;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'The habitable zone', 'Main-sequence examples • possible surface liquid water')));
    stars.forEach((raw, i) => { return H.scope(ctx, raw.id, 'region', () => {
      const d = raw || {}, L = Math.max(0, H.num(d.luminosity, 1)), z = zone(L), y = 220 + i * 150;
      H.scope(ctx, "star-system", 'region', () => (H.item(ctx, o, i, stars.length, 0, y, () => {
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[400, 0], [1180, 0]], C.blueLt, 2, 0.45)));
        for (let a = 0; a <= 6; a++) H.scope(ctx, "detail-" + a, 'region', () => (H.line(ctx, [[400 + a * 130, -7], [400 + a * 130, 7]], C.blueLt, 2, 0.6)));
        const x0 = 400 + Math.min(6, z[0]) * 130, x1 = 400 + Math.min(6, z[1]) * 130;
        if (x1 > x0) H.leaf(ctx, "box", 'region', () => (H.box(ctx, x0, -27, x1 - x0, 54, H.hot(o, d.id) ? C.coral : C.teal, 0.65)));
        H.leaf(ctx, "star", 'region', () => (H.star(ctx, 400, 0, 24, d.color || C.amberCore, o.t, H.hot(o, d.id))));
      })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, d.label || 'Example star', 48, y - 10, { i, n: stars.length })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, H.number(L) + ' × Sun light', 48, y + 38, { color: C.textDim, i, n: stars.length })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, z[0].toFixed(2) + '–' + z[1].toFixed(2) + ' AU' + (o.labels && z[1] > 6 ? ' (clipped)' : ''),
        1180, y - 45, { align: 'right', color: C.tealLt, i, n: stars.length })));
    }); });
    if (!o.stars) {
      const z = zone(1);
      H.reference(ctx, 'G', 'label', () => (H.callout(ctx, o, 'G', 400 + (z[0] + z[1]) * 65, 370, 665, 280, 'Liquid-water zone')));
    }
    for (let a = 0; a <= 6; a++) H.scope(ctx, "ring-" + a, 'region', () => (H.content(ctx, o, String(a), 400 + a * 130, 590, { align: 'center' })));
    H.leaf(ctx, "Distance from star (AU) • same linear scale", 'label', () => (H.content(ctx, o, o.labels ? 'Distance from star (AU) • same linear scale' : 'Distance from star (AU)', 790, 640, { align: 'center' })));
    H.leaf(ctx, "Flux model only; needs suitable air. Star sizes symbolic.", 'label', () => (H.note(ctx, o, 'Flux model only; needs suitable air. Star sizes symbolic.')));
    ctx.restore();
  }
  EX.habitableZone = { draw, zone, STARS }; EX.parts.attach(EX.habitableZone, "habitableZone"); EX.pieces.habitableZone = EX.habitableZone;
})();
