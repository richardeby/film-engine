/* [econ2] Shared helpers, loaded AFTER FLAT and film.js, BEFORE this pack.
   EXPLAIN.econ2: drawing in local 1280x720 pixel units, mapped by V={ox,oy,s}.
   No ground is drawn by a piece. All animation is a pure function of p and t.
   Quantitative geometry never overshoots: only its entrance position does.
   Models return {ok:false,error} for unsupported data; draw shows that error.
   Use short labels (about 18 characters). Defaults use 36 px or larger text.
   chart(ctx,{box,xMax,yMax,series:[{points:[[x,y]],color}],p}) is reusable
   for nonnegative data. It draws straight segments, never smoothed overshoot. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.finite = (x) => typeof x === 'number' && Number.isFinite(x);
  H.number = (x, fallback) => H.finite(x) ? x : fallback;
  H.unit = (x, fallback = 1) => F.clamp(H.number(x, fallback));
  H.bad = (error) => ({ ok: false, error });
  H.valid = (x, lo, hi) => H.finite(x) && x >= lo && x <= hi;
  H.short = (s) => typeof s === 'string' && s.length > 0 && s.length <= 22;
  H.money = (v, digits = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
  H.num = (v, digits = 0) => v.toLocaleString('en-US', { maximumFractionDigits: digits });
  H.pct = (v, digits = 1) => H.num(v * 100, digits) + '%';
  H.cents = (v) => Math.round((v + Number.EPSILON) * 100);
  H.state = (o) => {
    o = o || {};
    return { p: H.unit(o.p), t: H.number(o.t, 0), alpha: H.unit(o.alpha), labels: o.labels !== false,
      highlight: o.highlight, emphasis: H.unit(o.emphasis) };
  };
  H.view = (V) => ({ ox: H.number(V && V.ox, 0), oy: H.number(V && V.oy, 0), s: H.valid(V && V.s, 0.001, 100) ? V.s : 1 });
  H.stage = (ctx, V, S, fn) => {
    if (window.EXPLAIN.parts.build(S.p) <= 0 || S.alpha <= 0) return;
    V = H.view(V); ctx.save();
    try {
      ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
      ctx.globalAlpha *= S.alpha * F.ease.out(window.EXPLAIN.parts.build(S.p));
      ctx.translate(0, (1 - F.ease.back(window.EXPLAIN.parts.build(S.p), 1.1)) * 8);
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      fn();
    } finally { ctx.restore(); }
  };
  H.part = (ctx, S, i, n, fn) => {
    const q = window.EXPLAIN.parts.progress(F.stagger(S.p, i, n, 0.5));
    if (q <= 0) return;
    ctx.save();
    try { ctx.globalAlpha *= F.ease.out(q); ctx.translate(0, (1 - F.ease.back(q, 1.1)) * 16); fn(q); }
    finally { ctx.restore(); }
  };
  H.rect = (ctx, x, y, w, h, color, radius = 18, alpha = 1) => {
    if (w <= 0 || h <= 0) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.rrect(ctx, x, y, w, h, radius); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 2, alpha = 1) => {
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  };
  H.dot = (ctx, x, y, r, color) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  H.panel = (ctx, x, y, w, h, color = C.teal, light = 0) => {
    H.rect(ctx, x, y, w, h, C.ink, 22, 0.76);
    H.rect(ctx, x, y, w, 8, color, 4);
    if (light > 0) {
      ctx.strokeStyle = F.rgba(C.coral, light); ctx.lineWidth = 3;
      ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.stroke();
    }
  };
  H.text = (ctx, s, x, y, S, o = {}) => {
    F.label(ctx, String(s), x, y, S.p, Object.assign({ size: 36 }, o));
  };
  H.heading = (ctx, title, subtitle, S) => { if (S.labels === false) return ; 
    H.text(ctx, title, 60, 66, S, { size: 46 });
    H.text(ctx, subtitle, 60, 118, S, { size: 36, color: C.textDim, weight: 400 });
  };
  H.note = (ctx, s, y, S) => { if (S.labels === false) return ; return H.text(ctx, s, 60, y, S, { size: 36, color: C.textDim, weight: 400 }); };
  H.call = (ctx, S, o) => {
    if (S.labels) F.callout(ctx, Object.assign({ size: 36, subSize: 36, t: S.t, p: S.p }, o));
  };
  H.problem = (ctx, S, model) => { if (S.labels === false) return ; 
    H.text(ctx, 'Example data needs correction', 60, 260, S, { size: 42, color: C.coral });
    H.text(ctx, model.error, 60, 330, S);
  };
  H.flow = (ctx, a, b, S, color = C.amber, phase = 0) => {
    F.arrow(ctx, [a, b], F.ease.out(window.EXPLAIN.parts.build(S.p)), { color, width: 3, head: 9 });
    if (S.p >= 1) F.spark(ctx, F.poly([a, b]), F.mod(S.t * 0.25 + phase, 1.25), 0.12, color, 2, 0.65);
  };
  H.chart = (ctx, o, S) => {
    const b = o.box, x = (v) => b[0] + v / o.xMax * b[2], y = (v) => b[1] + b[3] - v / o.yMax * b[3];
    H.line(ctx, [[b[0], b[1]], [b[0], b[1] + b[3]], [b[0] + b[2], b[1] + b[3]]], C.blueLt, 2, 0.5);
    for (const v of o.yTicks || []) {
      H.line(ctx, [[b[0], y(v)], [b[0] + b[2], y(v)]], C.blueLt, 1, 0.15);
      H.text(ctx, o.yFormat ? o.yFormat(v) : H.num(v), b[0] - 14, y(v) + 12, S, { align: 'right', color: C.textDim });
    }
    for (const v of o.xTicks || []) H.text(ctx, o.xFormat ? o.xFormat(v) : H.num(v), x(v), b[1] + b[3] + 46, S, { align: 'center', color: C.textDim });
    o.series.forEach((line, i) => { return window.EXPLAIN.parts.fragment(ctx,String(line.id || 'series-'+(i+1)),'group',null,()=>{
      const q = F.ease.out(window.EXPLAIN.parts.progress(F.stagger(S.p, i + 1, o.series.length + 1, 0.5)));
      if (!q || line.points.length < 2) return;
      const mapped = line.points.map((v) => [x(v[0]), y(v[1])]);
      const points = F.sub(F.poly(mapped), 0, q);
      H.line(ctx, points, line.color, 5, line.dim ? 0.45 : 1);
      const last = points[points.length - 1];
      if (last) { H.dot(ctx, last[0], last[1], 6, line.color); F.glow(ctx, last[0], last[1], 20, C.amber, 0.12 + 0.04 * Math.sin(S.t * 2)); }
    }); });
    return { x, y };
  };
  // Small symbolic icons, never used as a numeric count or physical scale.
  H.icon = (ctx, kind, x, y, color, t = 0) => {
    const r = (a, b, w, h, c = color) => H.rect(ctx, x + a, y + b, w, h, c, 6);
    if (kind === 'raw') {
      for (let i = 0; i < 3; i++) { r(-46 + i * 28, -12 - (i % 2) * 14, 40, 58); H.line(ctx, [[x - 37 + i * 28, y], [x - 23 + i * 28, y + 25]], C.tealLt, 3, 0.5); }
    } else if (kind === 'shelf') {
      for (let j = 0; j < 2; j++) { r(-58, -12 + j * 48, 116, 7, C.blueLt); for (let i = 0; i < 3; i++) { r(-49 + i * 35, -44 + j * 48, 27, 30); r(-41 + i * 35, -39 + j * 48, 10, 4, C.tealLt); } }
    } else if (kind === 'card') {
      r(-63, -39, 126, 80); r(-63, -22, 126, 14, C.ink); r(-46, 9, 23, 17, C.amber); r(-10, 18, 46, 5, C.blueLt);
    } else {
      r(-58, -25, 116, 74); r(-68, -37, 136, 13, C.tealDk);
      if (kind === 'bank') {
        ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, [[x - 70, y - 39], [x, y - 73], [x + 70, y - 39]]); ctx.closePath(); ctx.fill();
        for (let i = 0; i < 3; i++) r(-42 + i * 33, -19, 18, 59, C.blueLt);
      } else {
        for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) r(-44 + i * 25, -13 + j * 26, 14, 14, C.tealLt);
        if (kind === 'factory') { r(32, -67, 18, 35); for (let i = 0; i < 3; i++) H.dot(ctx, x + 41 + i * 15, y - 80 - i * 6 + Math.sin(t + i) * 2, 5 + i * 2, C.blueLt); }
      }
      r(-68, 49, 136, 10, C.tealDk);
    }
  };
  EX.econ2 = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{state:4});
  window.EXPLAIN.parts.decorate(H,'title',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'heading',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'note',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'footer',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'lines',()=>['lines','label'],true);
  window.EXPLAIN.parts.decorate(H,'wrap',()=>['wrap','label'],true);
  window.EXPLAIN.parts.decorate(H,'call',()=>['call','label'],true);
  window.EXPLAIN.parts.decorate(H,'callout',()=>['callout','label'],true);
  window.EXPLAIN.parts.decorate(H,'axes',()=>['axes','axis'],true);
  window.EXPLAIN.parts.decorate(H,'axis',()=>['axis','axis'],true);
  window.EXPLAIN.parts.decorate(H,'box',()=>['box','card'],true);
  window.EXPLAIN.parts.decorate(H,'panel',()=>['panel','card'],true);
  window.EXPLAIN.parts.decorate(H,'rect',()=>['rect','region'],true);
  window.EXPLAIN.parts.decorate(H,'round',()=>['round','region'],true);
  window.EXPLAIN.parts.decorate(H,'circle',()=>['circle','mark'],true);
  window.EXPLAIN.parts.decorate(H,'dot',()=>['dot','mark'],true);
  window.EXPLAIN.parts.decorate(H,'ellipse',()=>['ellipse','region'],true);
  window.EXPLAIN.parts.decorate(H,'line',()=>['line','edge'],true);
  window.EXPLAIN.parts.decorate(H,'path',()=>['path','edge'],true);
  window.EXPLAIN.parts.decorate(H,'flow',()=>['flow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'arrow',()=>['arrow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'icon',()=>['icon','region'],true);
  window.EXPLAIN.parts.decorate(H,'person',()=>['person','region'],true);
  window.EXPLAIN.parts.decorate(H,'paper',()=>['paper','region'],true);
  window.EXPLAIN.parts.decorate(H,'radio',()=>['radio','region'],true);
  window.EXPLAIN.parts.decorate(H,'packet',()=>['packet','mark'],true);
  window.EXPLAIN.parts.decorate(H,'key',()=>['key','region'],true);
  window.EXPLAIN.parts.decorate(H,'cross',()=>['cross','mark'],true);
  window.EXPLAIN.parts.decorate(H,'energy',()=>['energy','mark'],true);

  // Text is diagram content. Annotations retain the existing labels switch.
  H.nameCall=(ctx,S,o)=>{
    if(S.labels!==false)return H.call(ctx,S,o);
    return H.text(ctx,o.text,o.lx,o.ly,S,{color:o.color||C.amber,align:o.side==='left'?'right':'left'});
  };
  H.annotation=(...args)=>{if(args[4].labels!==false)return H.text(...args);};
})();
