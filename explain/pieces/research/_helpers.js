/* Research pack shared helpers. Load after FLAT/film and before research pieces.
   All pieces: EXPLAIN.<name>.draw(ctx, V, o), V={ox:0,oy:0,s:1} by default.
   Local design space 1280x720; o={p:1,t:0,labels:true,highlight:null,alpha:1}.
   highlight: a string key, array of keys, or {key:0..1}. No wall clock or caches.
   Geometry is schematic; chart coordinates never wobble. See ASSETS-RESEARCH.md.
   Helpers are private to this pack at EXPLAIN.research; they do not change FLAT. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = {}, K=EX.kit;
  // Reused semantic descriptors; scopes are owned by EXPLAIN.kit.
  H.scope1={id:"title",kind:'title',mode:'leaf'};
  H.scope3={id:"detail",kind:'mark',mode:'leaf'};
  H.scope7={id:"label-text",kind:'label',mode:'leaf'};
  H.scope8={id:"dot",kind:'mark',mode:'leaf'};
  H.scope9={id:"line",kind:'edge',mode:'leaf'};
  H.scope14={id:"label-note",kind:'label',mode:'leaf'};
  H.scope16={id:"axis",kind:'axis',mode:'leaf'};
  H.scope17={id:"box",kind:'card',mode:'leaf'};
  // not in EXPLAIN.kit: the external card dependency closure retains original guards, text, easing and artwork.
  H.num = (v, d) => typeof v === 'number' && Number.isFinite(v) ? v : d;
  H.str = (v, d) => typeof v === 'string' && v.length ? v : d;
  H.arr = (v, d) => Array.isArray(v) ? v : d;
  // not in EXPLAIN.kit: statistical models and deterministic sampling.
  H.values = v => Array.isArray(v) ? v.filter(x => typeof x === 'number' && Number.isFinite(x)).slice(0, 10000) : [];
  H.stats = function (v) {
    const a = H.values(v).sort((x, y) => x - y), n = a.length;
    if (!n) return { n: 0, mean: null, median: null, sd: null };
    const mean = a.reduce((s, x) => s + x, 0) / n;
    return { n, mean, median: n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2,
      sd: n > 1 ? Math.sqrt(a.reduce((s, x) => s + (x - mean) ** 2, 0) / (n - 1)) : null };
  };
  H.normal = function (R) { return Math.sqrt(-2 * Math.log(Math.max(1e-12, R()))) * Math.cos(F.TAU * R()); };
  H.pdf = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  // Abramowitz-Stegun 7.1.26 erf approximation; two-sided normal tail, absolute error < 1.5e-7.
  H.normalP = function (z) {
    const x = Math.abs(z) / Math.SQRT2, t = 1 / (1 + 0.3275911 * x);
    return F.clamp(((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x));
  };
  H.pearson = function (data) {
    if (data.length < 2) return null;
    const mx = data.reduce((s, q) => s + q[0], 0) / data.length, my = data.reduce((s, q) => s + q[1], 0) / data.length;
    let xx = 0, yy = 0, xy = 0;
    data.forEach(q => { xx += (q[0] - mx) ** 2; yy += (q[1] - my) ** 2; xy += (q[0] - mx) * (q[1] - my); });
    return xx > 0 && yy > 0 ? F.clamp(xy / Math.sqrt(xx * yy), -1, 1) : null;
  };
  H.sample = function (N, n, seed) {
    const a = Array.from({ length: N }, (_, i) => i), R = F.rng(seed);
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, n);
  };
  H.on = (S, key) => typeof S.highlight === 'string' ? +(S.highlight === String(key)) :
    Array.isArray(S.highlight) ? +S.highlight.includes(key) : S.highlight && typeof S.highlight === 'object' ? F.clamp(H.num(S.highlight[key], 0)) : 0;
  H.q = (S, i = 0, n = 1) => window.EXPLAIN.parts.progress(F.stagger(S.p, i, n, 0.48));
  H.text = function (ctx, S, text, x, y, o = {}) {
    if (!S.labels) return;
    const lines = String(text).split('\n'), size = Math.max(36, H.num(o.size, 36));
    lines.forEach((line, i) => EX.parts.part(ctx, 'line-' + i, 'row', () => F.label(ctx, line, x, y + i * (o.leading || 43), o.p === undefined ? S.p : o.p,
      { size, weight: o.weight || 600, align: o.align || 'left', color: o.color || C.text, shadow: false }), line));
  };
  H.content = (ctx, S, ...args) => H.text(ctx, S.labels ? S : Object.assign({}, S, { labels: true }), ...args);
  // not in EXPLAIN.kit: paired headings and notes retain the externally shared row/text policy.
  H.heading = (ctx, S, title, sub) => { H.text(ctx, S, H.str(S.title, title), 52, 61, { size: 44 }); if (sub) H.text(ctx, S, sub, 52, 111, { color: C.textDim }); };
  H.note = (ctx, S, text) => H.text(ctx, S, text, 52, 647, { color: C.textDim, leading: 42 });
  // not in EXPLAIN.kit: legacy cap/style/dash order is part of the raw command fingerprint.
  H.line = function (ctx, pts, color = C.blueLt, width = 3, dash = []) {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = 'round'; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.dot = function (ctx, x, y, r, color, hollow = false) {
    if (!(r > 0)) return; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU);
    if (hollow) { ctx.strokeStyle = color; ctx.lineWidth = 2.5; ctx.stroke(); } else { ctx.fillStyle = color; ctx.fill(); } ctx.restore();
  };
  H.box = function (ctx, x, y, w, h, color = C.indigo, stroke) {
    ctx.save(); ctx.beginPath(); F.rrect(ctx, x, y, w, h, 20); ctx.fillStyle = color; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore();
  };
  H.item = function (ctx, S, i, n, x, y, fn) {
    const q = H.q(S, i, n); if (q <= 0) return;
    const e = F.ease.back(q, 1.1); ctx.save();
    // Very slight breathing of emphasis only; numerical coordinates stay fixed.
    ctx.globalAlpha *= F.ease.out(q) * (0.985 + 0.015 * Math.sin(S.t * 1.6 + i * 0.7));
    ctx.translate(x, y + 12 * (1 - e)); ctx.scale(0.94 + 0.06 * e, 0.94 + 0.06 * e); ctx.translate(-x, -y);
    fn(q); ctx.restore();
  };
  // not in EXPLAIN.kit: kept exactly as before because scenes/_assets-motion.js and scenes/_motion-reel.js call it; dependencies below/above stay exact too.
  H.card = function (ctx, S, key, x, y, w, h, label, i = 0, n = 1, color = C.tealDk) {
    H.item(ctx, S, i, n, x + w / 2, y + h / 2, q => {
      const hi = EX.parts.hot(key, H.on(S, key)), ink=F.mixHex(color, C.blue, 0.2 * hi);
      if(Number.isFinite(S.mechanismFill)&&S.mechanismFill<1){
        H.box(ctx,x,y,w,h,F.mixHex(C.ink,ink,.35),hi?C.coral:undefined);
        if(S.mechanismFill>0){ctx.save();ctx.beginPath();ctx.rect(x,y,w*S.mechanismFill,h);ctx.clip();
          H.box(ctx,x,y,w,h,ink,hi?C.coral:undefined);ctx.restore();}
      }else H.box(ctx, x, y, w, h, ink, hi ? C.coral : undefined);
      // Three small inset marks are decorative, not quantities or evidence scores.
      for (let k = 0; k < 3; k++) H.dot(ctx, x + 17 + k * 10, y + 15, 2.4, C.blueLt);
      const rows = String(label).split('\n').length;
      H.content(ctx, S, label, x + w / 2, y + h / 2 - (rows - 1) * 21.5 + 13, { align: 'center', p: q });
    });
  };
  // not in EXPLAIN.kit: authored moving emphasis glow, people, intervals and chart axes.
  H.arrow = function (ctx, S, key, pts, i = 0, n = 1, dash) {
    const p = F.ease.out(H.q(S, i, n)), hi = EX.parts.hot(key, H.on(S, key)), col = hi ? C.coral : C.blueLt;
    F.arrow(ctx, pts, p, { color: col, width: 3.5, head: 10, dash, smooth: false });
    if (hi && p > 0.99) { const path = F.poly(pts), a = F.at(path, F.mod(S.t * 0.25, 1)); F.glow(ctx, a[0], a[1], 16, C.amber, 0.25); H.dot(ctx, a[0], a[1], 4, C.amber); }
  };
  H.call = function (ctx, S, key, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) {
    if (!S.labels) return;
    F.callout(ctx, { x, y, lx, ly, text, sub, side, p: H.q(S, i, n), t: S.t, size: 36, subSize: 36, color: H.on(S, key) ? C.coral : C.amber });
  };
  H.people = function (ctx, S, x, y, count, cols, color, selected = [], size = 1) {
    for (let i = 0; i < count; i++) H.item(ctx, S, i, count, x + (i % cols) * 39 * size, y + Math.floor(i / cols) * 62 * size, () => {
      const px = x + (i % cols) * 39 * size, py = y + Math.floor(i / cols) * 62 * size, col = selected.includes(i) ? C.coral : color;
      H.dot(ctx, px, py, 8 * size, col); H.box(ctx, px - 10 * size, py + 12 * size, 20 * size, 27 * size, col);
    });
  };
  H.interval = function (ctx, x0, x1, y, color, point, cap = 6, radius = 5) {
    H.line(ctx, [[x0, y], [x1, y]], color, 4);
    H.line(ctx, [[x0, y - cap], [x0, y + cap]], color, 3); H.line(ctx, [[x1, y - cap], [x1, y + cap]], color, 3);
    if (Number.isFinite(point)) H.dot(ctx, point, y, radius, color);
  };
  H.axis = function (ctx, S, b, ticks, label) {
    H.line(ctx, [[b.x, b.y], [b.x + b.w, b.y]], C.blueLt, 2);
    ticks.forEach(q => { const x = b.x + q[0] * b.w; H.line(ctx, [[x, b.y - 5], [x, b.y + 6]], C.blueLt, 2); H.content(ctx, S, q[1], x, b.y + 44, { align: 'center' }); });
    if (label) H.content(ctx, S, label, b.x + b.w / 2, b.y + 88, { align: 'center', color: C.textDim });
  };
  // not in EXPLAIN.kit: mechanism clock/root opacity.
  H.draw=(ctx,V,o,body,name)=>{
    const S=K.state(o,{labels:'boolean'});if(name)H.mechanismState(name,S);
    const p=EX.parts.build(S.p);
    return K.view(ctx,{view:V,alpha:S.alpha*F.ease.out(p),skip:!S.alpha||!p},()=>body(S));
  };
  // Opt-in approved playback. Existing build progress drives a 16-second
  // mechanism; all static artwork stays fully present from the first frame.
  // not in EXPLAIN.kit: opt-in mechanism clock and frozen callout rings.
  H.mechanismPieces = new Set();
  H.enableMechanism = name => H.mechanismPieces.add(name);
  H.mechanismState = (name, S) => {
    // Freeze decorative callout rings at their original final-frame radius.
    if(H.mechanismPieces.has(name))Object.assign(S,{clock:S.p*16,p:1,t:16});
    return S;
  };
  EX.research = H;

  // Semantic helper hooks: dormant on the ordinary draw path.

  EX.parts.decorate(H, 'text', a => ['row', 'row', a[2]], false, {state:1});
  EX.parts.decorate(H, 'item', a => ['item-' + a[2], 'mark'], true);
  const on = H.on; H.on = (s, id) => EX.parts.hot(id, on(s, id));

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
  // not in EXPLAIN.kit: bare names have their own leaf and callout timing.
  H.nameCall = (ctx, S, key, x, y, lx, ly, text, sub, side = 'right', i = 0, n = 1) => {
    if (S.labels) return H.call(ctx, S, key, x, y, lx, ly, text, sub, side, i, n);
    plainName(ctx, text, lx, ly, H.q(S, i, n), side);
  };
})();
