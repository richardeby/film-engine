/* EXPLAIN.mapWorld.draw(ctx,V,o={}) / regions(V,o={}) / model(V,o={}).
   V maps projected radians to screen; omit for fit. o={projection:'naturalEarth',
   centralMeridian:0, rect:[48,154,1184,478], bounds:[W,S,E,N], resolution:'auto',
   p:1,t:0,alpha:1,labels:true|[ISO/feature ids],maxLabels:6,labelOffsets:{id:[dx,dy]},
   highlight:id|[ids]|{id:amount},only:[ids],exclude:[ids],ocean:true,borders:true,
   coastlines:true,graticule:true,coastProgress:1,notice:true}.
   Bounds auto-select a central meridian unless explicitly supplied; use the
   returned model.options with overlay pieces. 110m at world scale, 50m s>320.
   choropleth:{field:'POP_EST'|'GDP_MD',year:2019,thresholds:[...],legend:true,
   legendAt:[900,220]}. Exact-year filtering; other years/sentinels are no data.
   regions returns visible clipped screen rings, evenodd, with featureId keys.
   Modern generalized boundaries, not historical geography. See FACTS-MAPS.md. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  const palette = [C.tealDk, F.mixHex(C.teal, C.blue, 0.25), C.blue, F.mixHex(C.teal, C.blueLt, 0.4), F.mixHex(C.blue, C.navy, 0.2), F.mixHex(C.tealLt, C.tealDk, 0.35), F.mixHex(C.blueLt, C.blue, 0.6)];
  function choropleth(o = {}) {
    if (!o.choropleth || typeof o.choropleth !== 'object') return null;
    const q = o.choropleth, field = q.field || 'POP_EST', yearField = field === 'POP_EST' ? 'POP_YEAR' : 'GDP_YEAR';
    if (!['POP_EST', 'GDP_MD'].includes(field)) return { error: 'Use POP_EST or GDP_MD' };
    const thresholds = q.thresholds || (field === 'POP_EST' ? [1e7, 5e7, 1e8, 5e8] : [1e4, 1e5, 1e6, 1e7]);
    if (!Array.isArray(thresholds) || !thresholds.length || thresholds.length > 5 || thresholds.some((v, i) => !Number.isFinite(v) || v <= 0 || i && v <= thresholds[i - 1])) return { error: 'Invalid choropleth thresholds' };
    const year = H.num(q.year, 2019);
    if (!Number.isInteger(year) || year < 1) return { error: 'Invalid data year' };
    const colors = Array.from({ length: thresholds.length + 1 }, (_, i) => F.mixHex(C.tealDk, C.tealLt, i / thresholds.length));
    const value = c => Number.isFinite(c[field]) && c[field] >= 0 && c[yearField] === year ? c[field] : null;
    return { field, year, yearField, thresholds, colors, value, missing: C.navy,
      color(c) { const v = value(c); return v === null ? C.navy : colors[thresholds.filter(t => v >= t).length]; } };
  }
  function model(V, o = {}) {
    const q = H.choose(o), v = H.view(V, q.fallback), choro = choropleth(o);
    if (!['naturalEarth', 'equirectangular', 'mercator'].includes(q.options.projection)) return { error: 'Unknown planar projection' };
    if (choro && choro.error) return choro;
    return { V: v, options: q.options, rows: H.geometry(v, q.options), data: H.dataset(v, q.options), choropleth: choro };
  }
  function graticule(ctx, V, o) { EX.parts.fragment(ctx,String("graticule"),'axis',null,()=>{o=EX.parts.enabled(ctx)?Object.assign({},o,{p:EX.parts.progress(H.unit(o.p))}):o;
    if (o.graticule === false) return;
    const lines = [];
    for (let lon = -180; lon < 180; lon += 30) lines.push(Array.from({ length: 91 }, (_, i) => [lon, -90 + 2 * i]));
    for (let lat = -60; lat <= 60; lat += 30) lines.push(Array.from({ length: 181 }, (_, i) => [-180 + 2 * i, lat]));
    for (const line of lines) for (const path of H.projectLine(line, V, o)) H.line(ctx, path, F.rgba(C.blueLt, 0.13), 1, F.ease.out(H.unit(o.p)));
  }); }
  function ocean(ctx, V, o) { EX.parts.fragment(ctx,String("ocean"),'region',null,()=>{o=EX.parts.enabled(ctx)?Object.assign({},o,{p:EX.parts.progress(H.unit(o.p))}):o;
    if (o.ocean === false) return;
    let ring;
    if (o.projection === 'orthographic') ring = H.horizon().map(p => H.screen(p, V));
    else {
      const limit = o.projection === 'mercator' ? EX.mapProject.mercatorLimit : 90;
      ring = H.dense([[-180, -limit], [180, -limit], [180, limit], [-180, limit]], true).map(p => H.screen(EX.mapProject.raw(p, o.projection), V));
    }
    ctx.fillStyle = F.rgba(C.ink, 0.58); H.path(ctx, [ring]); EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill('evenodd')));
  }); }
  function land(ctx, rows, o, choro) {
    for (let row of rows) { EX.parts.fragment(ctx,String(row.id),'region',null,()=>{row=EX.parts.enabled(ctx)?Object.assign({},row,{p:EX.parts.progress(row.p)}):row;
      ctx.save(); ctx.globalAlpha *= F.ease.out(row.p);
      const c = row.country, base = choro ? choro.color(c) : palette[Math.max(0, (c.MAPCOLOR7 || 1) - 1) % palette.length];
      ctx.fillStyle = F.mixHex(base, C.coral, H.hot(o, c.id, c.featureId));
      H.path(ctx, row.path); EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill('evenodd')));
      if (o.borders !== false) for (const line of row.borders) H.line(ctx, line, F.rgba(C.ink, 0.8), Math.max(0.4, H.num(o.borderWidth, 0.8)));
      if (H.hot(o, c.id, c.featureId)) for (const line of row.borders) H.line(ctx, line, C.coral, 2);
      ctx.restore();
    }); }
  }
  function coasts(ctx, V, data, o) { EX.parts.fragment(ctx,String("coasts"),'region',null,()=>{o=EX.parts.enabled(ctx)?Object.assign({},o,{p:EX.parts.progress(H.unit(o.p))}):o;
    if (o.coastlines === false || !data) return;
    const box = H.screenBox(H.rect(o.rect));
    data.coastlines.forEach((line, i) => {
      const p = F.ease.out(EX.parts.progress(F.stagger(H.unit(o.p), i, data.coastlines.length, 0.5))) * H.unit(o.coastProgress);
      if (!p) return;
      for (const part of H.clipLines(H.projectLine(line, V, o), box)) H.line(ctx, part, F.rgba(C.tealLt, 0.64), H.num(o.coastWidth, 1.15), p);
    });
  }); }
  const format = n => n >= 1e9 ? n / 1e9 + 'B' : n >= 1e6 ? n / 1e6 + 'M' : n >= 1e3 ? n / 1e3 + 'k' : String(n);
  function legend(ctx, choro, o) { EX.parts.fragment(ctx,String("legend"),'legend',null,()=>{o=EX.parts.enabled(ctx)?Object.assign({},o,{p:EX.parts.progress(H.unit(o.p))}):o;
    if (!choro || o.choropleth.legend === false) return;
    const at = o.choropleth.legendAt || [900, 220], x = H.num(at[0], 900), y = H.num(at[1], 220), p = H.unit(o.p);
    H.text(ctx, choro.field + ' · ' + choro.year, x, y, p, { color: C.text });
    H.text(ctx, choro.field === 'POP_EST' ? 'People / country' : 'Million US$ / country', x, y + 46, p, { color: C.textDim });
    const labels = choro.colors.map((_, i) => i === 0 ? '< ' + format(choro.thresholds[0]) : i === choro.thresholds.length ? '≥ ' + format(choro.thresholds[i - 1]) : format(choro.thresholds[i - 1]) + ' – < ' + format(choro.thresholds[i]));
    labels.push('No data for ' + choro.year);
    labels.forEach((label, i) => { EX.parts.fragment(ctx,String('legend/bin-'+(i+1)),'row','legend',()=>{
      const yy = y + 104 + 48 * i, q = EX.parts.progress(F.stagger(p, i, labels.length, 0.4));
      if (!q) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(q); ctx.fillStyle = choro.colors[i] || choro.missing;
      EX.parts.leaf(ctx,'shape','region',()=> (ctx.fillRect(x, yy - 26, 28, 28))); ctx.strokeStyle = C.blueLt; ctx.lineWidth = 1; EX.parts.leaf(ctx,'shape','region',()=> (ctx.strokeRect(x, yy - 26, 28, 28))); ctx.restore();
      H.text(ctx, label, x + 42, yy, q);
    }); });
  }); }
  function draw(ctx, V, o = {}) {
    const m = model(V, o); if (m.error) { H.notice(ctx, m.error, o); return m; }
    if (!m.data) { H.notice(ctx, 'Map data is not loaded', o); return { error: 'Map data is not loaded' }; }
    if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return { regions: [], labels: [] };
    const q = m.options, rect = H.rect(q.rect);
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.save(); ctx.beginPath(); ctx.rect(...rect); (!EX.parts.enabled(ctx) && ctx.clip());
    ctx.save(); ctx.globalAlpha *= F.ease.out(H.unit(o.p)); ocean(ctx, m.V, q); ctx.restore();
    graticule(ctx, m.V, q); land(ctx, m.rows, q, m.choropleth); coasts(ctx, m.V, m.data, q);
    const labels = H.labelRows(ctx, m.rows, q); ctx.restore();
    legend(ctx, m.choropleth, q);
    if (o.notice !== false && o.labels !== false) H.text(ctx, 'Natural Earth · modern de facto boundaries', 48, 690, H.unit(o.p), { color: C.textDim });
    ctx.restore();
    return { regions: H.parts(m.rows), labels, V: m.V, options: m.options };
  }
  H.world = { graticule, ocean, land, coasts, legend };
  H.register('mapWorld', { draw, model, choropleth, regions(V, o = {}) { const m = model(V, o); return m.error ? [] : H.parts(m.rows); } });
})();
