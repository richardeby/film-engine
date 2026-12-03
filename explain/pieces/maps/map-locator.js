/* EXPLAIN.mapLocator.draw(ctx,V,o={focus:[139.7,35.7],bounds:[122,24,146,46],
   highlight:['JPN'],p:1,t:0,alpha:1,labels:true,label:'Japan',labelAt:[1100,380]})
   V defaults to {ox:1100,oy:240,s:100}: centre/radius of small globe in screen px.
   Bounds and focus are geographic; the outline follows lon/lat box edges.
   Fixed focus looks straight at the target. Outline/dot enlarge the locator
   symbolically, not the geographic area. regions matches its globe countries.
   No inset ocean names, country labels or automatic inset placement. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  function model(V, o = {}) {
    const focus = H.ll(o.focus) ? o.focus : [139.7, 35.7], view = H.view(V, { ox: 1100, oy: 240, s: 100 });
    const options = Object.assign({}, o, { projection: 'orthographic', lon: focus[0], lat: focus[1], spin: 0,
      rect: H.rect(o.rect, [view.ox - view.s * 1.07, view.oy - view.s * 1.07, view.s * 2.14, view.s * 2.14]), labels: false, notice: false, resolution: '110m' });
    return { V: view, options, focus };
  }
  function draw(ctx, V, o = {}) {
    const m = model(V, o), result = EX.mapGlobe.draw(ctx, m.V, m.options);
    if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return result;
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.beginPath(); ctx.rect(...m.options.rect); (!EX.parts.enabled(ctx) && ctx.clip());
    if (Array.isArray(o.bounds) && o.bounds.length === 4 && o.bounds.every(Number.isFinite) && o.bounds[1] >= -90 && o.bounds[3] <= 90 && o.bounds[3] > o.bounds[1]) { EX.parts.fragment(ctx,String('bounds'),'edge',null,()=>{
      const b = o.bounds, east = b[2] < b[0] ? b[2] + 360 : b[2], line = H.dense([[b[0], b[1]], [east, b[1]], [east, b[3]], [b[0], b[3]], [b[0], b[1]]]);
      for (const path of H.projectLine(line, m.V, m.options)) H.line(ctx, path, C.coral, 2.5, F.ease.out(H.unit(o.p)));
    }); }
    EX.parts.part(ctx,'focus','pin',()=> (H.dot(ctx, [m.V.ox, m.V.oy], 4.5 * Math.max(0, F.ease.back(H.unit(o.p))), C.coral))); ctx.restore();
    if (o.labels !== false && o.label) {
      const at = o.labelAt || [m.V.ox, m.V.oy + m.V.s + 45];
      ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.font = F.font(36, 600); const w = ctx.measureText(o.label).width;
      if (w <= 1232) H.text(ctx, o.label, F.clamp(H.num(at[0], m.V.ox), 24 + w / 2, 1256 - w / 2), F.clamp(H.num(at[1]), 42, 698), H.unit(o.p), { align: 'center' });
      ctx.restore();
    }
    return result;
  }
  H.register('mapLocator', { draw, model, regions(V, o = {}) { const m = model(V, o); return EX.mapGlobe.regions(m.V, m.options); } });
})();
