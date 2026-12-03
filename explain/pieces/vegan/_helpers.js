/* Vegan pack shared primitives; load after FLAT/film, before this pack's pieces.
   EXPLAIN.veganKit: reusable icons, panels, tokens, routes, and data-driven bars.
   All coordinates are local 1280x720 design pixels; begin(ctx,V,o,fn) maps them
   through V={ox,oy,s} (default identity). No canvas, DOM, images or font loads.
   Common o: p (build 0..1, default 1), t (seconds), alpha, labels (default true),
   highlight (id, array of ids, or {id:0..1}). Colours come only from FLAT.C.
   Food icons and nutrient tokens are symbols, never molecular structures.
   Data passed to bars: [{id,label,value,color?}]; values >=0, any common unit.
   bars(ctx,data,{x,y,w,row,max,unit,p,t,labels,highlight}) returns final endpoints.
   Animation is deterministic; no quantities are encoded by icon/particle counts. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const num = (v, d = 0) => typeof v === 'number' && Number.isFinite(v) ? v : d;
  const progress = (o = {}) => F.clamp(num(o.p, 1));
  const step = (o, i, n) => window.EXPLAIN.parts.progress(F.stagger(progress(o), i, n, 0.48));
  const visible = (o) => o.labels !== false;
  function highlight(o, id) {
    const h = o.highlight;
    return window.EXPLAIN.parts.hot(id, typeof h === 'string' ? +(h === id) : Array.isArray(h) ? +h.includes(id)
      : h && typeof h === 'object' ? F.clamp(num(h[id])) : 0);
  }
  function begin(ctx, V, o, draw) {
    o = o || {}; V = V || { ox: 0, oy: 0, s: 1 };
    if (window.EXPLAIN.parts.build(progress(o)) <= 0 || num(o.alpha, 1) <= 0) return;
    ctx.save();
    try {
      ctx.translate(num(V.ox), num(V.oy));
      const s = Math.max(0.001, num(V.s, 1)); ctx.scale(s, s);
      ctx.globalAlpha *= F.clamp(num(o.alpha, 1));
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      draw(o);
    } finally { ctx.restore(); }
  }
  function pop(ctx, x, y, p, draw) {p = window.EXPLAIN.parts.progress(p); 
    if (p <= 0) return;
    ctx.save();
    try {
      ctx.translate(x, y + (1 - F.ease.back(p, 1.15)) * 16);
      const s = 0.88 + 0.12 * F.ease.back(p, 1.15); ctx.scale(s, s);
      ctx.globalAlpha *= F.ease.out(p); draw();
    } finally { ctx.restore(); }
  }
  function rect(ctx, x, y, w, h, r, color) { return window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  }); }
  function ellipse(ctx, x, y, rx, ry, color, angle = 0) { return window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, angle, 0, F.TAU); ctx.fill();
  }); }
  function stroke(ctx, points, color, width = 3) { return window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => {
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath(); F.line(ctx, points); ctx.stroke();
  }); }
  function panel(ctx, x, y, w, h, p, light = 0) {p = window.EXPLAIN.parts.progress(p); 
    pop(ctx, x + w / 2, y + h / 2, p, () => {
      rect(ctx, -w / 2, -h / 2, w, h, 24, F.rgba(C.ink, 0.54));
      ctx.strokeStyle = F.mix(C.dusk, C.coral, light, 0.9); ctx.lineWidth = 2 + light;
      ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 24); ctx.stroke();
      rect(ctx, -w / 2 + 20, -h / 2 + 18, 5, h - 36, 2, F.mixHex(C.teal, C.coral, light));
    });
  }
  function label(ctx, text, x, y, p, o = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    F.label(ctx, String(text), x, y, p, Object.assign({ size: 36, color: C.text }, o));
  }); }
  function heading(ctx, o, title, sub) { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    if (!visible(o)) return;
    label(ctx, o.title === undefined ? title : o.title, 48, 65, step(o, 0, 8), { size: 48 });
    const s = o.subtitle === undefined ? sub : o.subtitle;
    if (s) label(ctx, s, 48, 115, step(o, 1, 8), { color: C.textDim, weight: 400 });
  }); }
  function note(ctx, o, text, y = 680) { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (visible(o)) label(ctx, o.note === undefined ? text : o.note, 48, y, step(o, 7, 8), { color: C.textDim, weight: 400 });
  }); }
  function callout(ctx, o, a) { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (!visible(o)) return;
    F.callout(ctx, Object.assign({ p: progress(o), t: num(o.t), size: 36, subSize: 36, color: C.tealLt, side: 'right' }, a));
  }); }
  /* All food drawings fit a nominal 100px square, with a soft 2px bob.
     size is the square's width. Small shapes add identity, not nutrient counts. */
  function icon(ctx, kind, x, y, size, p = 1, t = 0, light = 0) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "icon", 'mark', () => {
    pop(ctx, x, y, p, () => {
      const s = Math.max(1, num(size, 100)) / 100; ctx.scale(s, s);
      ctx.translate(0, F.breathe(num(t), 4.4, 1.8));
      const base = F.mixHex(C.teal, C.coral, light * 0.65);
      ellipse(ctx, 0, 43, 43, 6, F.rgba(C.ink, 0.35));
      if (['beans', 'lentils', 'quinoa', 'rice', 'oats', 'seeds'].includes(kind)) {
        ctx.save();
        rect(ctx, -44, -6, 88, 45, 22, C.blue);
        ellipse(ctx, 0, -6, 44, 17, C.blueLt);
        ellipse(ctx, 0, -7, 37, 12, C.tealDk);
        const n = kind === 'beans' ? 12 : 24;
        for (let i = 0; i < n; i++) {
          const a = i * 2.39996, r = Math.sqrt((i + 0.5) / n) * 31;
          const xx = Math.cos(a) * r, yy = -9 + Math.sin(a) * r * 0.36;
          const bean = kind === 'beans', grain = ['rice', 'oats', 'seeds'].includes(kind);
          ellipse(ctx, xx, yy, bean ? 7 : grain ? 4 : 3, bean ? 4.5 : 2.5, i % 3 ? base : C.tealLt, a);
          if (bean) stroke(ctx, [[xx - 2, yy], [xx + 2, yy + 1]], C.tealDk, 1.4);
        }
        stroke(ctx, [[-30, 19], [27, 19]], F.rgba(C.blueLt, 0.5), 3);
        ctx.restore();
      } else if (['tofu', 'tempeh', 'seitan'].includes(kind)) {
        for (let i = 0; i < 3; i++) {
          const xx = -35 + i * 15, yy = 2 - i * 13;
          rect(ctx, xx, yy, 59, 39, 8, i === 2 ? C.tealLt : base);
          if (kind === 'tempeh') {
            for (let j = 0; j < 10; j++) ellipse(ctx, xx + 8 + (j % 5) * 10, yy + 10 + Math.floor(j / 5) * 16, 4, 6, base, j * 0.4);
          } else if (kind === 'seitan') {
            for (let j = 0; j < 3; j++) stroke(ctx, [[xx + 8, yy + 10 + j * 9], [xx + 48, yy + 6 + j * 9]], C.tealDk, 2);
          } else {
            for (let j = 0; j < 4; j++) ellipse(ctx, xx + 12 + j * 10, yy + 14 + (j % 2) * 9, 1.6, 1.6, C.tealDk);
          }
        }
      } else if (kind === 'carton') {
        rect(ctx, -28, -26, 56, 68, 7, base);
        ctx.fillStyle = C.tealLt; ctx.beginPath(); F.line(ctx, [[-28, -26], [-14, -43], [17, -43], [28, -26]]); ctx.closePath(); ctx.fill();
        rect(ctx, -15, -49, 32, 7, 3, C.blueLt);
        rect(ctx, -19, -10, 38, 35, 6, C.blue);
        stroke(ctx, [[-11, 0], [10, 0]], C.blueLt, 3); stroke(ctx, [[-11, 10], [4, 10]], C.blueLt, 3);
      } else if (kind === 'bottle' || kind === 'algae') {
        rect(ctx, -30, -28, 60, 70, 13, base); rect(ctx, -23, -43, 46, 17, 5, C.blueLt);
        rect(ctx, -22, -8, 44, 32, 6, C.blue);
        if (kind === 'algae') {
          for (let i = -1; i <= 1; i++) {
            ctx.strokeStyle = C.tealLt; ctx.lineWidth = 4; ctx.beginPath();
            F.spline(ctx, [[i * 10, 18], [i * 10 - 4, 7], [i * 10 + 3, -3]]); ctx.stroke();
          }
        } else {
          ctx.save(); ctx.translate(0, 8); ctx.rotate(-0.6); rect(ctx, -7, -16, 14, 32, 7, C.blueLt); ctx.restore();
        }
      } else if (kind === 'cup') {
        ctx.strokeStyle = C.blueLt; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(28, 3, 17, -Math.PI / 2, Math.PI / 2); ctx.stroke();
        rect(ctx, -33, -22, 63, 55, 14, base); ellipse(ctx, -1, -21, 31, 8, C.tealDk);
        for (let i = 0; i < 3; i++) {
          ctx.strokeStyle = F.rgba(C.blueLt, 0.5); ctx.lineWidth = 3; ctx.beginPath();
          F.spline(ctx, [[-18 + i * 17, -32], [-21 + i * 17 + Math.sin(t + i) * 3, -41], [-18 + i * 17, -50]]); ctx.stroke();
        }
      } else if (kind === 'pepper') {
        ellipse(ctx, -12, 4, 23, 34, C.coral, -0.15); ellipse(ctx, 13, 4, 23, 34, C.coral, 0.15);
        stroke(ctx, [[0, -25], [1, -39], [12, -43]], C.tealLt, 8);
        stroke(ctx, [[-21, -7], [-22, 11]], F.rgba(C.text, 0.4), 4);
      } else if (kind === 'veg') {
        stroke(ctx, [[0, 36], [-1, -9]], C.tealLt, 15);
        for (let i = 0; i < 5; i++) ellipse(ctx, (i - 2) * 15, -17 + Math.abs(i - 2) * 7, 20, 21, i % 2 ? C.tealLt : base);
        stroke(ctx, [[-24, 6], [0, 23], [23, 5]], C.tealLt, 8);
      } else if (kind === 'fruit') {
        ellipse(ctx, -13, 8, 23, 30, C.coral, -0.15); ellipse(ctx, 13, 8, 23, 30, C.coral, 0.15);
        stroke(ctx, [[0, -20], [4, -38]], C.tealLt, 6);
        ellipse(ctx, 18, -29, 15, 7, C.teal, -0.5);
      } else if (kind === 'nuts') {
        for (let i = 0; i < 5; i++) {
          const xx = (i % 3 - 1) * 24, yy = Math.floor(i / 3) * 27 - 12;
          ellipse(ctx, xx, yy, 13, 19, i % 2 ? C.tealLt : base, i * 0.5);
          stroke(ctx, [[xx - 2, yy - 10], [xx + 2, yy + 10]], C.tealDk, 2);
        }
      } else if (kind === 'salt') {
        rect(ctx, -25, -22, 50, 62, 10, C.blueLt); rect(ctx, -29, -35, 58, 16, 6, base);
        for (let i = 0; i < 4; i++) ellipse(ctx, -16 + i * 11, -28, 2, 2, C.tealDk);
        rect(ctx, -16, 0, 32, 22, 5, C.blue);
      } else {
        // A neutral source/container, also the fallback for caller-defined foods.
        rect(ctx, -35, -30, 70, 70, 16, base);
        for (let i = 0; i < 3; i++) stroke(ctx, [[-22, -12 + i * 17], [22, -12 + i * 17]], C.tealLt, 4);
      }
    });
  }); }
  function token(ctx, text, x, y, r, p, o = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "token", 'mark', () => {
    pop(ctx, x, y, p, () => {
      ellipse(ctx, 0, 0, r, r, F.mixHex(C.blue, C.coral, num(o.light) * 0.65));
      ctx.strokeStyle = C.blueLt; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, r - 8, 0, F.TAU); ctx.stroke();
      label(ctx, text, 0, 14, 1, { size: 42, align: 'center' });
    });
  }); }
  function route(ctx, points, p, t, o = {}) {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "route", 'edge', () => {
    const q = F.ease.out(p); if (q <= 0) return;
    F.arrow(ctx, points, q, { color: o.color || C.amber, width: 4, dash: o.dash ? [8, 10] : undefined, head: 12 });
    if (o.animate !== false && p > 0.8) {
      const path = F.poly(F.sample(points, false, 8));
      // One traveling highlight indicates a relationship, never a conversion %.
      F.spark(ctx, path, F.mod(num(t) * 0.23 + 0.19, 1.3), 0.16, o.color || C.amber, 2.3, F.seg(p, 0.8, 1) * 0.55);
    }
  }); }
  function bars(ctx, data, o = {}) {
    const list = Array.isArray(data) ? data.filter(d => d && Number.isFinite(d.value) && d.value >= 0).slice(0, 8) : [];
    const x = num(o.x, 380), y = num(o.y, 220), w = Math.max(1, num(o.w, 650)), row = Math.max(55, num(o.row, 94));
    const max = Math.max(1, num(o.max), ...list.map(d => d.value)), ends = [];
    list.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx, d.id || ("bar-" + (i + 1)), 'bar', () => {
      const p = step(o, i, list.length), yy = y + i * row, width = w * d.value / max;
      pop(ctx, x, yy, p, () => {
        rect(ctx, 0, -22, w, 44, 22, F.rgba(C.dusk, 0.6));
        if (width > 0) {
          rect(ctx, 0, -22, width * F.ease.out(p), 44, Math.min(22, width / 2), F.mixHex(d.color || C.teal, C.coral, highlight(o, d.id)));
          // A quiet sheen changes with time; the bar's numerical length does not.
          stroke(ctx, [[6, -12], [Math.max(6, width * F.ease.out(p) - 6), -12]], F.rgba(C.tealLt, 0.3 + 0.1 * Math.sin(num(o.t) * 1.5 + i)), 2);
        }
      });
      {
        label(ctx, d.label || d.id || '', x - 28, yy + 12, p, { align: 'right' });
        label(ctx, String(d.value) + (o.unit ? ' ' + o.unit : ''), x + w + 26, yy + 12, p);
      }
      ends.push([x + width, yy]);
    }); });
    return ends;
  }
  function nameCall(ctx,o,a){
    if(visible(o))return callout(ctx,o,a);
    return label(ctx,a.text,a.lx,a.ly,a.p===undefined?progress(o):a.p,{size:a.size||36,color:a.color||C.tealLt,align:a.side==='left'?'right':'left'});
  }
  EX.veganKit = { nameCall, num, progress, step, visible, highlight, begin, pop, rect, ellipse, stroke, panel, label, heading, note, callout, icon, token, route, bars };
})();
