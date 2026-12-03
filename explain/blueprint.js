/* ============================================================================
   explain/blueprint.js [enginefilm-lab, 2026-12-02]: look B "Blueprint to color" as a kit,
   plus look D's title cards. window.BLUEPRINT (also EXPLAIN.blueprint). Needs explain/flat.js.
   ----------------------------------------------------------------------------
   Opt-in: nothing here runs unless a scene calls it, so the default look (FLAT) is
   untouched. Every call is a pure function of its inputs. The only state kept is
   caches keyed by their inputs (paper sheets, colour maps) and a few scratch
   layers that are cleared before each use, so a frame is the same image whatever
   was drawn before it. Layers are CPU-backed (willReadFrequently), like the engine.
   Fonts: Red Hat Display (SIL OFL 1.1), files in explain/blueprint/fonts/, loaded
   by relative URL through BLUEPRINT.ready() (the same files locally and on Modal).
   The API with examples: FILM-RECIPE.md.
   ========================================================================== */
(function (global) {
  'use strict';
  const F = global.FLAT, TAU = Math.PI * 2;
  const BP = {};

  /* ---------- palette: picked from frame B (fills, ink, cream) and frame D (cards) ---------- */
  BP.C = {
    coral: '#f2796a', mustard: '#f7bb42', purple: '#8a67b2', teal: '#2ca6a5',
    ink: '#101b2c',        // line ink (frame B's outlines and caption)
    cream: '#fbf3de',      // light fills; D's type
    inkSoft: '#46566b',    // dimension lines, secondary labels
    pencil: '#7f93a6',     // construction lines (circles, crosshairs, hatching)
    paperWhite: '#f8fafb', // the inside of a drawing before it floods
    vermilion: '#ea3929', cobalt: '#2a68bc', lime: '#b3e332',
  };
  BP.FILLS = ['coral', 'mustard', 'purple', 'teal'];

  /* ---------- sheet tints: paper (centre), hi (the lit top-left), grid line, pencil ---------- */
  BP.TINTS = {
    cyan: { paper: '#e4eff5', hi: '#f2f7fa', grid: '#cbdbe3', pencil: '#7f97a8' },
    cream: { paper: '#efe5d6', hi: '#f6efe4', grid: '#dccfc0', pencil: '#9a8a74' },
    mint: { paper: '#e0efe6', hi: '#eff7f2', grid: '#c7dccf', pencil: '#7c9a89' },
    lilac: { paper: '#e8e4f1', hi: '#f4f2f8', grid: '#d4cee3', pencil: '#8c84a3' },
    blush: { paper: '#f4e5df', hi: '#faf1ed', grid: '#e4d0c7', pencil: '#a08a80' },
    sand: { paper: '#ece7da', hi: '#f5f2ea', grid: '#d9d1c0', pencil: '#958c78' },
  };
  BP.tint = (t) => (typeof t === 'string' ? (BP.TINTS[t] || BP.TINTS.cyan) : (t || BP.TINTS.cyan));

  /* ---------- fonts: one clean typeface, Red Hat Display (400, 500, 700, 900) ---------- */
  BP.FAMILY_NAME = 'BP Red Hat Display';
  BP.FAMILY = '"' + BP.FAMILY_NAME + '", sans-serif';
  BP.FONT_DIR = 'explain/blueprint/fonts/';
  const FACES = [[400, 'RedHatDisplay-Regular.woff2'], [500, 'RedHatDisplay-Medium.woff2'],
    [700, 'RedHatDisplay-Bold.woff2'], [900, 'RedHatDisplay-Black.woff2']];
  BP.fontFiles = FACES.map((f) => BP.FONT_DIR + f[1]);
  let readyP = null;
  /* loads the four faces once (relative URLs, so a bundle must keep explain/blueprint/fonts/ beside the page);
     rejects if any face fails, so a render never silently falls back to another font */
  BP.ready = () => readyP || (readyP = Promise.all(FACES.map(([w, f]) =>
    new FontFace(BP.FAMILY_NAME, 'url(' + BP.FONT_DIR + f + ')', { weight: String(w) }).load().then((face) => { document.fonts.add(face); return face; })))
    .then(() => {
      for (const [w] of FACES) if (!document.fonts.check(w + ' 20px "' + BP.FAMILY_NAME + '"')) throw new Error('BLUEPRINT: font weight ' + w + ' did not load');
      return true;
    }));
  BP.font = (px, weight = 500) => weight + ' ' + px + 'px ' + BP.FAMILY;
  /* a library piece's font string -> the kit font, same size; weights snap to the four files */
  const fontCache = new Map();
  BP.mapFont = (s) => {
    if (typeof s !== 'string') return s;
    if (fontCache.has(s)) return fontCache.get(s);
    const m = s.match(/^\s*((?:italic|oblique|normal)\s+)?((?:small-caps)\s+)?(normal|bold|bolder|lighter|\d{3})?\s*([\d.]+)px(?:\/[\d.]+\w*)?\s+(.+)$/i);
    let out = s;
    if (m) {
      const raw = (m[3] || 'normal').toLowerCase(), wn = raw === 'bold' || raw === 'bolder' ? 700 : raw === 'normal' || raw === 'lighter' ? 400 : +raw;
      const w = wn <= 450 ? 400 : wn <= 650 ? 500 : 700;
      out = w + ' ' + m[4] + 'px ' + BP.FAMILY;
    }
    fontCache.set(s, out);
    return out;
  };

  /* ---------- boot: a scene's extra scripts, then the fonts (index.html awaits SCENE.prepare) ---------- */
  const loadScript = (src) => new Promise((ok, no) => {
    if (document.querySelector('script[src="' + src + '"]')) return ok();   // already on the page (a Modal bundle lists them)
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('BLUEPRINT.boot: could not load ' + src));
    document.body.appendChild(s);
  });
  BP.boot = async (sc) => {
    for (const src of (sc && sc.scripts) || []) await loadScript(src);
    await BP.ready();
  };

  /* ---------- colour: parse, and the look-B re-skin of a library colour ---------- */
  function parse(c) {
    if (typeof c !== 'string') return null;
    c = c.trim().toLowerCase();
    if (c[0] === '#') {
      let h = c.slice(1);
      if (h.length === 3 || h.length === 4) h = h.split('').map((x) => x + x).join('');
      if (h.length !== 6 && h.length !== 8) return null;
      const n = (i) => parseInt(h.slice(i, i + 2), 16);
      return [n(0), n(2), n(4), h.length === 8 ? n(6) / 255 : 1];
    }
    const m = c.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%)?)?\s*\)$/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : (m[5] ? +m[4] / 100 : +m[4])];
    if (c === 'white') return [255, 255, 255, 1];
    if (c === 'black') return [0, 0, 0, 1];
    if (c === 'transparent') return [0, 0, 0, 0];
    return null;
  }
  BP.parse = parse;
  function hsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d > 1e-6) {
      s = d / (1 - Math.abs(2 * l - 1));
      if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return [h, s, l];
  }
  /* which of the four fills a hue becomes: reds and pinks coral, oranges and yellows mustard, greens and cyans teal,
     blues and violets purple (the engine's teal stays teal, amber mustard, blue purple, coral coral) */
  BP.hueName = (h) => (h >= 345 || h < 22 ? 'coral' : h < 68 ? 'mustard' : h < 200 ? 'teal' : h < 295 ? 'purple' : 'coral');
  const mapCache = new Map();
  /* role: 'fill' | 'stroke' | 'text'. Dark grounds become cream paper, light text and fine lines become ink,
     colours snap to coral / mustard / purple / teal (darker or lighter shades kept as a mix). Alpha is kept. */
  BP.mapColor = (c, role = 'fill') => {
    const key = role + '|' + c;
    if (mapCache.has(key)) return mapCache.get(key);
    const p = parse(c);
    let out = c;
    if (p) {
      const [h, s, l] = hsl(p[0], p[1], p[2]);
      let hex;
      if (l < 0.2 || (s < 0.2 && l < 0.45)) hex = role === 'fill' ? BP.C.cream : BP.C.ink;
      else if (l > 0.8 || s < 0.2) hex = role === 'fill' ? (l > 0.8 ? BP.C.paperWhite : '#d6dde3') : (l > 0.9 || s < 0.2 ? BP.C.ink : BP.C.inkSoft);
      else {
        hex = BP.C[BP.hueName(h)];
        if (l < 0.34) hex = F.mixHex(hex, BP.C.ink, 0.3);
        else if (l > 0.7) hex = F.mixHex(hex, BP.C.cream, 0.45);
      }
      out = F.rgba(hex, p[3]);
    }
    mapCache.set(key, out);
    return out;
  };

  /* ---------- scratch layers (cleared before each use; nested draw-ons get their own) ---------- */
  const layers = [];
  function layer(i, W, H) {
    let L = layers[i];
    if (!L || L.canvas.width !== W || L.canvas.height !== H) {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      L = layers[i] = c.getContext('2d', { willReadFrequently: true, alpha: true });
    }
    L.setTransform(1, 0, 0, 1, 0, 0); L.globalAlpha = 1; L.globalCompositeOperation = 'source-over';
    L.shadowBlur = 0; L.shadowColor = 'rgba(0,0,0,0)'; L.shadowOffsetX = 0; L.shadowOffsetY = 0; L.filter = 'none';
    L.setLineDash([]); L.lineDashOffset = 0; L.lineCap = 'butt'; L.lineJoin = 'miter'; L.lineWidth = 1;
    L.clearRect(0, 0, W, H);
    return L;
  }
  let depth = 0;

  /* ---------- the context wrapper: re-skins colours and fonts, flattens glows and shadows, and (for draw-on)
     records every filled or stroked path in screen space ---------- */
  const GLOW = /lighter|screen|plus|color-dodge|add/;
  function wrapCtx(real, opt) {
    let st = { fill: real.fillStyle, stroke: real.strokeStyle, font: real.font, glow: false, sb: 0, sc: 'rgba(0,0,0,0)', sx: 0, sy: 0, filter: 'none' };
    const stack = [], rec = opt.rec, bound = new Map();
    let path = [], sub = null, pv = 0, kitText = false;
    const tp = (m, x, y) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f];
    const add = (pt) => { if (!sub) { sub = { pts: [pt], closed: false }; path.push(sub); } else sub.pts.push(pt); pv++; };
    const lastUser = (m) => {
      if (!sub || !sub.pts.length) return null;
      const d = sub.pts[sub.pts.length - 1], q = m.inverse().transformPoint({ x: d[0], y: d[1] });
      return [q.x, q.y];
    };
    const arcPts = (m, x, y, rx, ry, rot, a0, a1, ccw) => {
      let span = a1 - a0;
      if (Math.abs(span) >= TAU) span = ccw ? -TAU : TAU; else if (ccw && span > 0) span -= TAU; else if (!ccw && span < 0) span += TAU;
      const n = Math.max(4, Math.ceil(Math.abs(span) / 0.12)), cr = Math.cos(rot), sr = Math.sin(rot);
      for (let i = 0; i <= n; i++) {
        const a = a0 + span * i / n, u = rx * Math.cos(a), v = ry * Math.sin(a);
        add(tp(m, x + u * cr - v * sr, y + u * sr + v * cr));
      }
    };
    const resolve = (v, role) => {
      if (v && typeof v === 'object' && v.__bpGrad) {
        const k = '_real_' + role;
        if (!v[k]) {
          const g = real[v.name](...v.args);
          for (const [o, c] of v.stops) g.addColorStop(o, opt.map ? BP.mapColor(c, role) : c);
          v[k] = g;
        }
        return v[k];
      }
      return opt.map && typeof v === 'string' ? BP.mapColor(v, role) : v;
    };
    const scaleOf = (m) => Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) || 1;
    const record = (kind, subs) => {
      if (!rec) return;
      const m = real.getTransform(), styleV = kind === 'fill' ? st.fill : st.stroke;
      const col = typeof styleV === 'string' ? parse(styleV) : null;
      if (col && col[3] <= 0.02) return;   // invisible paint has no line art
      rec.ops.push({ kind, pv: subs === path ? pv : -1 - rec.ops.length, subs: subs.map((s) => ({ pts: s.pts.slice(), closed: s.closed })),
        alpha: real.globalAlpha, lw: kind === 'stroke' ? real.lineWidth * scaleOf(m) : 0,
        dash: kind === 'stroke' && real.getLineDash().length ? real.getLineDash().map((d) => d * scaleOf(m)) : null });
    };
    const paint = (kind, args, subs) => {
      if (opt.flat && st.glow) return;                         // a flat sheet has no added light
      if (kind === 'fill' || kind === 'fillRect') real.fillStyle = resolve(st.fill, 'fill');
      else {
        let sv = resolve(st.stroke, 'stroke');
        // drawn on: a THICK light stroke (a hub ring, a band) turns paper white, not a heavy ink band; the ink pen
        // still draws its line on top. Thin light lines become ink as usual.
        if (rec && opt.map && typeof st.stroke === 'string' && real.lineWidth * scaleOf(real.getTransform()) >= 4.5) {
          const q = parse(st.stroke);
          if (q) { const [, s, l] = hsl(q[0], q[1], q[2]); if (l > 0.8 || (s < 0.2 && l >= 0.45)) sv = F.rgba(BP.C.paperWhite, q[3]); }
        }
        real.strokeStyle = sv;
      }
      real[kind](...args);
      if (subs) record(kind === 'fillRect' ? 'fill' : kind === 'strokeRect' ? 'stroke' : kind, subs);
    };
    const rectSubs = (x, y, w, h) => { const m = real.getTransform(); return [{ pts: [tp(m, x, y), tp(m, x + w, y), tp(m, x + w, y + h), tp(m, x, y + h)], closed: true }]; };
    const text = (kind, args) => {
      if (opt.flat && st.glow) return;
      if (opt.text === 'none' && !kitText) return;              // the piece's own labels and numbers are dropped
      const role = 'text', styleV = kind === 'fillText' ? st.fill : st.stroke;
      if (rec && opt.text === 'record') {
        const m = real.getTransform();
        rec.ops.push({ kind: 'text', fn: kind, args: args.slice(), m: [m.a, m.b, m.c, m.d, m.e, m.f], font: real.font,
          align: real.textAlign, base: real.textBaseline, style: resolve(styleV, role), alpha: real.globalAlpha, lw: real.lineWidth });
        return;
      }
      if (kind === 'fillText') real.fillStyle = resolve(styleV, role); else real.strokeStyle = resolve(styleV, role);
      real[kind](...args);
    };
    const methods = {
      save() { stack.push(Object.assign({}, st)); real.save(); },
      restore() { const o = stack.pop(); if (o) st = o; real.restore(); },
      beginPath() { path = []; sub = null; pv++; real.beginPath(); },
      moveTo(x, y) { sub = null; add(tp(real.getTransform(), x, y)); real.moveTo(x, y); },
      lineTo(x, y) { add(tp(real.getTransform(), x, y)); real.lineTo(x, y); },
      closePath() { if (sub) { sub.closed = true; const f = sub.pts[0]; sub = null; add(f); } real.closePath(); },
      bezierCurveTo(a, b, c, d, e, f) {
        const m = real.getTransform(), p0 = lastUser(m) || [a, b];
        for (let i = 1; i <= 16; i++) {
          const t = i / 16, u = 1 - t;
          add(tp(m, u * u * u * p0[0] + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * e, u * u * u * p0[1] + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * f));
        }
        real.bezierCurveTo(a, b, c, d, e, f);
      },
      quadraticCurveTo(a, b, c, d) {
        const m = real.getTransform(), p0 = lastUser(m) || [a, b];
        for (let i = 1; i <= 10; i++) { const t = i / 10, u = 1 - t; add(tp(m, u * u * p0[0] + 2 * u * t * a + t * t * c, u * u * p0[1] + 2 * u * t * b + t * t * d)); }
        real.quadraticCurveTo(a, b, c, d);
      },
      arc(x, y, r, a0, a1, ccw) { arcPts(real.getTransform(), x, y, r, r, 0, a0, a1, ccw); real.arc(x, y, r, a0, a1, ccw); },
      ellipse(x, y, rx, ry, rot, a0, a1, ccw) { arcPts(real.getTransform(), x, y, rx, ry, rot, a0, a1, ccw); real.ellipse(x, y, rx, ry, rot, a0, a1, ccw); },
      arcTo(x1, y1, x2, y2, r) {
        const m = real.getTransform(), p0 = lastUser(m);
        if (!p0 || r <= 0) { add(tp(m, x1, y1)); real.arcTo(x1, y1, x2, y2, r); return; }
        const v1 = [p0[0] - x1, p0[1] - y1], v2 = [x2 - x1, y2 - y1], l1 = Math.hypot(...v1), l2 = Math.hypot(...v2);
        if (l1 < 1e-9 || l2 < 1e-9) { add(tp(m, x1, y1)); real.arcTo(x1, y1, x2, y2, r); return; }
        const u1 = [v1[0] / l1, v1[1] / l1], u2 = [v2[0] / l2, v2[1] / l2], cos = F.clamp(u1[0] * u2[0] + u1[1] * u2[1], -1, 1), th = Math.acos(cos);
        if (th < 1e-4 || Math.abs(th - Math.PI) < 1e-4) { add(tp(m, x1, y1)); real.arcTo(x1, y1, x2, y2, r); return; }
        const dT = r / Math.tan(th / 2), t1 = [x1 + u1[0] * dT, y1 + u1[1] * dT], t2 = [x1 + u2[0] * dT, y1 + u2[1] * dT];
        const bis = [u1[0] + u2[0], u1[1] + u2[1]], bl = Math.hypot(...bis) || 1, dc = r / Math.sin(th / 2);
        const cx = x1 + bis[0] / bl * dc, cy = y1 + bis[1] / bl * dc;
        add(tp(m, t1[0], t1[1]));
        let a0 = Math.atan2(t1[1] - cy, t1[0] - cx), a1 = Math.atan2(t2[1] - cy, t2[0] - cx), sp = a1 - a0;
        while (sp > Math.PI) sp -= TAU; while (sp < -Math.PI) sp += TAU;
        const n = Math.max(2, Math.ceil(Math.abs(sp) / 0.15));
        for (let i = 1; i <= n; i++) { const a = a0 + sp * i / n; add(tp(m, cx + r * Math.cos(a), cy + r * Math.sin(a))); }
        real.arcTo(x1, y1, x2, y2, r);
      },
      rect(x, y, w, h) { const s = rectSubs(x, y, w, h)[0]; path.push(s); sub = null; pv++; real.rect(x, y, w, h); },
      roundRect(x, y, w, h, radii) {
        let r = Array.isArray(radii) ? radii[0] : radii; r = typeof r === 'number' ? r : (r && r.x) || 0;
        r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2));
        const m = real.getTransform(), pts = [], c = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]];
        for (const [cx, cy, a0] of c) for (let i = 0; i <= 6; i++) { const a = a0 + Math.PI / 2 * i / 6; pts.push(tp(m, cx + r * Math.cos(a), cy + r * Math.sin(a))); }
        path.push({ pts, closed: true }); sub = null; pv++;
        real.roundRect(x, y, w, h, radii);
      },
      fill(...a) { if (a.length && typeof a[0] === 'object') paint('fill', a, null); else paint('fill', a, path); },
      stroke(...a) { if (a.length && typeof a[0] === 'object') paint('stroke', a, null); else paint('stroke', a, path); },
      fillRect(x, y, w, h) { paint('fillRect', [x, y, w, h], rectSubs(x, y, w, h)); },
      strokeRect(x, y, w, h) { paint('strokeRect', [x, y, w, h], rectSubs(x, y, w, h)); },
      fillText(...a) { text('fillText', a); },
      strokeText(...a) { text('strokeText', a); },
      bpKitText(on) { kitText = !!on; },                        // BLUEPRINT.text marks its own words, so they always show
      drawImage(...a) { if (opt.flat && st.glow) return; real.drawImage(...a); },
      createLinearGradient(...args) { return { __bpGrad: true, name: 'createLinearGradient', args, stops: [], addColorStop(o, c) { this.stops.push([o, c]); } }; },
      createRadialGradient(...args) { return { __bpGrad: true, name: 'createRadialGradient', args, stops: [], addColorStop(o, c) { this.stops.push([o, c]); } }; },
      createConicGradient(...args) { return { __bpGrad: true, name: 'createConicGradient', args, stops: [], addColorStop(o, c) { this.stops.push([o, c]); } }; },
    };
    const proxy = new Proxy(real, {
      get(target, k) {
        if (k in methods) return methods[k];
        if (k === 'fillStyle') return st.fill;
        if (k === 'strokeStyle') return st.stroke;
        if (k === 'font') return st.font;
        if (opt.flat) {
          if (k === 'shadowBlur') return st.sb; if (k === 'shadowColor') return st.sc;
          if (k === 'shadowOffsetX') return st.sx; if (k === 'shadowOffsetY') return st.sy; if (k === 'filter') return st.filter;
        }
        const v = target[k];
        if (typeof v === 'function') { let b = bound.get(k); if (!b) { b = v.bind(target); bound.set(k, b); } return b; }
        return v;
      },
      set(target, k, v) {
        if (k === 'fillStyle') { st.fill = v; return true; }
        if (k === 'strokeStyle') { st.stroke = v; return true; }
        if (k === 'font') { st.font = v; target.font = opt.map ? BP.mapFont(v) : v; return true; }
        if (k === 'globalCompositeOperation') { st.glow = GLOW.test(String(v)); target[k] = v; return true; }
        if (opt.flat) {
          if (k === 'shadowBlur') { st.sb = v; return true; } if (k === 'shadowColor') { st.sc = v; return true; }
          if (k === 'shadowOffsetX') { st.sx = v; return true; } if (k === 'shadowOffsetY') { st.sy = v; return true; }
          if (k === 'filter') { st.filter = v; return true; }
        }
        target[k] = v;
        return true;
      },
    });
    return proxy;
  }

  /* defaults a film can set once (the engine film's plan.js sets text: false). text: false drops every word a library
     piece draws by itself (its labels, numbers, headers) inside skin() and drawOn(); words drawn with BLUEPRINT.text,
     .label, .dim and .titleBlock always show. Per call: {text: true | false}. */
  BP.defaults = { text: true };
  const textMode = (o, on) => ((o.text !== undefined ? o.text : BP.defaults.text) === false ? 'none' : on);

  /* BLUEPRINT.skin(ctx, {map: true, flat: true, text}) -> a context to hand to any library piece: its colours become
     look B's, its text uses the kit font, glows and shadows are dropped. piece.draw(BLUEPRINT.skin(ctx), V, {labels: false}) */
  BP.skin = (ctx, o = {}) => wrapCtx(ctx, { map: o.map !== false, flat: o.flat !== false, rec: null, text: textMode(o, 'draw') });

  /* ---------- draw-on: line art that draws itself, then a flat-colour flood ---------- */
  const unionBox = (b, x, y) => { if (x < b.x0) b.x0 = x; if (y < b.y0) b.y0 = y; if (x > b.x1) b.x1 = x; if (y > b.y1) b.y1 = y; };
  function regionClip(ctx, box, f, dir, ahead, W, H) {
    // the part of the frame the flood has reached (ahead = false) or not yet reached (ahead = true)
    ctx.beginPath();
    const x0 = box.x0 - 3, y0 = box.y0 - 3, w = box.x1 - box.x0 + 6, h = box.y1 - box.y0 + 6;
    if (dir === 'left') { const x = x0 + w * (1 - f); if (ahead) ctx.rect(0, 0, x, H); else ctx.rect(x, 0, W - x, H); }
    else if (dir === 'up') { const y = y0 + h * (1 - f); if (ahead) ctx.rect(0, 0, W, y); else ctx.rect(0, y, W, H - y); }
    else if (dir === 'down') { const y = y0 + h * f; if (ahead) ctx.rect(0, y, W, H - y); else ctx.rect(0, 0, W, y); }
    else { const x = x0 + w * f; if (ahead) ctx.rect(x, 0, W - x, H); else ctx.rect(0, 0, x, H); }
    ctx.clip();
  }
  /* BLUEPRINT.drawOn(ctx, draw, prog, o)
     draw(c): any drawing code (a library piece call, or your own fills) drawn into c instead of ctx.
     prog: a number 0..1 (line art over 0..0.6, flood over 0.55..1) or {line: 0..1, fill: 0..1} to time them apart
       (tie fill to a cue word).
     o: {skin: true (re-colour library colours; false keeps your own), dir: 'right'|'left'|'up'|'down' (flood direction),
         hatch: true (pencil hatching inside the drawing before it floods), width: 2 (outline px), keep: 0.9 (outline
         alpha once filled), spread: 0.55 (how staggered the pens are), ink, order: 'paint'|'x'|'y',
         text: BLUEPRINT.defaults.text (false drops the piece's own words)}
     Returns {box: {x, y, w, h}, ops} (screen px) or null when nothing shows. */
  BP.drawOn = (ctx, draw, prog, o = {}) => {
    let line, fill;
    if (typeof prog === 'number') { line = F.seg(prog, 0, 0.6); fill = F.seg(prog, 0.55, 1); }
    else { line = prog && prog.line !== undefined ? prog.line : 1; fill = prog && prog.fill !== undefined ? prog.fill : 0; }
    line = F.clamp(line); fill = F.clamp(fill);
    if (line <= 0 && fill <= 0) return null;
    const W = ctx.canvas.width, H = ctx.canvas.height, d = depth++;
    try {
      const A = layer(d * 2, W, H);
      A.setTransform(ctx.getTransform());
      const rec = { ops: [] };
      draw(wrapCtx(A, { map: o.skin !== false, flat: o.flat !== false, rec, text: textMode(o, 'record') }));
      const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      for (const op of rec.ops) {
        if (op.kind === 'text') { unionBox(box, op.m[4] + op.m[0] * op.args[1] + op.m[2] * op.args[2], op.m[5] + op.m[1] * op.args[1] + op.m[3] * op.args[2]); continue; }
        for (const s of op.subs) for (const p of s.pts) unionBox(box, p[0], p[1]);
      }
      if (!(box.x1 > box.x0)) return null;
      const g = ctx.globalAlpha, dir = o.dir || 'right';
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over';
      // 1. not yet flooded: paper white and pencil hatching inside the drawing's silhouette
      const hatchA = o.hatch === false ? 0 : F.ease.inOut(F.seg(line, 0.5, 1)) * (fill >= 1 ? 0 : 1);
      if (hatchA > 0) {
        const B = layer(d * 2 + 1, W, H), bx = Math.max(0, box.x0 - 4), by = Math.max(0, box.y0 - 4), bw = Math.min(W, box.x1 + 4) - bx, bh = Math.min(H, box.y1 + 4) - by;
        B.fillStyle = F.rgba(BP.C.paperWhite, 0.62); B.fillRect(bx, by, bw, bh);
        B.strokeStyle = F.rgba(o.hatchColor || BP.C.pencil, 0.55); B.lineWidth = 1; B.beginPath();
        const sp = o.hatchSpace || 6;
        for (let x = bx - bh; x < bx + bw; x += sp) { B.moveTo(x, by + bh); B.lineTo(x + bh, by); }
        B.stroke();
        B.globalCompositeOperation = 'destination-in'; B.drawImage(A.canvas, 0, 0); B.globalCompositeOperation = 'source-over';
        ctx.save(); if (fill > 0) regionClip(ctx, box, F.ease.inOut(fill), dir, true, W, H);
        ctx.globalAlpha = g * hatchA; ctx.drawImage(B.canvas, 0, 0); ctx.restore();
      }
      // 2. the flood: the real drawing, re-coloured, revealed behind a straight front
      if (fill > 0) {
        ctx.save(); if (fill < 1) regionClip(ctx, box, F.ease.inOut(fill), dir, false, W, H);
        ctx.globalAlpha = g; ctx.drawImage(A.canvas, 0, 0); ctx.restore();
      }
      // 3. the line art: every recorded outline, drawn on by its own pen (staggered in paint order)
      const geo = rec.ops.filter((op) => op.kind !== 'text');
      if (o.order === 'x' || o.order === 'y') {
        const k = o.order === 'x' ? 0 : 1, c = (op) => { let s = 0, n = 0; for (const sb of op.subs) for (const p of sb.pts) { s += p[k]; n++; } return n ? s / n : 0; };
        geo.forEach((op) => { op.c = c(op); }); geo.sort((a, b) => a.c - b.c);
      }
      const keep = o.keep !== undefined ? o.keep : 0.9, inkA = fill > 0 ? F.lerp(1, keep, F.ease.inOut(fill)) : 1;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      const n = geo.length, spread = n > 1 ? (o.spread !== undefined ? o.spread : 0.55) : 0;
      let lastPv = null;
      for (let i = 0; i < n; i++) {
        const op = geo[i];
        if (op.pv >= 0 && op.pv === lastPv) continue;   // a path both filled and stroked: one outline
        lastPv = op.pv;
        const q = F.stagger(line, i, n, spread);
        if (q <= 0) continue;
        const w = op.kind === 'stroke' ? F.clamp(op.lw, o.minWidth || 1.2, o.maxWidth || 2.4) : (o.width || 2);
        ctx.strokeStyle = F.rgba(o.ink || BP.C.ink, g * inkA * F.clamp(op.alpha * 1.15, 0.35, 1) * (o.inkAlpha !== undefined ? o.inkAlpha : 0.92));
        ctx.lineWidth = w;
        ctx.setLineDash(op.dash || []);
        ctx.beginPath();
        for (const s of op.subs) {
          const pts = s.closed && s.pts.length > 2 ? s.pts.concat([s.pts[0]]) : s.pts;
          if (pts.length < 2) continue;
          if (q >= 1) { F.line(ctx, pts); continue; }
          const P = F.poly(pts); if (P.len < 1) continue;
          F.line(ctx, F.sub(P, 0, q));
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
      // 4. text: in its re-skinned colour, as the pens reach it (in paint order among all ops)
      const all = rec.ops.length;
      rec.ops.forEach((op, i) => {
        if (op.kind !== 'text') return;
        const a = F.ease.out(F.seg(F.stagger(line, i, all, spread), 0.35, 1)) * (fill > 0 ? 1 : 1);
        if (a <= 0) return;
        ctx.save();
        ctx.setTransform(op.m[0], op.m[1], op.m[2], op.m[3], op.m[4], op.m[5]);
        ctx.font = op.font; ctx.textAlign = op.align; ctx.textBaseline = op.base; ctx.globalAlpha = g * op.alpha * a;
        if (op.fn === 'fillText') { ctx.fillStyle = op.style; ctx.fillText(...op.args); } else { ctx.strokeStyle = op.style; ctx.lineWidth = op.lw; ctx.strokeText(...op.args); }
        ctx.restore();
      });
      ctx.restore();
      return { box: { x: box.x0, y: box.y0, w: box.x1 - box.x0, h: box.y1 - box.y0 }, ops: rec.ops.length };
    } finally { depth--; }
  };
  /* a shape of your own (a closed outline in screen px), drawn on and filled: BLUEPRINT.shape(ctx, pts, {line, fill}, {color}) */
  BP.shape = (ctx, pts, prog, o = {}) => BP.drawOn(ctx, (c) => {
    c.fillStyle = o.color || BP.C.teal; c.beginPath();
    if (o.smooth) F.spline(c, pts, true); else { F.line(c, pts); c.closePath(); }
    c.fill();
  }, prog, Object.assign({ skin: false }, o));

  /* ---------- the drafting sheet ---------- */
  const sheetCache = new Map();
  function paintSheet(T, W, H, cell, grain) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d', { willReadFrequently: true, alpha: false });
    const g = c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, T.hi); g.addColorStop(0.5, T.paper); g.addColorStop(1, F.mixHex(T.paper, T.grid, 0.3));
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    if (grain > 0) {
      const im = c.getImageData(0, 0, W, H), d = im.data, R = F.rng(7);
      for (let i = 0; i < d.length; i += 4) { const n = (R() - 0.5) * 5 * grain; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
      c.putImageData(im, 0, 0);
    }
    c.strokeStyle = T.grid; c.lineWidth = 1; c.beginPath();
    for (let x = cell; x < W - 0.5; x += cell) { const X = Math.round(x) + 0.5; c.moveTo(X, 0); c.lineTo(X, H); }
    for (let y = cell; y < H - 0.5; y += cell) { const Y = Math.round(y) + 0.5; c.moveTo(0, Y); c.lineTo(W, Y); }
    c.stroke();
    return cv;
  }
  /* BLUEPRINT.sheet(ctx, W, H, {tint: 'cyan'|'cream'|'mint'|'lilac'|'blush'|'sand'|{paper, hi, grid, pencil}, cell: W/48, grain: 1})
     The paper (lit from the top left), a fine grid and a faint grain. Opaque: it is the frame's background. */
  BP.sheet = (ctx, W = 1280, H = 720, o = {}) => {
    const T = BP.tint(o.tint), cell = o.cell || W / 48, grain = o.grain !== undefined ? o.grain : 1;
    const key = [T.paper, T.hi, T.grid, W, H, cell, grain].join('|');
    let cv = sheetCache.get(key);
    if (!cv) { cv = paintSheet(T, W, H, cell, grain); sheetCache.set(key, cv); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(cv, 0, 0); ctx.restore();
  };

  /* ---------- pens and drafting marks (all draw on with p 0..1) ---------- */
  /* stroke a polyline up to fraction p. o: {color, alpha, width, dash} */
  BP.pen = (ctx, pts, p = 1, o = {}) => {
    if (p <= 0 || pts.length < 2) return;
    const seg = p >= 1 ? pts : F.sub(F.poly(pts), 0, p);
    if (seg.length < 2) return;
    ctx.save();
    ctx.strokeStyle = F.rgba(o.color || BP.C.ink, o.alpha !== undefined ? o.alpha : 1); ctx.lineWidth = o.width || 1.5;
    ctx.lineCap = o.cap || 'round'; ctx.lineJoin = 'round'; if (o.dash) ctx.setLineDash(o.dash);
    ctx.beginPath(); F.line(ctx, seg); ctx.stroke(); ctx.restore();
  };
  BP.circlePts = (x, y, r, a0 = -Math.PI / 2, span = TAU, n = 120) => Array.from({ length: n + 1 }, (_, i) => [x + r * Math.cos(a0 + span * i / n), y + r * Math.sin(a0 + span * i / n)]);
  /* a construction circle: the circle, its centre lines run past it, and an X inside (like frame B's top left).
     o: {color (the sheet's pencil), alpha: 0.8, width: 1.1, cross: true, diag: true} */
  BP.construction = (ctx, x, y, r, p = 1, o = {}) => {
    if (p <= 0) return;
    const s = { color: o.color || BP.C.pencil, alpha: o.alpha !== undefined ? o.alpha : 0.8, width: o.width || 1.1 };
    BP.pen(ctx, BP.circlePts(x, y, r), F.ease.inOut(F.seg(p, 0, 0.6)), s);
    if (o.cross !== false) {
      const q = F.ease.out(F.seg(p, 0.3, 0.8)), e = r * 1.14;
      BP.pen(ctx, [[x - e, y], [x + e, y]], q, s); BP.pen(ctx, [[x, y - e], [x, y + e]], q, s);
    }
    if (o.diag !== false) {
      const q = F.ease.out(F.seg(p, 0.5, 1)), k = r * 0.707;
      BP.pen(ctx, [[x - k, y - k], [x + k, y + k]], q, s); BP.pen(ctx, [[x + k, y - k], [x - k, y + k]], q, s);
    }
  };
  /* a crosshair target: a circle, a small inner circle and long cross lines (frame B's top centre) */
  BP.crosshair = (ctx, x, y, r, p = 1, o = {}) => {
    if (p <= 0) return;
    const s = { color: o.color || BP.C.inkSoft, alpha: o.alpha !== undefined ? o.alpha : 0.85, width: o.width || 1.2 };
    BP.pen(ctx, BP.circlePts(x, y, r), F.ease.inOut(F.seg(p, 0, 0.55)), s);
    BP.pen(ctx, BP.circlePts(x, y, r * 0.4), F.ease.inOut(F.seg(p, 0.25, 0.7)), s);
    const q = F.ease.out(F.seg(p, 0.4, 1)), e = r * 1.65;
    BP.pen(ctx, [[x - e, y], [x + e, y]], q, s); BP.pen(ctx, [[x, y - e], [x, y + e]], q, s);
  };
  const arrowHead = (ctx, x, y, ang, size, col, a) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = F.rgba(col, a);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-size, size * 0.36); ctx.lineTo(-size, -size * 0.36); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  /* a dimension line between points a and b: extension lines, a line with arrowheads that grows from its middle,
     and an optional label. o: {p, offset (px, + = left of a->b, so up for a left-to-right line), text, size: 22,
     weight: 500, color, textColor, gap: true (the label sits in a gap in the line; false = above it)} */
  BP.dim = (ctx, a, b, o = {}) => {
    const p = o.p !== undefined ? o.p : 1; if (p <= 0) return;
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = uy, ny = -ux;
    const off = o.offset || 0, col = o.color || BP.C.inkSoft, w = o.width || 1.3, al = o.alpha !== undefined ? o.alpha : 0.95;
    const A = [a[0] + nx * off, a[1] + ny * off], B = [b[0] + nx * off, b[1] + ny * off], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
    const s = { color: col, width: w, alpha: al };
    if (Math.abs(off) > 0.5) {
      const sg = Math.sign(off), q = F.ease.out(F.seg(p, 0, 0.3));
      BP.pen(ctx, [[a[0] + nx * sg * 4, a[1] + ny * sg * 4], [A[0] + nx * sg * 7, A[1] + ny * sg * 7]], q, s);
      BP.pen(ctx, [[b[0] + nx * sg * 4, b[1] + ny * sg * 4], [B[0] + nx * sg * 7, B[1] + ny * sg * 7]], q, s);
    }
    let gapHalf = 0, size = o.size || 22;
    if (o.text && o.gap !== false) { ctx.save(); ctx.font = BP.font(size, o.weight || 500); gapHalf = Math.min(L * 0.42, ctx.measureText(o.text).width / 2 + 10); ctx.restore(); }
    const q = F.ease.inOut(F.seg(p, 0.15, 0.75));
    const h0 = [M[0] - ux * gapHalf, M[1] - uy * gapHalf], h1 = [M[0] + ux * gapHalf, M[1] + uy * gapHalf];
    BP.pen(ctx, [h0, A], q, s); BP.pen(ctx, [h1, B], q, s);
    const hp = F.ease.out(F.seg(p, 0.62, 0.82));
    if (hp > 0) { const ang = Math.atan2(uy, ux); arrowHead(ctx, A[0], A[1], ang + Math.PI, 10 * hp, col, al); arrowHead(ctx, B[0], B[1], ang, 10 * hp, col, al); }
    if (o.text) {
      const tp = F.ease.out(F.seg(p, 0.65, 1));
      if (tp > 0) {
        ctx.save(); ctx.translate(M[0], M[1]);
        let ang = Math.atan2(uy, ux); if (ang > Math.PI / 2 || ang < -Math.PI / 2) ang += Math.PI;
        ctx.rotate(ang);
        BP.text(ctx, o.text, 0, o.gap === false ? -10 : size * 0.36, { size, weight: o.weight || 500, align: 'center', color: o.textColor || BP.C.ink, alpha: tp });
        ctx.restore();
      }
    }
  };
  /* the title block, the box in a technical drawing's corner. Wordless cells (a projection symbol, a scale bar) and
     one line of text (o.text). o: {p, text, size, color} */
  BP.titleBlock = (ctx, x, y, w, h, o = {}) => {
    const p = o.p !== undefined ? o.p : 1; if (p <= 0) return;
    const col = o.color || BP.C.ink, s2 = { color: col, width: 2 }, s1 = { color: col, width: 1.2, alpha: 0.85 };
    if (p >= 0.35) { ctx.save(); ctx.fillStyle = F.rgba(BP.C.paperWhite, 0.55 * F.seg(p, 0.35, 0.6)); ctx.fillRect(x, y, w, h); ctx.restore(); }
    BP.pen(ctx, [[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], F.ease.inOut(F.seg(p, 0, 0.4)), s2);
    const vx = x + w * 0.69, hy = y + h * 0.5;
    BP.pen(ctx, [[vx, y], [vx, y + h]], F.ease.out(F.seg(p, 0.3, 0.55)), s1);
    BP.pen(ctx, [[vx, hy], [x + w, hy]], F.ease.out(F.seg(p, 0.42, 0.62)), s1);
    BP.pen(ctx, [[x + 10, y + h - 14], [vx - 10, y + h - 14]], F.ease.out(F.seg(p, 0.45, 0.7)), { color: col, width: 1, alpha: 0.35 });
    // projection symbol (top right cell): a truncated cone side view and two circles
    const cw = x + w - vx, cx = vx + cw * 0.36, cy = y + h * 0.25, r = Math.min(h * 0.13, cw * 0.14), q = F.ease.out(F.seg(p, 0.5, 0.8));
    BP.pen(ctx, [[cx - r * 1.3, cy - r * 0.55], [cx + r * 0.3, cy - r], [cx + r * 0.3, cy + r], [cx - r * 1.3, cy + r * 0.55], [cx - r * 1.3, cy - r * 0.55]], q, s1);
    BP.pen(ctx, BP.circlePts(cx + r * 2.1, cy, r), q, s1); BP.pen(ctx, BP.circlePts(cx + r * 2.1, cy, r * 0.5), q, s1);
    // scale bar (bottom right cell)
    const sy = y + h * 0.75, sx0 = vx + cw * 0.18, sx1 = x + w - cw * 0.18, sq = F.ease.out(F.seg(p, 0.55, 0.85));
    BP.pen(ctx, [[sx0, sy], [sx1, sy]], sq, s1);
    for (let i = 0; i <= 4; i++) { const tx = F.lerp(sx0, sx1, i / 4); BP.pen(ctx, [[tx, sy - (i % 2 ? 4 : 7)], [tx, sy + 2]], sq, s1); }
    if (o.text) {
      const tp = F.ease.out(F.seg(p, 0.6, 1)), room = vx - x - 36;
      let size = o.size || Math.round(h * 0.3);
      const tw = BP.measure(ctx, o.text, size, 700);
      if (tw > room) size = Math.floor(size * room / tw);
      BP.text(ctx, o.text, x + 18, y + h * 0.5 + size * 0.34 - 6 * (1 - tp), { size, weight: 700, color: col, alpha: tp });
    }
  };

  /* ---------- dashed arcs and travel ---------- */
  /* BLUEPRINT.arcPath(a, b, bend = 0.22) -> a path (FLAT.poly) from a to b that bows by bend x the distance
     (+ = to the left of a->b: up for a left-to-right move). Pass it to dashed / along / flight. */
  BP.arcPath = (a, b, bend = 0.22, n = 64) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = dy / L, ny = -dx / L;
    const c = [(a[0] + b[0]) / 2 + nx * bend * L * 2, (a[1] + b[1]) / 2 + ny * bend * L * 2], pts = [];
    for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; pts.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
    return F.poly(pts);
  };
  /* the point and heading (radians) at fraction u along a path */
  BP.along = (P, u) => { const h = F.at(P, u); return { x: h[0], y: h[1], a: Math.atan2(h[3], h[2]) }; };
  /* a dashed path drawn on from 0 to p (dashes stay put while it grows), with an open arrowhead at the tip.
     o: {from: 0 (draw from this fraction, so a trail can lag behind a mover), dash: [7, 6], width: 1.6, color, alpha, head: true} */
  BP.dashed = (ctx, P, p = 1, o = {}) => {
    const u0 = o.from || 0; if (p <= u0) return;
    const pts = F.sub(P, u0, p); if (pts.length < 2) return;
    const col = o.color || BP.C.inkSoft, al = o.alpha !== undefined ? o.alpha : 0.9;
    ctx.save(); ctx.strokeStyle = F.rgba(col, al); ctx.lineWidth = o.width || 1.6; ctx.lineCap = 'butt'; ctx.lineJoin = 'round';
    ctx.setLineDash(o.dash || [7, 6]); ctx.lineDashOffset = -u0 * P.len;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.setLineDash([]);
    if (o.head !== false && p > u0 + 0.02) {
      const h = BP.along(P, p), s = o.headSize || 9;
      ctx.lineCap = 'round'; ctx.beginPath();
      ctx.moveTo(h.x - s * Math.cos(h.a - 0.5), h.y - s * Math.sin(h.a - 0.5)); ctx.lineTo(h.x, h.y);
      ctx.lineTo(h.x - s * Math.cos(h.a + 0.5), h.y - s * Math.sin(h.a + 0.5)); ctx.stroke();
    }
    ctx.restore();
  };
  /* a piece travelling from a to b on a dashed arc: the dashed trail is drawn to the mover (o.trail: 'grow'), or whole
     ('full'), and drawItem(ctx, x, y, angle) draws the piece at the eased position u.
     o: {bend, ease: 'inOut', trail: 'grow'|'full'|'none', head, dash, color, spin: false (rotate the item with the path)} */
  BP.flight = (ctx, a, b, u, drawItem, o = {}) => {
    const P = BP.arcPath(a, b, o.bend !== undefined ? o.bend : 0.22);
    const e = typeof o.ease === 'function' ? o.ease(F.clamp(u)) : (F.ease[o.ease || 'inOut'] || F.ease.inOut)(F.clamp(u));
    if (o.trail !== 'none') BP.dashed(ctx, P, o.trail === 'full' ? 1 : Math.max(e, 0.001), { head: o.head !== undefined ? o.head : o.trail === 'full', dash: o.dash, color: o.color });
    if (drawItem && u > 0) { const h = BP.along(P, e); drawItem(ctx, h.x, h.y, o.spin ? h.a : 0); }
    return P;
  };

  /* ---------- faceless people ---------- */
  const capsule = (c, ax, ay, bx, by, r) => { c.beginPath(); F.capsule(c, ax, ay, bx, by, r); c.fill(); };
  /* draw a faceless figure's flat shapes into c (use inside drawOn, or BLUEPRINT.figure for line-then-fill).
     Feet at (x, y), height h. o: {color, head: colour (default = color), shoe: ink, pose: 'stand'|'sit'|'reach'|'wave',
     facing: 1 (right) or -1} */
  BP.person = (c, x, y, h, o = {}) => {
    const col = o.color || BP.C.teal, head = o.head || col, shoe = o.shoe || BP.C.ink, f = o.facing || 1, pose = o.pose || 'stand';
    const r = 0.092 * h;
    if (pose === 'sit') {
      // seated, side-on, facing f; hips at seat height
      const hy = y - 0.3 * h, sy = hy - 0.36 * h, hx = x;
      c.fillStyle = col;
      capsule(c, hx, hy, hx + f * 0.2 * h, hy, 0.055 * h);                       // thigh
      capsule(c, hx + f * 0.2 * h, hy, hx + f * 0.21 * h, y - 0.03 * h, 0.048 * h); // shin
      c.beginPath(); c.moveTo(hx - f * 0.07 * h, hy + 0.03 * h); c.lineTo(hx - f * 0.06 * h, sy + 0.05 * h);
      c.quadraticCurveTo(hx - f * 0.06 * h, sy, hx, sy); c.quadraticCurveTo(hx + f * 0.08 * h, sy, hx + f * 0.08 * h, sy + 0.06 * h);
      c.lineTo(hx + f * 0.07 * h, hy + 0.03 * h); c.closePath(); c.fill();        // torso
      capsule(c, hx + f * 0.02 * h, sy + 0.06 * h, hx + f * 0.25 * h, sy + 0.17 * h, 0.036 * h); // arm reaching to the table
      c.fillStyle = head; c.beginPath(); c.arc(hx + f * 0.01 * h, sy - 0.045 * h - r, r, 0, TAU); c.fill();
      c.fillStyle = shoe; c.beginPath(); c.ellipse(hx + f * 0.24 * h, y - 0.022 * h, 0.06 * h, 0.024 * h, 0, 0, TAU); c.fill();
      return;
    }
    const rs = 0.08 * h, top = y - h, hy = y - 0.46 * h, sy = top + 2 * rs + 0.035 * h, sw = 0.142 * h, hw = 0.1 * h;
    c.fillStyle = col;
    capsule(c, x - hw * 0.5, hy - 0.02 * h, x - hw * 0.6, y - 0.032 * h, 0.042 * h);   // legs
    capsule(c, x + hw * 0.5, hy - 0.02 * h, x + hw * 0.6, y - 0.032 * h, 0.042 * h);
    c.beginPath(); c.moveTo(x - hw, hy); c.lineTo(x - sw, sy + 0.045 * h); c.quadraticCurveTo(x - sw, sy, x - sw + 0.045 * h, sy);
    c.lineTo(x + sw - 0.045 * h, sy); c.quadraticCurveTo(x + sw, sy, x + sw, sy + 0.045 * h); c.lineTo(x + hw, hy); c.closePath(); c.fill(); // torso
    const arm = (side, hx2, hy2) => capsule(c, x + side * (sw - 0.02 * h), sy + 0.04 * h, hx2, hy2, 0.031 * h);
    arm(-1, x - sw - 0.025 * h, hy + 0.025 * h);
    if (pose === 'reach') arm(1, x + f * (sw + 0.2 * h), sy + 0.06 * h);
    else if (pose === 'wave') arm(1, x + sw + 0.07 * h, top + 0.02 * h);
    else arm(1, x + sw + 0.025 * h, hy + 0.025 * h);
    c.fillStyle = head; c.beginPath(); c.arc(x, top + rs, rs, 0, TAU); c.fill();
    c.fillStyle = shoe;
    c.beginPath(); c.ellipse(x - hw * 0.6 - 0.014 * h, y - 0.019 * h, 0.052 * h, 0.021 * h, 0, 0, TAU); c.fill();
    c.beginPath(); c.ellipse(x + hw * 0.6 + 0.014 * h, y - 0.019 * h, 0.052 * h, 0.021 * h, 0, 0, TAU); c.fill();
  };
  /* a drafting table (a tilted board on a post) for a seated figure at (x, y) facing right; h = the figure's height */
  BP.draftingTable = (c, x, y, h, o = {}) => {
    const f = o.facing || 1, col = o.color || BP.C.cream, bx = x + f * 0.33 * h, top = y - 0.62 * h;
    c.fillStyle = o.legColor || BP.C.inkSoft;
    c.fillRect(bx - 0.012 * h, top + 0.04 * h, 0.024 * h, y - top - 0.04 * h);
    c.fillRect(bx - 0.12 * h, y - 0.02 * h, 0.24 * h, 0.02 * h);
    c.fillStyle = col; c.save(); c.translate(bx, top); c.rotate(-f * 0.32);
    c.beginPath(); c.rect(-0.2 * h, -0.016 * h, 0.4 * h, 0.032 * h); c.fill(); c.restore();
    // the stool
    c.fillStyle = o.legColor || BP.C.inkSoft;
    c.fillRect(x - f * 0.02 * h - 0.075 * h, y - 0.3 * h + 0.045 * h, 0.15 * h, 0.022 * h);
    c.fillRect(x - f * 0.02 * h - 0.01 * h, y - 0.3 * h + 0.06 * h, 0.02 * h, 0.24 * h);
  };
  /* a faceless figure that draws on and fills: BLUEPRINT.figure(ctx, x, y, h, {line, fill} | p, {color, pose, dir}) */
  BP.figure = (ctx, x, y, h, prog, o = {}) => BP.drawOn(ctx, (c) => BP.person(c, x, y, h, o), prog, Object.assign({ skin: false, width: 1.9 }, o));

  /* ---------- labels: one clean typeface ---------- */
  BP.text = (ctx, s, x, y, o = {}) => {
    ctx.save();
    ctx.font = BP.font(o.size || 26, o.weight || 500);
    ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
    if (o.track) try { ctx.letterSpacing = o.track + 'px'; } catch (e) { /* older canvas: no tracking */ }
    ctx.fillStyle = F.rgba(o.color || BP.C.ink, o.alpha !== undefined ? o.alpha : 1);
    const kit = typeof ctx.bpKitText === 'function';   // inside a drawOn with text: false, the kit's own words still show
    if (kit) ctx.bpKitText(true);
    ctx.fillText(s, x, y);
    if (kit) ctx.bpKitText(false);
    ctx.restore();
  };
  BP.measure = (ctx, s, size = 26, weight = 500) => { ctx.save(); ctx.font = BP.font(size, weight); const w = ctx.measureText(s).width; ctx.restore(); return w; };
  /* a short label that settles in (rises 8 px and fades in). o: {size: 26, weight: 500 (or 700), color: ink, align} */
  BP.label = (ctx, s, x, y, p, o = {}) => {
    if (p <= 0) return;
    const e = F.ease.out(F.clamp(p));
    BP.text(ctx, s, x, y + (1 - e) * 8, Object.assign({}, o, { alpha: (o.alpha !== undefined ? o.alpha : 1) * e }));
  };

  /* ---------- look D title cards ---------- */
  const markup = (line) => { const segs = []; String(line).split(/(\*[^*]+\*)/).forEach((s) => { if (!s) return; if (s[0] === '*' && s.length > 1 && s[s.length - 1] === '*') segs.push({ s: s.slice(1, -1), key: true }); else segs.push({ s, key: false }); }); return segs; };
  /* BLUEPRINT.card(ctx, W, H, {field: 'vermilion'|'cobalt'|hex, lines: ['I know *people*.', ...] (*word* = lime keyword),
     sub: a smaller line under the block, size: auto (fits), weight: 900, x: 0.07*W, art(ctx, box) (optional right panel
     behind a cream rule, like frame D), p: 1 (0..1 sets the lines in one by one; 1 = all, the hard-cut default)}.
     A full-bleed flat field: draw it alone, it covers the frame. */
  BP.card = (ctx, W = 1280, H = 720, o = {}) => {
    const field = BP.C[o.field] || o.field || BP.C.vermilion, weight = o.weight || 900;
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = field; ctx.fillRect(0, 0, W, H);
    const lines = (o.lines || []).map(markup), x0 = o.x !== undefined ? o.x : W * 0.07, maxW = (o.art ? 0.57 : 0.86) * W - x0 * 0.3;
    let size = o.size || 118;
    ctx.font = BP.font(size, weight);
    const width = (segs) => segs.reduce((a, g) => a + ctx.measureText(g.s).width, 0);
    const widest = Math.max(1, ...lines.map(width));
    if (!o.size && widest > maxW) { size = Math.floor(size * maxW / widest); ctx.font = BP.font(size, weight); }
    const lh = size * 1.08, subSize = o.subSize || Math.round(size * 0.34), subGap = o.sub ? size * 0.62 : 0;
    const blockH = lh * (lines.length - 1) + size * 0.72 + (o.sub ? subGap + subSize * 0.72 : 0);
    let y = (H - blockH) / 2 + size * 0.72 + (o.dy || 0);
    const p = o.p !== undefined ? o.p : 1;
    lines.forEach((segs, i) => {
      const a = lines.length > 1 ? F.ease.out(F.seg(p, i / lines.length * 0.8, i / lines.length * 0.8 + 0.25)) : F.ease.out(F.seg(p, 0, 0.25));
      if (a > 0) {
        let x = x0;
        for (const g of segs) {
          ctx.fillStyle = F.rgba(g.key ? BP.C.lime : BP.C.cream, a); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
          ctx.fillText(g.s, x, y); x += ctx.measureText(g.s).width;
        }
      }
      y += lh;
    });
    if (o.sub) {
      const a = F.ease.out(F.seg(p, 0.7, 1));
      if (a > 0) BP.text(ctx, o.sub, x0 + size * 0.04, y - lh + subGap + subSize * 0.72, { size: subSize, weight: o.subWeight || 700, color: o.subColor || BP.C.cream, alpha: a });
    }
    if (o.art) {
      const rx = Math.round(W * 0.655) + 0.5;
      ctx.strokeStyle = F.rgba(BP.C.cream, 0.95); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(rx, H * 0.09); ctx.lineTo(rx, H * 0.91); ctx.stroke();
      o.art(ctx, { x: W * 0.69, y: H * 0.08, w: W * 0.27, h: H * 0.84 });
    }
    ctx.restore();
  };

  /* ---------- voice timing: tie events to cue words ---------- */
  const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  const numWords = (n) => (n < 20 ? NUM[n] : n < 100 ? TENS[Math.floor(n / 10)] + (n % 10 ? NUM[n % 10] : '') : n < 1000 ? NUM[Math.floor(n / 100)] + 'hundred' + (n % 100 ? numWords(n % 100) : '') : String(n));
  /* a token as compared: lower case, letters and digits only (so "AI," = "ai", "ten-minute" = "tenminute",
     "I've" = "ive"), and a number in digits matches its words ("64" = "sixtyfour") */
  BP.norm = (w) => { const s = String(w).toLowerCase().replace(/[^a-z0-9]/g, ''); return /^\d{1,3}$/.test(s) ? numWords(+s) : s; };
  const wordWeight = (w) => { let k = BP.norm(w).length + 1; if (/[,;:]$/.test(w)) k += 3; if (/[.!?]$/.test(w)) k += 5; return k; };
  /* BLUEPRINT.voice(timing, {lines: [{id, text}], wpm: 155})
     timing: the voice timing file, {"lines": [{"id", "text", "duration_ms", "words": [{"w", "start_ms", "end_ms"}]}]},
     with word times measured from the start of that line's own audio (if a line also carries start_ms and its words are
     absolute, that start is taken off). null, or a missing line, falls back to an estimate at wpm (source 'estimate').
     Returns {ids, source(id), dur(id), text(id), words(id) -> [{w, start, end}] (s, one per script word),
     find(id, phrase) -> [i, j], at(id, phrase, f = 0) -> seconds from the line's start}.
     phrase: words of the line as written ('approve the script'), '#2' after it for the 2nd time it occurs
     ('know#3'), a word index, or null (the line's start). f: 0 = the first word's start, 1 = the last word's end. */
  BP.voice = (timing, o = {}) => {
    const wpm = o.wpm || 155, script = o.lines || [], byId = {};
    const T = timing && Array.isArray(timing.lines) ? timing.lines : [];
    const timed = {}; for (const L of T) if (L && L.id) timed[L.id] = L;
    const ids = script.length ? script.map((s) => s.id) : T.map((L) => L.id);
    for (const id of ids) {
      const sl = script.find((s) => s.id === id), L = timed[id], text = (sl && sl.text) || (L && L.text) || '';
      const toks = text.trim().split(/\s+/).filter(Boolean), n = toks.map(BP.norm);
      let words = null, dur, source = 'estimate';
      if (L && Array.isArray(L.words) && L.words.length && Number.isFinite(+L.duration_ms)) {
        const base = Number.isFinite(+L.start_ms) && +L.words[0].start_ms >= +L.start_ms ? +L.start_ms : 0;
        const aw = L.words.map((x) => ({ n: BP.norm(x.w), start: (+x.start_ms - base) / 1000, end: (+x.end_ms - base) / 1000 }));
        dur = +L.duration_ms / 1000;
        // match each script word to the aligned words (an aligner may split or join words): greedy, in order
        const out = new Array(toks.length).fill(null); let j = 0;
        for (let i = 0; i < toks.length; i++) {
          const t = n[i]; if (!t) continue;
          for (let k = j; k < Math.min(aw.length, j + 4); k++) {
            let acc = '', e = k;
            for (; e < aw.length && acc.length < t.length; e++) { acc += aw[e].n; if (acc === t) break; }
            if (acc === t) { const last = Math.min(e, aw.length - 1); out[i] = { start: aw[k].start, end: aw[last].end }; j = last + 1; break; }
          }
        }
        // words the aligner missed: spread over the gap between their matched neighbours, by length
        for (let i = 0; i < toks.length; i++) {
          if (out[i]) continue;
          let a = i; while (a < toks.length && !out[a]) a++;
          const t0 = i > 0 && out[i - 1] ? out[i - 1].end : 0, t1 = a < toks.length ? out[a].start : dur;
          const ws = toks.slice(i, a).map(wordWeight), sum = ws.reduce((x, y) => x + y, 0) || 1;
          let acc = 0;
          for (let k = i; k < a; k++) { const s0 = t0 + (t1 - t0) * acc / sum; acc += ws[k - i]; out[k] = { start: s0, end: t0 + (t1 - t0) * acc / sum, filled: true }; }
          i = a - 1;
        }
        words = out.map((x, i) => ({ w: toks[i], start: x.start, end: x.end, filled: !!x.filled }));
        source = words.some((x) => x.filled) ? 'timing.json (partly filled)' : 'timing.json';
      } else {
        const ws = toks.map(wordWeight), sum = ws.reduce((x, y) => x + y, 0) || 1;
        dur = toks.length * 60 / wpm + 0.2;
        let acc = 0;
        words = toks.map((w, i) => { const s0 = dur * acc / sum; acc += ws[i]; return { w, start: s0, end: dur * acc / sum, filled: true }; });
      }
      byId[id] = { id, text, toks, n, words, dur, source };
    }
    const get = (id) => { const L = byId[id]; if (!L) throw new Error('BLUEPRINT.voice: no line ' + id); return L; };
    const find = (id, phrase) => {
      const L = get(id);
      if (phrase === null || phrase === undefined) return [0, 0];
      if (typeof phrase === 'number') { const i = Math.max(0, Math.min(L.toks.length - 1, phrase)); return [i, i]; }
      const [body, nth] = String(phrase).split('#'), want = body.trim().split(/\s+/).map(BP.norm).filter(Boolean);
      let k = +(nth || 1);
      for (let i = 0; i + want.length <= L.n.length; i++) {
        let ok = true; for (let q = 0; q < want.length; q++) if (L.n[i + q] !== want[q]) { ok = false; break; }
        if (ok && --k === 0) return [i, i + want.length - 1];
      }
      throw new Error('BLUEPRINT.voice: no "' + phrase + '" in ' + id + ': "' + L.text + '"');
    };
    return {
      ids, lines: byId,
      source: (id) => get(id).source, dur: (id) => get(id).dur, text: (id) => get(id).text, words: (id) => get(id).words,
      find,
      at(id, phrase, f = 0) {
        const L = get(id); if (phrase === null || phrase === undefined) return f * L.dur;
        const [i, j] = find(id, phrase), a = L.words[i].start, b = L.words[j].end;
        return a + F.clamp(f) * (b - a);
      },
    };
  };

  global.BLUEPRINT = BP;
  const EX = global.EXPLAIN = global.EXPLAIN || {};
  EX.blueprint = BP;
})(window);
