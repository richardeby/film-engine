/* EXPLAIN.mapCountry.draw(ctx,V,o={id:'JPN',zoom:1,lift:1,p:1,t:0,alpha:1,
   labels:true,highlight,projection:'naturalEarth',rect:[48,154,1184,478],
   targetRect:[300,196,680,410],bounds?,centralMeridian?,liftOffset:[0,-34]})
   -> model. V optionally sets the START view in projected radians.
   Uses FLAT.zoomView with one fixed central meridian; auto 110m -> 50m at s>320.
   All source features sharing an ISO id are included. bounds may focus a part.
   Lift is an explicitly illustrative screen translation, not geographic motion
   or altitude. No shape scaling. model/regions expose the same translated,
   viewport-clipped rings used to draw; p controls fade, zoom/lift are independent.
   Modern country outlines only. No historical borders, turns or shape morph. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  function boundsFor(features) {
    const lons = [], lats = [];
    for (const c of features) for (const poly of c.polygons) for (const point of poly[0]) { lons.push(F.mod(point[0], 360)); lats.push(point[1]); }
    lons.sort((a, b) => a - b);
    let gap = -1, index = 0;
    for (let i = 0; i < lons.length; i++) {
      const d = (i === lons.length - 1 ? lons[0] + 360 : lons[i + 1]) - lons[i];
      if (d > gap) { gap = d; index = i; }
    }
    let west = lons[(index + 1) % lons.length], east = lons[index]; if (east < west) east += 360;
    const south = Math.min(...lats), north = Math.max(...lats), padX = Math.max(0.3, (east - west) * 0.08), padY = Math.max(0.3, (north - south) * 0.08);
    const center = H.wrap((west + east) / 2), width = Math.min(360, east - west + 2 * padX);
    return [center - width / 2, Math.max(-90, south - padY), center + width / 2, Math.min(90, north + padY)];
  }
  function model(V, o = {}) {
    const id = typeof o.id === 'string' ? o.id : 'JPN', data = H.data['50m'];
    if (!data) return { error: '50m country data is not loaded' };
    const features = data.byId[id] || (data.byFeatureId[id] ? [data.byFeatureId[id]] : []);
    if (!features.length) return { error: 'Unknown country id: ' + id };
    const bounds = Array.isArray(o.bounds) && o.bounds.length === 4 && o.bounds.every(Number.isFinite) ? o.bounds : boundsFor(features);
    const east = bounds[2] < bounds[0] ? bounds[2] + 360 : bounds[2], centralMeridian = H.num(o.centralMeridian, H.wrap((bounds[0] + east) / 2));
    const options = Object.assign({}, o, { projection: o.projection || 'naturalEarth', centralMeridian, rect: H.rect(o.rect), bounds: undefined });
    if (!['naturalEarth', 'mercator', 'equirectangular'].includes(options.projection)) return { error: 'Country zoom needs a planar projection' };
    const A = H.view(V, EX.mapProject.fit([-180, -90, 180, 90], options.rect, options));
    const B = EX.mapProject.fit(bounds, H.rect(o.targetRect, [300, 196, 680, 410]), options);
    const view = F.zoomView(A, B, F.ease.inOut(H.unit(o.zoom))), rows = H.geometry(view, options);
    const selected = r => features.some(c => c.featureId === r.featureId), amount = F.ease.inOut(H.unit(o.lift)), offset = o.liftOffset || [0, -34];
    const dx = H.num(offset[0]) * amount, dy = H.num(offset[1], -34) * amount, clip = H.screenBox(options.rect);
    const moved = rows.filter(selected).map(r => {
      const point = p => [p[0] + dx, p[1] + dy], path = r.path.map(ring => H.clipRing(ring.map(point), clip)).filter(ring => ring.length >= 3);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const ring of path) for (const p of ring) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
      return Object.assign({}, r, { path, borders: H.clipLines(r.borders.map(line => line.map(point)), clip), label: r.label && point(r.label), box: [x0, y0, x1 - x0, y1 - y0] });
    }).filter(r => r.path.length);
    return { id, V: view, options, bounds, from: A, to: B, lift: amount, rows: rows.filter(r => !selected(r)).concat(moved), selected: moved, original: rows.filter(selected) };
  }
  function draw(ctx, V, o = {}) {
    const m = model(V, o); if (m.error) { H.notice(ctx, m.error, o); return m; }
    if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return m;
    const exclude = m.original.map(r => r.featureId), base = Object.assign({}, m.options, { exclude, labels: false, notice: false });
    EX.mapWorld.draw(ctx, m.V, base);
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.beginPath(); ctx.rect(...m.options.rect); (!EX.parts.enabled(ctx) && ctx.clip());
    if (m.lift) for (let row of m.original) { EX.parts.fragment(ctx,String('origin-'+row.id),'region',null,()=>{row=EX.parts.enabled(ctx)?Object.assign({},row,{p:EX.parts.progress(row.p)}):row; H.path(ctx, row.path); ctx.fillStyle = F.rgba(C.tealDk, 0.25 * F.ease.out(row.p)); EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill('evenodd'))); }); }
    for (let row of m.selected) { EX.parts.fragment(ctx,String(row.id),'region',null,()=>{row=EX.parts.enabled(ctx)?Object.assign({},row,{p:EX.parts.progress(row.p)}):row;
      ctx.save(); ctx.globalAlpha *= F.ease.out(row.p); ctx.shadowColor = F.rgba(C.ink, 0.75 * m.lift); ctx.shadowBlur = 18 * m.lift; ctx.shadowOffsetY = 12 * m.lift;
      H.path(ctx, row.path); ctx.fillStyle = C.coral; EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill('evenodd'))); ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
      for (const line of row.borders) H.line(ctx, line, C.text, 2.5); ctx.restore();
    }); }
    const labels = H.labelRows(ctx, m.selected, Object.assign({}, m.options, { labels: o.labels === false ? false : m.selected.map(r => r.featureId), maxLabels: 4 }));
    ctx.restore();
    if (o.notice !== false && o.labels !== false) {
      ctx.save(); ctx.globalAlpha *= H.unit(o.alpha);
      H.text(ctx, m.lift > 0 ? 'Lifted outline · illustrative offset, not geographic motion' : 'Modern boundaries · zoom target highlighted', 48, 690, H.unit(o.p), { color: C.textDim }); ctx.restore();
    }
    return Object.assign({}, m, { regions: H.parts(m.rows), labels });
  }
  H.register('mapCountry', { draw, model, boundsFor, regions(V, o = {}) { const m = model(V, o); return m.error ? [] : H.parts(m.rows); } });
})();
