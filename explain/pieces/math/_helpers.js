/* Math-pack helpers, loaded after the original pieces and before this pack.
   EXPLAIN.math: shared drawing/numeric helpers, not a scene or a renderer.
   Coordinates are local 1280 x 720 pixels; every draw(ctx,V,o) accepts
   V={ox,oy,s}, default identity. Mathematical plots use linear data scales.
   Entrance overshoot affects presentation only, never reported quantities. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = EX.math = {}; let partClip=null;
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.limit = (v, fallback, lo, hi) => F.clamp(H.num(v, fallback), lo, hi);
  H.integer = (v, fallback, lo, hi) => Math.round(H.limit(v, fallback, lo, hi));
  H.fmt = (v, digits = 2) => Number.isFinite(v) ? Number(v.toFixed(digits)).toLocaleString('en-US', { maximumFractionDigits: digits }) : 'undefined';
  H.begin = (ctx, V, o = {}) => {
    o = o || {}; V = V || {};
    const p = H.limit(window.EXPLAIN.parts.progress(o.p), 1, 0, 1), alpha = H.limit(o.alpha, 1, 0, 1);
    if (!window.EXPLAIN.parts.build(p) || !alpha) return null;
    ctx.save(); ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0));
    const scale = H.limit(V.s, 1, 0.001, 100); ctx.scale(scale, scale);
    ctx.globalAlpha *= alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return { p, t: H.num(o.t, 0), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false, highlight: o.highlight, o };
  };
  H.phase = (s, i = 0, n = 1) => F.stagger(s.p, i, n, 0.5);
  H.group = (ctx, s, i, n, draw) => {
    const p = window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(H.phase(s, i, n))); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(0, 12 * (1 - F.ease.back(p, 1.1))); draw(p); ctx.restore();
  };
  // labels:false hides annotation; values, axes and diagram names are content.
  H.annotation = (...args) => { if (args[1].labels === false) return; return H.text(...args); };
  H.text = (ctx, s, text, x, y, o = {}) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(text), x, y, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.phase(s, o.i || 0, o.n || 1))),
      Object.assign({ size: 36, color: C.text, shadow: false }, o))));
  };
  H.title = (ctx, s, text, sub) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s, text, 60, 65, { size: 44 })));
    if (sub) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s, sub, 60, 113, { color: C.textDim })));
  };
  H.note = (ctx, s, text) => window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx, s, text, 60, 682, { color: C.textDim })));
  H.callout = (ctx, s, o) => {
    if (s.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, Object.assign({ p: window.EXPLAIN.parts.progress(H.phase(s, 1, 2)), t: s.t, size: 36, subSize: 36 }, o))));
  };
  // A diagram name uses the callout's text position and reveal timing, without its decoration.
  H.plainName = (ctx, o) => {
    const p = o.p || 0, fade = 1 - F.ease.inOut(o.out || 0);
    if (p <= 0 || fade <= 0) return;
    const pt = F.seg(p, .42, 1), align = o.side === 'left' ? 'right' : 'left';
    if (pt <= 0) return;
    F.label(ctx, o.text, o.lx, o.ly, pt, { size: o.size || 42, weight: 600, align, alpha: fade });
    if (o.nameSub && o.sub) F.label(ctx, o.sub, o.lx, o.ly + 14 + (o.subSize || 36) + 8,
      o.subP !== undefined ? o.subP : F.seg(p, .6, 1),
      { size: o.subSize || 36, weight: 400, align, color: F.C.textDim, alpha: fade });
  };
  H.nameCall = (ctx, s, o) => {
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((s.labels === false ? H.plainName : F.callout)(ctx, Object.assign({ p: window.EXPLAIN.parts.progress(H.phase(s, 1, 2)), t: s.t, size: 36, subSize: 36 }, o))));
  };

  H.line = (ctx, pts, color = C.blueLt, width = 3, p = 1, alpha = 1) => {const clipHere=partClip;if(clipHere){ctx.save();ctx.beginPath();ctx.rect(clipHere.x,clipHere.y,clipHere.w,clipHere.h);ctx.clip();}try{ p=window.EXPLAIN.parts.progress(p);
    if (pts.length < 2 || p <= 0) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  }finally{if(clipHere)ctx.restore();}};
  H.poly = (ctx, pts, color, alpha = 1, outline) => {const clipHere=partClip;if(clipHere){ctx.save();ctx.beginPath();ctx.rect(clipHere.x,clipHere.y,clipHere.w,clipHere.h);ctx.clip();}try{
    if (!pts.length) return;
    ctx.save(); ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, pts))); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = 2; window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); } ctx.restore();
  }finally{if(clipHere)ctx.restore();}};
  H.box = (ctx, x, y, w, h, color = C.teal, alpha = 1, radius = 16) => {const clipHere=partClip;if(clipHere){ctx.save();ctx.beginPath();ctx.rect(clipHere.x,clipHere.y,clipHere.w,clipHere.h);ctx.clip();}try{
    if (w <= 0 || h <= 0) return;
    ctx.save(); ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, radius); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); ctx.restore();
  }finally{if(clipHere)ctx.restore();}};
  H.dot = (ctx, x, y, color, s, r = 7) => {const clipHere=partClip;if(clipHere){ctx.save();ctx.beginPath();ctx.rect(clipHere.x,clipHere.y,clipHere.w,clipHere.h);ctx.clip();}try{
    const p = window.EXPLAIN.parts.progress(H.phase(s, 1, 2)); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); r *= 0.7 + 0.3 * F.ease.back(p, 1.1);
    window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x, y, r * 4, color, 0.12 + 0.05 * Math.sin(s.t * 2.2))));
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.restore();
  }finally{if(clipHere)ctx.restore();}};
  H.plot = (o = {}) => {
    const x = H.num(o.x, 110), y = H.num(o.y, 180), w = H.limit(o.w, 760, 80, 1100), h = H.limit(o.h, 370, 80, 500);
    let xmin = H.num(o.xmin, 0), xmax = H.num(o.xmax, 4), ymin = H.num(o.ymin, 0), ymax = H.num(o.ymax, 4);
    if (xmax <= xmin) xmax = xmin + 1; if (ymax <= ymin) ymax = ymin + 1;
    return { x, y, w, h, xmin, xmax, ymin, ymax,
      X: v => x + (v - xmin) * w / (xmax - xmin), Y: v => y + h - (v - ymin) * h / (ymax - ymin) };
  };
  H.clip = (ctx, g, draw) => {if(window.EXPLAIN.parts.enabled(ctx)){const previous=partClip;partClip=g;try{return draw();}finally{partClip=previous;}} ctx.save(); ctx.beginPath(); ctx.rect(g.x, g.y, g.w, g.h); ctx.clip(); draw(); ctx.restore(); };
  H.axes = (ctx, s, g, xticks, yticks, names = {}) => {
    H.group(ctx, s, 0, 3, () => {
      for (const x of xticks) { const _partC4347=window.EXPLAIN.parts.begin(ctx,'x-tick-'+x,'axis',undefined); try {if (x >= g.xmin && x <= g.xmax) {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[g.X(x), g.y], [g.X(x), g.y + g.h]], C.blueLt, 1, 1, 0.15)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, H.fmt(x), g.X(x), g.y + g.h + 42, { align: 'center' })));
      }} finally {window.EXPLAIN.parts.end(_partC4347);}}
      for (const y of yticks) { const _partC4579=window.EXPLAIN.parts.begin(ctx,'y-tick-'+y,'axis',undefined); try {if (y >= g.ymin && y <= g.ymax) {
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[g.x, g.Y(y)], [g.x + g.w, g.Y(y)]], C.blueLt, 1, 1, 0.15)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, H.fmt(y), g.x - 16, g.Y(y) + 12, { align: 'right' })));
      }} finally {window.EXPLAIN.parts.end(_partC4579);}}
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[g.x, g.Y(F.clamp(0, g.ymin, g.ymax))], [g.x + g.w, g.Y(F.clamp(0, g.ymin, g.ymax))]], C.blueLt, 3)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[g.X(F.clamp(0, g.xmin, g.xmax)), g.y], [g.X(F.clamp(0, g.xmin, g.xmax)), g.y + g.h]], C.blueLt, 3)));
      if (names.x) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, names.x, g.x + g.w, g.y + g.h + 87, { align: 'right' })));
      if (names.y) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, names.y, g.x, g.y - 22, { color: C.textDim })));
    });
  };
  // Segment-by-segment polyline sampling; never spline a mathematical curve.
  H.curve = (ctx, s, g, fn, color = C.tealLt, lo = g.xmin, hi = g.xmax) => {
    H.clip(ctx, g, () => {
      const q = F.ease.out(window.EXPLAIN.parts.progress(H.phase(s, 1, 3))); if (q <= 0) return;
      let pts = [];
      for (let i = 0; i <= 240; i++) {
        const x = F.lerp(lo, hi, i / 240 * q), y = fn(x);
        if (Number.isFinite(y) && Math.abs(g.Y(y)) < 1e7) pts.push([g.X(x), g.Y(y)]);
        else { window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, color, 4))); pts = []; }
      }
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, color, 4)));
    });
  };
  H.area = (ctx, s, g, fn, a, b, color = C.teal) => {
    const pts = [[g.X(a), g.Y(0)]];
    for (let i = 0; i <= 160; i++) { const x = F.lerp(a, b, i / 160); const y = fn(x); if (Number.isFinite(y)) pts.push([g.X(x), g.Y(y)]); }
    pts.push([g.X(b), g.Y(0)]);
    H.clip(ctx, g, () => window.EXPLAIN.parts.leaf(ctx, "poly", 'mark', () => (H.poly(ctx, pts, color, 0.24 * F.ease.out(window.EXPLAIN.parts.progress(H.phase(s, 1, 3)))))));
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
})();
