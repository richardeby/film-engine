/* bio2 pack helpers. Requires FLAT and EXPLAIN; no changes to the shared kit.
   All pack diagrams use a 1280x720 design space. draw(ctx, V, o), where
   V={ox,oy,s} defaults to identity; o={p:1,t:0,labels:true,highlight:null}.
   highlight is a part id or {id: amount}. All animation is a function of inputs.
   Decorative movement is schematic, never a measured biological rate. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (n, fallback) => typeof n === 'number' && Number.isFinite(n) ? n : fallback;
  H.unit = (n, fallback = 0) => F.clamp(H.num(n, fallback));
  H.options = (o) => Object.assign({}, o || {}, {
    p: H.unit(o && o.p, 1), t: H.num(o && o.t, 0), labels: !o || o.labels !== false,
  });
  H.level = (o, id) => window.EXPLAIN.parts.hot(id, typeof o.highlight === 'string' ? +(o.highlight === id)
    : H.unit(o.highlight && o.highlight[id]));
  H.build = (o, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.45));
  H.draw = (ctx, V, options, body) => {
    const o = H.options(options); if (window.EXPLAIN.parts.build(o.p) <= 0) return;
    const v = V || {}, s = H.num(v.s, 1); if (s <= 0) return;
    ctx.save();
    try {
      ctx.translate(H.num(v.ox, 0), H.num(v.oy, 0)); ctx.scale(s, s);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round'; body(o);
    } finally { ctx.restore(); }
  };
  H.pop = (ctx, x, y, p, body) => {p = window.EXPLAIN.parts.progress(p); 
    if (p <= 0) return;
    ctx.save();
    try {
      const s = 0.82 + 0.18 * F.ease.back(p, 1.15);
      ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y); ctx.scale(s, s);
      body();
    } finally { ctx.restore(); }
  };
  H.box = (ctx, x, y, w, h, fill = C.navy, stroke = C.dusk, r = 22) => { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2.5; ctx.stroke(); }
  }); };
  H.oval = (ctx, x, y, rx, ry, fill, stroke) => { return window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); }
  }); };
  H.line = (ctx, pts, color = C.blueLt, width = 3) => { return window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => {
    if (pts.length < 2) return;
    ctx.beginPath(); F.line(ctx, pts); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }); };
  H.text = (ctx, o, s, x, y, extra = {}) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (o.labels) F.label(ctx, String(s), x, y, window.EXPLAIN.parts.progress(o.p), Object.assign({ size: 36, color: C.text }, extra));
  }); };
  H.title = (ctx, o, title, sub) => { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    H.text(ctx, o, title, 48, 65, { size: 46 });
    if (sub) H.text(ctx, o, sub, 48, 116, { color: C.textDim });
  }); };
  H.note = (ctx, o, s, y = 686) => window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.text(ctx, o, s, 48, y, { color: C.textDim })));
  H.call = (ctx, o, id, x, y, lx, ly, text, extra = {}) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (!o.labels) return;
    F.callout(ctx, Object.assign({ x, y, lx, ly, text, p: window.EXPLAIN.parts.progress(o.p), t: o.t,
      size: 36, subSize: 36, color: H.level(o, id) ? C.coral : C.tealLt }, extra));
  }); };
  H.arrow = (ctx, o, pts, extra = {}) => window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, F.ease.out(window.EXPLAIN.parts.progress(o.p)), Object.assign({ color: C.amber, width: 4, head: 11 }, extra))));
  H.focus = (ctx, o, id, x, y, r) => { return window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => {
    const a = H.level(o, id); if (!a) return;
    ctx.save(); ctx.strokeStyle = F.rgba(C.coral, a * (0.8 + 0.2 * Math.sin(o.t * 2)));
    ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.stroke(); ctx.restore();
  }); };
  H.scaleBar = (ctx, o, x, y, length, label) => { return window.EXPLAIN.parts.leaf(ctx, "scale-bar", 'mark', () => {
    H.line(ctx, [[x, y - 7], [x, y], [x + length, y], [x + length, y - 7]], C.text, 4);
    H.content(ctx, o, label, x + length / 2, y + 45, { align: 'center' });
  }); };
  // A reusable six-legged beetle symbol; colour is fixed for each individual.
  H.beetle = (ctx, x, y, size, color, t, id = 0) => { return window.EXPLAIN.parts.leaf(ctx, "beetle", 'mark', () => {
    ctx.save(); ctx.translate(x, y); ctx.scale(size, size);
    const wiggle = Math.sin(t * 2 + id) * 1.5;
    for (const side of [-1, 1]) for (let j = 0; j < 3; j++) {
      H.line(ctx, [[side * 10, -9 + j * 10], [side * 23, -14 + j * 13 + wiggle], [side * 29, -7 + j * 12]], C.blueLt, 2.5);
    }
    H.oval(ctx, 0, 4, 18, 24, color, C.tealDk);
    H.line(ctx, [[0, -15], [0, 25]], C.tealDk, 2);
    H.oval(ctx, 0, -24, 11, 10, color);
    for (const side of [-1, 1]) {
      H.line(ctx, [[side * 6, -31], [side * 15, -39]], C.blueLt, 2);
      H.oval(ctx, side * 5, -25, 2, 2, C.ink);
    }
    ctx.restore();
  }); };
  H.cell = (ctx, x, y, r, color = C.teal, t = 0) => { return window.EXPLAIN.parts.leaf(ctx, "cell", 'mark', () => {
    H.oval(ctx, x, y, r, r, F.mixHex(color, C.navy, 0.35), color);
    H.oval(ctx, x - r * 0.16, y + r * 0.08, r * 0.34, r * 0.29, C.indigo, C.blueLt);
    for (let i = 0; i < 6; i++) {
      const a = i * F.TAU / 6 + 0.06 * Math.sin(t + i);
      H.oval(ctx, x + r * 0.68 * Math.cos(a), y + r * 0.68 * Math.sin(a), 3, 3, C.tealLt);
    }
  }); };
  H.antibody = (ctx, x, y, s, color = C.amber, angle = 0) => { return window.EXPLAIN.parts.leaf(ctx, "antibody", 'mark', () => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    H.line(ctx, [[0, 17 * s], [0, 0], [-13 * s, -14 * s]], color, 5 * s);
    H.line(ctx, [[0, 0], [13 * s, -14 * s]], color, 5 * s); ctx.restore();
  }); };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };
  // Names of whole diagram components keep text, but no callout furniture.
  H.cardName = (ctx, o, id, x, y, lx, ly, text, extra = {}) => {
    if (o.labels) return H.call(ctx, o, id, x, y, lx, ly, text, extra);
    return H.content(ctx, o, text, lx, ly, { size: extra.size || 36,
      weight: 600, align: extra.side === 'left' ? 'right' : 'left' });
  };
  EX.bio2 = H;

  // Diagram content survives labels:false; annotation helpers keep their guards.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.text(...args);
  };
})();
