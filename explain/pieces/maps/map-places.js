/* EXPLAIN.mapPlaces.draw(ctx,V,o={places:['london','tokyo']|[{id,name,point:
   [lon,lat],kind:'dot'|'pin',labelOffset:[dx,dy]}],kind:'pin',p:1,t:0,alpha:1,
   labels:true,highlight,basemap:false,...projection options}) -> {places,labels}.
   Coordinates are exact anchors; only marker size/label entrance overshoots.
   Labels are >=36 screen px, clamped to rect, and collision-filtered. Provide
   labelOffset for art direction. cities exposes the 40 approximate references.
   model(V,o); regions(V,o) returns countries only when basemap:true. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, C = F.C;
  function model(V, o = {}) {
    const q = H.choose(o, o.projection === 'orthographic'), v = H.view(V, q.fallback), rect = H.rect(q.options.rect), b = H.screenBox(rect);
    const source = Array.isArray(o.places) ? o.places : ['new-york', 'london', 'tokyo', 'sydney'];
    const places = source.map((r, i) => {
      const row = typeof r === 'string' ? H.cities.find(c => c.id === r) : r;
      if (!row || !H.ll(row.point)) return null;
      const point = EX.mapProject.forward(row.point, v, q.options), p = F.stagger(EX.parts.build(H.unit(o.p)), i, source.length, 0.48);
      if (!point || !p || point[0] < b[0] || point[0] > b[2] || point[1] < b[1] || point[1] > b[3]) return null;
      return Object.assign({}, row, { point, geographicPoint: row.point, p });
    }).filter(Boolean);
    return { V: v, options: q.options, places };
  }
  function draw(ctx, V, o = {}) {
    const m = model(V, o); if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return { places: [], labels: [] };
    if (o.basemap) (o.projection === 'orthographic' ? EX.mapGlobe : EX.mapWorld).draw(ctx, m.V, Object.assign({}, m.options, { labels: false, notice: false }));
    const occupied = [], labels = [], rect = H.rect(m.options.rect), size = Math.max(36, H.num(o.labelSize, 36));
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha); ctx.beginPath(); ctx.rect(...rect); (!EX.parts.enabled(ctx) && ctx.clip());
    for (let place of m.places) { EX.parts.fragment(ctx,String(place.id),'pin',null,()=>{place=EX.parts.enabled(ctx)?Object.assign({},place,{p:EX.parts.progress(place.p)}):place;
      const color = H.hot(o, place.id) ? C.coral : C.amber, pin = (place.kind || o.kind || 'pin') === 'pin';
      const [x, y] = place.point, s = Math.max(0, F.ease.back(place.p, 1.15));
      ctx.save(); ctx.globalAlpha *= F.ease.out(place.p);
      if (H.hot(o, place.id)) F.glow(ctx, x, y, 25, color, 0.22 + 0.07 * Math.sin(H.num(o.t) * 2));
      if (pin) {
        ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.bezierCurveTo(-7, -9, -13, -18, -13, -26); ctx.arc(0, -26, 13, Math.PI, F.TAU); ctx.bezierCurveTo(13, -18, 7, -9, 0, 0); ctx.closePath();
        ctx.fillStyle = color; EX.parts.leaf(ctx,'shape','region',()=> (ctx.fill())); H.dot(ctx, [0, -26], 4.5, C.ink); ctx.restore();
      } else { H.dot(ctx, place.point, 8 * s, C.ink); H.dot(ctx, place.point, 5 * s, color); }
      if (o.labels !== false) {
        const offset = place.labelOffset || [20, pin ? -28 : -12]; ctx.font = F.font(size, 600);
        const text = place.name || place.id, w = ctx.measureText(text).width;
        if (w < rect[2] - 24) {
          const lx = F.clamp(x + H.num(offset[0]), rect[0] + 12, rect[0] + rect[2] - w - 12), ly = F.clamp(y + H.num(offset[1]), rect[1] + size + 6, rect[1] + rect[3] - 10);
          const box = [lx - 5, ly - size, lx + w + 5, ly + 8];
          if (!occupied.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) {
            occupied.push(box); H.text(ctx, text, lx, ly, place.p, { size }); labels.push({ id: place.id, text, box });
          }
        }
      }
      ctx.restore();
    }); }
    ctx.restore(); return { places: m.places, labels, V: m.V, options: m.options };
  }
  H.register('mapPlaces', { draw, model, cities: H.cities, regions(V, o = {}) { return o.basemap ? (o.projection === 'orthographic' ? EX.mapGlobe : EX.mapWorld).regions(V, o) : []; } });
})();
