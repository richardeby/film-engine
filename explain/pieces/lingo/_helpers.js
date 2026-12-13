/* Lingo pack helpers; load after FLAT and film.js, before the lingo pieces.
   All pieces: draw(ctx, V, {p=1,t=0,alpha=1,labels=true,highlight}).
   V defaults to {ox:0,oy:0,s:1}; local canvas is 1280 x 720. No ground drawn.
   highlight is an ID, array of IDs, or {id: strength}. No persistent animation state. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, C = F.C;
  const H = {};
  H.pathPart={id:'path',kind:'edge',mode:'leaf'};

  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: descendant selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));


  // not in EXPLAIN.kit: back-rise/out-alpha split.
  H.item = (ctx, o, i, n, x, y, draw) => {
    const q = R.progress(F.stagger(o.p, i, n, 0.48)); if (q <= 0) return;
    const e = F.ease.back(q, 1.1);
    ctx.save();
    try {
      ctx.globalAlpha *= F.ease.out(q);
      ctx.translate(x, y + 10 * (1 - e));
      ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e); draw(q);
    } finally { ctx.restore(); }
  };
  // not in EXPLAIN.kit: in-scope progress and legacy text layout.
  H.text = (ctx, text, x, y, p, opts = {}) => K.text(ctx,{text:String(text),x,y,p,...opts});
  // not in EXPLAIN.kit: authored title/footer layout.
  H.heading = (ctx, o, title, sub) => {
    if (!o.labels) return;
    H.text(ctx, title, 56, 65, o.p, { size: 48 });
    if (sub) H.text(ctx, sub, 56, 116, F.seg(o.p, 0.08, 1), { color: C.textDim, weight: 400 });
  };
  // not in EXPLAIN.kit: authored footer timing.
  H.note = (ctx, o, text, y = 680) => {
    if (o.labels) H.text(ctx, text, 56, y, F.seg(o.p, 0.2, 1), { color: C.textDim, weight: 400 });
  };
  // not in EXPLAIN.kit: legacy paths, ownership and transforms.
  H.box = (ctx, x, y, w, h, color = C.teal, high = 0) => {
    ctx.fillStyle = F.mix(C.navy, color, 0.28); ctx.beginPath(); F.rrect(ctx, x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = F.mix(color, C.coral, high); ctx.lineWidth = 2 + high;
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, 20); ctx.stroke();
    // Fine structural edge; highlights use the kit's one accent, coral.
    ctx.strokeStyle = F.rgba(C.blueLt, 0.23); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + 24, y + 7); ctx.lineTo(x + w - 24, y + 7); ctx.stroke();
  };

  // not in EXPLAIN.kit: legacy ink order/radius guards.
  H.dot = (ctx, x, y, r, color = C.amber) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  
  // A diagram name uses the callout's text position and reveal timing, without its decoration.

  // Approved playback is opt-in per page: a complete plate and one causal cue.
  // Build pages read p; the practice loop reads t. Never convert one to the other.
  // not in EXPLAIN.kit: pack playback clock.
  H.mechanism = (options, control = 'build', enabled = true) => {
    if (!enabled) return options;
    const o = options || {};
    const clock = control === 'time' ? (Number.isFinite(o.phase) ? K.number(o.phase,{fallback:1,min:0,max:1}) * 16 : K.number(o.t)) : K.number(o.p,{fallback:1,min:0,max:1}) * 16;
    // Freeze decorative callout breathing at the authored final pose.
    return Object.assign({}, o, { p: 1, t: 16, clock: F.clamp(clock, 0, 16) });
  };
  // Authored 180ms entrance/exit and dot-to-pill timing, sampled by the
  // shared mover. Geometry painting, route sampling and echoes belong to it.
  // not in EXPLAIN.kit: pill morph timing.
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
  // not in EXPLAIN.kit: receipt timing.
  H.effect = (time,at) => Number.isFinite(time)?F.smooth(F.seg(time,at,at+.65)):1;
  // not in EXPLAIN.kit: receipt palette.
  H.resultColor = (time,at,color=C.text) => {
    const u=H.effect(time,at);return u===1?color:F.mixHex(C.textDim,color,u);
  };
  // A received result grows a quiet underline during its pause and withdraws
  // before the next delivery. Only one transfer or result changes at a time.
  // not yet in EXPLAIN.motion: result underline grows and withdraws during its pause.
  // not in EXPLAIN.kit: growing receipt underline.
  H.receipt = (ctx,time,at,x,y,w) => {
    if(!Number.isFinite(time))return;
    const u=F.smooth(F.seg(time,at,at+.3))*(1-F.smooth(F.seg(time,at+.4,at+.7)));
    if(u<=0)return;
    ctx.save();ctx.strokeStyle=C.amber;ctx.lineWidth=3;ctx.beginPath();
    ctx.moveTo(x,y);ctx.lineTo(x+w*u,y);ctx.stroke();ctx.restore();
  };
  
  EX.lingo = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  R.decorate(H, 'text', a=>['label','label',String(a[1])],false,{p:4});
  R.decorate(H,'heading',()=>['title','title'],true);
  R.decorate(H,'note',()=>['note','label'],true);
  R.decorate(H,'box',()=>['box','card'],true);
  R.decorate(H,'dot',()=>['dot','mark'],true);
})();
