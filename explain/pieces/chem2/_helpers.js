/* chem2 shared helpers. Internal API EXPLAIN.chem2; no drawing at load time.
   All topic pieces use a 1280x720 local artboard and V={ox,oy,s} (default identity).
   Common options: p build 0..1 (default 1), t seconds (0), alpha 0..1 (1),
   labels boolean (true), highlight string|string[]|number. Chemical symbols
   remain visible with labels:false. Nothing uses a browser API beyond Canvas2D. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (x, fallback) => Number.isFinite(x) ? x : fallback;
  H.unit = (x, fallback = 0) => F.clamp(H.num(x, fallback));
  H.state = (o = {}) => Object.assign({}, o, { p: H.unit(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1), t: H.num(o.t, 0), alpha: H.unit(o.alpha, 1), labels: o.labels !== false });
  H.part = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), i, n, 0.4));
  H.hot = (o, key) => typeof o.highlight === 'number' ? H.unit(o.highlight) : (o.highlight === key || (Array.isArray(o.highlight) && o.highlight.includes(key)) ? 1 : 0);
  H.panel = (ctx, V, o, fn) => {
    o = H.state(o); if (!window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)) || !o.alpha) return;
    V = V || {}; const s = Math.max(0.001, H.num(V.s, 1));
    ctx.save();
    try { ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0)); ctx.scale(s, s); ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; fn(o); }
    finally { ctx.restore(); }
  };
  H.pop = (ctx, x, y, p, fn) => {
    p = H.unit(p); if (!p) return;
    const k = 0.86 + 0.14 * F.ease.back(p, 1.2);
    ctx.save();
    try { ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y + 9 * (1 - F.ease.back(p))); ctx.scale(k, k); ctx.translate(-x, -y); fn(); }
    finally { ctx.restore(); }
  };
  H.text = (ctx, text, x, y, p = 1, o = {}) => F.label(ctx, String(text), x, y, p, Object.assign({ size: 36, color: C.text, shadow: false }, o));
  H.title = (ctx, text, o) => { if (o.labels) H.text(ctx, text, 54, 65, window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), { size: 44 }); };
  H.note = (ctx, text, o, y = 683) => { if (o.labels) H.text(ctx, text, 54, y, H.part(o, 2, 3), { color: C.textDim }); };
  H.call = (ctx, o, x, y, lx, ly, text, sub, side = 'right', key = '') => {
    if (o.labels) F.callout(ctx, { x, y, lx, ly, text, sub, side, size: 36, subSize: 36,
      p: H.part(o, 2, 3), t: o.t, color: H.hot(o, key) ? C.coral : C.tealLt });
  };
  H.line = (ctx, pts, p = 1, color = C.blueLt, width = 4, dash) => {
    if (!p || !Array.isArray(pts) || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))); ctx.stroke(); ctx.restore();
  };
  H.arrow = (ctx, pts, p = 1, color = C.amber, width = 4) => F.arrow(ctx, pts, F.ease.out(p), { color, width, smooth: false, head: 12 });
  H.box = (ctx, x, y, w, h, p, color = C.tealDk, edge = C.teal) => H.pop(ctx, x + w / 2, y + h / 2, p, () => {
    ctx.fillStyle = color; ctx.strokeStyle = edge; ctx.lineWidth = 2;
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.fill(); ctx.stroke();
  });
  H.disc = (ctx, x, y, r, p, color = C.teal, text, size = 36) => H.pop(ctx, x, y, p, () => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
    ctx.strokeStyle = F.rgba(C.text, 0.2); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x - 1, y - 1, Math.max(0.1, r - 4), Math.PI, Math.PI * 1.5); ctx.stroke();
    if (text) H.text(ctx, text, x, y + size * 0.35, 1, { align: 'center', size });
  });
  H.flow = (ctx, pts, o, key = '', reverse = false, color = C.amber) => {
    H.arrow(ctx, reverse ? pts.slice().reverse() : pts, H.part(o, 1, 3), H.hot(o, key) ? C.coral : color);
    const P = F.poly(reverse ? pts.slice().reverse() : pts);
    if (P.len > 0 && window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)) > 0.65) for (let k = 0; k < 3; k++) F.spark(ctx, P, F.mod(o.t * 0.2 + k / 3, 1), 0.10, color, 2.4, H.part(o, 2, 3) * 0.65);
  };
  H.register = (name, api) => { EX.parts.attach(api, name); EX[name] = api; EX.pieces[name] = api; };
  EX.chem2 = H;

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
  if (typeof H.text === 'function') EX.parts.decorate(H, 'text', a => ['label', 'label', String(a[1])], true, {p:4});
  if (typeof H.title === 'function') EX.parts.decorate(H, 'title', a => ['title', 'title', String(a[1])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[1])], true, {});
  if (typeof H.pop === 'function') {const original = H.pop; H.pop = function(...a) {a[3] = EX.parts.progress(EX.parts.build(a[3])); return original.apply(this,a);};}
  if (typeof H.line === 'function') {const original = H.line; H.line = function(...a) {a[2] = EX.parts.progress(a[2]); return original.apply(this,a);};}
  if (typeof H.arrow === 'function') {const original = H.arrow; H.arrow = function(...a) {a[2] = EX.parts.progress(a[2]); return original.apply(this,a);};}
  if (typeof H.box === 'function') {const original = H.box; H.box = function(...a) {a[5] = EX.parts.progress(a[5]); return original.apply(this,a);};}
  if (typeof H.disc === 'function') {const original = H.disc; H.disc = function(...a) {a[4] = EX.parts.progress(a[4]); return original.apply(this,a);};}
  H.clipRuns = (points, box) => {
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

})();
