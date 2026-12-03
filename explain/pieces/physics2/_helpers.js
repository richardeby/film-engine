/* Physics2 helpers, loaded after the original pieces and before this pack.
   All pieces use draw(ctx, V, o): V maps a 1280x720 design plane via {ox,oy,s}.
   Omit V for identity. Common o: p=1 (build), t=0 (seconds), alpha=1,
   labels=true, highlight={} (named strengths 0..1, or a single name).
   Construction eases/overshoots; physical quantities never overshoot.
   No canvas creation, browser dependencies, random state, or external assets. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (x, d = 0) => Number.isFinite(x) ? x : d;
  H.bound = (x, d, a, b) => F.clamp(H.num(x, d), a, b);
  H.fixed = (x, n = 2) => H.num(x).toFixed(n);
  H.begin = (ctx, V, o = {}) => {
    o = o || {}; V = V || { ox: 0, oy: 0, s: 1 };
    const s = { p: H.bound(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1, 0, 1), t: H.num(o.t),
      alpha: H.bound(o.alpha, 1, 0, 1), labels: o.labels !== false, highlight: o.highlight || {} };
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const z = H.bound(V.s, 1, 0.001, 100); ctx.scale(z, z);
    ctx.globalAlpha *= s.alpha * F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return s;
  };
  H.step = (s, i = 0, n = 5) => window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)), i, n, 0.45));
  H.part = (ctx, s, i, n, draw) => {
    const p = EX.parts.progress(EX.parts.build(H.step(s, i, n))); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(0, 12 * (1 - F.ease.back(p, 1.15)));
    draw(p); ctx.restore();
  };
  H.accent = (s, key, color = C.teal) => {
    const h = typeof s.highlight === 'string' ? +(s.highlight === key) : H.bound(s.highlight[key], 0, 0, 1);
    return F.mixHex(color, C.coral, EX.parts.hot(key, h));
  };
  H.label = (ctx, s, text, x, y, o = {}) => {
    if (s.labels) F.label(ctx, String(text), x, y, H.step(s, o.i === undefined ? 3 : o.i),
      { size: o.size || 36, color: o.color || C.text, align: o.align || 'left', weight: o.weight || 600 });
  };
  H.call = (ctx, s, text, x, y, lx, ly, o = {}) => {
    if (s.labels) F.callout(ctx, { x, y, lx, ly, text, sub: o.sub,
      side: o.side || 'right', color: o.color || C.amber, size: 36, subSize: 36,
      p: H.step(s, 3), t: s.t });
  };
  H.header = (ctx, s, title, sub) => {
    H.label(ctx, s, title, 60, 68, { size: 46, i: 0 });
    if (sub) H.label(ctx, s, sub, 60, 120, { color: C.textDim, i: 1, weight: 400 });
  };
  H.note = (ctx, s, text) => H.label(ctx, s, text, 60, 675, { color: C.textDim, weight: 400, i: 4 });
  H.box = (ctx, x, y, w, h, color = C.teal, r = 18) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, Math.max(0, r)); ctx.fill();
  };
  H.dot = (ctx, x, y, r, color = C.amber) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.photon = (ctx, x, y, t, color = C.amber) => {
    F.glow(ctx, x, y, 28 + 2 * Math.sin(t * 4), color, 0.6);
    H.dot(ctx, x, y, 6, C.amberCore);
  };
  H.wave = (ctx, x0, x1, y, phase, color = C.amber, amp = 12) => {
    const pts = [];
    for (let i = 0; i <= 80; i++) {
      const u = i / 80; pts.push([F.lerp(x0, x1, u), y + amp * Math.sin(u * F.TAU * 4 - phase)]);
    }
    F.glowStroke(ctx, pts, color, 3, 0.7);
  };
  H.register = (name, api) => { EX.parts.attach(api, name); EX[name] = api; EX.pieces[name] = api; };
  EX.physics2 = H;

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
  if (typeof H.header === 'function') EX.parts.decorate(H, 'header', a => ['title', 'title', String(a[2])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[2])], true, {});
  


  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.label(...args);
  };
})();
