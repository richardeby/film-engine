/* History pack shared helpers. Load after FLAT and film.js, before this pack.
   EXPLAIN.histkit: historical years are signed integers (-1 = 1 BCE, +1 = 1 CE).
   Year 0 is invalid. year() maps them onto a continuous axis with no year zero.
   All draw calls use V={ox,oy,s}; omitted V means the 1280x720 design frame.
   Common options: p=1 build, t=0 seconds, alpha=1, labels=true,
   highlight: id | [ids] | {id: amount}. Callers own custom data and layout.
   Helpers never change supplied data. Invalid records are skipped by pieces. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback = 0) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.list = (v, fallback = []) => Array.isArray(v) ? v.filter(x => x && typeof x === 'object') : fallback;
  H.validYear = y => Number.isInteger(y) && y !== 0;
  H.year = y => H.validYear(y) ? (y < 0 ? y + 1 : y) : null;
  H.date = (y, approx = false) => H.validYear(y) ? (approx ? 'c. ' : '') + Math.abs(y) + (y < 0 ? ' BCE' : ' CE') : 'date unspecified';
  H.range = (a, b, approx = false) => {
    if (!H.validYear(a) || !H.validYear(b)) return 'date unspecified';
    const prefix = approx ? 'c. ' : '';
    return prefix + (Math.sign(a) === Math.sign(b) ? Math.abs(a) + '–' + Math.abs(b) + (a < 0 ? ' BCE' : ' CE') : H.date(a) + '–' + H.date(b));
  };
  H.domain = (d, fallback) => Array.isArray(d) && d.length === 2 && d.every(H.validYear) && H.year(d[1]) > H.year(d[0]) ? d : fallback;
  H.yearX = (y, d, x, w) => x + (H.year(y) - H.year(d[0])) / (H.year(d[1]) - H.year(d[0])) * w;
  H.state = o => ({ p: H.unit(o.p), t: H.num(o.t), labels: o.labels !== false });
  H.hot = (o, id) => typeof o.highlight === 'string' ? +(o.highlight === id) : Array.isArray(o.highlight) ? +o.highlight.includes(id) : o.highlight && typeof o.highlight === 'object' ? H.unit(o.highlight[id], 0) : 0;
  H.begin = (ctx, V, o) => {
    const p = H.unit(o.p), a = H.unit(o.alpha);
    if (!window.EXPLAIN.parts.build(p) || !a) return false;
    V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return true;
  };
  H.stage = (p, i, n) => window.EXPLAIN.parts.progress(F.stagger(p, i, n, 0.48));
  // Overshoot changes a mark's entrance, never a chart's measured coordinates.
  H.part = (ctx, x, y, p, draw) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y);
    const s = 0.88 + 0.12 * F.ease.back(p, 1.2); ctx.scale(s, s);
    draw(); ctx.restore();
  };
  H.text = (ctx, text, x, y, p, opts = {}) => F.label(ctx, String(text), x, y, p, Object.assign({ size: 36, shadow: false }, opts));
  H.lines = (ctx, lines, x, y, p, opts = {}) => {
    (Array.isArray(lines) ? lines : [lines]).forEach((line, i) => H.text(ctx, line, x, y + i * (opts.leading || 42), p, opts));
  };
  H.title = (ctx, title, sub, p) => { H.text(ctx, title, 56, 66, p, { size: 46 }); if (sub) H.text(ctx, sub, 56, 117, p, { color: C.textDim }); };
  H.box = (ctx, x, y, w, h, color, r = 16) => {
    if (!(w > 0 && h > 0)) return;
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, p = 1, dash = []) => {
    if (pts.length < 2 || p <= 0) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.clamp(p))); ctx.stroke(); ctx.restore();
  };
  H.dot = (ctx, x, y, r, color) => { if (r <= 0) return; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill(); };
  H.polygon = (ctx, pts, color) => { if (pts.length < 3) return; ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill(); };
  H.points = pts => Array.isArray(pts) ? pts.filter(p => Array.isArray(p) && p.length >= 2 && Number.isFinite(p[0]) && Number.isFinite(p[1])) : [];
  H.callout = (ctx, o, p, t) => F.callout(ctx, Object.assign({ p, t, size: 36, subSize: 36 }, o));
  H.empty = (ctx, p, labels) => { if (labels) H.text(ctx, 'No valid records to display', 640, 370, p, { align: 'center' }); };
  H.axis = (ctx, d, ticks, x, y, w, p, labels) => {
    H.line(ctx, [[x, y], [x + w, y]], F.rgba(C.blueLt, 0.6), 2, F.ease.out(p));
    for (const tick of ticks.filter(H.validYear)) {
      if (H.year(tick) < H.year(d[0]) || H.year(tick) > H.year(d[1])) continue;
      const xx = H.yearX(tick, d, x, w);
      H.line(ctx, [[xx, y - 6], [xx, y + 6]], C.blueLt, 2, p);
      H.text(ctx, H.date(tick), xx, y - 20, p, { align: 'center', color: C.textDim });
    }
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2,['draw','chart']); EX[name] = api; EX.pieces[name] = api; };
  EX.histkit = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.hot; H.hot=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{p:4});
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
window.EXPLAIN.parts.decorate(H,'polygon',()=>['polygon','region'],true);
window.EXPLAIN.parts.decorate(H,'empty',()=>['empty','label'],true,{p:1});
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
  H.nameCallout = (ctx, S, o, p, t) => {
    if (S.labels) return H.callout(ctx, o, p, t);
    plainName(ctx, o.text, o.lx, o.ly, p, o.side);
  };
})();
