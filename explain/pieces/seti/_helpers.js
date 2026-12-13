/* SETI pack helpers. Load after FLAT and film.js, before this pack's pieces.
   EXPLAIN.seti: local 1280x720 coordinates; V={ox,oy,s}, default identity.
   All draw calls are pure in their options: p build, t seconds, alpha,
   labels (false hides annotations; content and axes remain), highlight (id or array of ids).
   Helpers deliberately use only the existing FLAT API. No assets or I/O. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C;
  const {progress:pr,build:bd}=Q;
  const H = {};
  // Shared option data only; every operation calls the frozen kit directly.
  const O=H.optionsData={
    progress:{spread:.42,resolve:'both'},
    title:{kind:'title',naming:'legacy',mode:'leaf'},
    ref:{kind:'region',naming:'legacy',reference:true},
    mark:{kind:'mark',naming:'legacy',mode:'leaf'},
    shape:{kind:'region',naming:'legacy',mode:'leaf'},
    label:{kind:'label',naming:'legacy',mode:'leaf'},
    region:{kind:'region',naming:'legacy'},
    edge:{kind:'edge',naming:'legacy',mode:'leaf'},
    route:{kind:'edge',naming:'legacy',reference:true}
  };
  // Authored numeric domains, expanded once to the frozen number options.
  Object.assign(O,Object.fromEntries(Object.entries({
    n0:[1,0,1],
    n1:[0,0,1],
    n2:[0.5,0,1]
  }).map(([key,[fallback,min,max]])=>[key,{fallback,min,max}])));
  Object.assign(O,{
    heading:{...O.title,id:"title"},
    star:{...O.shape,id:"star"},
    ring:{...O.shape,id:"ring"},
    circle:{...O.shape,id:"circle"},
    line:{...O.edge,id:"line"},
    partlabel5:{...O.label,id:"label"},
    box:{...O.shape,id:"box"},
    arrow:{...O.mark,id:"arrow"}
  });
  Object.assign(O,{
    path12:{width:3,part:O.line},
    path29:{stroke:F.rgba(C.ink,0.75),width:5,part:O.line},
    path38:{stroke:F.rgba(C.tealLt,1),width:3,part:O.line},
    path56:{width:2,part:O.line}
  });

  // not in EXPLAIN.kit: returns coordinates without drawing.
  H.view = (V = {}) => ({ ox: K.number(V.ox), oy: K.number(V.oy), s: Math.max(0.001, K.number(V.s,{fallback:1})) });

  // not in EXPLAIN.kit: back-rise and out-alpha use different eases.
  H.item = (ctx, o, i, n, x, y, draw) => {
    const q = pr(bd(K.progress(o.p || bd(o.p),{...O.progress,i:i,n:n}))); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q); ctx.translate(x, y + 10 * (1 - e));
    ctx.scale(0.94 + 0.06 * e, 0.94 + 0.06 * e); draw(q); ctx.restore();
  };
  // not in EXPLAIN.kit: progress resolves inside its label scope.
  H.label = (ctx, o, text, x, y, extra = {}) => {
    if (o.labels) K.text(ctx,{text:String(text),x:x,y:y,p:K.progress(o.p || bd(o.p),{...O.progress,i:extra.i || 0,n:extra.n || 1}),shadow:true,...Object.assign({ size: 36, color: C.text, shadow: false }, extra)});
  };
  // Content (values, axes, node names and keys) survives annotation suppression.
  // not in EXPLAIN.kit: nested label ownership and recall.
  H.content = (ctx, state, ...args) => H.label(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  H.heading = (ctx, o, title, sub) => {
    H.label(ctx, o, title, 48, 62, { size: 46 });
    if (sub) H.label(ctx, o, sub, 48, 112, { color: C.textDim });
  };
  // not in EXPLAIN.kit: authored nested footer scopes.
  H.note = (ctx, o, text) => H.label(ctx, o, text, 48, 688, { color: C.textDim });
  // not in EXPLAIN.kit: authored routes or scope timing.
  H.callout = (ctx, o, id, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) K.callout(ctx,{ x, y, lx, ly, text, sub, side, size: 36, subSize: 36,
      p: K.progress(o.p || bd(o.p),{...O.progress,i:i,n:n}), t: o.t, color: H.hot(o,id) ? C.coral : C.tealLt });
  };
  
  
  
  
  // not in EXPLAIN.kit: stellar artwork.
  H.star = (ctx, x, y, r, color, t = 0, highlight = false) => {
    // Only the light halo breathes; the stellar radius does not pulsate.
    F.glow(ctx, x, y, r * 2.2, color, 0.24 + 0.025 * Math.sin(t * 1.3));
    K.marker(ctx,{x,y,rx:r,fill:F.rgba(color,1),isolate:false}); K.marker(ctx,{x:x - r * 0.22,y:y - r * 0.23,rx:r * 0.55,fill:F.rgba(C.amberCore,0.25),isolate:false});
    if (highlight) K.marker(ctx,{x,y,rx:r + 10,fill:null,isolate:false,stroke:F.rgba(C.coral,0.85)});
  };
  // not in EXPLAIN.kit: precision then locale formatting.
  H.number = (v) => {
    if (v === 0) return '0';
    if (Math.abs(v) < 0.001 || Math.abs(v) >= 1e6) return v.toExponential(2);
    return Number(v.toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  };
  // Generic line chart: real coordinates, straight segments, explicit domains.
  // not in EXPLAIN.kit: chart axes and clipping.
  H.chart = (ctx, data, box, domain, color, p = 1) => {
    const [x, y, w, h] = box, [xmin, xmax, ymin, ymax] = domain;
    const map = (a, b) => [x + (a - xmin) / (xmax - xmin) * w, y + h - (b - ymin) / (ymax - ymin) * h];
    if (!(xmax > xmin && ymax > ymin)) return () => [x, y];
    K.path(ctx,{...O.path56,points:[[x, y], [x, y + h], [x + w, y + h]],stroke:F.rgba(C.blueLt,0.7 * F.ease.out(p))});
    const pts = data.filter(d => Array.isArray(d) && Number.isFinite(d[0]) && Number.isFinite(d[1])).map(d => map(d[0], d[1]));
    if (pts.length > 1) K.path(ctx,{points:F.sub(F.poly(pts), 0, F.ease.out(p)),stroke:F.rgba(color,1),width:4,part:O.line});
    return map;
  };
  // not in EXPLAIN.kit: SETI accepts selectors, but never numeric maps.
  // not in EXPLAIN.kit: selectors only, no numeric maps.
  H.hot=(o,id)=>K.hot(typeof o.highlight==='string'||Array.isArray(o.highlight)?o.highlight:null,{id});
  EX.seti = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  // fragment provides exact-ID reuse for later label/legend painting passes.
  // begin is used only for lexical loop scopes; repeated paint passes use scope.
  // begin can disambiguate repeated local names; use the reported ID for children.
  Q.decorate(H, 'label', a => ['label', 'label', String(a[2])], true, {});
  Q.decorate(H, 'heading', a => ['title', 'title', String(a[2])], true, {});
  Q.decorate(H, 'note', a => ['label', 'label', String(a[2])], true, {});

  // Constituent names keep their callout text placement, without annotation marks.
  
  // not in EXPLAIN.kit: distinct name/annotation ownership.
  H.nameCall = (ctx, o, id, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) return H.callout(ctx, o, id, x, y, lx, ly, text, sub, side, i, n);
    K.callout(ctx,{text,x,y,lx,ly,p:K.progress(o.p || bd(o.p),{...O.progress,i:i,n:n}),side:side,labels:false,role:'name',
      part:{id:'name',kind:'label',mode:'leaf'}});
  };
})();
