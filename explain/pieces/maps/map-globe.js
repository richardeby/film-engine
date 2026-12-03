/* EXPLAIN.mapGlobe.draw(ctx,V,o={}) / regions(V,o={}) / solar(date).
   V={ox:640,oy:390,s:235} means globe centre and radius in screen px.
   o={lon:0,lat:0,spin:0,t:0,p:1,alpha:1,highlight,labels:true|[ids],
   rect:[48,154,1184,478],resolution:'110m',atmosphere:true,night:false,
   date:'2026-06-21T12:00:00Z',nightAlpha:.5,notice:true} plus mapWorld styling.
   spin is degrees/second added to lon; lat is fixed. Far side is hidden;
   fills follow sampled horizon arcs, borders/coasts stop at the horizon.
   solar requires an explicit UTC ISO timestamp (or epoch ms); approximate
   NOAA fractional-year solar model; geometric night, no refraction/twilight. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  function options(o) { return Object.assign({}, o, { projection: 'orthographic', lon: H.num(o.lon) + H.num(o.spin) * H.num(o.t), spin: 0, lat: F.clamp(H.num(o.lat), -90, 90), resolution: o.resolution || '110m' }); }
  function model(V, o = {}) {
    const q = H.choose(options(o), true), v = H.view(V, q.fallback);
    q.options.labelDisk = [v.ox, v.oy, v.s - 3];
    return { V: v, options: q.options, rows: H.geometry(v, q.options), data: H.dataset(v, q.options) };
  }
  function solar(date) {
    if (!(typeof date === 'number' && Number.isFinite(date)) && !(typeof date === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d(?::\d\d(?:\.\d+)?)?Z$/.test(date))) return { error: 'Use an explicit UTC date ending in Z' };
    const ms = typeof date === 'number' ? date : Date.parse(date); if (!Number.isFinite(ms)) return { error: 'Invalid UTC date' };
    const d = new Date(ms), year = d.getUTCFullYear();
    if (!Number.isFinite(year) || year < 1900 || year > 2100 || typeof date === 'string' && d.toISOString().slice(0, 10) !== date.slice(0, 10)) return { error: 'Use a valid UTC date in 1900–2100' };
    const start = Date.UTC(year, 0, 1), days = (Date.UTC(year + 1, 0, 1) - start) / 86400000;
    const day = Math.floor((ms - start) / 86400000) + 1, hour = d.getUTCHours() + d.getUTCMinutes() / 60 + d.getUTCSeconds() / 3600;
    const gamma = F.TAU / days * (day - 1 + (hour - 12) / 24);
    const eq = 229.18 * (0.000075 + 0.001868 * Math.cos(gamma) - 0.032077 * Math.sin(gamma) - 0.014615 * Math.cos(2 * gamma) - 0.040849 * Math.sin(2 * gamma));
    const dec = 0.006918 - 0.399912 * Math.cos(gamma) + 0.070257 * Math.sin(gamma) - 0.006758 * Math.cos(2 * gamma) + 0.000907 * Math.sin(2 * gamma) - 0.002697 * Math.cos(3 * gamma) + 0.00148 * Math.sin(3 * gamma);
    return { lon: H.wrap(180 - (hour * 60 + eq) / 4), lat: dec / H.rad, equationMinutes: eq, date: d.toISOString(), approximate: true };
  }
  function nightPath(V, o, sun) {
    const s = H.camera([sun.lon, sun.lat], o);
    if (s[2] > 1 - 1e-10) return [];
    if (s[2] < -1 + 1e-10) return [H.horizon().map(p => H.screen(p, V))];
    const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    let a = cross(s, Math.abs(s[2]) < 0.9 ? [0, 0, 1] : [0, 1, 0]); const n = Math.hypot(...a); a = a.map(v => v / n);
    const b = cross(s, a), vertices = Array.from({ length: 360 }, (_, i) => {
      const t = i * H.rad; return a.map((v, j) => v * Math.cos(t) + b[j] * Math.sin(t));
    });
    return H.clipHemisphere(vertices, v => v.reduce((sum, x, i) => sum + x * s[i], 0) < 0).map(r => r.map(p => H.screen(p, V)));
  }
  function draw(ctx, V, o = {}) {
    const m = model(V, o), q = m.options, v = m.V, p = H.unit(o.p);
    if (!EX.parts.build(p) || !H.unit(o.alpha)) return { regions: [], labels: [] };
    if (!m.data) { H.notice(ctx, 'Map data is not loaded', o); return { error: 'Map data is not loaded' }; }
    const sun = o.night ? solar(o.date === undefined ? '2026-06-21T12:00:00Z' : o.date) : null;
    if (sun && sun.error) { H.notice(ctx, sun.error, o); return sun; }
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.save(); ctx.beginPath(); ctx.rect(...H.rect(q.rect)); (!EX.parts.enabled(ctx) && ctx.clip());
    if (o.atmosphere !== false) { EX.parts.fragment(ctx,String('atmosphere'),'region',null,()=>{
      const glow = ctx.createRadialGradient(v.ox, v.oy, v.s * 0.97, v.ox, v.oy, v.s * 1.06);
      glow.addColorStop(0, F.rgba(C.blueLt, 0)); glow.addColorStop(0.34, F.rgba(C.blueLt, 0.2 * F.ease.out(p))); glow.addColorStop(1, F.rgba(C.blueLt, 0));
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(v.ox, v.oy, v.s * 1.06, 0, F.TAU); EX.parts.leaf(ctx,'rim','region',()=> (ctx.fill()));
    }); }
    ctx.save(); ctx.beginPath(); ctx.arc(v.ox, v.oy, v.s, 0, F.TAU); (!EX.parts.enabled(ctx) && ctx.clip());
    H.world.ocean(ctx, v, q); H.world.graticule(ctx, v, q); H.world.land(ctx, m.rows, q, null); H.world.coasts(ctx, v, m.data, q);
    if (sun) { EX.parts.fragment(ctx,String('night'),'region',null,()=>{ H.path(ctx, nightPath(v, q, sun)); ctx.fillStyle = F.rgba(C.ink, H.unit(o.nightAlpha, 0.52) * F.ease.out(p)); EX.parts.leaf(ctx,'rim','region',()=> (ctx.fill('evenodd'))); }); }
    const labels = H.labelRows(ctx, m.rows, q); ctx.restore();
    ctx.strokeStyle = F.rgba(C.blueLt, 0.55 * F.ease.out(p)); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(v.ox, v.oy, v.s, 0, F.TAU); EX.parts.leaf(ctx,'rim','region',()=> (ctx.stroke()));
    ctx.restore();
    if (o.notice !== false && o.labels !== false) H.text(ctx, sun ? 'Approximate sunlight · ' + sun.date.slice(0, 16).replace('T', ' ') + ' UTC' : 'Orthographic globe · modern de facto boundaries', 48, 690, p, { color: C.textDim });
    ctx.restore(); return { regions: H.parts(m.rows), labels, V: v, options: q, solar: sun };
  }
  H.register('mapGlobe', { draw, model, solar, nightPath, regions(V, o = {}) { return H.parts(model(V, o).rows); } });
})();
