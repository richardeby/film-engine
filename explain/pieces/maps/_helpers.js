/* Maps pack helpers: EXPLAIN.mapsKit. Requires FLAT/film; no drawing on load.
   Projection units are radians, V={ox,oy,s} with s pixels per projected unit.
   Screen paths are arrays of rings, filled evenodd. Borders are separate open
   lines: clipping never invents a coastline/border along a map cut or horizon.
   Shared p/alpha are clamped; t is caller time. No DOM, fetch, timers or RNG. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = {};
  H.rad = Math.PI / 180;
  H.num = (x, d = 0) => typeof x === 'number' && Number.isFinite(x) ? x : d;
  H.unit = (x, d = 1) => F.clamp(H.num(x, d));
  H.wrap = x => F.mod(x + 180, 360) - 180;
  H.ll = p => Array.isArray(p) && p.length >= 2 && p.slice(0, 2).every(Number.isFinite) && Math.abs(p[0]) <= 180 && Math.abs(p[1]) <= 90;
  H.rect = (r, d = [48, 154, 1184, 478]) => Array.isArray(r) && r.length === 4 && r.every(Number.isFinite) && r[2] > 0 && r[3] > 0 ? r : d;
  H.view = (V, fallback) => V && Number.isFinite(V.s) && V.s > 0 && Number.isFinite(V.ox) && Number.isFinite(V.oy) ? V : fallback;
  H.hot = (o, id, featureId) => {
    const v = o.highlight;
    return typeof v === 'string' ? +(v === id || v === featureId) : Array.isArray(v) ? +(v.includes(id) || v.includes(featureId)) : v && typeof v === 'object' ? Math.max(H.unit(v[id], 0), H.unit(v[featureId], 0)) : 0;
  };
  H.register = (name, api) => {
    if(typeof api.draw==='function') { const draw=api.draw; api.draw=function(ctx,V,o={}) {
      // A lone 'only' is the existing geographic filter. With parts/except it
      // selects drawable parts; countryOnly provides an explicit geographic filter.
      const controls=Object.assign({},o); if(!o.parts&&!o.except) delete controls.only;
      return EX.parts.run(ctx,controls,c=>draw(c,V,o));
    }; api.parts=(V,o={})=>EX.parts.capture(ctx=>api.draw(ctx,V,o)); }
    EX[name]=api; EX.pieces[name]=api;
  };
  H.data = {};
  H.decode = (text, q) => {
    if (Array.isArray(text)) { q = text[0]; text = text[1]; }
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', points = [];
    let n = 0, shift = 0, axis = 0, prev = [0, 0];
    for (const char of text) {
      const v = alphabet.indexOf(char);
      if (v < 0 || shift > 30) throw Error('Invalid maps coordinate encoding');
      n += (v & 31) * 2 ** shift;
      if (v & 32) shift += 5;
      else {
        prev[axis] += n % 2 ? -(n + 1) / 2 : n / 2;
        if (axis === 1) points.push([prev[0] / q, prev[1] / q]);
        axis = 1 - axis; n = 0; shift = 0;
      }
    }
    if (axis || shift) throw Error('Truncated maps coordinate encoding');
    return points;
  };
  H.loadData = (meta, fields, rows, coast) => {
    if (H.data[meta.scale]) throw Error('Maps dataset already loaded: ' + meta.scale);
    const byId = Object.create(null), byFeatureId = Object.create(null);
    const countries = rows.map(row => {
      const r = Object.fromEntries(fields.map((key, i) => [key, row[i]]));
      r.polygons = r.polygons.map(poly => poly.map(ring => H.decode(ring, meta.quantization)));
      (byId[r.id] || (byId[r.id] = [])).push(r); byFeatureId[r.featureId] = r;
      return r;
    });
    H.data[meta.scale] = { meta, countries, byId, byFeatureId, coastlines: coast.map(line => H.decode(line, meta.quantization)) };
  };
  H.dataset = (V, o = {}) => H.data[o.resolution === '50m' || o.resolution !== '110m' && V && V.s > 320 ? '50m' : '110m'];
  H.choose = (o = {}, globe = false) => {
    const rect = H.rect(o.rect), projection = globe ? 'orthographic' : o.projection || 'naturalEarth';
    const options = Object.assign({}, o, { projection, rect });
    if (Number.isFinite(options.centralMeridian)) options.centralMeridian = H.wrap(options.centralMeridian);
    if (!globe && !Number.isFinite(o.centralMeridian) && Array.isArray(o.bounds) && o.bounds.length === 4) {
      const east = o.bounds[2] < o.bounds[0] ? o.bounds[2] + 360 : o.bounds[2];
      if (east - o.bounds[0] < 359.999) options.centralMeridian = H.wrap((o.bounds[0] + east) / 2);
    }
    const fallback = globe ? { ox: rect[0] + rect[2] / 2, oy: rect[1] + rect[3] / 2, s: Math.min(rect[2], rect[3]) / 2 - 5 } : EX.mapProject.fit(o.bounds || [-180, -90, 180, 90], rect, options);
    return { options, fallback, rect };
  };
  H.line = (ctx, pts, color, width = 1, p = 1) => {
    if (pts.length < 2 || p <= 0) return;
    const P = F.poly(pts); if (!P.len) return;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); F.line(ctx, F.sub(P, 0, H.unit(p))); ctx.stroke();
  };
  H.path = (ctx, rings) => {
    ctx.beginPath();
    for (const ring of rings) if (ring.length >= 3) { F.line(ctx, ring); ctx.closePath(); }
  };
  H.text = (ctx, text, x, y, p = 1, o = {}) => F.label(ctx, String(text), x, y, p, Object.assign({ size: 36 }, o));
  H.notice = (ctx, message, o = {}) => {
    if (o.labels === false || H.unit(o.p) <= 0 || H.unit(o.alpha) <= 0) return;
    ctx.save(); ctx.globalAlpha *= H.unit(o.alpha);
    H.text(ctx, message, 640, 360, H.unit(o.p), { align: 'center', color: C.coral }); ctx.restore();
  };
  H.dot = (ctx, p, r, color) => {
    if (!p || r <= 0) return;
    ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, F.TAU); ctx.fillStyle = color; ctx.fill();
  };
  // Unwrap a ring, retaining explicit polar edges spanning 360 degrees.
  H.unwrap = ring => {
    if (!Array.isArray(ring) || !ring.length) return [];
    const out = [[ring[0][0], ring[0][1]]];
    for (let i = 1; i < ring.length; i++) {
      let x = ring[i][0], prev = out[i - 1][0];
      if (!(Math.abs(ring[i][1]) === 90 && ring[i][1] === ring[i - 1][1])) {
        if (Math.abs(x - prev) > 180) x -= 360 * Math.round((x - prev) / 360);
      }
      out.push([x, ring[i][1]]);
    }
    return out;
  };
  H.insideRing = (point, ring) => {
    let inside = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const a = ring[i], b = ring[j];
      if ((a[1] > point[1]) !== (b[1] > point[1]) && point[0] < (b[0] - a[0]) * (point[1] - a[1]) / (b[1] - a[1]) + a[0]) inside = !inside;
    }
    return inside;
  };
  H.contains = (point, ring) => [-720, -360, 0, 360, 720].some(k => H.insideRing([point[0] + k, point[1]], ring));
  H.clipRing = (ring, box) => {
    let pts = ring.slice();
    for (const [axis, limit, sign] of [[0, box[0], 1], [0, box[2], -1], [1, box[1], 1], [1, box[3], -1]]) {
      const out = []; if (!pts.length) break;
      for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
        const a = pts[j], b = pts[i], ia = (a[axis] - limit) * sign >= -1e-10, ib = (b[axis] - limit) * sign >= -1e-10;
        if (ia !== ib) {
          const t = (limit - a[axis]) / (b[axis] - a[axis]);
          out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
        }
        if (ib) out.push(b);
      }
      pts = out;
    }
    return pts;
  };
  H.clipSegment = (a, b, box) => {
    let lo = 0, hi = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - box[0]], [dx, box[2] - a[0]], [-dy, a[1] - box[1]], [dy, box[3] - a[1]]]) {
      if (Math.abs(p) < 1e-14) { if (q < 0) return null; }
      else { const t = q / p; if (p < 0) lo = Math.max(lo, t); else hi = Math.min(hi, t); }
      if (lo > hi) return null;
    }
    return [[a[0] + lo * dx, a[1] + lo * dy], [a[0] + hi * dx, a[1] + hi * dy]];
  };
  H.clipLines = (lines, box) => {
    const out = [];
    for (const line of lines) {
      let run = [];
      for (let i = 1; i < line.length; i++) {
        const seg = H.clipSegment(line[i - 1], line[i], box);
        if (!seg) { if (run.length > 1) out.push(run); run = []; continue; }
        if (run.length && Math.hypot(run[run.length - 1][0] - seg[0][0], run[run.length - 1][1] - seg[0][1]) > 1e-6) { out.push(run); run = []; }
        if (!run.length) run.push(seg[0]); run.push(seg[1]);
      }
      if (run.length > 1) out.push(run);
    }
    return out;
  };
  H.dense = (line, closed = false, step = 2) => {
    const out = []; if (!line.length) return out;
    const end = closed ? line.length : line.length - 1;
    for (let i = 0; i < end; i++) {
      const a = line[i], b = line[(i + 1) % line.length];
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])) / step));
      for (let j = 0; j < n; j++) out.push([F.lerp(a[0], b[0], j / n), F.lerp(a[1], b[1], j / n)]);
    }
    if (!closed) out.push(line[line.length - 1]);
    return out;
  };
  H.camera = (p, o = {}) => {
    const l = (p[0] - H.num(o.lon, H.num(o.centralMeridian))) * H.rad, f = p[1] * H.rad, f0 = F.clamp(H.num(o.lat), -90, 90) * H.rad;
    const cf = Math.cos(f), sf = Math.sin(f), c0 = Math.cos(f0), s0 = Math.sin(f0);
    return [cf * Math.sin(l), s0 * cf * Math.cos(l) - c0 * sf, s0 * sf + c0 * cf * Math.cos(l)];
  };
  H.uncamera = (v, o = {}) => {
    const f0 = F.clamp(H.num(o.lat), -90, 90) * H.rad, c = Math.cos(f0), s = Math.sin(f0);
    return [H.wrap(Math.atan2(v[0], v[2] * c + v[1] * s) / H.rad + H.num(o.lon, H.num(o.centralMeridian))), Math.asin(F.clamp(v[2] * s - v[1] * c, -1, 1)) / H.rad];
  };
  H.horizon = () => Array.from({ length: 181 }, (_, i) => [Math.cos(i * F.TAU / 180), Math.sin(i * F.TAU / 180)]);
  // Clip spherical ring(s) to z>=0. Visible runs connect only through horizon
  // arcs whose inward midpoint belongs to the source ring. This handles concave
  // rings, several crossings and pole-enclosing polygons without straight caps.
  H.clipHemisphere = (vertices, inside) => {
    const n = vertices.length;
    if (n < 3) return [];
    const front = vertices.map(v => v[2] >= -1e-12);
    if (front.every(Boolean)) return [vertices.map(v => v.slice(0, 2))];
    if (!front.some(Boolean)) return inside([0, 0, 1]) ? [H.horizon()] : [];
    const start = front.findIndex(x => !x), nodes = [], edges = [];
    const node = v => {
      const same = nodes.findIndex(n => Math.hypot(n.p[0] - v[0], n.p[1] - v[1]) < 1e-9);
      if (same >= 0) return same;
      const k = nodes.length; nodes.push({ p: v.slice(0, 2), angle: F.mod(Math.atan2(v[1], v[0]), F.TAU), edges: [] }); return k;
    };
    const edge = (a, b, points) => {
      if (points.every(p => Math.hypot(p[0] - points[0][0], p[1] - points[0][1]) < 1e-9)) return;
      const k = edges.length; edges.push({ a, b, points }); nodes[a].edges.push(k); nodes[b].edges.push(k);
    };
    let run = [], entry = -1;
    for (let k = 0; k < n; k++) {
      const i = (start + k) % n, j = (i + 1) % n, a = vertices[i], b = vertices[j];
      if (front[i] !== front[j]) {
        const t = a[2] / (a[2] - b[2]), x = F.lerp(a[0], b[0], t), y = F.lerp(a[1], b[1], t), r = Math.hypot(x, y) || 1;
        const hit = [x / r, y / r, 0], id = node(hit);
        if (front[j]) { entry = id; run = [hit.slice(0, 2), b.slice(0, 2)]; }
        else { run.push(hit.slice(0, 2)); if (entry >= 0) edge(entry, id, run); run = []; entry = -1; }
      } else if (front[j] && run.length) run.push(b.slice(0, 2));
    }
    const order = nodes.map((v, i) => i).sort((a, b) => nodes[a].angle - nodes[b].angle);
    for (let i = 0; i < order.length; i++) {
      const a = order[i], b = order[(i + 1) % order.length], aa = nodes[a].angle;
      let span = F.mod(nodes[b].angle - aa, F.TAU);
      if (span < 1e-12) continue;
      const mid = aa + span / 2, z = 1e-7, r = Math.sqrt(1 - z * z);
      if (!inside([Math.cos(mid) * r, Math.sin(mid) * r, z])) continue;
      const count = Math.max(1, Math.ceil(span / (2 * H.rad))), points = [nodes[a].p];
      for (let k = 1; k < count; k++) points.push([Math.cos(aa + span * k / count), Math.sin(aa + span * k / count)]);
      points.push(nodes[b].p); edge(a, b, points);
    }
    const used = new Set(), rings = [];
    for (let first = 0; first < edges.length; first++) {
      if (used.has(first)) continue;
      const origin = edges[first].a; let at = origin, e = first, pts = [], closed = false;
      for (let k = 0; k <= edges.length; k++) {
        if (used.has(e)) break;
        used.add(e); const row = edges[e], forward = row.a === at;
        const p = forward ? row.points : row.points.slice().reverse();
        pts.push(...(pts.length ? p.slice(1) : p)); at = forward ? row.b : row.a;
        if (at === origin) { closed = true; break; }
        e = nodes[at].edges.find(id => !used.has(id)); if (e === undefined) break;
      }
      if (closed && pts.length >= 3) rings.push(pts);
    }
    return rings;
  };
  H.screen = (p, V) => [V.ox + p[0] * V.s, V.oy + p[1] * V.s];
  H.screenBox = r => [r[0], r[1], r[0] + r[2], r[1] + r[3]];
  H.projectRing = (input, V, o = {}) => {
    const ring = H.unwrap(input); if (ring.length < 3) return [];
    if (o.projection === 'orthographic') {
      const verts = H.dense(ring, true).map(p => H.camera(p, o));
      return H.clipHemisphere(verts, v => H.contains(H.uncamera(v, o), ring)).map(r => r.map(p => H.screen(p, V)));
    }
    const center = H.wrap(H.num(o.centralMeridian)), xs = ring.map(p => p[0] - center), min = Math.min(...xs), max = Math.max(...xs);
    const out = [], limit = o.projection === 'mercator' ? EX.mapProject.mercatorLimit : 90;
    for (let k = Math.ceil((-180 - max) / 360); k <= Math.floor((180 - min) / 360); k++) {
      const cut = H.clipRing(ring.map(p => [p[0] - center + k * 360, p[1]]), [-180, -limit, 180, limit]);
      if (cut.length >= 3) out.push(H.dense(cut, true).map(p => H.screen(EX.mapProject.raw(p, o.projection), V)));
    }
    return out;
  };
  H.projectLine = (line, V, o = {}) => {
    const unwrapped = H.unwrap(line), out = [];
    if (o.projection === 'orthographic') {
      const points = H.dense(unwrapped).map(p => H.camera(p, o)); let run = [];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1], b = points[i], ia = a[2] >= 0, ib = b[2] >= 0;
        if (!ia && !ib) { if (run.length > 1) out.push(run); run = []; continue; }
        let aa = a, bb = b;
        if (ia !== ib) {
          const t = a[2] / (a[2] - b[2]), x = F.lerp(a[0], b[0], t), y = F.lerp(a[1], b[1], t), r = Math.hypot(x, y) || 1;
          if (ia) bb = [x / r, y / r, 0]; else aa = [x / r, y / r, 0];
        }
        if (!run.length) run.push(H.screen(aa, V)); run.push(H.screen(bb, V));
        if (!ib) { out.push(run); run = []; }
      }
      if (run.length > 1) out.push(run);
      return out;
    }
    if (!unwrapped.length) return [];
    const center = H.wrap(H.num(o.centralMeridian)), xs = unwrapped.map(p => p[0] - center), lo = Math.min(...xs), hi = Math.max(...xs);
    const limit = o.projection === 'mercator' ? EX.mapProject.mercatorLimit : 90;
    for (let k = Math.ceil((-180 - hi) / 360); k <= Math.floor((180 - lo) / 360); k++) {
      const shifted = unwrapped.map(p => [p[0] - center + 360 * k, p[1]]);
      for (const cut of H.clipLines([shifted], [-180, -limit, 180, limit]))
        out.push(H.dense(cut).map(p => H.screen(EX.mapProject.raw(p, o.projection), V)));
    }
    return out;
  };
  // GeoJSON closes cut polygons on +/-180 and at the poles. These closing
  // edges are not country borders and must not appear after rotating the map.
  H.borderLines = ring => {
    const out = []; let run = [];
    for (let i = 1; i < ring.length; i++) {
      const a = ring[i - 1], b = ring[i];
      const cut = Math.abs(a[0]) === 180 && a[0] === b[0] || Math.abs(a[1]) === 90 && a[1] === b[1];
      if (cut) { if (run.length > 1) out.push(run); run = []; continue; }
      if (!run.length) run.push(a); run.push(b);
    }
    if (run.length > 1) out.push(run); return out;
  };
  H.geometry = (V, o = {}) => {
    if (!EX.parts.build(H.unit(o.p)) || !H.unit(o.alpha)) return [];
    const data = H.dataset(V, o); if (!data) return [];
    const clip = H.screenBox(H.rect(o.rect)), out = [];
    data.countries.forEach((country, i) => {
      const only=o.countryOnly || (!o.parts&&!o.except?o.only:null);
      if (Array.isArray(only) && !only.includes(country.id) && !only.includes(country.featureId)) return;
      if (Array.isArray(o.exclude) && (o.exclude.includes(country.id) || o.exclude.includes(country.featureId))) return;
      const p = F.stagger(EX.parts.build(H.unit(o.p)), i, data.countries.length, 0.48); if (!p) return;
      const path = country.polygons.flatMap(poly => poly.flatMap(ring => H.projectRing(ring, V, o))).map(ring => H.clipRing(ring, clip)).filter(ring => ring.length >= 3 && Math.abs(H.area(ring)) > 1e-8);
      if (!path.length) return;
      const borders = H.clipLines(country.polygons.flatMap(poly => poly.flatMap(ring => H.borderLines(ring).flatMap(line => H.projectLine(line, V, o)))), clip);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const ring of path) for (const p of ring) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
      out.push({ id: country.id, featureId: country.featureId, name: country.name, box: [x0, y0, x1 - x0, y1 - y0], path, borders,
        label: EX.mapProject.forward(country.label, V, o), country, p });
    });
    return out;
  };
  H.area = ring => ring.reduce((sum, b, i) => { const a = ring[(i + ring.length - 1) % ring.length]; return sum + a[0] * b[1] - b[0] * a[1]; }, 0) / 2;
  H.parts = rows => rows.map(r => ({ id: r.id, featureId: r.featureId, name: r.name, box: r.box, path: r.path, fillRule: 'evenodd' }));
  H.labelRows = (ctx, rows, o = {}) => {
    if (o.labels === false) return [];
    const box = H.screenBox(H.rect(o.rect)), occupied = [], accepted = [], size = Math.max(36, H.num(o.labelSize, 36));
    const explicit = Array.isArray(o.labels), max = Math.max(0, Math.floor(H.num(o.maxLabels, explicit ? o.labels.length : 6)));
    const candidates = rows.filter(r => r.label && (!explicit || o.labels.includes(r.id) || o.labels.includes(r.featureId)))
      .slice().sort((a, b) => H.hot(o, b.id, b.featureId) - H.hot(o, a.id, a.featureId) || a.country.LABELRANK - b.country.LABELRANK);
    ctx.save(); ctx.font = F.font(size, 600);
    for (const row of candidates) { EX.parts.fragment(ctx,String(row.id+'/label'),'label',row.id,()=>{
      if (accepted.length >= max) return; /*break;*/
      const offset = o.labelOffsets && o.labelOffsets[row.featureId] || o.labelOffsets && o.labelOffsets[row.id] || [0, 0];
      const x = row.label[0] + H.num(offset[0]), y = row.label[1] + H.num(offset[1]), w = ctx.measureText(row.name).width;
      const r = [x - w / 2 - 8, y - size / 2 - 6, x + w / 2 + 8, y + size / 2 + 6];
      if (r[0] < box[0] || r[2] > box[2] || r[1] < box[1] || r[3] > box[3] || occupied.some(b => r[0] < b[2] && r[2] > b[0] && r[1] < b[3] && r[3] > b[1])) return; /*continue;*/
      if (o.labelDisk && [[r[0], r[1]], [r[2], r[1]], [r[2], r[3]], [r[0], r[3]]].some(p => Math.hypot(p[0] - o.labelDisk[0], p[1] - o.labelDisk[1]) > o.labelDisk[2])) return; /*continue;*/
      occupied.push(r);
      if (offset[0] || offset[1]) H.line(ctx, [row.label, [x, y]], F.rgba(C.textDim, 0.65), 1.5, F.ease.out(row.p));
      H.text(ctx, row.name, x, y + size * 0.34, row.p, { size, align: 'center' });
      accepted.push({ id: row.id, featureId: row.featureId, box: r, text: row.name });
    }); }
    ctx.restore(); return accepted;
  };
  EX.mapsKit = H;

  const nativeHot=H.hot; H.hot=(o,id,featureId)=>EX.parts.hot(id,nativeHot(o,id,featureId));
  EX.parts.decorate(H,'text',a=>['label','label',a[1]],false,{p:4});
  EX.parts.decorate(H,'notice',()=>['notice','label'],false,{state:2});
})();
