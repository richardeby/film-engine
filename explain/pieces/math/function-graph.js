/* EXPLAIN.functionGraph.draw(ctx,V,{p,t,labels,highlight,alpha,
   kind:'linear'|'quadratic'|'exponential'|'logarithmic'|'sine', plot,
   slope:false,at:1,area:false,trace:true,cursor, title:true, xticks,yticks}).
   Built-in formulas are exact; plot is {x,y,w,h,xmin,xmax,ymin,ymax}.
   Optional fn(x), derivative(x), formula, name replace the preset together.
   area:[a,b] shades signed area to y=0; it is not a numerical-area claim.
   highlight:'curve'|'slope'|'area'. Sine arguments are radians.
   A trace marker follows the curve over 8 seconds; cursor overrides its x.
   Disable trace for a static diagram or a dedicated slope construction. */
(function () {
  'use strict'; const F = window.FLAT, C = F.C, H = EXPLAIN.math;
  const library = {
    linear: { name: 'Linear', formula: 'y = x + 1', f: x => x + 1, d: () => 1 },
    quadratic: { name: 'Quadratic', formula: 'y = x²', f: x => x * x, d: x => 2 * x },
    exponential: { name: 'Exponential', formula: 'y = 2ˣ', f: x => 2 ** x, d: x => Math.LN2 * 2 ** x },
    logarithmic: { name: 'Logarithmic', formula: 'y = ln x', f: x => x > 0 ? Math.log(x) : NaN, d: x => x > 0 ? 1 / x : NaN },
    sine: { name: 'Sine', formula: 'y = sin x', f: Math.sin, d: Math.cos },
  };
  function draw(ctx, V, o = {}) {
    const s = H.begin(ctx, V, o); if (!s) return;
    const k = Object.prototype.hasOwnProperty.call(library, o.kind) ? library[o.kind] : library.linear, fn = typeof o.fn === 'function' ? o.fn : k.f;
    const df = typeof o.derivative === 'function' ? o.derivative : (o.fn ? null : k.d);
    const custom = typeof o.fn === 'function';
    const g = H.plot(Object.assign({ xmin: -2, xmax: 3, ymin: -2, ymax: 6 }, o.plot));
    if (o.title !== false) window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, s, o.name || (custom ? 'Function' : k.name), o.formula || (custom ? 'Custom function' : k.formula))));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx, s, g, o.xticks || [-2, 0, 2], o.yticks || [0, 2, 4, 6], o.axisNames || {})));
    if (Array.isArray(o.area) && o.area.length === 2 && o.area.every(Number.isFinite)) {
      const a = F.clamp(Math.min(...o.area), g.xmin, g.xmax), b = F.clamp(Math.max(...o.area), g.xmin, g.xmax);
      window.EXPLAIN.parts.fragment(ctx, "area", 'region', null, () => (H.area(ctx, s, g, fn, a, b, window.EXPLAIN.parts.hot(null, s.highlight === 'area') ? C.coral : C.teal)));
    }
    window.EXPLAIN.parts.fragment(ctx, "curve", 'region', null, () => (H.curve(ctx, s, g, fn, window.EXPLAIN.parts.hot(null, s.highlight === 'curve') ? C.coral : C.tealLt)));
    if (o.trace !== false) {
      const x = H.limit(o.cursor, F.lerp(g.xmin, g.xmax, F.mod(s.t / 8, 1)), g.xmin, g.xmax), y = fn(x);
      if (Number.isFinite(y) && y >= g.ymin && y <= g.ymax) H.clip(ctx, g, () => window.EXPLAIN.parts.fragment(ctx, "trace", 'node', null, () => (H.dot(ctx, g.X(x), g.Y(y), C.amber, s))));
    }
    if (o.slope && df) {
      const x = F.clamp(H.num(o.at, 1), g.xmin, g.xmax), y = fn(x), m = df(x), dx = Math.min(1, (g.xmax - g.xmin) / 4);
      if (Number.isFinite(y) && Number.isFinite(m)) {
        H.clip(ctx, g, () => {
          window.EXPLAIN.parts.fragment(ctx, "slope", 'region', null, () => (H.line(ctx, [[g.X(x - dx), g.Y(y - m * dx)], [g.X(x + dx), g.Y(y + m * dx)]], C.coral, 3, window.EXPLAIN.parts.progress(s.p))));
          window.EXPLAIN.parts.fragment(ctx, "slope", 'region', null, () => (H.line(ctx, [[g.X(x), g.Y(y)], [g.X(x + dx), g.Y(y)], [g.X(x + dx), g.Y(y + m * dx)]], C.amber, 3, window.EXPLAIN.parts.progress(s.p))));
          window.EXPLAIN.parts.fragment(ctx, "slope", 'node', null, () => (H.dot(ctx, g.X(x), g.Y(y), C.amber, s)));
        });
        if (o.title !== false) {
          window.EXPLAIN.parts.fragment(ctx, "slope", 'region', null, () => (H.callout(ctx, s, { x: g.X(x), y: g.Y(y), lx: 930, ly: 220, text: 'Slope', sub: 'rise / run', color: C.coral })));
          window.EXPLAIN.parts.fragment(ctx, "slope", 'region', null, () => (H.text(ctx, s, 'm ≈ ' + H.fmt(m), 930, 360)));
          window.EXPLAIN.parts.fragment(ctx, "slope", 'region', null, () => (H.text(ctx, s, 'at x = ' + H.fmt(x), 930, 412)));
          window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, 'Steepness depends on axis scales; slope is rise / run.')));
        }
      }
    } else if (o.title !== false) window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, s, o.kind === 'logarithmic' ? 'ln x is defined only for x > 0 (real values).' : o.kind === 'sine' ? 'x is measured in radians.' : 'Curves are sampled; axes use linear scales.')));
    ctx.restore();
  }
  H.register('functionGraph', { draw, library });
})();
