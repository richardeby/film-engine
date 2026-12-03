/* EXPLAIN.gpsClocks.draw(ctx,V,{p,t,alpha,labels,highlight:{gravity,motion,net},
     altitudeKm:20200 [16000,26000], speedMps:3874 [3000,5000]}).
   model(o): gravity,motion,net in microseconds/day, relative to an idealized
   nonrotating Earth surface clock. Circular-GPS-scale weak-field estimate;
   no eccentricity, Earth rotation, Sagnac or operational clock steering. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.physics2, C = F.C;
  const GM = 3.986004418e14, R = 6378137, c = 299792458, dayUs = 86400e6;
  function model(o = {}) {
    const altitudeKm = H.bound(o.altitudeKm, 20200, 16000, 26000), speedMps = H.bound(o.speedMps, 3874, 3000, 5000);
    const gravity = GM * (1 / R - 1 / (R + altitudeKm * 1000)) / (c * c) * dayUs;
    const motion = -speedMps * speedMps / (2 * c * c) * dayUs;
    return { altitudeKm, speedMps, gravity, motion, net: gravity + motion };
  }
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o), m = model(o), zero = 650, scale = 10;
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Why GPS needs relativity', 'Satellite clock rate relative to a surface clock')));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[zero, 200], [zero, 555]], F.rgba(C.blueLt, F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))) * 0.5), 2, [7, 7])));
    const rows = [['gravity', m.gravity, C.amber], ['motion', m.motion, C.blueLt], ['net', m.net, C.coral]];
    rows.forEach(([key, value, col], i) => { return H.scope(ctx, key, 'row', () => {
      const y = 255 + i * 125, end = zero + value * scale;
      H.scope(ctx, "bar", 'region', () => (H.part(ctx, s, i, 4, () => H.leaf(ctx, "box", 'region', () => (H.box(ctx, Math.min(zero, end), y, Math.abs(value * scale), 35, H.accent(s, key, col), 12))))));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, s, key + ': ' + (value > 0 ? '+' : '−') + H.fixed(Math.abs(value), 2) + ' μs/day', 70, y + 28)));
    }); });
    H.reference(ctx, "runs faster", 'label', () => (H.call(ctx, s, 'runs faster', zero + m.net * scale, 522, 850, 600, { color: C.coral })));
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, s, 'Uncorrected: ≈ +' + Math.round(m.net) + ' μs/day', 70, 600)));
    H.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Offset ≈ −' + Math.round(m.net) + ' μs/day; orbit and rotation also need corrections.')));
    ctx.restore();
  }
  H.register('gpsClocks', { draw, model });
})();
