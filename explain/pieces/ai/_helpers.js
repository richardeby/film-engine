/* AI pack helpers. Load after FLAT and film.js, before the AI pieces.
   Local coordinates are a 1280x720 plate; V={ox,oy,s} places/scales it.
   No ground is painted by a piece. All drawing is a pure function of options.
   Common options: p=1 (build), t=0 seconds, labels=true, highlight (piece-specific).
   Callers supply finite, bounded data as documented in ASSETS-AI.md. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));
  H.num = (x, d = 0) => Number.isFinite(x) ? x : d;
  H.unit = (x, d = 1) => F.clamp(H.num(x, d));
  H.int = (x, d, lo, hi) => Math.round(F.clamp(H.num(x, d), lo, hi));
  H.state = (o) => ({ p: H.unit(o.p), t: H.num(o.t), labels: Array.isArray(o.labels) ? o.labels : o.labels !== false });
  H.begin = (ctx, V) => {
    V = V || {};
    ctx.save(); ctx.translate(H.num(V.ox), H.num(V.oy));
    const s = Math.max(0.001, H.num(V.s, 1)); ctx.scale(s, s);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  };
  H.end = (ctx) => ctx.restore();
  H.part = (p, i = 0, n = 1) => F.stagger(p, i, n, 0.48);
  H.label = (ctx, text, x, y, p, o = {}) => (p=window.EXPLAIN.parts.progress(p), F.label(ctx, String(text), x, y, p, Object.assign({ size: 36 }, o)));
  H.heading = (ctx, title, note, S) => {
    if (!S.labels) return;
    H.label(ctx, title, 64, 76, window.EXPLAIN.parts.progress(S.p), { size: 46 });
    H.label(ctx, note, 64, 128, H.part(window.EXPLAIN.parts.progress(S.p), 1, 3), { color: C.textDim });
  };
  H.note = (ctx, text, S, y = 684) => {
    if (S.labels) H.label(ctx, text, 64, y, H.part(window.EXPLAIN.parts.progress(S.p), 2, 3), { color: C.textDim });
  };
  H.box = (ctx, x, y, w, h, p, color = C.teal, alpha = 1) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || w <= 0 || h <= 0) return;
    const e = F.ease.back(p, 1.1), scale = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p) * alpha;
    ctx.translate(x + w / 2, y + h / 2); ctx.scale(scale, scale);
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, Math.min(22, h / 3)); ctx.fill();
    ctx.restore();
  };
  H.dot = (ctx, x, y, r, p, color = C.teal, outline = false) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r * F.ease.back(p, 1.1)), 0, F.TAU);
    if (outline) { ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.stroke(); }
    else { ctx.fillStyle = color; ctx.fill(); }
    ctx.restore();
  };
  H.path = (ctx, pts, p, color = C.blueLt, width = 3, dash = [], alpha = 1) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))); ctx.stroke(); ctx.restore();
  };
  H.callout = (ctx, S, o) => {
    if (S.labels) F.callout(ctx, Object.assign({ p: window.EXPLAIN.parts.progress(S.p), t: S.t, size: 36, subSize: 36 }, o));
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
  H.nameCall = (ctx, S, o) => {
    (S.labels === false ? H.plainName : F.callout)(ctx, Object.assign({ p: window.EXPLAIN.parts.progress(S.p), t: S.t, size: 36, subSize: 36 }, o));
  };

  H.pulse = (ctx, pts, t, p, color = C.amber) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0 || pts.length < 2) return;
    F.spark(ctx, F.poly(pts), F.mod(t, 1.4), 0.16, color, 3, F.ease.out(p));
  };
  H.register = (name, api) => { window.EXPLAIN.parts.attach(api,name); EX[name] = api; EX.pieces[name] = api; };
  EX.aiHelpers = H;
})();
