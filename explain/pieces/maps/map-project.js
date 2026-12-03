/* EXPLAIN.mapProject.forward([lon,lat], V, o) -> screen [x,y] or null.
   inverse([x,y],V,o) -> [lon,lat] or null; raw([relativeLon,lat],name).
   o.projection='equirectangular'|'mercator'|'naturalEarth'|'orthographic';
   centralMeridian=0 (planar); lon=0,lat=0 (globe). V is radians -> screen.
   fit([west,south,east,north], [x,y,w,h], o) -> FLAT-compatible view, including
   cx,cy for FLAT.zoomView. west>east means a box across the date line.
   Utility only: no drawing and regions() returns []; p/t/labels do not apply.
   Mercator omits |latitude|>85.05112878. Natural Earth I inverse is numerical. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, H = EX.mapsKit, R = H.rad;
  const mercatorLimit = 85.0511287798066;
  const names = ['equirectangular', 'mercator', 'naturalEarth', 'orthographic'];
  function raw(point, name = 'naturalEarth') {
    if (!Array.isArray(point) || point.length < 2 || !point.slice(0, 2).every(Number.isFinite) || Math.abs(point[1]) > 90) return null;
    const l = point[0] * R, f = point[1] * R;
    if (name === 'equirectangular') return [l, -f];
    if (name === 'mercator') return [l, -Math.log(Math.tan(Math.PI / 4 + F.clamp(point[1], -mercatorLimit, mercatorLimit) * R / 2))];
    if (name !== 'naturalEarth') return null;
    const p2 = f * f, p4 = p2 * p2;
    // Natural Earth I: x powers 0,2,4,10,12; y powers 1,3,7,9,11.
    return [l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4))),
      -f * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)))];
  }
  function forward(point, V, o = {}) {
    if (!H.ll(point) || !V || !Number.isFinite(V.s) || V.s <= 0) return null;
    const name = o.projection || 'naturalEarth'; let p;
    if (name === 'orthographic') { p = H.camera(point, o); if (p[2] < -1e-10) return null; }
    else {
      if (name === 'mercator' && Math.abs(point[1]) > mercatorLimit) return null;
      p = raw([H.wrap(point[0] - H.num(o.centralMeridian)), point[1]], name);
    }
    return p ? H.screen(p, V) : null;
  }
  function inverse(point, V, o = {}) {
    if (!Array.isArray(point) || !point.slice(0, 2).every(Number.isFinite) || !V || !(V.s > 0)) return null;
    const x = (point[0] - V.ox) / V.s, y = (point[1] - V.oy) / V.s, name = o.projection || 'naturalEarth';
    if (name === 'orthographic') {
      const rr = x * x + y * y; return rr <= 1 + 1e-10 ? H.uncamera([x, y, Math.sqrt(Math.max(0, 1 - rr))], o) : null;
    }
    let l, f;
    if (name === 'equirectangular') { l = x; f = -y; }
    else if (name === 'mercator') { if (Math.abs(y) > Math.PI + 1e-9) return null; l = x; f = 2 * Math.atan(Math.exp(-y)) - Math.PI / 2; }
    else if (name === 'naturalEarth') {
      if (Math.abs(y) > Math.abs(raw([0, 90], name)[1]) + 1e-9) return null;
      let lo = -90, hi = 90;
      for (let i = 0; i < 52; i++) { const mid = (lo + hi) / 2; if (raw([0, mid], name)[1] > y) lo = mid; else hi = mid; }
      f = (lo + hi) / 2 * R; l = x / (raw([1 / R, f / R], name)[0]);
    } else return null;
    if (Math.abs(l) > Math.PI + 1e-8 || Math.abs(f) > Math.PI / 2 + 1e-8) return null;
    return [H.wrap(l / R + H.num(o.centralMeridian)), F.clamp(f / R, -90, 90)];
  }
  function fit(bounds, rectangle, o = {}) {
    const rect = H.rect(rectangle), name = o.projection || 'naturalEarth';
    if (!names.includes(name) || name === 'orthographic') {
      const s = Math.min(rect[2], rect[3]) / 2, ox = rect[0] + rect[2] / 2, oy = rect[1] + rect[3] / 2;
      return { ox, oy, s, cx: (640 - ox) / s, cy: (360 - oy) / s };
    }
    let b = Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isFinite) && bounds[3] > bounds[1] ? bounds.slice() : [-180, -90, 180, 90];
    if (b[2] < b[0]) b[2] += 360;
    if (b[2] === b[0]) b[2] += 1;
    b[2] = Math.min(b[2], b[0] + 360);
    const maxLat = name === 'mercator' ? mercatorLimit : 90;
    b[1] = F.clamp(b[1], -maxLat, maxLat); b[3] = F.clamp(b[3], -maxLat, maxLat);
    const center = H.wrap(H.num(o.centralMeridian)), width = b[2] - b[0];
    let west = H.wrap(b[0] - center), east = west + width;
    // A whole-world view always spans the selected cut. Region fits require a
    // central meridian that keeps the target box on one side of that cut.
    if (width >= 359.999) { west = -180; east = 180; }
    else if (east > 180) { west = -180; east = 180; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let j = 0; j <= 90; j++) for (const lon of [west, east]) {
      const p = raw([lon, F.lerp(b[1], b[3], j / 90)], name);
      x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]);
    }
    const s = Math.min(rect[2] / Math.max(1e-6, x1 - x0), rect[3] / Math.max(1e-6, y1 - y0));
    const ox = rect[0] + rect[2] / 2 - (x0 + x1) * s / 2, oy = rect[1] + rect[3] / 2 - (y0 + y1) * s / 2;
    return { ox, oy, s, cx: (640 - ox) / s, cy: (360 - oy) / s };
  }
  H.register('mapProject', { raw, forward, inverse, fit, mercatorLimit, names, regions: () => [] });
})();
