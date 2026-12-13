/* EXPLAIN.kit: shared, seekable setup, ownership and FLAT drawing primitives.
   Load after motion.js; no load-time paint or piece registration. See KIT.md.
   Options are read, never changed. Authored models and clocks stay in packs. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, P = EX.parts, C = F.C;
  const K = {}, attached = new WeakSet();
  // Lexical legacy ownership sessions exist only during view/scope callbacks.
  // Nothing survives a draw or keeps a canvas alive between frames.
  const sessions = new Map();
  const own = (o, key) => Object.prototype.hasOwnProperty.call(o, key);
  const eased = (p, ease, back = 1.1) => {
    if (typeof ease === 'function') return ease(p);
    if (ease === 'linear' || ease === 'none') return p;
    if (!F.ease[ease]) throw Error('kit: unknown ease ' + ease);
    return F.ease[ease](p, back);
  };
  const isolated = (ctx, isolate, draw) => {
    if (!isolate) return draw();
    ctx.save();
    try { return draw(); } finally { ctx.restore(); }
  };
  const owned = (ctx, o, draw) => o.part ? K.scope(ctx, o.part, draw) : draw();
  const annotation = o => o.role !== 'annotation' ||
    (Array.isArray(o.labels) ? o.labels.includes(o.selector ?? o.part?.id) : o.labels !== false);

  K.num = (value, fallback = 0) => Number.isFinite(value) ? value : fallback;
  K.unit = (value, fallback = 1) => F.clamp(K.num(value, fallback));

  K.number = function (value, options = {}) {
    const {fallback = 0, min = -Infinity, max = Infinity, round = null} = options;
    let n = Number.isFinite(value) ? value : fallback;
    if (round !== null) {
      if (!['floor', 'round', 'trunc'].includes(round)) throw Error('kit.number: invalid round');
      n = Math[round](n);
    }
    return F.clamp(n, min, max);
  };

  K.format = function (value, options = {}) {
    const {style = 'trim', digits = 2, scale = 1, prefix = '', suffix = '',
      invalid = 'undefined', locale = 'en-US', sign = 'auto',
      minDigits, maxDigits, exponentialBelow, exponentialAbove} = options;
    if (!Number.isFinite(value) || !Number.isFinite(value * scale)) return invalid;
    const n = value * scale, abs = Math.abs(n);
    const exponential = (exponentialBelow !== undefined && abs > 0 && abs < exponentialBelow) ||
      (exponentialAbove !== undefined && abs >= exponentialAbove);
    let result;
    switch (exponential ? 'exponential' : style) {
      case 'fixed': result = n.toFixed(digits); break;
      case 'trim': result = String(Number(n.toFixed(digits))); break;
      case 'significant': result = n.toPrecision(digits); break;
      case 'exponential': result = n.toExponential(digits); break;
      case 'locale': result = n.toLocaleString(locale, {
        minimumFractionDigits: minDigits ?? 0, maximumFractionDigits: maxDigits ?? digits,
        useGrouping: options.grouping ?? true
      }); break;
      default: throw Error('kit.format: invalid style');
    }
    if (sign === 'always' && n >= 0 || sign === 'exceptZero' && n > 0) result = '+' + result;
    else if (sign === 'never') result = result.replace(/^-/, '');
    return prefix + result + suffix;
  };

  K.state = function (input, options = {}) {
    const o = {...options.defaults, ...input};
    return {...o, p: K.number(o.p, {fallback: 1, min: 0, max: 1}),
      t: K.number(o.t), alpha: K.number(o.alpha, {fallback: 1, min: 0, max: 1}),
      labels: options.labels !== 'boolean' && Array.isArray(o.labels) ? o.labels.slice() : o.labels !== false};
  };

  K.register = function (name, api, options = {}) {
    const {optionIndex = 2, methods = ['draw'], prefix = null, collision = 'throw'} = options;
    if (typeof name !== 'string' || !name || prefix !== null && !name.startsWith(prefix))
      throw Error('kit.register: invalid name/prefix');
    if (!api || typeof api !== 'object' || !Number.isInteger(optionIndex) || optionIndex < 1 ||
      !Array.isArray(methods) || !methods.every(k => typeof api[k] === 'function'))
      throw Error('kit.register: invalid API/methods/optionIndex');
    if (!['throw', 'replace'].includes(collision)) throw Error('kit.register: invalid collision policy');
    if (collision === 'throw' && (name in EX || name in EX.pieces))
      throw Error('kit.register: occupied name ' + name);
    if (!attached.has(api)) {
      P.attach(api, name, optionIndex, methods);
      attached.add(api);
    }
    EX[name] = api;
    EX.pieces[name] = api;
    return api;
  };

  K.view = function (ctx, options, draw) {
    const {view = {}, origin = [0, 0], scaleMin = .001, scaleMax = Infinity,
      invalidScale = 'clamp', alpha = 1, cap = 'round', join = 'round',
      dash = null, skip = false} = options;
    if (skip) return;
    const V = view || {};
    const valid = Number.isFinite(V.s) && V.s >= scaleMin && V.s <= scaleMax;
    if (!valid && invalidScale === 'skip') return;
    const s = !valid && invalidScale === 'fallback' ? 1 :
      K.number(V.s, {fallback: 1, min: scaleMin, max: scaleMax});
    const previous = sessions.get(ctx);
    if (!previous) sessions.set(ctx, {stack: [], names: new Map()});
    try {
      return isolated(ctx, true, () => {
        ctx.translate(K.number(V.ox, {fallback: origin[0]}), K.number(V.oy, {fallback: origin[1]}));
        ctx.scale(s, s);
        ctx.globalAlpha *= alpha;
        if (cap !== null) ctx.lineCap = cap;
        if (join !== null) ctx.lineJoin = join;
        if (dash !== null) ctx.setLineDash(dash);
        return draw();
      });
    } finally { if (!previous) sessions.delete(ctx); }
  };

  K.progress = function (p, options = {}) {
    const {i = 0, n = 1, spread = .5, resolve = 'after', ease = 'linear'} = options;
    if (!['before', 'after', 'both', 'none'].includes(resolve)) throw Error('kit.progress: invalid resolve');
    if (resolve === 'before' || resolve === 'both') p = P.progress(p);
    p = F.stagger(p, i, n, spread);
    if (resolve === 'after' || resolve === 'both') p = P.progress(p);
    return eased(p, ease, options.back);
  };

  K.scope = function (ctx, options, draw) {
    const {id, kind = 'group', mode = 'part', label, reference = null, naming = 'literal'} = options;
    if (id === undefined || id === null) throw Error('kit.scope: id required');
    if (!['part', 'leaf', 'link', 'fragment'].includes(mode)) throw Error('kit.scope: invalid mode');
    if (naming === 'legacy') {
      if (!P.enabled(ctx)) return draw();
      const value = String(id);
      if (value.includes('/') && value.split('/').every(s => /^[A-Za-z0-9_.+-]+$/.test(s))) {
        const i = value.indexOf('/');
        return K.scope(ctx, {...options, id: value.slice(0, i), kind: 'region', mode: 'part'},
          () => K.scope(ctx, {...options, id: value.slice(i + 1)}, draw));
      }
      const existing = sessions.get(ctx), state = existing || {stack: [], names: new Map()};
      if (!existing) sessions.set(ctx, state);
      try {
        let name = value.trim().replace(/[^a-zA-Z0-9_+.-]+/g, '-').replace(/^-|-$/g, '') || 'detail';
        const top = state.stack.at(-1);
        let ref = reference === true, leafKind = kind;
        if (mode === 'leaf') {
          if (top && kind !== 'label' && kind !== 'title') return draw();
          if (!top && kind === 'label') {
            const match = [...state.names.keys()].find(k => k.toLowerCase() === name.toLowerCase());
            if (match) { name = match; ref = true; leafKind = 'region'; }
          }
        }
        if (top && top.name === name) return draw();
        let parent = top ? top.id : null, full = parent ? parent + '/' + name : name;
        if (ref && !top && state.names.has(name)) {
          const prior = state.names.get(name); full = prior.id; parent = prior.parent;
        }
        const entry = {id: full, name, parent};
        state.names.set(name, entry); state.stack.push(entry);
        try { return P.fragment(ctx, full, leafKind, parent, draw, label ?? value); }
        finally { state.stack.pop(); }
      } finally { if (!existing) sessions.delete(ctx); }
    }
    if (naming !== 'literal') throw Error('kit.scope: invalid naming');
    if (mode === 'link' || mode === 'fragment') return P[mode](ctx, id, kind, reference, draw, label);
    return P[mode](ctx, id, kind, draw, label);
  };

  K.paint = function (ctx, options, draw) {
    const {p = 1, alpha = 1, ease = 'out', alphaMode = 'multiply', baseAlpha = 1,
      anchor = [0, 0], offset = [0, 0], scaleFrom = 1, rise = 0, back = 1.1,
      local = false, skipZero = true} = options;
    if (skipZero && p <= 0) return;
    if (!['multiply', 'set'].includes(alphaMode)) throw Error('kit.paint: invalid alphaMode');
    return isolated(ctx, true, () => {
      const a = eased(p, ease, back) * alpha;
      ctx.globalAlpha = (alphaMode === 'set' ? baseAlpha : ctx.globalAlpha) * a;
      if (local || scaleFrom !== 1 || rise || offset[0] || offset[1]) {
        ctx.translate(anchor[0] + offset[0], anchor[1] + offset[1] + rise * (1 - eased(p, ease, back)));
        if (scaleFrom !== 1) {
          const s = scaleFrom + (1 - scaleFrom) * F.ease.back(p, back); ctx.scale(s, s);
        }
        if (!local) ctx.translate(-anchor[0], -anchor[1]);
      }
      return draw();
    });
  };

  K.hot = function (input, options = {}) {
    const {id = null, index, path, numeric = false, fallback = 0, caseFold = false,
      arrays = 'selectors'} = options;
    const keys = [id, index, path].filter(k => k !== undefined && k !== null);
    const equal = (a, b) => caseFold && typeof a === 'string' && typeof b === 'string' ?
      a.toLowerCase() === b.toLowerCase() : a === b;
    let value = fallback;
    if (keys.some(k => equal(input, k))) value = 1;
    else if (numeric && typeof input === 'number') value = input;
    else if (Array.isArray(input) && arrays === 'selectors') value = input.some(v => keys.some(k => equal(v, k))) ? 1 : fallback;
    else if (input && typeof input === 'object') {
      const key = Object.keys(input).find(k => keys.some(v => equal(k, String(v))));
      if (key !== undefined) value = K.number(input[key], {fallback});
    }
    return P.hot(id, K.number(value, {fallback, min: 0, max: 1}));
  };

  K.text = function (ctx, options) {
    const o = {p: 1, size: 36, weight: 600, color: C.text, align: 'left', base: 'alphabetic',
      shadow: false, enter: 'label', role: 'content', labels: true, leading: 44,
      maxWidth: Infinity, maxLines: Infinity, wrap: false, ellipsis: '…', minSize: 36, ...options};
    if (!annotation(o)) return;
    if (!['label', 'none', 'direct'].includes(o.enter)) throw Error('kit.text: invalid enter');
    return owned(ctx, o, () => isolated(ctx, o.isolate === true, () => {
      const size = Math.max(o.minSize, o.size), layout = o.wrap || Number.isFinite(o.maxWidth);
      let rows = Array.isArray(o.text) ? o.text.map(String) : String(o.text).split('\n');
      if (layout) {
        // Measurement must not leak a font ahead of the authored row paints.
        rows = isolated(ctx, true, () => {
          ctx.font = F.font(size, o.weight);
          if (!o.wrap) return rows;
          const result = [];
          for (const row of rows) {
            let line = '';
            for (const word of row.split(/\s+/)) {
              const next = line ? line + ' ' + word : word;
              if (line && ctx.measureText(next).width > o.maxWidth) { result.push(line); line = word; }
              else line = next;
            }
            result.push(line);
          }
          return result;
        });
      }
      const truncated = rows.length > o.maxLines;
      rows = rows.slice(0, o.maxLines);
      rows.forEach((row, i) => {
        const paint = () => {
          const y = o.y + i * o.leading;
          if (layout) row = isolated(ctx, true, () => {
            ctx.font = F.font(size, o.weight);
            if (ctx.measureText(row).width <= o.maxWidth && !(truncated && i === rows.length - 1)) return row;
            let s = row;
            while (s && ctx.measureText(s + o.ellipsis).width > o.maxWidth) s = s.slice(0, -1);
            return s + o.ellipsis;
          });
          const style = {...o, size};
          if (o.enter === 'label') F.label(ctx, row, o.x, y, o.p, style);
          else if (o.enter === 'none') F.text(ctx, row, o.x, y, style);
          else {
            // Literal Canvas ink preserves B1's style postconditions as well as pixels.
            ctx.font = F.font(size, o.weight); ctx.fillStyle = o.color;
            ctx.textAlign = o.align; ctx.textBaseline = o.base; ctx.fillText(row, o.x, y);
          }
        };
        const descriptor = typeof o.rowPart === 'function' ? o.rowPart(i, row) :
          o.rowPart ? {...o.rowPart, id: o.rowPart.id + i} : null;
        return descriptor ? K.scope(ctx, descriptor, paint) : paint();
      });
    }));
  };

  K.callout = function (ctx, options) {
    const o = {p: 1, t: 0, side: 'right', size: 36, subSize: 36, color: C.amber,
      labels: true, role: 'annotation', out: 0, ...options};
    const enabled = annotation({...o, role: 'annotation'});
    if (!enabled && o.role !== 'name' && o.role !== 'content') return;
    return owned(ctx, o, () => {
      if (enabled) return F.callout(ctx, o);
      const bare = {timing: 'callout', sub: false, ...o.bare};
      const p = bare.timing === 'callout' ? F.seg(o.p, .42, 1) : o.p;
      const alpha = 1 - F.ease.inOut(o.out), align = o.side === 'left' ? 'right' : 'left';
      K.text(ctx, {text: o.text, x: o.lx, y: o.ly, p, size: o.size, align,
        color: o.textColor ?? C.text, alpha, shadow: true,
        enter: bare.timing === 'immediate' ? 'none' : 'label'});
      if (bare.sub && o.sub) K.text(ctx, {text: o.sub, x: o.lx, y: o.ly + 14 + o.subSize + 8,
        p: o.subP ?? F.seg(o.p, .6, 1), size: o.subSize, weight: 400, align,
        color: C.textDim, alpha, shadow: true});
    });
  };

  K.box = function (ctx, options) {
    const {x, y, w, h, radius = 18, fill = C.indigo, stroke = null, width = 2,
      fillAlpha = 1, strokeAlpha = 1, p = 1, isolate = true} = options;
    if (p <= 0) return;
    return owned(ctx, options, () => isolated(ctx, isolate, () => {
      ctx.beginPath(); F.rrect(ctx, x, y, w, h, radius);
      const a = ctx.globalAlpha;
      if (fill !== null) {
        ctx.fillStyle = fill;
        if (fillAlpha !== 1 || p !== 1) ctx.globalAlpha = a * fillAlpha * p;
        ctx.fill();
      }
      if (stroke !== null) {
        ctx.strokeStyle = stroke; ctx.lineWidth = width;
        if (fillAlpha !== 1 || strokeAlpha !== 1 || p !== 1) ctx.globalAlpha = a * strokeAlpha * p;
        ctx.stroke();
      }
      if (fillAlpha !== 1 || strokeAlpha !== 1 || p !== 1) ctx.globalAlpha = a;
    }));
  };

  K.path = function (ctx, options) {
    const {points, stroke = C.blueLt, width = 3, fill = null, closed = false,
      p = 1, trim = false, smooth = false, samples = 8, arrow = false, head = 10,
      headStyle = 'filled', headAngle = .5, dash = null, cap = null, join = null,
      alpha = 1, isolate = true, resetDash = false} = options;
    if (trim && p <= 0) return;
    let pts = smooth ? F.sample(points, closed, samples) : points;
    if (trim) pts = F.sub(F.poly(pts), 0, p).map(q => q.slice(0, 2));
    if (!pts.length) return;
    return owned(ctx, options, () => {
      const result = isolated(ctx, isolate, () => {
        if (alpha !== 1) ctx.globalAlpha *= alpha;
        if (dash !== null) ctx.setLineDash(dash);
        if (options.dashOffset !== undefined) ctx.lineDashOffset = options.dashOffset;
        if (cap !== null) ctx.lineCap = cap;
        if (join !== null) ctx.lineJoin = join;
        ctx.beginPath(); F.line(ctx, pts);
        if (closed) ctx.closePath();
        if (fill !== null) { ctx.fillStyle = fill; ctx.fill(); }
        if (stroke !== null) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
        if (arrow && pts.length >= 2) {
          const b = pts.at(-1), a = pts.at(-2), th = Math.atan2(b[1] - a[1], b[0] - a[0]);
          const vertices = [[b[0] - head * Math.cos(th - headAngle), b[1] - head * Math.sin(th - headAngle)],
            b, [b[0] - head * Math.cos(th + headAngle), b[1] - head * Math.sin(th + headAngle)]];
          ctx.beginPath(); F.line(ctx, vertices);
          if (headStyle === 'open') { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
          else { ctx.closePath(); ctx.fillStyle = stroke; ctx.fill(); }
        }
      });
      if (resetDash) ctx.setLineDash([]);
      return result;
    });
  };

  K.marker = function (ctx, options) {
    const {x, y, rx = 6, ry = rx, rotation = 0, fill = C.tealLt, stroke = null,
      width = 3, p = 1, radiusEase = 'none', alpha = 1, isolate = true,
      clampRadius = false} = options;
    let a = rx, b = ry;
    if (clampRadius) { a = Math.max(0, a); b = Math.max(0, b); }
    if (a < 0 || b < 0) return;
    const factor = radiusEase === 'none' ? 1 : eased(p, radiusEase, options.back);
    a *= factor; b *= factor;
    if (a < 0 || b < 0) return;
    return owned(ctx, options, () => isolated(ctx, isolate, () => {
      if (alpha !== 1) ctx.globalAlpha *= alpha;
      ctx.beginPath();
      if (a === b && rotation === 0 && !own(options, 'ry')) ctx.arc(x, y, a, 0, F.TAU);
      else ctx.ellipse(x, y, a, b, rotation, 0, F.TAU);
      if (fill !== null) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke !== null) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
    }));
  };

  EX.kit = Object.freeze(K);
})();
