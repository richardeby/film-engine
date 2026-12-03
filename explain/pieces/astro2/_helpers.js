/* [astro2] Shared drawing helpers, using only FLAT and Canvas 2D.
   EXPLAIN.astro2: stage(ctx,V,o,draw), pop, line, ellipse, box, text, callout,
   title, note, galaxy, chart. V maps a local 1280x720 plate to screen pixels;
   omit V for identity. All pieces support p, t, alpha, labels, title, highlight.
   No ground here: the composing scene owns FLAT.ground. No persistent animation state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, A = {};
  A.num = (x, fallback, lo = -1e9, hi = 1e9) => Number.isFinite(x) ? F.clamp(x, lo, hi) : fallback;
  A.unit = (x, fallback = 0) => A.num(x, fallback, 0, 1);
  A.col = (x, fallback = C.teal) => typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x) ? x : fallback;
  A.phase = (o, duration = 6) => A.unit(o.phase, F.clamp(A.num(o.t, 0) / duration));
  A.build = (s, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), i, n, 0.45));
  A.light = (s, key) => typeof s.highlight === 'string' ? +(s.highlight === key)
    : A.unit(s.highlight && s.highlight[key]);
  A.stage = (ctx, V, o, fn) => {
    o = o && typeof o === 'object' ? o : {};
    const s = Object.assign({}, o, {p: A.unit(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1), t: A.num(o.t, 0), alpha: A.unit(o.alpha, 1), labels: o.labels !== false});
    if (window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)) <= 0 || s.alpha <= 0) return;
    V = V || {};
    ctx.save();
    try {
      ctx.translate(A.num(V.ox, 0), A.num(V.oy, 0));
      const scale = A.num(V.s, 1, 0.001, 100); ctx.scale(scale, scale);
      ctx.globalAlpha *= s.alpha * F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)));
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      fn(s);
    } finally { ctx.restore(); }
  };
  A.pop = (ctx, x, y, p, fn) => {
    if (!(p > 0)) return;
    ctx.save();
    try {
      const e = 0.82 + 0.18 * F.ease.back(p, 1.2);
      ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y); ctx.scale(e, e); ctx.translate(-x, -y); fn();
    } finally { ctx.restore(); }
  };
  A.line = (ctx, pts, color = C.blueLt, width = 3, p = 1, dash = []) => {
    if (!(p > 0) || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(A.unit(p)))); ctx.stroke(); ctx.restore();
  };
  A.ellipse = (ctx, x, y, rx, ry, fill, stroke, width = 3) => {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  A.box = (ctx, x, y, w, h, fill = C.indigo, stroke) => {
    ctx.beginPath(); F.rrect(ctx, x, y, Math.max(0, w), Math.max(0, h), 22);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
  };
  A.text = (ctx, s, text, x, y, opt = {}) => {
    if (!s.labels) return;
    F.label(ctx, String(text), x, y, A.build(s, opt.i || 0, opt.n || 1),
      {size: opt.size || 36, color: opt.color || C.text, align: opt.align || 'left', weight: opt.weight || 600});
  };
  A.callout = (ctx, s, text, sub, x, y, lx, ly, opt = {}) => {
    if (!s.labels) return;
    F.callout(ctx, {text, sub, x, y, lx, ly, side: opt.side || 'right', size: 36, subSize: 36,
      color: opt.color || C.tealLt, t: s.t, p: A.build(s, opt.i || 0, opt.n || 1)});
  };
  // Content (values, axes, node names and keys) survives annotation suppression.
  A.content = (ctx, state, ...args) => A.text(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  A.title = (ctx, s, title, sub) => {
    if (s.title === false) return;
    A.text(ctx, s, title, 56, 64, {size: 44});
    if (sub) A.text(ctx, s, sub, 56, 113, {color: C.textDim});
  };
  A.note = (ctx, s, text, y = 688) => A.text(ctx, s, text, 56, y, {color: C.textDim});
  A.galaxy = (ctx, x, y, r, color = C.teal, t = 0) => {
    // Decorative light distribution, not a dynamical galaxy simulation.
    A.ellipse(ctx, x, y, r, r * 0.48, F.rgba(color, 0.23));
    for (let arm = 0; arm < 2; arm++) {
      const pts = [];
      for (let j = 0; j < 38; j++) {
        const u = j / 37, a = arm * Math.PI + u * 5.4;
        pts.push([x + Math.cos(a) * r * u, y + Math.sin(a) * r * u * 0.48]);
      }
      A.line(ctx, pts, F.rgba(color, 0.85), Math.max(2, r * 0.06));
    }
    F.glow(ctx, x, y, r * 0.35, C.amber, 0.14 + 0.02 * Math.sin(t));
    A.ellipse(ctx, x, y, r * 0.1, r * 0.07, C.amberCore);
  };
  /* Reusable Cartesian plot; numerical data stay linear, never overshoot.
     {x,y,w,h,xmax,ymax,xTicks,yTicks,xLabel,yLabel,series:[{points,color,dash}]}
     y is the top edge. Each series accepts arbitrary finite [x,y] data. */
  A.chart = (ctx, s, o) => {
    const xy = (x, y) => [o.x + x / o.xmax * o.w, o.y + o.h - y / o.ymax * o.h];
    for (const v of o.yTicks || []) { A.scope(ctx, "ring-" + v, 'region', () => {
      const q = xy(0, v); A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [q, xy(o.xmax, v)], F.rgba(C.blueLt, 0.15), 2, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
      A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, String(v), q[0] - 16, q[1] + 12, {align: 'right', color: C.textDim})));
    }); }
    A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [[o.x, o.y], [o.x, o.y + o.h], [o.x + o.w, o.y + o.h]], C.blueLt, 3, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
    for (const v of o.xTicks || []) { A.scope(ctx, "ring-" + v, 'region', () => {
      const q = xy(v, 0); A.leaf(ctx, "line", 'edge', () => (A.line(ctx, [q, [q[0], q[1] + 8]], C.blueLt, 2, window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
      A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, String(v), q[0], q[1] + 43, {align: 'center', color: C.textDim})));
    }); }
    A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, o.xLabel, o.x + o.w / 2, o.y + o.h + 90, {align: 'center'})));
    A.leaf(ctx, "text", 'label', () => (A.content(ctx, s, o.yLabel, o.x, o.y - 26)));
    ctx.save(); ctx.beginPath(); ctx.rect(o.x - 2, o.y - 2, o.w + 4, o.h + 4); if (!EX.parts.enabled(ctx)) ctx.clip();
    (o.series || []).forEach((v, i) => { return A.scope(ctx, (v && (v.id || v.key || v.name) || 'series-' + i), 'region', () => {
      const points = (v.points || []).filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])).map(q => xy(q[0], q[1]));
      if (EX.parts.enabled(ctx)) {const p = window.EXPLAIN.parts.progress(A.build(s, i, o.series.length)); for (const run of A.clipRuns(F.sub(F.poly(points),0,F.ease.out(p)),[o.x-2,o.y-2,o.w+4,o.h+4])) A.leaf(ctx, "line", 'edge', () => (A.line(ctx,run,v.color||C.tealLt,v.width||5,1,v.dash||[])));} else A.leaf(ctx, "line", 'edge', () => (A.line(ctx, points, v.color || C.tealLt, v.width || 5, window.EXPLAIN.parts.progress(A.build(s, i, o.series.length)), v.dash || [])));
    }); });
    ctx.restore(); return xy;
  };
  EX.astro2 = A;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  const partStatesB = new WeakMap();
  A.partName = value => String(value == null || value === '' ? 'detail' : value).trim().replace(/[^a-zA-Z0-9_+.-]+/g, '-').replace(/^-|-$/g, '') || 'detail';
  A.enterPart = (ctx, value, kind, reference = false) => {
    if (!EX.parts.enabled(ctx)) return null;
    let state = partStatesB.get(ctx); if (!state) {state = {stack: [], names: new Map()}; partStatesB.set(ctx, state);}
    const name = A.partName(value), top = state.stack.at(-1);
    if (top && top.name === name) return {same: true};
    let parent = top ? top.id : null, id = parent ? parent + '/' + name : name;
    if (reference && !top && state.names.has(name)) {const old = state.names.get(name); id = old.id; parent = old.parent;}
    const entry = {id, name, parent}; state.names.set(name, entry); state.stack.push(entry);
    // fragment provides exact-ID reuse for later label/legend painting passes.
    return {state, entry, ctx, kind};
  };
  A.leavePart = token => {if (token && !token.same) {EX.parts.end(token.native); token.state.stack.pop();}};
  const enterB = A.enterPart;
  A.enterPart = (...a) => {const t = enterB(...a); if (t && !t.same) {
    // begin is used only for lexical loop scopes; repeated paint passes use scope.
    t.native = EX.parts.begin(t.ctx, t.entry.name, t.kind, t.entry.name, t.entry.parent);
    // begin can disambiguate repeated local names; use the reported ID for children.
    if (t.native) {t.entry.id = t.native.node.id; t.entry.parent = t.native.node.parent;}
  } return t;};
  A.scope = (ctx, value, kind, fn, reference = false) => {
    if (typeof value === 'string' && value.includes('/') && value.split('/').every(p => /^[A-Za-z0-9_.+-]+$/.test(p))) {const i = value.indexOf('/');return A.scope(ctx, value.slice(0,i), 'region', () => A.scope(ctx, value.slice(i+1), kind, fn, reference), reference);}
    const t = enterB(ctx, value, kind, reference); if (!t || t.same) return fn();
    try {return EX.parts.fragment(ctx, t.entry.id, kind, t.entry.parent, fn, String(value));}
    finally {t.state.stack.pop();}
  };
  A.reference = (ctx, id, kind, fn) => A.scope(ctx, id, kind === 'label' ? 'region' : kind, fn, true);
  A.leaf = (ctx, id, kind, fn) => {
    if (!EX.parts.enabled(ctx)) return fn();
    const state = partStatesB.get(ctx);
    if (kind === 'label' && state && !state.stack.length) {
      const name = A.partName(id), existing = [...state.names.keys()].find(k => k.toLowerCase() === name.toLowerCase());
      if (existing) return A.scope(ctx, existing, 'region', fn, true);
    }
    if (state && state.stack.length && kind !== 'label' && kind !== 'title') return fn();
    return A.scope(ctx, id, kind, fn);
  };
  if (typeof A.active === 'function') {const original = A.active; A.active = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof A.hot === 'function') {const original = A.hot; A.hot = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof A.hit === 'function') {const original = A.hit; A.hit = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof A.light === 'function') {const original = A.light; A.light = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof A.hi === 'function') {const original = A.hi; A.hi = (s, id, ...a) => EX.parts.hot(id, original(s, id, ...a));}
  if (typeof A.text === 'function') EX.parts.decorate(A, 'text', a => ['label', 'label', String(a[2])], true, {});
  if (typeof A.title === 'function') EX.parts.decorate(A, 'title', a => ['title', 'title', String(a[2])], true, {});
  if (typeof A.note === 'function') EX.parts.decorate(A, 'note', a => ['label', 'label', String(a[2])], true, {});
  if (typeof A.callout === 'function') EX.parts.decorate(A, 'callout', a => ['label', 'label', String(a[2])], true, {});
  if (typeof A.pop === 'function') {const original = A.pop; A.pop = function(...a) {a[3] = EX.parts.progress(EX.parts.build(a[3])); return original.apply(this,a);};}
  if (typeof A.line === 'function') {const original = A.line; A.line = function(...a) {a[4] = EX.parts.progress(a[4]); return original.apply(this,a);};}
  A.clipRuns = (points, box) => {
    const [x,y,w,h] = box, runs = []; let run = [];
    for (let i=1;i<points.length;i++) {
      const a=points[i-1], b=points[i], dx=b[0]-a[0], dy=b[1]-a[1]; let lo=0,hi=1,ok=true;
      for(const [p,q] of [[-dx,a[0]-x],[dx,x+w-a[0]],[-dy,a[1]-y],[dy,y+h-a[1]]]) {
        if(!p){if(q<0)ok=false;} else {const t=q/p;if(p<0)lo=Math.max(lo,t);else hi=Math.min(hi,t);}
      }
      if(!ok||lo>hi){if(run.length)runs.push(run);run=[];continue;}
      const c=[a[0]+lo*dx,a[1]+lo*dy],d=[a[0]+hi*dx,a[1]+hi*dy];
      if(run.length&&Math.hypot(run.at(-1)[0]-c[0],run.at(-1)[1]-c[1])>1e-7){runs.push(run);run=[];}
      if(!run.length)run.push(c);run.push(d);
    }
    if(run.length)runs.push(run);return runs;
  };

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
  A.nameCall = (ctx, s, text, sub, x, y, lx, ly, opt = {}) => {
    if (s.labels) return A.callout(ctx, s, text, sub, x, y, lx, ly, opt);
    plainName(ctx, text, lx, ly, A.build(s, opt.i || 0, opt.n || 1), opt.side);
  };
})();
