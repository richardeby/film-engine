/* Earth pack helpers; load after FLAT/film and before the earth pieces.
   EXPLAIN.earthKit uses a 1280x720 design space. V={ox,oy,s} maps it to screen.
   Common options: p=1 (build), t=0 (seconds), labels=true (or an array of IDs),
   highlight='' (ID or {ID:0..1}), alpha=1. No time history or external assets.
   Helpers are deliberately local to this pack; FLAT is never modified. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.number = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.options = (o) => Object.assign({}, o || {}, {
    p: F.clamp(H.number(o && window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1)), t: H.number(o && o.t, 0),
    alpha: F.clamp(H.number(o && o.alpha, 1))
  });
  H.view = (V) => ({ ox: H.number(V && V.ox, 0), oy: H.number(V && V.oy, 0),
    s: Math.max(0.001, H.number(V && V.s, 1)) });
  H.begin = (ctx, V, o) => {
    if (window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)) <= 0 || o.alpha <= 0) return false;
    V = H.view(V); ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.stage = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), i, n, 0.48));
  H.on = (o, id) => o.labels !== false && (!Array.isArray(o.labels) || o.labels.includes(id));
  H.light = (o, id) => typeof o.highlight === 'string' ? +(o.highlight === id)
    : F.clamp(H.number(o.highlight && o.highlight[id], 0));
  H.color = (o, id, color) => F.mixHex(color, C.coral, H.light(o, id) * 0.75);
  H.part = (ctx, o, i, n, x, y, fn) => {
    const p = EX.parts.progress(EX.parts.build(H.stage(o, i, n))); if (p <= 0) return;
    const e = F.ease.back(p, 0.85), s = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + 9 * (1 - e)); ctx.scale(s, s); ctx.translate(-x, -y);
    fn(p); ctx.restore();
  };
  H.label = (ctx, o, id, text, x, y, extra = {}) => {
    if (H.on(o, id)) F.label(ctx, text, x, y, H.stage(o, 1, 2),
      Object.assign({ size: 36, color: C.text }, extra));
  };
  H.call = (ctx, o, id, text, x, y, lx, ly, extra = {}) => {
    if (H.on(o, id)) F.callout(ctx, Object.assign({ x, y, lx, ly, text,
      p: H.stage(o, 2, 3), t: o.t, size: 36, subSize: 36,
      color: H.light(o, id) ? C.coral : C.tealLt }, extra));
  };
  H.title = (ctx, o, text) => H.label(ctx, o, 'title', text, 48, 64, {size: 44});
  H.note = (ctx, o, text, y = 684) => H.label(ctx, o, 'note', text, 48, y, {color: C.textDim});
  H.line = (ctx, pts, color, width = 3, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.poly = (ctx, pts, color) => {
    if (pts.length < 3) return;
    ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill();
  };
  H.box = (ctx, x, y, w, h, color, r = 18) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  H.disk = (ctx, x, y, r, color) => {
    if (r <= 0) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.ellipse = (ctx, x, y, rx, ry, color) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, F.TAU); ctx.fill();
  };
  // A flow arrow plus ordinary material markers. Glow is opt-in for energy.
  // Markers follow the same sampled path as FLAT.arrow, always in arrow direction.
  H.flow = (ctx, o, id, pts, extra = {}) => {
    const p = EX.parts.progress(EX.parts.build(H.stage(o, 1, 3))); if (p <= 0 || pts.length < 2) return;
    const color = H.color(o, id, extra.color || C.tealLt);
    const route = extra.smooth === false || pts.length === 2 ? pts : F.sample(pts, false, 10);
    const P = F.poly(route); if (P.len < 0.001) return;
    F.arrow(ctx, pts, F.ease.out(p), { color, width: extra.width || 4, head: 12,
      smooth: extra.smooth !== false, dash: extra.dash });
    const count = extra.count === undefined ? 3 : extra.count;
    for (let i = 0; i < count; i++) {
      const u = F.mod(o.t * (extra.speed || 0.12) + i / Math.max(1, count), 1);
      if (u > F.ease.out(p)) continue;
      const q = F.at(P, u);
      if (extra.energy) F.glow(ctx, q[0], q[1], 17, color, 0.32 * p);
      H.disk(ctx, q[0], q[1], 4, color);
    }
  };
  H.tree = (ctx, x, y, s = 1) => {
    H.line(ctx, [[x,y],[x,y-54*s]], C.tealDk, 10*s);
    H.disk(ctx,x-16*s,y-51*s,24*s,C.teal);
    H.disk(ctx,x+16*s,y-54*s,25*s,C.teal);
    H.disk(ctx,x,y-77*s,25*s,C.tealLt);
  };
  H.cloud = (ctx, x, y, s = 1, t = 0) => {
    const dy = 2 * Math.sin(t * 0.8);
    H.box(ctx,x-70*s,y+dy,140*s,35*s,C.blueLt,17*s);
    H.disk(ctx,x-34*s,y+dy,30*s,C.blueLt);
    H.disk(ctx,x+4*s,y-14*s+dy,38*s,C.blueLt);
    H.disk(ctx,x+43*s,y+dy,26*s,C.blueLt);
  };
  // Reusable labelled nodes and routed edges; rock/carbon supply domain data.
  H.graph = (ctx, o, nodes, edges) => {
    for (const edge of edges) { H.scope(ctx, edge.id, 'region', () => {
      H.leaf(ctx, "part", 'region', () => (H.part(ctx,o,1,3,640,360,()=>H.reference(ctx, edge.id, 'edge', () => (H.flow(ctx,o,edge.id,edge.pts,edge))))));
    }); }
    nodes.forEach((node,i)=>H.scope(ctx, node.id, 'node', () => (H.part(ctx,o,i,nodes.length,node.x+node.w/2,node.y+node.h/2,()=>{
      H.leaf(ctx, "box", 'region', () => (H.box(ctx,node.x,node.y,node.w,node.h,H.color(o,node.id,node.color||C.tealDk))));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[node.x+18,node.y+7],[node.x+node.w-18,node.y+7]],C.tealLt,2)));
      const lines = node.lines || [node.id];
      lines.forEach((s,k)=>H.scope(ctx, "line-" + k, 'region', () => (H.content(ctx,o,node.id,s,node.x+node.w/2,
        node.y+node.h/2+(k-(lines.length-1)/2)*43+12,{align:'center'}))));
    }))));
    edges.forEach(edge => { return H.scope(ctx, edge.id, 'edge', () => {
      if (!edge.text) return;
      if (edge.at) H.reference(ctx, edge.id, 'label', () => (H.call(ctx,o,edge.id,edge.text,edge.at[0],edge.at[1],edge.lx,edge.ly,
        {side:edge.side||'right',sub:edge.sub,color:edge.color||C.tealLt})));
      else H.leaf(ctx, edge.id, 'label', () => (H.content(ctx,o,edge.id,edge.text,edge.lx,edge.ly,{align:edge.align||'center'})));
    }); });
  };
  H.register = (name, draw, extra = {}) => {
    EX[name] = Object.assign({draw},extra); EX.parts.attach(EX[name], name); EX.pieces[name] = EX[name];
  };
  EX.earthKit = H;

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
  if (typeof H.label === 'function') EX.parts.decorate(H, 'label', a => ['label', 'label', String(a[3])], true, {});
  if (typeof H.title === 'function') EX.parts.decorate(H, 'title', a => ['title', 'title', String(a[2])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[2])], true, {});
  


  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.label(...args);
  };
})();
