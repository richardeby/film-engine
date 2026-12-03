/* Earth2 private style helpers. Load after FLAT/film, before this pack's pieces.
   All coordinates are in a reusable 1280 x 720 design space. No background is
   painted by a piece. V={ox,oy,s}, default identity; use FLAT.view(640,360,1).
   Common o={p:1,t:0,alpha:1,labels:true,highlight:string|{part:0..1}}.
   Pure time, no retained animation state; labels/callouts use the existing kit. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 0) => F.clamp(H.num(v, fallback));
  H.state = (o) => ({ p: H.unit(window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)), 1), t: H.num(o.t, 0), labels: o.labels !== false });
  H.begin = (ctx, V, o) => {
    const q = H.state(o), s = H.num(V && V.s, 1);
    if (window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)) <= 0 || H.unit(o.alpha, 1) <= 0 || s <= 0) return null;
    ctx.save(); ctx.translate(H.num(V && V.ox, 0), H.num(V && V.oy, 0)); ctx.scale(s, s);
    ctx.globalAlpha *= H.unit(o.alpha, 1) * F.ease.out(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return q;
  };
  H.part = (ctx, p, i, n, x, y, draw) => {
    const q = EX.parts.progress(EX.parts.build(F.stagger(p, i, n, 0.48))); if (q <= 0) return;
    const e = F.ease.back(q, 1.1), s = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 10 * (1 - e)); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(q); ctx.restore();
  };
  H.hit = (o, key) => typeof key === 'string' && o.highlight === key ? 1 : H.unit(o.highlight && o.highlight[key]);
  H.color = (o, key, base) => F.mixHex(base, C.coral, H.hit(o, key) * 0.85);
  H.text = (ctx, text, x, y, p = 1, o = {}) => F.label(ctx, String(text), x, y, p,
    Object.assign({ size: 36, shadow: false }, o));
  H.heading = (ctx, title, q) => { if (q.labels) H.text(ctx, title, 48, 66, window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), { size: 44 }); };
  H.note = (ctx, lines, q) => { if (q.labels) lines.forEach((s, i) => H.text(ctx, s, 48, 650 + i * 44,
    window.EXPLAIN.parts.progress(F.stagger(window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), i + 1, 3)), { color: C.textDim })); };
  H.call = (ctx, q, o) => { if (q.labels) F.callout(ctx, Object.assign({ p: window.EXPLAIN.parts.progress(q.p || window.EXPLAIN.parts.build(q.p)), t: q.t,
    size: 36, subSize: 36, color: C.tealLt }, o)); };
  H.cardName = (ctx, q, o) => {
    if (q.labels) return H.call(ctx, q, o);
    return H.text(ctx, o.text, o.lx, o.ly, EX.parts.progress(q.p || EX.parts.build(q.p)),
      { size: o.size || 36, weight: 600, shadow: true, align: o.side === 'left' ? 'right' : 'left' });
  };
  H.box = (ctx, x, y, w, h, color, alpha = 1, r = 18) => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, alpha = 1, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.dot = (ctx, x, y, r, color, alpha = 1) => {
    if (r <= 0) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.ellipse = (ctx, x, y, rx, ry, color, alpha = 1, angle = 0) => {
    if (rx <= 0 || ry <= 0) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, F.TAU); ctx.fill();
  };
  H.area = (ctx, pts, color, alpha = 1) => {
    if (pts.length < 3) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill();
  };
  H.cloud = (ctx, x, y, w, h, p, t = 0, color = C.blueLt) => {
    H.part(ctx, p, 0, 1, x, y, () => {
      H.box(ctx, x - w / 2, y, w, h * 0.6, color, 1, h * 0.25);
      for (let i = 0; i < 7; i++) {
        const r = h * (0.36 + 0.11 * Math.sin(i * 1.8) ** 2);
        H.ellipse(ctx, x - w * 0.38 + i * w * 0.126, y + 3 * Math.sin(t * 0.6 + i), r, r, color);
      }
    });
  };
  H.flow = (ctx, pts, p, t, color = C.amber, count = 4, energy = false) => {
    if (p <= 0 || pts.length < 2) return;
    const path = F.poly(F.sample(pts, false, 12)), e = F.ease.out(p);
    if (path.len <= 0) return;
    F.arrow(ctx, pts, e, { color, width: 4, head: 11, alpha: 0.75 });
    for (let i = 0; i < count; i++) {
      const u = F.mod(t * 0.22 + i / count, 1); if (u > e) continue;
      const a = F.at(path, u);
      if (energy) F.glow(ctx, a[0], a[1], 16, color, 0.35);
      H.dot(ctx, a[0], a[1], 4.5, color);
    }
  };
  H.register = (name, api) => { EX.parts.attach(api, name); EX[name] = api; EX.pieces[name] = api; };
  EX.earth2 = H;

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
  if (typeof H.heading === 'function') EX.parts.decorate(H, 'heading', a => ['title', 'title', String(a[1])], true, {});
  if (typeof H.note === 'function') EX.parts.decorate(H, 'note', a => ['label', 'label', String(a[1])], true, {});
  if (typeof H.flow === 'function') {const original = H.flow; H.flow = function(...a) {a[2] = EX.parts.progress(a[2]); return original.apply(this,a);};}
  if (typeof H.cloud === 'function') {const original = H.cloud; H.cloud = function(...a) {a[5] = EX.parts.progress(a[5]); return original.apply(this,a);};}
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
