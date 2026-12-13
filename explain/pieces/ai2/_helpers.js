/* AI2 pack helpers. Load after flat.js / film.js, before the eight pieces.
   Design units are 1280 x 720 pixels. V={ox,oy,s} maps that design to a scene;
   use FLAT.view(640,360,1) for a full frame. No background is drawn here.
   Shared options: p=1, t=0, alpha=1, labels=true, highlight (string/index/map).
   All animation is a pure function of these values. No clocks or randomness.
   Fonts remain >=36 design pixels; scaling a piece also scales its labels. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 0) => F.clamp(H.num(v, fallback));
  H.int = (v, fallback, lo, hi) => Math.round(F.clamp(H.num(v, fallback), lo, hi));
  H.opts = (o) => {
    o = o && typeof o === 'object' ? o : {};
    return Object.assign({}, o, { p: H.unit(o.p, 1), t: H.num(o.t), alpha: H.unit(o.alpha, 1), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false });
  };
  H.view = (V) => ({ ox: H.num(V && V.ox), oy: H.num(V && V.oy), s: Math.max(0.001, H.num(V && V.s, 1)) });
  H.draw = (ctx, V, options, draw) => {
    const o = H.opts(options); if (!window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(o.p)) || !o.alpha) return;
    V = H.view(V);
    ctx.save();
    try {
      ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
      ctx.globalAlpha *= o.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      draw(o);
    } finally { ctx.restore(); }
  };
  H.part = (o, i, n) => F.stagger(o.p, i, n, 0.48);
  H.hi = (o, key, i) => o.highlight === key || o.highlight === i ? 1
    : o.highlight && typeof o.highlight === 'object' ? H.unit(o.highlight[key]) : 0;
  H.str = (v, fallback = '') => typeof v === 'string' ? v : fallback;
  H.lines = (v, fallback) => Array.isArray(v) && v.length ? v.slice(0, 2).map(s => H.str(s))
    : typeof v === 'string' ? [v] : fallback;
  H.text = (ctx, text, x, y, p, o = {}) => (p=window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.label(ctx, String(text), x, y, window.EXPLAIN.parts.progress(p), Object.assign({ size: 36, shadow: false }, o)))));
  H.words = (ctx, lines, x, y, p, o = {}) => (p=window.EXPLAIN.parts.progress(p), lines.forEach((line, i) => window.EXPLAIN.parts.part(ctx, 'row-'+(i+1), 'row', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, line, x, y + i * 46, p, o)))))));
  H.title = (ctx, text, o) => { if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, text, 60, 67, window.EXPLAIN.parts.progress(o.p), { size: 48 }))); };
  H.note = (ctx, lines, o) => {
    if (o.labels) window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.words(ctx, lines, 60, lines.length > 1 ? 645 : 685, F.seg(window.EXPLAIN.parts.progress(o.p), 0.25, 1), { color: C.textDim })));
  };
  H.call = (ctx, o, x, y, lx, ly, text, sub, p, color = C.amber) => { p=window.EXPLAIN.parts.progress(p);
    if (!o.labels) return;
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (F.callout(ctx, { x, y, lx, ly, text, sub, p, color, t: o.t, size: 36, subSize: 36 })));
  };
  // A diagram name uses the callout's text position and reveal timing, without its decoration.
  H.plainName = (ctx, o) => {
    const p = o.p || 0, fade = 1 - F.ease.inOut(o.out || 0);
    if (p <= 0 || fade <= 0) return;
    const pt = F.seg(p, .42, 1), align = o.side === 'left' ? 'right' : 'left';
    if (pt <= 0) return;
    F.label(ctx, o.text, o.lx, o.ly, pt, { size: o.size || 42, weight: 600, align, alpha: fade });
    if (o.nameSub && o.sub) F.label(ctx, o.sub, o.lx, o.ly + 14 + (o.subSize || 36) + 8,
      o.subP !== undefined ? o.subP : F.seg(p, .6, 1),
      { size: o.subSize || 36, weight: 400, align, color: F.C.textDim, alpha: fade });
  };
  H.nameCall = (ctx, o, x, y, lx, ly, text, sub, p, color = C.amber, nameSub = false) => { p=window.EXPLAIN.parts.progress(p);
    
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((o.labels === false ? H.plainName : F.callout)(ctx, { x, y, lx, ly, text, sub, nameSub, p, color, t: o.t, size: 36, subSize: 36 })));
  };

  H.line = (ctx, pts, p, color = C.blueLt, width = 3, dash) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
    ctx.beginPath(); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))))); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
  };
  H.flow = (ctx, pts, p, t, o = {}) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || pts.length < 2) return;
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, window.EXPLAIN.parts.progress(F.ease.out(p)), { color: o.color || C.blueLt, width: o.width || 3, head: 9, dash: o.dash, smooth: false })));
    if (o.active !== false && p > 0.95) window.EXPLAIN.parts.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, F.poly(pts), F.mod(t * 0.55 + (o.phase || 0), 1.45), 0.17, o.energy || C.amber, 2.7, 0.8)));
  };
  H.box = (ctx, x, y, w, h, p, o = {}, content) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    const e = F.ease.back(p, 1.05), sc = 0.94 + 0.06 * e;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 12); ctx.scale(sc, sc);
    ctx.globalAlpha *= F.ease.out(p);
    ctx.fillStyle = F.rgba(o.fill || C.tealDk, o.faint ? 0.26 : 0.72);
    ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 18); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    ctx.strokeStyle = F.rgba(o.highlight ? C.coral : (o.color || C.tealLt), o.highlight ? 1 : 0.6);
    ctx.lineWidth = o.highlight ? 3.5 : 2;
    ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 18); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    ctx.translate(-w / 2, -h / 2);
    if (content) content();
    ctx.restore();
  };
  H.dot = (ctx, x, y, r, color, p = 1) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, Math.max(0, r * F.ease.back(p, 1.1)), 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); ctx.restore();
  };
  // Symbolic model: connections and nodes, never a claim about a real layer count.
  H.model = (ctx, x, y, p, t, highlight = 0, training = 0) => { p=window.EXPLAIN.parts.progress(p);
    const nodes = [[-50,-28],[-50,28],[0,-45],[0,0],[0,45],[50,-28],[50,28]];
    // Optional training effect: six retained links, with ordinary callers unchanged.
    const connection = (i,j) => {
      const trained = (i===0 && (j===2 || j===3)) || (i===1 && j===4) ||
        (i===2 && j===5) || ((i===3 || i===4) && j===6);
      const amount = trained ? H.unit(training) : 0;
      H.line(ctx, [[x+nodes[i][0],y+nodes[i][1]],[x+nodes[j][0],y+nodes[j][1]]],
        p, amount ? F.mixHex(C.blue,C.tealLt,amount) : C.blue, 2+4*amount);
    };
    for (let i = 0; i < 2; i++) { const _partC4417=window.EXPLAIN.parts.begin(ctx,'item-' + (i + 1),'group',undefined); try {for (let j = 2; j < 5; j++) { const _partC4445=window.EXPLAIN.parts.begin(ctx,'item-' + (j + 1),'group',undefined); try {window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (connection(i,j)));} finally {window.EXPLAIN.parts.end(_partC4445);}}} finally {window.EXPLAIN.parts.end(_partC4417);}}
    for (let i = 2; i < 5; i++) { const _partC4567=window.EXPLAIN.parts.begin(ctx,'item-' + (i + 1),'group',undefined); try {for (let j = 5; j < 7; j++) { const _partC4595=window.EXPLAIN.parts.begin(ctx,'item-' + (j + 1),'group',undefined); try {window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (connection(i,j)));} finally {window.EXPLAIN.parts.end(_partC4595);}}} finally {window.EXPLAIN.parts.end(_partC4567);}}
    nodes.forEach((q, i) => { const _partC4741 = window.EXPLAIN.parts.begin(ctx, 'unit-'+(i+1), 'node', undefined); try {
      const b = 1 + 0.045 * Math.sin(t * 1.8 + i);
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, x+q[0], y+q[1], 10*b, highlight && i === 3 ? C.coral : C.tealLt, window.EXPLAIN.parts.progress(F.stagger(p,i,7,0.35)))));
    } finally { window.EXPLAIN.parts.end(_partC4741); } });
  };
  H.paper = (ctx, x, y, w, h, p, color = C.blueLt) => { p=window.EXPLAIN.parts.progress(p);
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, w, h, p, { fill: C.navy, color }, () => {
      for (let k = 0; k < 3; k++) { const _partC5038=window.EXPLAIN.parts.begin(ctx,'item-' + (k + 1),'group',undefined); try {window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[w*.2,h*(.28+k*.2)],[w*(k===2?.62:.8),h*(.28+k*.2)]], 1, color, 3)));} finally {window.EXPLAIN.parts.end(_partC5038);}}
    })));
  };
  H.person = (ctx, x, y, p, color = C.tealLt) => { p=window.EXPLAIN.parts.progress(p);
    window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,y-18,12,color,p)));
    window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x-20,y,40,30,p,{fill:C.teal,color})));
  };
  // Approved playback: immutable opening plate; one seekable causal mover.
  // Only callers opting in use this clock; other AI2 pieces keep their API.
  H.calm = (options = {}) => {
    const o = H.opts(options), duration = Math.max(14, H.num(o.duration, 16));
    return {...o, p: 1, t: 0, playTime: 16 * (Number.isFinite(o.phase)
      ? H.unit(o.phase) : F.clamp(o.t / duration))};
  };
  H.easeAt = (time, start, end) => F.smooth(F.seg(time, start, end));
  H.rail = (ctx, points, p, t, o = {}) => {
    window.EXPLAIN.parts.leaf(ctx, 'arrow', 'edge', () =>
      H.line(ctx, points, p, o.color || C.blueLt, o.width || 2, o.dash));
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  EX.ai2 = H;
})();
