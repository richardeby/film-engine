/* Lingo pack helpers; load after FLAT and film.js, before the lingo pieces.
   All pieces: draw(ctx, V, {p=1,t=0,alpha=1,labels=true,highlight}).
   V defaults to {ox:0,oy:0,s:1}; local canvas is 1280 x 720. No ground drawn.
   highlight is an ID, array of IDs, or {id: strength}. No persistent animation state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.unit = (v, fallback = 1) => F.clamp(H.num(v, fallback));
  H.pick = (lib, key, fallback) => Object.prototype.hasOwnProperty.call(lib, key) ? lib[key] : lib[fallback];
  H.highlight = (o, id) => typeof o.highlight === 'string' ? +(o.highlight === id)
    : Array.isArray(o.highlight) ? +o.highlight.includes(id)
      : o.highlight && typeof o.highlight === 'object' ? H.unit(o.highlight[id], 0) : 0;
  H.scope = (ctx, V, options, draw) => {
    const o = options || {}, p = window.EXPLAIN.parts.build(H.unit(o.p)), alpha = H.unit(o.alpha), t = H.num(o.t, 0);
    if (p <= 0 || alpha <= 0) return;
    V = V || { ox: 0, oy: 0, s: 1 };
    const s = H.num(V.s, 1); if (s <= 0) return;
    ctx.save();
    try {
      ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0)); ctx.scale(s, s);
      ctx.globalAlpha *= alpha * F.ease.out(p); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      draw(Object.assign({}, o, { p, t, labels: Array.isArray(o.labels) ? o.labels : o.labels !== false }));
    } finally { ctx.restore(); }
  };
  H.item = (ctx, o, i, n, x, y, draw) => {
    const q = window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.48)); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save();
    try {
      ctx.globalAlpha *= F.ease.out(q);
      ctx.translate(x, y + 10 * (1 - e));
      ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e); draw(q);
    } finally { ctx.restore(); }
  };
  H.text = (ctx, text, x, y, p, opts = {}) => F.label(ctx, String(text), x, y, p,
    Object.assign({ size: 36, color: C.text, shadow: false }, opts));
  H.heading = (ctx, o, title, sub) => {
    if (!o.labels) return;
    H.text(ctx, title, 56, 65, o.p, { size: 48 });
    if (sub) H.text(ctx, sub, 56, 116, F.seg(o.p, 0.08, 1), { color: C.textDim, weight: 400 });
  };
  H.note = (ctx, o, text, y = 680) => {
    if (o.labels) H.text(ctx, text, 56, y, F.seg(o.p, 0.2, 1), { color: C.textDim, weight: 400 });
  };
  H.box = (ctx, x, y, w, h, color = C.teal, high = 0) => {
    ctx.fillStyle = F.mix(C.navy, color, 0.28); ctx.beginPath(); F.rrect(ctx, x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = F.mix(color, C.coral, high); ctx.lineWidth = 2 + high;
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, 20); ctx.stroke();
    // Fine structural edge; highlights use the kit's one accent, coral.
    ctx.strokeStyle = F.rgba(C.blueLt, 0.23); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + 24, y + 7); ctx.lineTo(x + w - 24, y + 7); ctx.stroke();
  };
  H.path = (ctx, pts, p, color = C.tealLt, width = 3, dash) => {
    if (p <= 0 || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))); ctx.stroke(); ctx.restore();
  };
  H.dot = (ctx, x, y, r, color = C.amber) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.callout = (ctx, o, text, x, y, lx, ly, extra = {}) => {
    if (o.labels) F.callout(ctx, Object.assign({ text, x, y, lx, ly, size: 36, subSize: 36,
      side: 'right', color: C.tealLt, p: o.p, t: o.t }, extra));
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
  H.nameCall = (ctx, o, text, x, y, lx, ly, extra = {}) => {
    (o.labels === false ? H.plainName : F.callout)(ctx, Object.assign({ text, x, y, lx, ly, size: 36, subSize: 36,
      side: 'right', color: C.tealLt, p: o.p, t: o.t }, extra));
  };

  H.signal = (ctx, pts, o, phase = 0) => {
    if (o.p < 0.95 || pts.length < 2) return;
    F.spark(ctx, F.poly(pts), F.mod(o.t * 0.18 + phase, 1.3), 0.16, C.amber, 3, 0.75);
  };
  // Approved playback is opt-in per page: a complete plate and one causal cue.
  // Build pages read p; the practice loop reads t. Never convert one to the other.
  H.mechanism = (options, control = 'build', enabled = true) => {
    if (!enabled) return options;
    const o = options || {};
    const clock = control === 'time' ? (Number.isFinite(o.phase) ? H.unit(o.phase) * 16 : H.num(o.t, 0)) : H.unit(o.p) * 16;
    // Freeze decorative callout breathing at the authored final pose.
    return Object.assign({}, o, { p: 1, t: 16, clock: F.clamp(clock, 0, 16) });
  };
  // Authored 180ms entrance/exit and dot-to-pill timing, sampled by the
  // shared mover. Geometry painting, route sampling and echoes belong to it.
  H.deliverySample = (ctx, start, end, points, label) => {
    let textWidth = 0;
    if (label !== undefined) {
      ctx.save(); ctx.font = F.font(36);
      textWidth = ctx.measureText(String(label)).width; ctx.restore();
    }
    return time => {
      const enter = F.smooth(F.seg(time, start, start + .18));
      const leave = 1 - F.smooth(F.seg(time, end - .18, end));
      return { point: EX.motion.moverPoint(points, F.smooth(F.seg(time, start, end))),
        label, scale: label === undefined ? enter * leave : leave,
        ...(label === undefined ? {} : { width: 28 + (textWidth - 4) * enter, height: 28 + 18 * enter }) };
    };
  };
  H.effect = (time,at) => Number.isFinite(time)?F.smooth(F.seg(time,at,at+.65)):1;
  H.resultColor = (time,at,color=C.text) => {
    const u=H.effect(time,at);return u===1?color:F.mixHex(C.textDim,color,u);
  };
  // A received result grows a quiet underline during its pause and withdraws
  // before the next delivery. Only one transfer or result changes at a time.
  // not yet in EXPLAIN.motion: result underline grows and withdraws during its pause.
  H.receipt = (ctx,time,at,x,y,w) => {
    if(!Number.isFinite(time))return;
    const u=F.smooth(F.seg(time,at,at+.3))*(1-F.smooth(F.seg(time,at+.4,at+.7)));
    if(u<=0)return;
    ctx.save();ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(x,y);ctx.lineTo(x+w*u,y);ctx.stroke();ctx.restore();
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name,2,['draw','chart']); EX[name] = api; EX.pieces[name] = api; };
  EX.lingo = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.highlight; H.highlight=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{p:4});
  window.EXPLAIN.parts.decorate(H,'title',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'heading',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'note',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'footer',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'lines',()=>['lines','label'],true);
  window.EXPLAIN.parts.decorate(H,'wrap',()=>['wrap','label'],true);
  window.EXPLAIN.parts.decorate(H,'call',()=>['call','label'],true);
  window.EXPLAIN.parts.decorate(H,'callout',()=>['callout','label'],true);
  window.EXPLAIN.parts.decorate(H,'nameCall',()=>['callout','label'],true);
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
})();
