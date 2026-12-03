/* Government pack helpers. Load after FLAT/film and before gov pieces.
   EXPLAIN.govKit: 1280x720 local units; draw through V={ox,oy,s} (identity by
   default). All teaching text is >=36 px at s=1. No backgrounds or clocks.
   Colours, easing, callouts, arrows and glows come from FLAT unchanged. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const K = {};
  K.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  K.state = (o = {}) => ({ p: F.clamp(K.num(o.p, 1)), t: K.num(o.t, 0), labels: o.labels !== false,
    highlight: o.highlight || null });
  K.part = (s, i, n = 8) => window.EXPLAIN.parts.progress(F.stagger(s.p, i, n, 0.5));
  K.hot = (s, id) => s.highlight === id || (Array.isArray(s.highlight) && s.highlight.includes(id));
  K.begin = (ctx, V, o) => {
    const s = K.state(o), v = V || { ox: 0, oy: 0, s: 1 };
    ctx.save(); ctx.translate(K.num(v.ox, 0), K.num(v.oy, 0));
    const z = Math.max(0.001, K.num(v.s, 1)); ctx.scale(z, z);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; return s;
  };
  K.end = (ctx) => ctx.restore();
  K.register = (name, api) => { EX.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };
  K.box = (ctx, x, y, w, h, p, col = C.blue, hot = false) => {
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    const e = F.ease.back(p, 1.1); ctx.translate(x + w / 2, y + h / 2);
    ctx.scale(0.95 + 0.05 * e, 0.95 + 0.05 * e);
    ctx.fillStyle = F.rgba(col, 0.16); ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 22); ctx.fill();
    ctx.strokeStyle = F.rgba(hot ? C.coral : col, hot ? 1 : 0.55); ctx.lineWidth = hot ? 4 : 2;
    ctx.stroke(); ctx.restore();
  };
  K.text = (ctx, text, x, y, p, o = {}) => {
    F.label(ctx, String(text), x, y, p, Object.assign({ size: 36, color: C.text, shadow: false }, o));
  };
  K.lines = (ctx, lines, x, y, p, o = {}) => {
    (Array.isArray(lines) ? lines : [lines]).forEach((line, i) => K.text(ctx, line, x, y + i * (o.leading || 42), p, o));
  };
  K.title = (ctx, s, title, sub) => {
    if (!s.labels) return;
    K.text(ctx, title, 48, 62, K.part(s, 0), { size: 44 });
    if (sub) K.text(ctx, sub, 48, 112, K.part(s, 1), { color: C.textDim });
  };
  K.call = (ctx, s, x, y, lx, ly, text, sub, p = s.p, side = 'right', color = C.amber) => {
    if (!s.labels) return;
    F.callout(ctx, { x, y, lx, ly, text, sub, p, side, color, t: s.t, size: 36, subSize: 36 });
  };
  K.cellCall = (ctx, s, x, y, lx, ly, text, sub, p = s.p, side = 'right', color = C.amber) => {
    if (s.labels) return K.call(ctx, s, x, y, lx, ly, text, sub, p, side, color);
    K.text(ctx, text, lx, ly, p, {color});
    if (sub) K.text(ctx, sub, lx, ly + 42, p, {color:C.textDim});
  };
  K.edge = (ctx, pts, p, t, hot = false, phase = 0) => {
    if (p <= 0) return;
    F.arrow(ctx, pts, F.ease.out(p), { color: hot ? C.coral : C.amber, width: 3.5, smooth: false, head: 10 });
    // A decorative pulse denotes the labelled relationship, never a vote or a duration.
    if (p >= 1) F.spark(ctx, F.poly(pts), F.mod(t * 0.18 + phase, 1.4), 0.10, hot ? C.coral : C.amber, 2, 0.6);
  };
  K.line = (ctx, pts, color = C.blueLt, width = 3, alpha = 1) => {
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  K.dot = (ctx, x, y, r, color) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill(); };
  K.rect = (ctx, x, y, w, h, r, color) => { ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill(); };
  // Original symbolic icons, not flags, religious emblems or portraits.
  K.icon = (ctx, kind, x, y, size, p, t, hot = false) => {
    if (p <= 0) return;
    ctx.save(); ctx.translate(x, y + (1 - F.ease.back(p)) * 12);
    const z = size / 100 * (0.92 + 0.08 * F.ease.back(p)); ctx.scale(z, z);
    ctx.globalAlpha *= F.ease.out(p);
    const col = hot ? C.coral : C.teal, light = hot ? C.amberCore : C.tealLt;
    const line = (pts, c = light, w = 5) => K.line(ctx, pts, c, w);
    const person = (px, py, r = 11) => { K.dot(ctx, px, py - 12, r, light); K.rect(ctx, px - r * 1.2, py + 2, r * 2.4, r * 2.4, r, col); };
    if (kind === 'people' || kind === 'elite') {
      (kind === 'people' ? [-32, 0, 32] : [-24, 24]).forEach((a) => person(a, 0));
      if (kind === 'people') { person(-16, -30, 8); person(16, -30, 8); }
    } else if (kind === 'crown' || kind === 'boundedCrown') {
      ctx.fillStyle = col; ctx.beginPath(); F.line(ctx, [[-40,-20],[-22,1],[0,-35],[22,1],[40,-20],[32,28],[-32,28]]); ctx.closePath(); ctx.fill();
      K.rect(ctx, -36, 30, 72, 10, 5, light); [-36,0,36].forEach((a, i) => K.dot(ctx,a,i === 1 ? -35 : -20,5,C.amber));
      if (kind === 'boundedCrown') { ctx.strokeStyle = C.blueLt; ctx.lineWidth = 4; ctx.beginPath(); F.rrect(ctx,-48,-47,96,94,14); ctx.stroke(); }
    } else if (kind === 'ballot') {
      K.rect(ctx,-40,-4,80,46,10,col); K.line(ctx,[[-23,6],[23,6]],C.ink,6);
      ctx.save(); ctx.rotate(-0.15 + F.breathe(t, 5, 0.025)); K.rect(ctx,-22,-43,44,44,7,light);
      line([[-12,-24],[-3,-15],[13,-32]],C.tealDk,5); ctx.restore();
    } else if (kind === 'book' || kind === 'charter') {
      K.rect(ctx,-37,-43,74,86,10,col); K.rect(ctx,-30,-37,60,74,6,light);
      [-21,-5,11,27].forEach((v, i) => line([[-19,v],[i === 3 ? 5 : 20,v]],C.tealDk,4));
      if (kind === 'book') K.dot(ctx, 0, -48, 8, C.amber);
    } else if (kind === 'leader' || kind === 'total') {
      person(0,-12,16);
      const angles = kind === 'total' ? [0,1,2,3,4,5] : [0,2,4];
      angles.forEach((a) => { const q = [Math.cos(a * Math.PI / 3)*44, Math.sin(a * Math.PI / 3)*44]; line([[0,8],q],C.blueLt,2); K.dot(ctx,q[0],q[1],7,col); });
    } else if (kind === 'scales') {
      line([[0,-40],[0,37]],col,8); line([[-35,39],[35,39]],light,7); line([[-36,-20],[36,-20]],light,5);
      [-29,29].forEach((a) => { line([[a,-20],[a,-1]],light,3); ctx.fillStyle=col; ctx.beginPath(); F.line(ctx,[[a-18,0],[a+18,0],[a+10,14],[a-10,14]]); ctx.closePath();ctx.fill(); });
      K.dot(ctx,0,-38,7,C.amber);
    } else if (kind === 'shield') {
      ctx.fillStyle=col;ctx.beginPath(); F.line(ctx,[[-36,-33],[0,-45],[36,-33],[32,14],[0,43],[-32,14]]);ctx.closePath();ctx.fill();
      line([[-17,-2],[-3,12],[20,-16]],light,7);
    } else { // legislature / government building
      ctx.fillStyle=col;ctx.beginPath(); F.line(ctx,[[-43,-23],[0,-47],[43,-23]]);ctx.closePath();ctx.fill();
      [-26,0,26].forEach((a) => K.rect(ctx,a-7,-17,14,49,5,light));
      K.rect(ctx,-44,33,88,11,5,col); K.dot(ctx,0,-30,4,C.amber);
    }
    ctx.restore();
  };
  K.node = (ctx, s, id, x, y, title, icon, p, sub) => {
    K.box(ctx,x-155,y-75,310,156,p,C.blue,K.hot(s,id));
    K.icon(ctx,icon,x,y-23,68,p,s.t,K.hot(s,id));
    { K.text(ctx,title,x,y+49,p,{align:'center'}); if(s.labels && sub) K.text(ctx,sub,x,y+104,p,{align:'center',color:C.textDim}); }
  };
  EX.govKit = K;

  // Semantic helper hooks: dormant on the ordinary draw path.

  EX.parts.decorate(K, 'text', a => ['row', 'row', a[1]], false, {p:4});
  const hot = K.hot; K.hot = (s, id) => EX.parts.hot(id, hot(s, id));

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
  K.nameCall = (ctx, s, x, y, lx, ly, text, sub, p = s.p, side = 'right', color = C.amber) => {
    if (s.labels) return K.call(ctx, s, x, y, lx, ly, text, sub, p, side, color);
    plainName(ctx, text, lx, ly, p, side);
  };
})();
