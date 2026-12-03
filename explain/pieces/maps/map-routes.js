/* EXPLAIN.mapRoutes.draw(ctx,V,o={routes:[{id,from:[lon,lat],to:[lon,lat],
   name?,labelOffset:[dx,dy]}],p:1,t:0,progress:1,dot:true,period:5,labels:true,
   highlight,basemap:false,...map projection options}) -> model.
   Great-circle shortest arcs on a sphere; progress is fraction of angular arc,
   not projected length. Dots are symbolic (period seconds), no travel speeds.
   Antipodal endpoints report an error (no unique shortest route). Coincident
   endpoints yield a dot, no arrow. Date-line/horizon cuts are open, no bridges.
   model(V,o), sample(from,to,u); regions(V,o) returns basemap countries only.
   On a spinning globe pass lon + spin*t yourself or use mapGlobe.model.options. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  const vector = p => { const l = p[0] * H.rad, f = p[1] * H.rad; return [Math.cos(f) * Math.cos(l), Math.cos(f) * Math.sin(l), Math.sin(f)]; };
  function sample(from, to, u) {
    if (!H.ll(from) || !H.ll(to)) return null;
    const a = vector(from), b = vector(to), dot = F.clamp(a.reduce((s, x, i) => s + x * b[i], 0), -1, 1), angle = Math.acos(dot);
    if (angle > Math.PI - 1e-7) return null;
    if (angle < 1e-10) return from.slice(0, 2);
    const v = a.map((x, i) => (x * Math.sin((1 - H.unit(u, 0)) * angle) + b[i] * Math.sin(H.unit(u, 0) * angle)) / Math.sin(angle));
    return [Math.atan2(v[1], v[0]) / H.rad, Math.atan2(v[2], Math.hypot(v[0], v[1])) / H.rad];
  }
  function setup(V, o) { const q = H.choose(o, o.projection === 'orthographic'); return { V: H.view(V, q.fallback), options: q.options }; }
  function model(V, o = {}) {
    const m = setup(V, o), routes = Array.isArray(o.routes) ? o.routes : [], box = H.screenBox(H.rect(m.options.rect));
    m.routes = routes.filter(r => r && typeof r === 'object').map((r, i) => {
      const p = Number.isFinite(o._partProgress) ? H.unit(o._partProgress) : F.stagger(EX.parts.build(H.unit(o.p)), i, routes.length, 0.45), u = F.ease.out(p) * H.unit(o.progress), points = [];
      if (!H.ll(r.from) || !H.ll(r.to)) return { id: r.id, error: 'Invalid route coordinates' };
      if (!sample(r.from, r.to, 0.5)) return { id: r.id, error: 'Antipodal route needs a waypoint' };
      const count = Math.max(1, Math.ceil(240 * u));
      for (let k = 0; k <= count; k++) points.push(sample(r.from, r.to, u * k / count));
      const paths = H.clipLines(H.projectLine(points, m.V, m.options), box);
      const end = EX.mapProject.forward(sample(r.from, r.to, u), m.V, m.options), before = EX.mapProject.forward(sample(r.from, r.to, Math.max(0, u - 0.0001)), m.V, m.options);
      const valid = p => p && p[0] >= box[0] && p[0] <= box[2] && p[1] >= box[1] && p[1] <= box[3];
      const phase = F.mod(H.num(o.t) / Math.max(0.1, H.num(o.period, 5)) + i * 0.21, 1), dot = phase <= u ? EX.mapProject.forward(sample(r.from, r.to, phase), m.V, m.options) : null;
      return { id: r.id || 'route-' + i, name: r.name, p, progress: u, paths, dot: valid(dot) ? dot : null,
        end: valid(end) ? end : null, angle: valid(end) && before && Math.hypot(end[0] - before[0], end[1] - before[1]) > 1e-7 && Math.hypot(end[0] - before[0], end[1] - before[1]) < m.V.s * 0.1 ? Math.atan2(end[1] - before[1], end[0] - before[0]) : null,
        label: EX.mapProject.forward(sample(r.from, r.to, 0.5), m.V, m.options), labelOffset: r.labelOffset || [0, -22] };
    });
    return m;
  }
  function draw(ctx, V, o = {}) {
    const m = model(V, o); if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return m;
    if (o.basemap) (o.projection === 'orthographic' ? EX.mapGlobe : EX.mapWorld).draw(ctx, m.V, Object.assign({}, m.options, { labels: false, notice: false }));
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.beginPath(); ctx.rect(...H.rect(m.options.rect)); (!EX.parts.enabled(ctx) && ctx.clip());
    let errorRow = 0;
    for (let r of m.routes) { EX.parts.fragment(ctx,String(r.id),'edge',null,()=>{if(EX.parts.enabled(ctx)&&!r.error){const index=m.routes.indexOf(r),source=(Array.isArray(o.routes)?o.routes:[]).filter(x=>x&&typeof x==='object')[index];if(source){const local=EX.parts.progress(r.p);r=model(V,Object.assign({},o,{routes:[source],_partProgress:local,t:H.num(o.t)+index*0.21*Math.max(0.1,H.num(o.period,5))})).routes[0];}}
      if (r.error) { if (o.labels !== false) H.text(ctx, r.error, 640, 590 + 42 * errorRow++, H.unit(o.p), { align: 'center', color: C.coral }); return; /*continue;*/ }
      if (!r.p) return; /*continue;*/
      const color = H.hot(o, r.id) ? C.coral : C.amber;
      ctx.save(); ctx.globalAlpha *= F.ease.out(r.p);
      for (const path of r.paths) H.line(ctx, path, color, Math.max(1, H.num(o.width, 3.5)));
      if (r.end && r.angle !== null && r.progress > 0) {
        const size = 10 * (0.85 + 0.15 * F.ease.back(r.p));
        ctx.save(); ctx.translate(...r.end); ctx.rotate(r.angle); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-size * 1.6, -size * 0.7); ctx.lineTo(-size, 0); ctx.lineTo(-size * 1.6, size * 0.7); ctx.closePath(); ctx.fillStyle = color; EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill())); ctx.restore();
      }
      if (o.dot !== false && r.dot) { F.glow(ctx, r.dot[0], r.dot[1], 18, color, 0.5); H.dot(ctx, r.dot, 4.5, C.amberCore); }
      if (o.labels !== false && r.name && r.label) {
        ctx.font = F.font(36, 600); const w = ctx.measureText(r.name).width, rect = H.rect(m.options.rect);
        if (w < rect[2] - 20) {
          const x = F.clamp(r.label[0] + H.num(r.labelOffset[0]), rect[0] + w / 2 + 10, rect[0] + rect[2] - w / 2 - 10), y = F.clamp(r.label[1] + H.num(r.labelOffset[1]), rect[1] + 40, rect[1] + rect[3] - 12);
          H.text(ctx, r.name, x, y, r.p, { align: 'center', color });
        }
      }
      ctx.restore();
    }); }
    ctx.restore(); return m;
  }
  H.register('mapRoutes', { draw, model, sample, regions(V, o = {}) { return o.basemap ? (o.projection === 'orthographic' ? EX.mapGlobe : EX.mapWorld).regions(V, o) : []; } });
})();
