/* Physics pack helpers. Requires flat.js and film.js. No drawing at load time.
   EXPLAIN.physics: shared local 1280x720 layout, SI maths, charts and build states.
   All pieces: draw(ctx, V={ox:0,oy:0,s:1}, {p:1,t:0,labels:true,highlight,alpha:1}).
   V maps these design pixels into a parent scene. p only reveals the diagram;
   it never changes a physical value. t is seconds unless explicitly documented.
   highlight is a part name, an array of names, or {name:strength}. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (x, fallback = 0) => Number.isFinite(x) ? x : fallback;
  H.range = (x, fallback, a, b) => F.clamp(H.num(x, fallback), a, b);
  H.time = o => H.num(o.t, 0);
  H.fmt = (x, places = 1) => (Math.abs(x) < Math.pow(10, -places) / 2 ? 0 : x).toFixed(places).replace(/\.0+$/, '');
  H.p = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(H.range(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1, 0, 1), i, n, 0.45));
  H.hi = (o, name) => typeof o.highlight === 'string' ? +(o.highlight === name)
    : Array.isArray(o.highlight) ? +o.highlight.includes(name)
      : H.range(o.highlight && o.highlight[name], 0, 0, 1);
  H.color = (o, name, base = C.teal) => F.mixHex(base, C.coral, H.hi(o, name));
  H.stage = (ctx, V, o, fn) => {
    if (EX.parts.build(H.p(o)) <= 0 || H.range(o.alpha, 1, 0, 1) <= 0) return;
    V = V || {}; ctx.save();
    ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = H.range(V.s, 1, 0.001, 100); ctx.scale(s, s);
    ctx.globalAlpha *= H.range(o.alpha, 1, 0, 1);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    try { fn(); } finally { ctx.restore(); }
  };
  H.part = (ctx, o, i, n, x, y, fn) => {
    const p = EX.parts.progress(EX.parts.build(H.p(o, i, n))); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    // A small arrival overshoot, independent of simulated motion.
    const s = 0.96 + 0.04 * F.ease.back(p, 1.15);
    ctx.translate(x, y + 10 * (1 - F.ease.back(p))); ctx.scale(s, s); ctx.translate(-x, -y);
    try { fn(p); } finally { ctx.restore(); }
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.path = (ctx, pts, color, p = 1, width = 5) => {
    if (pts.length < 2 || p <= 0) return;
    H.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p)), color, width);
  };
  H.arrow = (ctx, a, b, color = C.amber, p = 1, width = 5, dash) => {
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.01) return;
    F.arrow(ctx, [a, b], F.ease.out(p), {color, width, head: 11, dash});
  };
  H.dot = (ctx, x, y, r = 7, color = C.tealLt) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.box = (ctx, x, y, w, h, color = C.teal, r = 16) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  H.text = (ctx, s, x, y, o = {}, extra = {}) => {
    if (o.labels === false) return;
    F.label(ctx, String(s), x, y, H.p(o, extra.i || 0, extra.n || 1),
      {size: 36, color: C.text, ...extra});
  };
  H.title = (ctx, title, sub, o) => {
    H.text(ctx, title, 56, 64, o, {size: 44});
    if (sub) H.text(ctx, sub, 56, 112, o, {color: C.textDim});
  };
  H.note = (ctx, s, o) => H.text(ctx, s, 56, 685, o, {color: C.textDim});
  H.call = (ctx, o, text, x, y, lx, ly, extra = {}) => {
    if (o.labels === false) return;
    const color = H.color(o, extra.name || text, extra.color || C.tealLt);
    F.callout(ctx, {...extra,x,y,lx,ly,text,size:extra.size||36,subSize:36,t:H.time(o),
      p:H.p(o, extra.i || 0, extra.n || 1),color});
  };
  H.register = (name, api) => { EX.parts.attach(api, name); EX[name] = api; EX.pieces[name] = api; };
  H.samples = (fn, a, b, n = 160) => Array.from({length:n+1}, (_,i) => fn(F.lerp(a,b,i/n)));
  H.plot = (ctx, box, data, domain, range, color, p = 1) => {
    const [x,y,w,h] = box, [x0,x1] = domain, [y0,y1] = range;
    const map = q => [x+(q[0]-x0)/(x1-x0)*w, y+h-(q[1]-y0)/(y1-y0)*h];
    for (let i=0;i<=4;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x+w*i/4,y],[x+w*i/4,y+h]], F.rgba(C.blueLt,0.13), 1)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x,y+h*i/4],[x+w,y+h*i/4]], F.rgba(C.blueLt,0.13), 1)));
    }); }
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x,y],[x,y+h],[x+w,y+h]], C.blueLt, 2)));
    if (y0 < 0 && y1 > 0) H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[map([x0,0]),map([x1,0])],C.blueLt,1,[5,6])));
    ctx.save(); ctx.beginPath(); ctx.rect(x-4,y-4,w+8,h+8); ctx.clip();
    H.leaf(ctx, "path", 'edge', () => (H.path(ctx,data.map(map),color,p,4))); ctx.restore(); return map;
  };
  H.energyBars = (ctx, o, E, x = 850, y = 210, width = 330) => {
    const rows = [['Potential',E.U,C.blue],['Kinetic',E.K,C.amber],['Heat',E.Q,C.coral]];
    rows.forEach(([name,v,c],i) => H.scope(ctx, name, 'row', () => (H.part(ctx,o,i+1,5,x,y+i*116,() => {
      H.leaf(ctx, "text", 'label', () => (H.content(ctx, `${name}  ${H.fmt(v)} J`, x,y+i*116,o,{color:H.color(o,name.toLowerCase(),c)})));
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,x,y+16+i*116,width,22,C.ink,11)));
      if (v>0 && E.total>0) H.leaf(ctx, "box", 'region', () => (H.box(ctx,x,y+16+i*116,width*F.clamp(v/E.total),22,c,11)));
    }))));
    H.leaf(ctx, "text", 'label', () => (H.text(ctx,`Total  ${H.fmt(E.total)} J`,x,y+376,o)));
  };
  H.floor = (ctx, x0, x1, y) => {
    H.line(ctx,[[x0,y],[x1,y]],C.blueLt,4);
    for(let x=x0+10;x<x1;x+=24) H.line(ctx,[[x,y+3],[x-10,y+17]],F.rgba(C.blueLt,0.3),2);
  };
  EX.physics = H;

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
  if (typeof H.text === 'function') EX.parts.decorate(H, 'text', a => ['label', 'label', String(a[1])], true, {});
  if (typeof H.title === 'function') EX.parts.decorate(H, 'title', a => ['title', 'title', String(a[1])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[1])], true, {});
  if (typeof H.path === 'function') {const original = H.path; H.path = function(...a) {a[3] = EX.parts.progress(a[3]); return original.apply(this,a);};}
  if (typeof H.arrow === 'function') {const original = H.arrow; H.arrow = function(...a) {a[4] = EX.parts.progress(a[4]); return original.apply(this,a);};}
  


  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[4];
    if (state && state.labels === false) args[4] = { ...state, labels: true };
    return H.text(...args);
  };
})();
