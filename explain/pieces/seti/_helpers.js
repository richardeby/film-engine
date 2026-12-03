/* SETI pack helpers. Load after FLAT and film.js, before this pack's pieces.
   EXPLAIN.seti: local 1280x720 coordinates; V={ox,oy,s}, default identity.
   All draw calls are pure in their options: p build, t seconds, alpha,
   labels (false hides annotations; content and axes remain), highlight (id or array of ids).
   Helpers deliberately use only the existing FLAT API. No assets or I/O. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.options = (o = {}) => Object.assign({}, o, {
    p: H.unit(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p))), t: H.num(o.t, 0), alpha: H.unit(o.alpha), labels: o.labels !== false,
  });
  H.view = (V = {}) => ({ ox: H.num(V.ox, 0), oy: H.num(V.oy, 0), s: Math.max(0.001, H.num(V.s, 1)) });
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)) <= 0 || o.alpha <= 0) return false;
    V = H.view(V); ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; return true;
  };
  H.hot = (o, id) => o.highlight === id || (Array.isArray(o.highlight) && o.highlight.includes(id));
  H.build = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), i, n, 0.42));
  H.item = (ctx, o, i, n, x, y, draw) => {
    const q = EX.parts.progress(EX.parts.build(H.build(o, i, n))); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q); ctx.translate(x, y + 10 * (1 - e));
    ctx.scale(0.94 + 0.06 * e, 0.94 + 0.06 * e); draw(q); ctx.restore();
  };
  H.label = (ctx, o, text, x, y, extra = {}) => {
    if (o.labels) F.label(ctx, String(text), x, y, H.build(o, extra.i || 0, extra.n || 1),
      Object.assign({ size: 36, color: C.text, shadow: false }, extra));
  };
  // Content (values, axes, node names and keys) survives annotation suppression.
  H.content = (ctx, state, ...args) => H.label(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  H.heading = (ctx, o, title, sub) => {
    H.label(ctx, o, title, 48, 62, { size: 46 });
    if (sub) H.label(ctx, o, sub, 48, 112, { color: C.textDim });
  };
  H.note = (ctx, o, text) => H.label(ctx, o, text, 48, 688, { color: C.textDim });
  H.callout = (ctx, o, id, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) F.callout(ctx, { x, y, lx, ly, text, sub, side, size: 36, subSize: 36,
      p: H.build(o, i, n), t: o.t, color: H.hot(o, id) ? C.coral : C.tealLt });
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, alpha = 1) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.circle = (ctx, x, y, r, color, alpha = 1) => {
    if (!(r > 0)) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.box = (ctx, x, y, w, h, color = C.ink, alpha = 0.55) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.fill();
  };
  H.ring = (ctx, x, y, r, color = C.coral, alpha = 1, width = 3) => {
    if (!(r > 0)) return;
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.stroke();
  };
  H.star = (ctx, x, y, r, color, t = 0, highlight = false) => {
    // Only the light halo breathes; the stellar radius does not pulsate.
    F.glow(ctx, x, y, r * 2.2, color, 0.24 + 0.025 * Math.sin(t * 1.3));
    H.circle(ctx, x, y, r, color); H.circle(ctx, x - r * 0.22, y - r * 0.23, r * 0.55, C.amberCore, 0.25);
    if (highlight) H.ring(ctx, x, y, r + 10, C.coral, 0.85);
  };
  H.number = (v) => {
    if (v === 0) return '0';
    if (Math.abs(v) < 0.001 || Math.abs(v) >= 1e6) return v.toExponential(2);
    return Number(v.toPrecision(4)).toLocaleString('en-US', { maximumFractionDigits: 6 });
  };
  // Generic line chart: real coordinates, straight segments, explicit domains.
  H.chart = (ctx, data, box, domain, color, p = 1) => {
    const [x, y, w, h] = box, [xmin, xmax, ymin, ymax] = domain;
    const map = (a, b) => [x + (a - xmin) / (xmax - xmin) * w, y + h - (b - ymin) / (ymax - ymin) * h];
    if (!(xmax > xmin && ymax > ymin)) return () => [x, y];
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, y], [x, y + h], [x + w, y + h]], C.blueLt, 2, 0.7 * F.ease.out(p))));
    const pts = data.filter(d => Array.isArray(d) && Number.isFinite(d[0]) && Number.isFinite(d[1])).map(d => map(d[0], d[1]));
    if (pts.length > 1) H.leaf(ctx, "line", 'edge', () => (H.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p)), color, 4)));
    return map;
  };
  EX.seti = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  const partStatesB = new WeakMap();
  H.partName = value => String(value == null || value === '' ? 'detail' : value).trim().replace(/[^a-zA-Z0-9_+.-]+/g, '-').replace(/^-|-$/g, '') || 'detail';
  H.enterPart = (ctx, value, kind, reference = false) => {
    if (!EX.parts.enabled(ctx)) return null;
    let state = partStatesB.get(ctx); if (!state) {state = {stack: [], names: new Map()}; partStatesB.set(ctx, state);}
    const name = H.partName(value), top = state.stack.at(-1);
    if (top && top.name === name) return {same: true};
    let parent = top ? top.id : null, id = parent ? parent + '/' + name : name;
    if (reference && !top && state.names.has(name)) {const old = state.names.get(name); id = old.id; parent = old.parent;}
    const entry = {id, name, parent}; state.names.set(name, entry); state.stack.push(entry);
    // fragment provides exact-ID reuse for later label/legend painting passes.
    return {state, entry, ctx, kind};
  };
  H.leavePart = token => {if (token && !token.same) {EX.parts.end(token.native); token.state.stack.pop();}};
  const enterB = H.enterPart;
  H.enterPart = (...a) => {const t = enterB(...a); if (t && !t.same) {
    // begin is used only for lexical loop scopes; repeated paint passes use scope.
    t.native = EX.parts.begin(t.ctx, t.entry.name, t.kind, t.entry.name, t.entry.parent);
    // begin can disambiguate repeated local names; use the reported ID for children.
    if (t.native) {t.entry.id = t.native.node.id; t.entry.parent = t.native.node.parent;}
  } return t;};
  H.scope = (ctx, value, kind, fn, reference = false) => {
    if (typeof value === 'string' && value.includes('/') && value.split('/').every(p => /^[A-Za-z0-9_.+-]+$/.test(p))) {const i = value.indexOf('/');return H.scope(ctx, value.slice(0,i), 'region', () => H.scope(ctx, value.slice(i+1), kind, fn, reference), reference);}
    const t = enterB(ctx, value, kind, reference); if (!t || t.same) return fn();
    try {return EX.parts.fragment(ctx, t.entry.id, kind, t.entry.parent, fn, String(value));}
    finally {t.state.stack.pop();}
  };
  H.reference = (ctx, id, kind, fn) => H.scope(ctx, id, kind === 'label' ? 'region' : kind, fn, true);
  H.leaf = (ctx, id, kind, fn) => {
    if (!EX.parts.enabled(ctx)) return fn();
    const state = partStatesB.get(ctx);
    if (kind === 'label' && state && !state.stack.length) {
      const name = H.partName(id), existing = [...state.names.keys()].find(k => k.toLowerCase() === name.toLowerCase());
      if (existing) return H.scope(ctx, existing, 'region', fn, true);
    }
    if (state && state.stack.length && kind !== 'label' && kind !== 'title') return fn();
    return H.scope(ctx, id, kind, fn);
  };
  if (typeof H.active === 'function') {const original = H.active; H.active = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof H.hot === 'function') {const original = H.hot; H.hot = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof H.hit === 'function') {const original = H.hit; H.hit = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof H.light === 'function') {const original = H.light; H.light = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof H.hi === 'function') {const original = H.hi; H.hi = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof H.label === 'function') EX.parts.decorate(H, 'label', a => ['label', 'label', String(a[2])], true, {});
  if (typeof H.heading === 'function') EX.parts.decorate(H, 'heading', a => ['title', 'title', String(a[2])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[2])], true, {});
  

  // Constituent names keep their callout text placement, without annotation marks.
  const plainName = (ctx, text, lx, ly, p, side = 'right', sub, opt = {}) => {
    const pt = F.seg(p || 0, 0.42, 1), fade = 1 - F.ease.inOut(opt.out || 0);
    if (!(pt > 0) || !(fade > 0)) return;
    const align = side === 'left' ? 'right' : 'left', subSize = opt.subSize || 36;
    EX.parts.leaf(ctx, 'name', 'label', () => {
      F.label(ctx, text, lx, ly, pt, {size: opt.size || 36, weight: 600, align, alpha: fade});
      if (sub) F.label(ctx, sub, lx, ly + 14 + subSize + 8, opt.subP !== undefined ? opt.subP : F.seg(p, 0.6, 1),
        {size: subSize, weight: 400, align, color: C.textDim, alpha: fade});
    });
  };
  H.nameCall = (ctx, o, id, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) => {
    if (o.labels) return H.callout(ctx, o, id, x, y, lx, ly, text, sub, side, i, n);
    plainName(ctx, text, lx, ly, H.build(o, i, n), side);
  };
})();
