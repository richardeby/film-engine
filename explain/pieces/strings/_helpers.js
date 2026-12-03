/* Strings pack helpers: EXPLAIN.stringsKit. Requires FLAT, film.js and parts.js.
   All pieces: draw(ctx,V={ox:0,oy:0,s:1},o={p:1,t:0,alpha:1,labels:true,
   highlight:0,parts,only,except}). Design plane 1280x720; text >=36 at s=1.
   Semantic scopes always traverse children, even at p=0. Each paint resolves
   progress/highlight in its own scope. No canvas creation or external assets.
   Status notices are annotations and disappear whole when labels:false. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, P = EX.parts, C = F.C;
  const K = {};
  K.num = (x, fallback = 0) => Number.isFinite(x) ? x : fallback;
  K.unit = (x, fallback = 1) => F.clamp(K.num(x, fallback));
  K.stage = (ctx, V, o, fn) => {
    V = V || {}; o = o || {};
    const s = { ...o, p: K.unit(o.p), t: K.num(o.t), alpha: K.unit(o.alpha), labels: o.labels !== false, hot: 0, highlightedSurface: false };
    ctx.save();
    try {
      ctx.translate(K.num(V.ox), K.num(V.oy));
      const z = F.clamp(K.num(V.s, 1), 0.001, 100);
      ctx.scale(z, z); ctx.globalAlpha *= s.alpha;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; fn(s);
    } finally { ctx.restore(); }
  };
  K.part = (ctx, s, id, kind, fn, i = 0, n = 1) => P.part(ctx, id, kind, () => {
    const h = typeof s.highlight === 'string' ? +(s.highlight === id) :
      typeof s.highlight === 'number' ? s.highlight :
      s.highlight && s.highlight[id] !== undefined ? +s.highlight[id] : s.hot;
    const q = K.unit(P.progress(F.stagger(s.p, i, n, 0.32)));
    // Resolve every child natively, including ink on an inherited hot surface.
    fn({ ...s, p: q, hot: K.unit(P.hot(id, h), 0) });
  });
  K.color = (s, base = C.teal) => F.mixHex(base, C.coral, s.highlightedSurface ? 0 : s.hot);
  K.paint = (ctx, s, fn) => {
    if (s.p <= 0) return;
    ctx.save(); try { ctx.globalAlpha *= F.ease.out(s.p); fn(); } finally { ctx.restore(); }
  };
  K.box = (ctx, s, x, y, w, h, color = C.indigo, radius = 18) => {
    K.paint(ctx, s, () => {
      ctx.fillStyle = F.mixHex(color, C.coral, s.hot); ctx.beginPath(); F.rrect(ctx, x, y, w, h, radius); ctx.fill();
    });
    // The local scope and its children keep their authored ink on a coral fill.
    // Set this even at p=0: a child can have an independent progress override.
    s.highlightedSurface = s.highlightedSurface || s.hot > 0;
  };
  K.dot = (ctx, s, x, y, r, color = C.tealLt) => K.paint(ctx, s, () => {
    ctx.fillStyle = K.color(s, color); ctx.beginPath(); ctx.arc(x, y, r * F.ease.out(s.p), 0, F.TAU); ctx.fill();
  });
  K.line = (ctx, s, pts, color = C.tealLt, width = 4, dash = []) => K.paint(ctx, s, () => {
    ctx.strokeStyle = K.color(s, color); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(s.p))); ctx.stroke();
  });
  K.polygon = (ctx, s, pts, color = C.tealDk) => K.paint(ctx, s, () => {
    ctx.fillStyle = K.color(s, color); ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill();
  });
  K.arrow = (ctx, s, pts, color = C.amber) => K.paint(ctx, s, () =>
    F.arrow(ctx, pts, F.ease.out(s.p), { color: K.color(s, color), width: 4, smooth: false }));
  K.label = (ctx, s, id, text, x, y, opt = {}) => K.part(ctx, s, id, 'label', q => {
    if (!q.labels && !opt.required) return;
    F.label(ctx, String(text), x, y, q.p, { size: opt.size || 36, weight: opt.weight || 600,
      color: K.color(q, opt.color || C.text), align: opt.align || 'left', shadow: false });
  });
  K.lines = (ctx, s, id, lines, x, y, opt = {}) => K.part(ctx, s, id, 'group', q =>
    lines.forEach((text, i) => K.label(ctx, q, 'line-' + (i + 1), text, x, y + i * (opt.leading || 44), opt)));
  K.title = (ctx, s, title, sub) => K.part(ctx, s, 'title', 'title', q => {
    K.label(ctx, q, 'heading', title, 56, 62, { size: 44 });
    if (sub) K.label(ctx, q, 'subtitle', sub, 56, 110, { color: C.textDim, weight: 400 });
  });
  K.note = (ctx, s, text, y = 640) => K.label(ctx, s, 'note', text, 56, y, { color: C.textDim, weight: 400 });
  K.status = (ctx, s, text = 'String theory is unconfirmed by experiment.') =>
    K.part(ctx, s, 'status', 'legend', q => {
      if (!s.labels) return;
      // With annotations enabled, retain the authored independent build.
      const r = { ...q, p: 1 };
      K.box(ctx, r, 40, 658, 1200, 50, C.ink, 12);
      K.label(ctx, r, 'text', text, 60, 694, { color: C.amberCore, required: true });
    });
  K.register = (name, api) => {
    if (!/^strings[A-Z]/.test(name) || EX[name] || EX.pieces[name]) throw Error('strings registration collision: ' + name);
    P.attach(api, name); EX[name] = api; EX.pieces[name] = api;
  };
  EX.stringsKit = K;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  K.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return K.label(...args);
  };
  K.contentLines = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return K.lines(...args);
  };
})();
