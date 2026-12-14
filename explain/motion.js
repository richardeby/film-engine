/* Shared, seekable motion primitives. Load after film.js; no pieces required.
   Public contracts, coordinate conventions and limits: ../MOTION.md.
   Scratch canvases are CPU-backed, cleared at every lease, and never frame state. */
(function (global) {
  'use strict';
  const F = global.FLAT, EX = global.EXPLAIN, C = F.C, TAU = Math.PI * 2;
  const M = {}, pool = [], MAX_LAYERS = 8, MAX_PIXELS = 16777216;
  const fail = message => { throw new RangeError('EXPLAIN.motion: ' + message); };
  const number = (v, fallback) => v === undefined && fallback !== undefined ? fallback : Number.isFinite(v) ? v : fail('expected a finite number');
  const unit = v => F.clamp(number(v, 0));
  const positive = v => number(v) > 0 ? v : fail('expected a positive size or scale');
  const state = (ctx, fn) => { ctx.save(); try { return fn(); } finally { ctx.restore(); } };
  function ease(p, how) {
    p = unit(p);
    if (p === 0 || p === 1) return p;
    const fn = how === undefined ? F.ease.inOut : how === 'linear' ? x => x : typeof how === 'function' ? how : F.ease[how];
    if (typeof fn !== 'function') fail('unknown easing: ' + how);
    return unit(fn(p));
  }
  // Transient mechanism ink is outside semantic part geometry by default.
  // A retained diagram mark can explicitly opt into its caller's part scope.
  const mechanismPaint=(ctx,o,draw)=>EX.parts && !o.partScope
    ? EX.parts.unowned(ctx,draw) : draw(ctx);
  // Every echo is recomputed from the same deterministic clock.
  function moverPoint(value) {
    if (!Array.isArray(value) || value.length !== 2) fail('mover point must be [x,y]');
    return value.map(v => number(v));
  }
  function moverRoute(points) {
    if (!Array.isArray(points) || !points.length || points.length > 4096) fail('mover path needs 1..4096 points');
    const pts = points.map(moverPoint), lengths = pts.slice(1).map((q,i) => Math.hypot(q[0]-pts[i][0],q[1]-pts[i][1]));
    const total = lengths.reduce((a,b) => a+b,0);
    if (!Number.isFinite(total)) fail('mover path length must be finite');
    return p => {
      if (p === 1) return pts[pts.length-1].slice();
      let distance = p * total;
      for (let i=0;i<lengths.length;i++) {
        if (distance<=lengths[i] || i===lengths.length-1) {
          const v=lengths[i] ? distance/lengths[i] : 0;
          return pts[i].map((x,j) => F.lerp(x,pts[i+1][j],v));
        }
        distance-=lengths[i];
      }
      return pts[0].slice();
    };
  }
  M.moverPoint = (points,p,o={}) => moverRoute(points)(ease(p,o.ease === undefined ? 'linear' : o.ease));
  M.mover = function(ctx,time,o={}) {
    time=number(time);
    const start=number(o.start,0), end=o.end===undefined?Infinity:number(o.end);
    if (end<=start) fail('mover end must exceed start');
    const diameter=number(o.diameter,28), size=number(o.size,36), count=number(o.echoes,5), trail=number(o.trail,.25);
    if (diameter<26 || diameter>30) fail('mover diameter must be 26..30');
    if (size<36) fail('mover text size must be at least 36');
    if (!Number.isInteger(count) || (count!==0 && (count<4 || count>6)) || trail<0) fail('mover needs 0 or 4..6 echoes and nonnegative trail seconds');
    const alpha=unit(number(o.alpha,1)), minWidth=number(o.minWidth,0), height=number(o.height,size+10);
    if (minWidth<0 || height<size+8) fail('mover pill dimensions must contain its text');
    if (o.sample!==undefined && typeof o.sample!=='function') fail('mover sample must be a function');
    if (o.position!==undefined && typeof o.position!=='function') fail('mover position must be a function');
    const modes=[o.point!==undefined,o.path!==undefined,o.position!==undefined,o.sample!==undefined].filter(Boolean).length;
    if (modes!==1) fail('mover needs exactly one of point, path, position, sample');
    const route=o.path===undefined?null:moverRoute(o.path), point=o.point===undefined?null:moverPoint(o.point);
    if (route && !Number.isFinite(end)) fail('mover path requires a finite end');
    // Smoothstep is the approved mechanism timing. Other shared easing names
    // and callbacks are opt-in, with exact/clamped endpoints.
    const how=o.ease===undefined?F.smooth:o.ease;
    ease(.5,how);
    if (time<start || time>=end) return;
    const sample=t=>o.sample ? o.sample(t) : {point:point || (o.position ? o.position(t) : route(ease(F.seg(t,start,end),how)))};
    const paint=(t,opacity,echo)=>{
      if(t<start)return;
      const s=sample(t);if(s==null)return;
      const [x,y]=moverPoint(s.point), label=s.label===undefined?o.label:s.label;
      const scale=number(s.scale,1), textAlpha=unit(number(s.textAlpha,1));
      if(scale<0 || scale>1)fail('mover sample scale must be 0..1');
      state(ctx,()=>{
        ctx.globalAlpha*=alpha*opacity*unit(number(s.alpha,1));ctx.fillStyle=o.color || C.amber;
        ctx.beginPath();
        const pill=label!==undefined && label!==null;
        let clippedText=false;
        if(pill || s.width!==undefined || s.height!==undefined){
          ctx.font=F.font(size);
          const measured=pill?ctx.measureText(String(label)).width+24:diameter;
          const w=positive(number(s.width,Math.max(minWidth,measured)))*scale,h=positive(number(s.height,pill?height:diameter))*scale;
          clippedText=w<measured || h<size+8;
          F.rrect(ctx,x-w/2,y-h/2,w,h,h/2);
        }else ctx.arc(x,y,diameter/2*scale,0,TAU);
        ctx.fill();
        if(!echo){
          ctx.strokeStyle=o.outline || C.amberCore;ctx.lineWidth=1.5;ctx.stroke();
          if(label!==undefined && label!==null){
            if(scale<1 || clippedText)ctx.clip();
            ctx.globalAlpha*=textAlpha;
            F.label(ctx,String(label),x,y+size/3,1,{size,align:'center',color:C.ink,shadow:false});
          }
        }
      });
    };
    mechanismPaint(ctx,o,()=>{
      for(let i=count;i>=1;i--)paint(time-i*trail/count,.12*(count+1-i)/count,true);
      paint(time,1,false);
    });
  };
  M.arrival = function(ctx,p,target,o={}) {
    p=unit(p);
    const alpha=unit(number(o.alpha,.55)), width=positive(number(o.width,4)), inset=number(o.inset,3);
    if(inset<width/2)fail('arrival inset must contain its stroke');
    let shape;
    if(Array.isArray(target))target={x:target[0],y:target[1],w:target[2],h:target[3]};
    if(!target || typeof target!=='object')fail('arrival needs a rect or circle');
    if(target.r!==undefined){
      const x=number(target.x),y=number(target.y),r=positive(target.r)-inset;
      if(r<=0)fail('arrival circle is smaller than its inset');
      shape=()=>ctx.arc(x,y,r,0,TAU);
    }else{
      const b=box(target),w=b.w-2*inset,h=b.h-2*inset;
      if(w<=0 || h<=0)fail('arrival rect is smaller than its inset');
      const radius=number(o.radius,Math.min(18,h/3));
      if(radius<0)fail('arrival radius must be nonnegative');
      shape=()=>F.rrect(ctx,b.x+inset,b.y+inset,w,h,Math.min(radius,w/2,h/2));
    }
    if(p<=0 || p>=1)return;
    mechanismPaint(ctx,o,()=>state(ctx,()=>{
      ctx.globalAlpha*=alpha*Math.sin(Math.PI*p)**2;ctx.strokeStyle=o.color || C.amberCore;ctx.lineWidth=width;
      ctx.beginPath();shape();ctx.stroke();
    }));
  };
  function dimensions(W, H) {
    if (!Number.isInteger(W) || !Number.isInteger(H) || W < 1 || H < 1 || W * H > MAX_PIXELS)
      fail('canvas dimensions must be positive integers, at most 16,777,216 pixels');
    return [W, H];
  }
  const sizeOf = (ctx, o = {}) => dimensions(o.W === undefined ? ctx.canvas.width : o.W, o.H === undefined ? ctx.canvas.height : o.H);
  function reset(c, W, H) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    c.filter = 'none'; c.shadowBlur = 0; c.shadowColor = 'rgba(0,0,0,0)'; c.shadowOffsetX = 0; c.shadowOffsetY = 0;
    c.setLineDash([]); c.lineDashOffset = 0; c.lineWidth = 1; c.lineCap = 'butt'; c.lineJoin = 'miter'; c.miterLimit = 10;
    c.fillStyle = '#000000'; c.strokeStyle = '#000000'; c.font = '10px sans-serif';
    c.textAlign = 'start'; c.textBaseline = 'alphabetic'; c.direction = 'inherit';
    c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    c.clearRect(0, 0, W, H); c.beginPath();
  }
  function lease(W, H) {
    dimensions(W, H);
    let layer = pool.find(x => !x.busy);
    if (!layer) {
      if (pool.length >= MAX_LAYERS) fail('nested drawing exhausted the eight CPU layers');
      let canvas;
      if (typeof global.OffscreenCanvas === 'function') canvas = new global.OffscreenCanvas(W, H);
      else if (global.document && global.document.createElement) canvas = global.document.createElement('canvas');
      else throw new Error('EXPLAIN.motion: CPU Canvas2D needs OffscreenCanvas or document.createElement');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d', { willReadFrequently: true, alpha: true });
      if (!ctx) throw new Error('EXPLAIN.motion: CPU 2D context unavailable');
      layer = { canvas, ctx, busy: false }; pool.push(layer);
    }
    if (layer.canvas.width !== W) layer.canvas.width = W;
    if (layer.canvas.height !== H) layer.canvas.height = H;
    reset(layer.ctx, W, H); layer.busy = true;
    return layer;
  }
  function layers(n, W, H, fn) {
    const held = [];
    try { for (let i = 0; i < n; i++) held.push(lease(W, H)); return fn(held); }
    finally { held.forEach(x => { x.busy = false; }); }
  }
  function draw(layer, callback, ...args) {
    if (typeof callback !== 'function') fail('drawing callback required');
    let failed = false;
    layer.ctx.save();
    try { return callback(layer.ctx, ...args); }
    catch (error) { failed = true; throw error; }
    finally {
      layer.ctx.restore();
      // A throwing piece may have left its own saves/clips open. Discard that
      // scratch state so a later frame cannot inherit it; preserve the error.
      if (failed) layer.canvas.width = layer.canvas.width;
    }
  }
  function image(ctx, layer, alpha = 1) {
    if (alpha <= 0) return;
    state(ctx, () => { ctx.globalAlpha *= unit(alpha); ctx.drawImage(layer.canvas, 0, 0); });
  }
  function callback(ctx, W, H, fn, alpha = 1) {
    if (alpha <= 0) return;
    layers(1, W, H, ([L]) => { draw(L, fn); image(ctx, L, alpha); });
  }
  function clipFrame(ctx, W, H, fn) {
    return state(ctx, () => { ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip(); return fn(); });
  }
  function box(b) {
    if (!b || !['x', 'y', 'w', 'h'].every(k => Number.isFinite(b[k])) || b.w <= 0 || b.h <= 0)
      fail('box must be {x,y,w,h}, with positive width and height');
    return { x: b.x, y: b.y, w: b.w, h: b.h };
  }
  const center = b => [b.x + b.w / 2, b.y + b.h / 2];
  function focus(o, W, H) {
    const b = o.box ? box(o.box) : null, p = b ? center(b) : o.focus || [W / 2, H / 2];
    if (!Array.isArray(p) || p.length < 2 || !p.slice(0, 2).every(Number.isFinite)) fail('focus must be [x,y]');
    return { x: p[0], y: p[1], zoom: o.zoom === undefined ? b ? Math.max(1, Math.min(W / b.w, H / b.h)) : 4 : positive(o.zoom) };
  }
  function path(ctx, P) { ctx.beginPath(); F.line(ctx, P); ctx.closePath(); }
  function bounds(P) {
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const x = Math.min(...xs), y = Math.min(...ys);
    return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
  }
  // A bounded, CPU-only soft mask. Nested outline fills approximate a feather
  // without a hard clip or browser-dependent filter/shadow implementation.
  function feather(ctx, P, soft) {
    const b = bounds(P), [x, y] = center(b), radius = Math.max(1, Math.min(b.w, b.h) / 2);
    if (!soft) { ctx.fillStyle = '#fff'; path(ctx, P); ctx.fill(); return; }
    state(ctx, () => {
      ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#fff';
      const n = 32, weights = Array.from({ length: n }, (_, i) => Math.exp(-4.5 * (2 * (i + .5) / n - 1) ** 2));
      const sum = weights.reduce((a, b) => a + b, 0);
      for (let i = 0; i < n; i++) {
        const s = Math.max(.001, 1 + (2 * (i + .5) / n - 1) * soft / radius);
        ctx.globalAlpha = weights[i] / sum;
        path(ctx, P.map(q => [x + (q[0] - x) * s, y + (q[1] - y) * s])); ctx.fill();
      }
    });
  }
  function zoomIn(ctx, W, H, p, from, to, o) {
    const f = focus(o, W, H), e = ease(p, o.ease), ft = number(o.fromTime, number(o.t, 0)), tt = number(o.toTime, number(o.t, 0));
    const V = F.zoomView(F.view(W / 2, H / 2, 1, W, H), F.view(f.x, f.y, f.zoom, W, H), e, W, H);
    layers(2, W, H, ([A, B]) => {
      // Geometry is rerun at the current view, never enlarged from a cached shot.
      draw(A, c => {
        if (o.redraw) o.redraw(c, V, ft);
        else { c.translate(V.ox, V.oy); c.scale(V.s, V.s); from(c, ft, V); }
      }); image(ctx, A);
      const q = ease(F.seg(p, .08, 1), o.ease);
      if (!q) return;
      const x = V.ox + f.x * V.s, y = V.oy + f.y * V.s, soft = Math.max(0, number(o.soft, 44));
      const far = Math.max(Math.hypot(x, y), Math.hypot(W - x, y), Math.hypot(x, H - y), Math.hypot(W - x, H - y));
      let P;
      if (o.path) {
        const source = outline(o.path), b = bounds(source), r = Math.max(1, Math.min(b.w, b.h) / 2);
        // First reveal retains the authored outline; the final expansion covers
        // the frame even for strongly concave outlines (then crossfades to full).
        const k = q * (1 + (far + soft) / r * 2);
        P = source.map(a => [x + (a[0] - f.x) * k, y + (a[1] - f.y) * k]);
      } else P = M.shapes.circle(x, y, Math.max(.001, (far + soft * 2) * q));
      draw(B, to, tt);
      layers(1, W, H, ([mask]) => {
        if (o.lensMask) {
          const b = bounds(outline(o.path)), r = Math.max(1,Math.min(b.w,b.h)/2), k = q*(1+(far+soft)/r*2);
          draw(mask,c=>o.lensMask(c,[k,0,0,k,x-k*f.x,y-k*f.y]));
          mask.ctx.globalCompositeOperation='source-in';mask.ctx.fillStyle='#fff';mask.ctx.fillRect(0,0,W,H);
          mask.ctx.globalCompositeOperation='source-over';
          if(soft)layers(1,W,H,([blurred])=>{
            softened(blurred.ctx,mask,soft/47,W,H,1);mask.ctx.clearRect(0,0,W,H);image(mask.ctx,blurred);
          });
        } else feather(mask.ctx, P, soft);
        // Smooth coverage guarantee for concave/offset part paths; no final pop.
        const cover = ease(F.seg(p, .72, 1));
        if (cover) { mask.ctx.globalAlpha = cover; mask.ctx.fillStyle = '#fff'; mask.ctx.fillRect(0, 0, W, H); }
        state(B.ctx, () => { B.ctx.globalCompositeOperation = 'destination-in'; B.ctx.drawImage(mask.canvas, 0, 0); });
      }); image(ctx, B);
    });
  }
  // Downsample into one bounded scratch surface, then upscale with smoothing.
  function softened(ctx, L, amount, W, H, alpha) {
    if (amount <= 0.000001) { image(ctx, L, alpha); return; }
    const factor = 1 + amount * 47, w = Math.max(1, Math.round(W / factor)), h = Math.max(1, Math.round(H / factor));
    layers(1, w, h, ([small]) => {
      small.ctx.drawImage(L.canvas, 0, 0, W, H, 0, 0, w, h);
      state(ctx, () => { ctx.globalAlpha *= alpha; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(small.canvas, 0, 0, w, h, 0, 0, W, H); });
    });
  }
  const kinds = ['cut', 'crossfade', 'dip', 'wipe', 'iris', 'push', 'slide', 'zoom-into', 'zoom-out', 'lens', 'focus-pull'];
  M.kinds = Object.freeze(kinds.slice());
  M.transition = function (ctx, W, H, p, o = {}) {
    dimensions(W, H); p = unit(p);
    const kind = o.kind || 'crossfade', e = ease(p, o.ease), t = number(o.t, 0);
    if (!kinds.includes(kind)) fail('unknown transition: ' + kind);
    const ft = number(o.fromTime, t), tt = number(o.toTime, t);
    return clipFrame(ctx, W, H, () => {
      if (p === 0 || p === 1 || kind === 'cut') {
        const end = p === 1 || (p !== 0 && kind === 'cut' && p >= unit(number(o.at, 0.5)));
        callback(ctx, W, H, c => (end ? o.to : o.from)(c, end ? tt : ft)); return;
      }
      if (kind === 'zoom-into' || kind === 'zoom-out') {
        if (kind === 'zoom-into') zoomIn(ctx, W, H, p, o.from, o.to, o);
        else zoomIn(ctx, W, H, 1 - p, o.to, o.from, { ...o, fromTime: tt, toTime: ft });
        return;
      }
      layers(2, W, H, ([A, B]) => {
        draw(A, o.from, ft); draw(B, o.to, tt);
        if (kind === 'crossfade') { image(ctx, A); image(ctx, B, e); }
        else if (kind === 'dip') {
          ctx.fillStyle = o.ground || C.ink; ctx.fillRect(0, 0, W, H);
          if (p < 0.5) image(ctx, A, 1 - ease(p * 2, o.ease));
          else image(ctx, B, ease((p - 0.5) * 2, o.ease));
        } else if (kind === 'push' || kind === 'slide') {
          const dir = o.direction || 'left', v = { left: [-W, 0], right: [W, 0], up: [0, -H], down: [0, H] }[dir];
          if (!v) fail('direction must be left, right, up or down');
          state(ctx, () => { if (kind === 'push') ctx.translate(v[0] * e, v[1] * e); image(ctx, A); });
          state(ctx, () => { ctx.translate(-v[0] * (1 - e), -v[1] * (1 - e)); image(ctx, B); });
        } else if (kind === 'wipe') {
          image(ctx, A);
          const dir = o.direction || 'right', horizontal = dir === 'left' || dir === 'right';
          if (!['left', 'right', 'up', 'down'].includes(dir)) fail('direction must be left, right, up or down');
          const length = horizontal ? W : H, soft = Math.max(0, number(o.soft, 64)), edge = -soft / 2 + (length + soft) * e;
          state(B.ctx, () => {
            B.ctx.globalCompositeOperation = 'destination-in';
            if (soft === 0) {
              // destination-in must cover the *whole* canvas, including transparent pixels outside the reveal.
              layers(1, W, H, ([mask]) => {
                mask.ctx.fillStyle = '#fff';
                if (dir === 'right') mask.ctx.fillRect(0, 0, edge, H);
                if (dir === 'left') mask.ctx.fillRect(W - edge, 0, edge, H);
                if (dir === 'down') mask.ctx.fillRect(0, 0, W, edge);
                if (dir === 'up') mask.ctx.fillRect(0, H - edge, W, edge);
                B.ctx.drawImage(mask.canvas, 0, 0);
              });
            } else {
              const lo = edge - soft / 2, hi = edge + soft / 2;
              const g = horizontal ? B.ctx.createLinearGradient(dir === 'right' ? lo : W - lo, 0, dir === 'right' ? hi : W - hi, 0)
                : B.ctx.createLinearGradient(0, dir === 'down' ? lo : H - lo, 0, dir === 'down' ? hi : H - hi);
              g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
              B.ctx.fillStyle = g; B.ctx.fillRect(0, 0, W, H);
            }
          }); image(ctx, B);
        } else if (kind === 'iris' || kind === 'lens') {
          image(ctx, A); const f = focus(o, W, H);
          const radius = Math.max(Math.hypot(f.x, f.y), Math.hypot(W - f.x, f.y), Math.hypot(f.x, H - f.y), Math.hypot(W - f.x, H - f.y)) * e;
          state(ctx, () => {
            ctx.beginPath(); ctx.arc(f.x, f.y, radius, 0, TAU); ctx.clip();
            if (kind === 'lens') {
              const z = F.lerp(positive(number(o.magnify, 1.65)), 1, e);
              ctx.translate(f.x, f.y); ctx.scale(z, z); ctx.translate(-f.x, -f.y);
            }
            image(ctx, B);
          });
          if (kind === 'lens') {
            ctx.strokeStyle = o.ring || C.tealLt; ctx.lineWidth = 4;
            state(ctx, () => { ctx.globalAlpha *= 0.7 * Math.sin(Math.PI * e); ctx.beginPath(); ctx.arc(f.x, f.y, radius, 0, TAU); ctx.stroke(); });
          }
        } else if (kind === 'focus-pull') {
          ctx.fillStyle = o.ground || C.ink; ctx.fillRect(0, 0, W, H);
          softened(ctx, A, e, W, H, 1 - unit(number(o.dim, 0.5)) * e);
          softened(ctx, B, 1 - e, W, H, e);
        }
      });
    });
  };

  M.camera = function (keys, t, o = {}) {
    if (!Array.isArray(keys) || !keys.length) fail('camera requires at least one key');
    t = number(t, 0); const W = positive(number(o.W, 1280)), H = positive(number(o.H, 720));
    const list = keys.map(k => {
      const v = k.V || k, s = positive(v.s);
      const cx = v.cx === undefined ? (W / 2 - number(v.ox)) / s : number(v.cx);
      const cy = v.cy === undefined ? (H / 2 - number(v.oy)) / s : number(v.cy);
      return { t: number(k.t), V: F.view(cx, cy, s, W, H), ease: k.ease, mode: k.mode };
    }).sort((a, b) => a.t - b.t);
    for (let i = 1; i < list.length; i++) if (list[i].t === list[i - 1].t) fail('camera key times must be distinct');
    if (t <= list[0].t) return { ...list[0].V };
    for (let i = 1; i < list.length; i++) if (t < list[i].t) {
      const a = list[i - 1], b = list[i], p = ease(F.seg(t, a.t, b.t), a.ease === undefined ? o.ease : a.ease);
      const mode = a.mode || o.mode || (a.V.s === b.V.s ? 'pan' : 'zoom');
      if (!['pan', 'zoom'].includes(mode)) fail('camera mode must be pan or zoom');
      return (mode === 'pan' ? F.panView : F.zoomView)(a.V, b.V, p, W, H);
    }
    return { ...list[list.length - 1].V };
  };
  function duration(v, fallback, infinite = false) {
    if (v === undefined) return fallback;
    if (infinite && v === Infinity) return v;
    if (!Number.isFinite(v) || v < 0) fail('duration must be nonnegative');
    return v;
  }
  M.build = function (t, o = {}) {
    t = number(t, 0); const at = number(o.at, 0), on = duration(o.in, 1), hold = duration(o.hold, Infinity, true), off = duration(o.out, 1);
    const endOn = at + on, endHold = endOn + hold, end = endHold + off;
    const mode = o.off || 'reverse'; if (!['reverse', 'fade-drop'].includes(mode)) fail('off must be reverse or fade-drop');
    if (t < at) return { p: 0, alpha: 0, y: 0, phase: 'before', active: false };
    if (t < endOn) { const p = ease(F.seg(t, at, endOn), o.ease); return { p, alpha: p > 0 ? 1 : 0, y: 0, phase: 'on', active: p > 0 }; }
    if (t < endHold) return { p: 1, alpha: 1, y: 0, phase: 'hold', active: true };
    if (t < end) { const p = ease(F.seg(t, endHold, end), o.ease);
      return { p: mode === 'reverse' ? 1 - p : 1, alpha: mode === 'reverse' ? 1 : 1 - p,
        y: mode === 'reverse' ? 0 : number(o.drop, 32) * p, phase: 'off', active: true }; }
    return { p: mode === 'reverse' ? 0 : 1, alpha: 0, y: mode === 'reverse' ? 0 : number(o.drop, 32), phase: 'after', active: false };
  };
  M.buildOn = (t, at = 0, dur = 1, o = {}) => M.build(t, { ...o, at, in: dur, hold: Infinity });
  M.buildOff = (t, at = 0, dur = 1, o = {}) => {
    if (t < at) return { p: 1, alpha: 1, y: 0, phase: 'hold', active: true };
    return M.build(t, { ...o, at, in: 0, hold: 0, out: dur });
  };
  M.stagger = (items, t, o = {}) => {
    if (!Array.isArray(items)) fail('stagger needs a list');
    const step = duration(o.step, 0.15), at = number(o.at, 0);
    return items.map((item, i) => ({ item, index: i, ...M.build(t, { ...o, at: at + step * (o.reverse ? items.length - 1 - i : i) }) }));
  };
  M.beats = (sheet, t) => {
    if (!Array.isArray(sheet)) fail('beats needs a list');
    t = number(t, 0);
    return sheet.map(b => {
      const at = number(b.at), dur = duration(b.dur, 1), end = at + dur;
      return { what: b.what, at, dur, p: ease(F.seg(t, at, end), b.ease === undefined ? 'linear' : b.ease),
        phase: t < at ? 'before' : t < end ? 'during' : 'after', active: dur === 0 ? t === at : t >= at && t < end };
    });
  };
  M.beatSheet = sheet => { const copy = sheet.map(b => ({ ...b })); M.beats(copy, 0); return t => M.beats(copy, t); };

  function outline(P, allowPoint = false) {
    if (!Array.isArray(P) || P.length < (allowPoint ? 1 : 3) || P.some(p => !Array.isArray(p) || p.length < 2 || !p.slice(0, 2).every(Number.isFinite)))
      fail('outline must contain at least three finite [x,y] points');
    return P.map(p => [p[0], p[1]]);
  }
  function count(n = 96) { if (!Number.isInteger(n) || n < 3 || n > 512) fail('sample count must be an integer from 3 to 512'); return n; }
  function resample(P, n = 96, internal = false) {
    P = outline(P, internal); n = count(n);
    const L = [0]; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; L.push(L[i] + Math.hypot(a[0] - b[0], a[1] - b[1])); }
    const len = L[L.length - 1]; if (len === 0) return Array.from({ length: n }, () => P[0].slice());
    let j = 0;
    return Array.from({ length: n }, (_, i) => {
      const d = len * i / n; while (j < P.length - 1 && L[j + 1] <= d) j++;
      const a = P[j], b = P[(j + 1) % P.length], u = (d - L[j]) / (L[j + 1] - L[j] || 1);
      return [F.lerp(a[0], b[0], u), F.lerp(a[1], b[1], u)];
    });
  }
  M.resample = (P, n) => resample(P, n);
  function match(A, B) {
    const n = A.length; let best = Infinity, offset = 0, winding = 1;
    for (const dir of [1, -1]) for (let k = 0; k < n; k++) {
      let cost = 0;
      for (let i = 0; i < n; i++) { const b = B[(k + dir * i + n) % n]; cost += (A[i][0] - b[0]) ** 2 + (A[i][1] - b[1]) ** 2; }
      if (cost < best) { best = cost; offset = k; winding = dir; }
    }
    return B.map((_, i) => B[(offset + winding * i + n) % n]);
  }
  function points(A, B, p, o = {}, internal = false) {
    const a = resample(A, o.samples, internal), b = match(a, resample(B, o.samples, internal)), e = ease(p, o.ease);
    return a.map((q, i) => [F.lerp(q[0], b[i][0], e), F.lerp(q[1], b[i][1], e)]);
  }
  M.morphPoints = (A, B, p, o = {}) => points(A, B, p, o);
  function color(c) {
    if (c === null || c === 'transparent') return [0, 0, 0, 0];
    if (typeof c !== 'string') fail('morph colours must be hex, rgb(a), null or transparent');
    let m = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(c);
    if (m) { let h = m[1]; if (h.length < 5) h = [...h].map(x => x + x).join('');
      return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
    m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(c);
    if (m && m.slice(1).filter(x => x !== undefined).every(x => Number.isFinite(+x)))
      return [F.clamp(+m[1], 0, 255), F.clamp(+m[2], 0, 255), F.clamp(+m[3], 0, 255), m[4] === undefined ? 1 : unit(+m[4])];
    fail('unsupported morph colour: ' + c);
  }
  function lab(rgb) {
    const [r, g, b] = rgb.map(x => { x /= 255; return x <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4; });
    const l = Math.cbrt(.4122214708*r + .5363325363*g + .0514459929*b);
    const m = Math.cbrt(.2119034982*r + .6806995451*g + .1073969566*b);
    const s = Math.cbrt(.0883024619*r + .2817188376*g + .6299787005*b);
    return [.2104542553*l + .793617785*m - .0040720468*s, 1.9779984951*l - 2.428592205*m + .4505937099*s, .0259040371*l + .7827717662*m - .808675766*s];
  }
  function rgb([L, a, b]) {
    const l = (L + .3963377774*a + .2158037573*b)**3, m = (L - .1055613458*a - .0638541728*b)**3, s = (L - .0894841775*a - 1.291485548*b)**3;
    return [4.0767416621*l - 3.3077115913*m + .2309699292*s, -1.2684380046*l + 2.6097574011*m - .3413193965*s, -.0041960863*l - .7034186147*m + 1.707614701*s].map(x => {
      x = F.clamp(x); return Math.round(255 * (x <= .0031308 ? 12.92*x : 1.055*x**(1/2.4) - .055));
    });
  }
  function blend(a, b, e, via) {
    if (via !== undefined) return e <= .5 ? blend(a, via, e * 2) : blend(via, b, e * 2 - 1);
    const A = color(a), B = color(b), alpha = F.lerp(A[3], B[3], e), la = lab(A.slice(0, 3)), lb = lab(B.slice(0, 3));
    const result = rgb(la.map((v, i) => alpha ? F.lerp(v * A[3], lb[i] * B[3], e) / alpha : 0));
    return `rgba(${result.join(',')},${alpha})`;
  }
  M.mixColor = (a, b, p, o = {}) => blend(a, b, unit(p), o.via);
  function paint(ctx, P, e, o, alpha) {
    state(ctx, () => {
      ctx.globalAlpha *= unit(number(o.alpha, 1)) * alpha; ctx.beginPath(); F.line(ctx, P); ctx.closePath();
      const a = o.fillA === undefined ? C.teal : o.fillA, b = o.fillB === undefined ? a : o.fillB;
      ctx.fillStyle = blend(a, b, e, o.via); ctx.fill();
      const sa = o.strokeA === undefined ? null : o.strokeA, sb = o.strokeB === undefined ? sa : o.strokeB;
      if (sa !== null || sb !== null) { ctx.strokeStyle = blend(sa, sb, e, o.strokeVia); ctx.lineWidth = positive(number(o.width, 3)); ctx.lineJoin = 'round'; ctx.stroke(); }
    });
  }
  // Text ink uses disjoint fade windows; a drawing may reset globalAlpha.
  // The proxy applies the multiplier at the actual text paint operation.
  function textFade(ctx,alpha) {
    return new Proxy(ctx,{get(target,key){
      const value=target[key];
      if(key==='fillText'||key==='strokeText')return (...args)=>{target.save();try{target.globalAlpha*=alpha;return value.apply(target,args);}finally{target.restore();}};
      return typeof value==='function'?value.bind(target):value;
    },set(target,key,value){target[key]=value;return true;}});
  }
  const textWeights=e=>[1-F.smooth(F.seg(e,0,.4)),F.smooth(F.seg(e,.6,1))];
  M.morph = function (ctx, A, B, p, o = {}) {
    p = unit(p); const P = points(A, B, p, o), e = ease(p, o.ease), [W, H] = sizeOf(ctx, o);
    if (p === 0 && o.drawFrom) { callback(ctx, W, H, o.drawFrom, unit(number(o.alpha, 1))); return P; }
    if (p === 1 && o.drawTo) { callback(ctx, W, H, o.drawTo, unit(number(o.alpha, 1))); return P; }
    const current = bounds(P);
    if (o.drawFrom || o.drawTo) layers(2, W, H, ([surface,L]) => {
      paint(surface.ctx,P,e,{...o,alpha:1},1);
      L.ctx.globalCompositeOperation = 'lighter';
      for (const [fn, shape, weight, textAlpha] of [[o.drawFrom, A, 1-e,textWeights(e)[0]], [o.drawTo, B, e,textWeights(e)[1]]]) if (fn && weight) {
        callback(L.ctx, W, H, c => { path(c, P); c.clip(); mapping(c, bounds(shape), current); fn(textFade(c,textAlpha)); }, weight);
      }
      image(surface.ctx,L);image(ctx,surface,unit(number(o.alpha,1)));
    }); else paint(ctx,P,e,o,1);
    return P;
  };
  // Minimum-cost one-to-one assignment (Hungarian), with stable input-order ties.
  function assignment(cost) {
    const n = cost.length, m = cost[0].length, u = Array(n + 1).fill(0), v = Array(m + 1).fill(0), p = Array(m + 1).fill(0), way = Array(m + 1).fill(0);
    for (let i = 1; i <= n; i++) {
      p[0] = i; let j0 = 0; const min = Array(m + 1).fill(Infinity), used = Array(m + 1).fill(false);
      do {
        used[j0] = true; const i0 = p[j0]; let delta = Infinity, j1 = 0;
        for (let j = 1; j <= m; j++) if (!used[j]) {
          const cur = cost[i0 - 1][j - 1] - u[i0] - v[j]; if (cur < min[j]) { min[j] = cur; way[j] = j0; }
          if (min[j] < delta) { delta = min[j]; j1 = j; }
        }
        for (let j = 0; j <= m; j++) { if (used[j]) { u[p[j]] += delta; v[j] -= delta; } else min[j] -= delta; }
        j0 = j1;
      } while (p[j0]);
      do { const j1 = way[j0]; p[j0] = p[j1]; j0 = j1; } while (j0);
    }
    const out = Array(n); for (let j = 1; j <= m; j++) if (p[j]) out[p[j] - 1] = j - 1; return out;
  }
  function centroid(P) {
    const S = resample(P, 48); return S.reduce((v, p) => [v[0] + p[0] / S.length, v[1] + p[1] / S.length], [0, 0]);
  }
  function halfPlane(P, axis, bound, keepAbove) {
    const out = [], value = p => p[axis] - bound, inside = p => keepAbove ? value(p) >= -1e-9 : value(p) <= 1e-9;
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], ia = inside(a), ib = inside(b);
      if (ia) out.push(a.slice());
      if (ia !== ib) { const q = value(a) / (value(a) - value(b)); out.push([F.lerp(a[0], b[0], q), F.lerp(a[1], b[1], q)]); }
    }
    return out;
  }
  function pairs(As, Bs) {
    if (As.length > Bs.length) return pairs(Bs, As).map(pair => [pair[1], pair[0]]);
    const ac = As.map(centroid), bc = Bs.map(centroid), cost = ac.map(a => bc.map(b => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2));
    const selected = assignment(cost), owners = Array(Bs.length).fill(-1);
    selected.forEach((j, i) => { owners[j] = i; });
    owners.forEach((x, j) => { if (x === -1) { let i = 0; for (let k = 1; k < As.length; k++) if (cost[k][j] < cost[i][j]) i = k; owners[j] = i; } });
    const result = [];
    As.forEach((A, i) => {
      const group = owners.map((x, j) => x === i ? j : -1).filter(j => j >= 0);
      if (group.length === 1) { result.push([A, Bs[group[0]]]); return; }
      const spread = axis => Math.max(...group.map(j => bc[j][axis])) - Math.min(...group.map(j => bc[j][axis]));
      const axis = spread(0) >= spread(1) ? 0 : 1; group.sort((j, k) => bc[j][axis] - bc[k][axis] || j - k);
      const lo = Math.min(...A.map(p => p[axis])), hi = Math.max(...A.map(p => p[axis]));
      group.forEach((j, k) => {
        let part = halfPlane(A, axis, F.lerp(lo, hi, k / group.length), true);
        part = halfPlane(part, axis, F.lerp(lo, hi, (k + 1) / group.length), false);
        result.push([part.length ? part : [ac[i]], Bs[j]]);
      });
    });
    return result;
  }
  M.morphMany = function (As, Bs, p, o = {}) {
    if (![As, Bs].every(list => Array.isArray(list) && list.length > 0 && list.length <= 32)) fail('morphMany requires 1 to 32 outlines at each end');
    const a = As.map(P => outline(P)), b = Bs.map(P => outline(P));
    return pairs(a, b).map(([A, B]) => points(A, B, p, o, true));
  };
  const shapes = M.shapes = {};
  shapes.ellipse = (cx, cy, rx, ry, n = 96) => {
    number(cx); number(cy); positive(rx); positive(ry); count(n);
    return Array.from({ length: n }, (_, i) => [cx + rx * Math.cos(i * TAU / n), cy + ry * Math.sin(i * TAU / n)]);
  };
  shapes.circle = (cx, cy, r, n) => shapes.ellipse(cx, cy, r, r, n);
  shapes.box = (x, y, w, h) => { box({ x, y, w, h }); return [[x, y], [x + w, y], [x + w, y + h], [x, y + h]]; };
  shapes.roundedBox = (x, y, w, h, r = 16, n = 96) => {
    box({ x, y, w, h }); count(n); r = Math.min(Math.max(0, number(r)), w / 2, h / 2);
    if (!r) return resample(shapes.box(x, y, w, h), n);
    const P = [], k = Math.max(2, Math.ceil(n / 4));
    [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]].forEach(([cx, cy, angle]) => {
      for (let i = 0; i <= k; i++) { const a = angle + i / k * Math.PI / 2; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
    }); return resample(P, n);
  };
  shapes.polygon = (cx, cy, r, sides = 6, rotation = -Math.PI / 2) => {
    count(sides); number(cx); number(cy); positive(r); number(rotation);
    return Array.from({ length: sides }, (_, i) => [cx + r * Math.cos(rotation + i * TAU / sides), cy + r * Math.sin(rotation + i * TAU / sides)]);
  };
  shapes.star = (cx, cy, outer, inner = outer * 0.45, tips = 5, rotation = -Math.PI / 2) => {
    number(cx); number(cy); positive(outer); positive(inner); number(rotation); count(tips * 2);
    if (!Number.isInteger(tips) || tips < 2) fail('star needs at least two integer tips');
    return Array.from({ length: tips * 2 }, (_, i) => { const a = rotation + i * Math.PI / tips, r = i % 2 ? inner : outer; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
  };
  shapes.capsule = (ax, ay, bx, by, r, n = 96) => {
    [ax, ay, bx, by].forEach(x => number(x)); positive(r); count(n);
    if (ax === bx && ay === by) return shapes.circle(ax, ay, r, n);
    const a = Math.atan2(by - ay, bx - ax), k = Math.ceil(n / 2), P = [];
    for (const [x, y, start] of [[ax, ay, a + Math.PI / 2], [bx, by, a - Math.PI / 2]])
      for (let i = 0; i <= k; i++) { const u = start + i / k * Math.PI; P.push([x + Math.cos(u) * r, y + Math.sin(u) * r]); }
    return resample(P, n);
  };

  function roundPath(ctx, b, r) { ctx.beginPath(); F.rrect(ctx, b.x, b.y, b.w, b.h, Math.max(0, r)); }
  function mapping(ctx, a, b) { ctx.translate(b.x, b.y); ctx.scale(b.w / a.w, b.h / a.h); ctx.translate(-a.x, -a.y); }
  M.unfold = function (ctx, p, o = {}) {
    p = unit(p); const a = box(o.fromBox), [W, H] = sizeOf(ctx, o), b = o.window ? box(o.toBox) : { x: 0, y: 0, w: W, h: H }, e = ease(p, o.ease);
    const current = { x: F.lerp(a.x, b.x, e), y: F.lerp(a.y, b.y, e), w: F.lerp(a.w, b.w, e), h: F.lerp(a.h, b.h, e) };
    const rs = Array.isArray(o.radius) ? o.radius : [number(o.radius, 18), number(o.radius, 18)];
    if (rs.length !== 2 || rs.some(r => !Number.isFinite(r) || r < 0)) fail('radius must be nonnegative or [from,to]');
    const radius = F.lerp(rs[0], o.window ? rs[1] : 0, e), fromAlpha = 1 - ease(F.seg(p, 0, 0.32)), build = ease(F.seg(p, 0.16, 0.9));
    if (p === 1 && !o.window) { state(ctx, () => o.drawTo(ctx, 1)); return { box: b, radius: 0, p: 1, fromAlpha: 0 }; }
    if (p > 0 && p < 1) state(ctx, () => { roundPath(ctx, current, radius); ctx.fillStyle = o.ground || C.navy; ctx.fill(); });
    if (fromAlpha > 0) callback(ctx, W, H, c => { roundPath(c, current, radius); c.clip(); mapping(c, a, current); o.drawFrom(c); }, fromAlpha);
    if (build > 0) callback(ctx, W, H, c => {
      roundPath(c, current, radius); c.clip(); c.fillStyle = o.ground || C.navy; c.fillRect(current.x, current.y, current.w, current.h);
      mapping(c, b, current); o.drawTo(c, build);
    }, ease(F.seg(p, 0.16, 0.42)));
    return { box: current, radius, p: build, fromAlpha };
  };
  M.fold = (ctx, p, o) => M.unfold(ctx, 1 - unit(p), o);
  M.pullOut = function (ctx, p, o = {}) {
    p = unit(p); const b = box(o.box), [cx, cy] = center(b), to = o.to || {}, [W, H] = sizeOf(ctx, o), e = ease(p, o.ease);
    const x = F.lerp(cx, number(to.x, cx), e), y = F.lerp(cy, number(to.y, cy), e), scale = Math.exp(Math.log(positive(number(to.scale, 1.8))) * e);
    const alpha = 1 - unit(number(o.dim, 0.72)) * e;
    callback(ctx, W, H, c => o.drawRest(c, alpha));
    if (o.shadow !== false && p > 0) state(ctx, () => {
      const sh = o.shadow && typeof o.shadow === 'object' ? o.shadow : {}, blur = Math.max(0, number(sh.blur, 26)), inheritedAlpha = ctx.globalAlpha;
      // Six translucent expanded silhouettes approximate a soft box shadow, with no filter or GPU path.
      for (let i = 6; i > 0; i--) {
        const pad = blur * i / 6 * e, dx = number(sh.x, 0) * e, dy = number(sh.y, 16) * e;
        ctx.globalAlpha = inheritedAlpha * unit(number(sh.alpha, 0.32)) * e / 6;
        ctx.fillStyle = sh.color || '#000000'; roundPath(ctx, { x: x - b.w * scale / 2 + dx - pad, y: y - b.h * scale / 2 + dy - pad, w: b.w * scale + pad * 2, h: b.h * scale + pad * 2 }, number(o.radius, 16) + pad); ctx.fill();
      }
    });
    callback(ctx, W, H, c => {
      c.translate(x, y); c.scale(scale, scale); c.translate(-cx, -cy);
      if (o.clip !== false) { roundPath(c, b, number(o.radius, 16)); c.clip(); }
      o.drawPart(c);
    });
    return { x, y, scale, restAlpha: alpha };
  };
  M.putBack = (ctx, p, o) => M.pullOut(ctx, 1 - unit(p), o);

  // Parts adapters. Capture the piece, not this compositor. All movements go
  // through native part options: no rectangular extraction, no source crop.
  const identity = () => [1, 0, 0, 1, 0, 0];
  const mul = (a, b) => [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]];
  const at = (m, p) => [m[0]*p[0]+m[2]*p[1]+m[4], m[1]*p[0]+m[3]*p[1]+m[5]];
  function inverse(m) {
    const d = m[0]*m[3]-m[1]*m[2];
    // A just-opening lens legitimately has a tiny, nonzero determinant. An
    // absolute epsilon would reject valid positive scales near reveal onset.
    if (d === 0 || !Number.isFinite(d)) fail('part has a collapsed or nonfinite transform');
    return [m[3]/d,-m[1]/d,-m[2]/d,m[0]/d,(m[2]*m[5]-m[3]*m[4])/d,(m[1]*m[4]-m[0]*m[5])/d];
  }
  function options(base = {}) { return { ...base, parts: Object.fromEntries(Object.entries(base.parts || {}).map(([id, o]) => [id, { ...o }])) }; }
  function part(source) {
    if (!EX.parts || !source || typeof source.draw !== 'function' || typeof source.id !== 'string') fail('part requires {draw, base, id} and EXPLAIN.parts');
    const base = options(source.base), all = EX.parts.capture(c => source.draw(c, base)), selected = all.find(x => x.id === source.id);
    if (!selected) fail('unknown part id: ' + source.id);
    box(selected.box);
    const byId = new Map(all.map(x => [x.id, x])), subtree = all.filter(n => {
      for (let a = n; a; a = byId.get(a.parent)) if (a.id === selected.id) return true;
      return false;
    });
    const neutral = options(base);
    for (const o of Object.values(neutral.parts)) { o.dx = 0; o.dy = 0; o.scale = 1; o.rotate = 0; delete o.origin; }
    const spatial = Object.values(base.parts).some(o => o.dx || o.dy || o.rotate || (o.scale !== undefined && o.scale !== 1));
    const raw = spatial ? EX.parts.capture(c => source.draw(c, neutral)) : all, rawById = new Map(raw.map(n => [n.id, n])), matrices = new Map();
    function matrix(id) {
      if (!byId.has(id)) return identity();
      if (matrices.has(id)) return matrices.get(id);
      const n = rawById.get(id), parent = matrix(n.parent), o = base.parts[id] || {}, origin = o.origin;
      const pivot = origin ? Array.isArray(origin) ? origin : [origin.x, origin.y] : at(parent, n.anchor);
      const angle = number(o.rotate, 0), scale = number(o.scale, 1), c = Math.cos(angle)*scale, s = Math.sin(angle)*scale;
      const local = [c,s,-s,c,pivot[0]-c*pivot[0]+s*pivot[1]+number(o.dx,0),pivot[1]-s*pivot[0]-c*pivot[1]+number(o.dy,0)];
      const m = mul(local, parent); matrices.set(id, m); return m;
    }
    all.forEach(n => matrix(n.id));
    return { source, base, all, byId, selected, subtree, matrices, matrix };
  }
  function selectedOptions(d) { const o = options(d.base); o.only = [d.selected.id]; return o; }
  function restOptions(d) { const o = options(d.base); o.except = [...(o.except || []), d.selected.id]; return o; }
  // Compose desired screen movements with existing ancestor transforms. Child
  // dx/dy are screen-space in parts.js, so composing only the root is insufficient.
  function moved(d, changes, select = true) {
    const o = select ? selectedOptions(d) : options(d.base), desired = new Map(), movements = new Map();
    function visit(n) {
      if (desired.has(n.id)) return desired.get(n.id);
      const parent = d.byId.get(n.parent);
      if (parent && d.subtree.includes(parent)) visit(parent);
      const D = changes.get(n.id) || movements.get(n.parent) || identity(); movements.set(n.id, D);
      const total = mul(D, d.matrix(n.id)), parentTotal = desired.get(n.parent) || d.matrix(n.parent), local = mul(total, inverse(parentTotal));
      o.parts[n.id] = { ...(o.parts[n.id] || {}), origin: [0, 0], dx: local[4], dy: local[5], scale: Math.hypot(local[0], local[1]), rotate: Math.atan2(local[1], local[0]) };
      desired.set(n.id, total); return total;
    }
    d.subtree.forEach(visit); return o;
  }
  function fit(a, b) {
    const [ax, ay] = center(a), [bx, by] = center(b), s = Math.min(b.w/a.w, b.h/a.h);
    return [s, 0, 0, s, bx-s*ax, by-s*ay];
  }
  const lerpBox = (a, b, e) => Object.fromEntries(['x','y','w','h'].map(k => [k, F.lerp(a[k], b[k], e)]));
  function shadowPart(ctx, W, H, d, opts, e, shadow) {
    if (shadow === false || !e) return;
    const sh = typeof shadow === 'object' && shadow ? shadow : {};
    layers(2, W, H, ([ink, soft]) => {
      draw(ink, c => d.source.draw(c, opts));
      ink.ctx.globalCompositeOperation = 'source-in'; ink.ctx.fillStyle = sh.color || '#000000'; ink.ctx.fillRect(0, 0, W, H);
      softened(soft.ctx, ink, Math.max(0, number(sh.blur, 24))/47, W, H, 1);
      state(ctx, () => { ctx.translate(number(sh.x, 0)*e, number(sh.y, 16)*e); image(ctx, soft, unit(number(sh.alpha, .32))*e); });
    });
  }
  M.pullOutPart = function (ctx, p, o = {}) {
    p = unit(p); const d = part(o.from || o), [W,H] = sizeOf(ctx, o), e = ease(p,o.ease), to = o.to || {}, [cx,cy] = center(d.selected.box);
    const x = F.lerp(cx,number(to.x,cx),e), y = F.lerp(cy,number(to.y,cy),e), scale = Math.exp(Math.log(positive(number(to.scale,1.8)))*e);
    const D = [scale,0,0,scale,x-scale*cx,y-scale*cy], opts = moved(d,new Map([[d.selected.id,D]])), restAlpha = 1-unit(number(o.dim,.72))*e;
    if (o.background) state(ctx, () => o.background(ctx, number(o.t,0)));
    if (p === 0) state(ctx, () => d.source.draw(ctx,d.base));
    else {
      callback(ctx,W,H,c=>d.source.draw(c,restOptions(d)),restAlpha);
      shadowPart(ctx,W,H,d,opts,e,o.shadow);
      state(ctx,()=>d.source.draw(ctx,opts));
    }
    return { x,y,scale,restAlpha,part:d.selected,options:opts };
  };
  M.putBackPart = (ctx,p,o) => M.pullOutPart(ctx,1-unit(p),o);
  M.unfoldPart = function (ctx,p,o = {}) {
    p=unit(p); const d=part(o.from), [W,H]=sizeOf(ctx,o), e=ease(p,o.ease), full={x:0,y:0,w:W,h:H};
    const P=points(d.selected.path,M.shapes.box(0,0,W,H),p,o), current=bounds(P), t=number(o.t,0);
    if (typeof o.to !== 'function') fail('unfoldPart.to must be a full-frame shot');
    if (p===1) { state(ctx,()=>o.to(ctx,t)); return {box:full,points:P}; }
    if (o.background) state(ctx,()=>o.background(ctx,t));
    if (p===0) { state(ctx,()=>d.source.draw(ctx,d.base)); return {box:d.selected.box,points:d.selected.path}; }
    callback(ctx,W,H,c=>d.source.draw(c,restOptions(d)),1-unit(number(o.dim,.72))*e);
    const selected=moved(d,new Map([[d.selected.id,fit(d.selected.box,current)]]));
    callback(ctx,W,H,c=>d.source.draw(c,selected),1-ease(F.seg(p,.12,.62)));
    layers(2,W,H,([shot,mask])=>{
      draw(shot,o.to,t);
      if(d.selected.path.length>5){mask.ctx.fillStyle='#fff';path(mask.ctx,P);mask.ctx.fill();}
      else {
        // Capture envelopes are not silhouettes. Start their container with the
        // actual part alpha, then smoothly fill the expanding frame contour.
        draw(mask,c=>d.source.draw(c,selected));
        mask.ctx.globalCompositeOperation='source-in';mask.ctx.fillStyle='#fff';mask.ctx.fillRect(0,0,W,H);
        mask.ctx.globalCompositeOperation='source-over';mask.ctx.globalAlpha=ease(F.seg(p,.12,.85));path(mask.ctx,P);mask.ctx.fill();
      }
      shot.ctx.globalCompositeOperation='destination-in';shot.ctx.drawImage(mask.canvas,0,0);
      image(ctx,shot,ease(F.seg(p,.04,.55)));
    });
    return {box:current,points:P,options:selected};
  };
  M.foldPart=(ctx,p,o)=>M.unfoldPart(ctx,1-unit(p),o);
  M.zoomIntoPart = function (ctx,W,H,p,o = {}) {
    const d=part(o.from), background=o.background || (()=>{}), t=number(o.t,0);
    const from=c=>{ background(c,t); d.source.draw(c,d.base); };
    const redraw=(c,V)=>{
      background(c,t); const D=[V.s,0,0,V.s,V.ox,V.oy], all={...d,subtree:d.all};
      const changes=new Map(d.all.filter(n=>!d.byId.has(n.parent)).map(n=>[n.id,D]));
      d.source.draw(c,moved(all,changes,false));
    };
    const lensMask=(c,D)=>d.source.draw(c,moved(d,new Map([[d.selected.id,D]])));
    return M.transition(ctx,W,H,p,{...o,kind:'zoom-into',from,to:o.to,box:d.selected.box,path:d.selected.path,redraw,lensMask});
  };
  M.zoomOutPart=(ctx,W,H,p,o)=>M.zoomIntoPart(ctx,W,H,1-unit(p),o);
  M.morphParts = function (ctx,p,o = {}) {
    p=unit(p); const a=part(o.from), b=part(o.to), e=ease(p,o.ease), [W,H]=sizeOf(ctx,o), pairs=[[a.selected,b.selected]], used=new Set([b.selected.id]);
    const relative=(n,root)=>n.id.startsWith(root.id+'/')?n.id.slice(root.id.length+1):n.id;
    // Match identity within kind; never pair arbitrary region/region just because
    // the type is common. Absolute linked IDs (e.g. nucleolus) remain eligible.
    for (const n of a.subtree) if(n!==a.selected) {
      const candidates=b.subtree.filter(m=>!used.has(m.id)&&m.kind===n.kind);
      const m=candidates.find(m=>relative(n,a.selected)===relative(m,b.selected)) || candidates.find(m=>n.id.split('/').pop()===m.id.split('/').pop());
      if(m&&n.box.w>0&&n.box.h>0&&m.box.w>0&&m.box.h>0){pairs.push([n,m]);used.add(m.id);}
    }
    const P=points(a.selected.path,b.selected.path,p,o), ac=new Map(),bc=new Map();
    pairs.forEach(([x,y],i)=>{const target=i?lerpBox(x.box,y.box,e):bounds(P);ac.set(x.id,fit(x.box,target));bc.set(y.id,fit(y.box,target));});
    const ao=moved(a,ac),bo=moved(b,bc);
    [ao.partTextAlpha,bo.partTextAlpha]=textWeights(e);
    // Complete the outgoing handoff early to suppress twin outlines on similar shapes.
    const incoming=F.smooth(F.seg(e,0,.42));
    if(o.background)state(ctx,()=>o.background(ctx,number(o.t,0)));
    if(p===0)callback(ctx,W,H,c=>a.source.draw(c,selectedOptions(a)),unit(number(o.alpha,1)));
    else if(p===1)callback(ctx,W,H,c=>b.source.draw(c,selectedOptions(b)),unit(number(o.alpha,1)));
    else layers(1,W,H,([L])=>{
      L.ctx.globalCompositeOperation='lighter';
      callback(L.ctx,W,H,c=>a.source.draw(c,ao),1-incoming);
      callback(L.ctx,W,H,c=>b.source.draw(c,bo),incoming);
      image(ctx,L,unit(number(o.alpha,1)));
    });
    return {points:P,pairs:pairs.map(([x,y])=>({from:x.id,to:y.id,kind:x.kind})),fromOptions:ao,toOptions:bo};
  };
  M.layerStats = () => ({ count: pool.length, busy: pool.filter(x => x.busy).length, max: MAX_LAYERS,
    pixels: pool.reduce((sum, x) => sum + x.canvas.width * x.canvas.height, 0) });
  // Motion types schedule the mechanism; pages supply persistent artwork.
  // No callback history, implicit alpha, entrance, token or retained simulation.
  const typeClock = (t,o) => ({t:F.clamp(number(t),0,positive(number(o.duration,16))),duration:positive(number(o.duration,16))});
  const painter = (fn,name) => typeof fn==='function'?fn:fail(name+' must be a drawing callback');
  M.transformation = function(ctx,t,o={}) {
    const clock=typeClock(t,o), stages=o.stages;
    if(!Array.isArray(stages)||stages.length<2||stages.length>4||stages.some(s=>!s||typeof s.label!=='string'||!s.label.trim()))
      fail('transformation needs 2 to 4 labelled stages');
    const hold=positive(number(o.hold,2)), move=(clock.duration-stages.length*hold)/(stages.length-1);
    if(move<=0)fail('transformation duration must leave time between holds');
    const draw=painter(o.draw,'transformation draw');
    let from=stages.length-1,to=from,p=0,phase='hold';
    for(let i=0;i<stages.length-1;i++){
      const start=i*(hold+move);
      if(clock.t<start+hold){from=to=i;break;}
      if(clock.t<start+hold+move){from=i;to=i+1;p=ease((clock.t-start-hold)/move,o.ease);phase='change';break;}
    }
    const s={...clock,from,to,p,phase,index:from,label:phase==='change'?(stages[from].transition||stages[from].label):stages[from].label};
    state(ctx,()=>draw(ctx,s));return s;
  };
  M.zoom = function(ctx,t,o={}) {
    const clock=typeClock(t,o), stops=o.stops||[2,5,6,11,12,15].map(v=>v*clock.duration/16);
    if(!Array.isArray(stops)||stops.length!==6||stops.some((v,i)=>!Number.isFinite(v)||v<=0||v>=clock.duration||(i&&v<=stops[i-1])))
      fail('zoom needs six increasing stops inside duration');
    const [enter,arrive,run,done,leave,home]=stops, time=clock.t;
    const p=unit(F.seg(time,run,done)), camera=time<leave?F.seg(time,enter,arrive):1-F.seg(time,leave,home);
    const phase=time<enter?'read':time<arrive?'in':time<run?'settle':time<done?'run':time<leave?'settle':time<home?'out':'hold';
    const s={...clock,p,innerTime:F.clamp(time-run,0,done-run),camera,phase};
    const inside=painter(o.inside,'zoom inside');
    if(o.direct){state(ctx,()=>{directZoom(ctx,s,o,inside);if(o.overlay)painter(o.overlay,'zoom overlay')(ctx,s);});return s;}
    state(ctx,()=>{
      M.zoomIntoPart(ctx,number(o.W,ctx.canvas.width),number(o.H,ctx.canvas.height),camera,
        {...o,to:c=>inside(c,s),t:0});
      if(o.overlay)painter(o.overlay,'zoom overlay')(ctx,s);
    });return s;
  };
  // Page-safe zoom (added 2026-12-14 for encyclopedia pages): `direct:true`
  // paints on the caller's own canvas, in its current coordinates (inside a
  // page view), with no scratch layers, so semantic parts, highlights and page
  // framing keep working. Options: from:{draw(c,base),focus(c),base},
  // focus:{x,y,w,h} (the part, in the caller's coordinates), frame:{x,y,w,h}
  // (default 0,0,W,H), ground (default FLAT ink), lit and border (the card's edge
  // colour at the part, default amber, and at full frame, default blue),
  // dim (default 1). The camera is a panel that grows from the part's box to
  // the frame: the rest of the picture stays where it is and steps back first; inside
  // the panel the part alone (from.focus, else the source clipped to the part)
  // is scaled whole to fit, then hands over to the inner shot, which is itself
  // scaled whole into the panel. Nothing is drawn through a moving clip, so no
  // element is cut by the frame or by a mask; the panel is an opaque card.
  // At camera 0 only from.draw runs, so the opening and final pictures are the
  // exact source drawing; at camera 1 only the full-frame inner shot shows.
  function directZoom(ctx,s,o,inside){
    const from=o.from||{};if(typeof from.draw!=='function')fail('direct zoom needs from.draw');
    const fr=box(o.frame||{x:0,y:0,w:number(o.W,1280),h:number(o.H,720)}),fb=box(o.focus);
    if(s.camera<=0){from.draw(ctx,from.base);return;}
    // First the rest of the picture steps back (fully, so the growing card never
    // half-covers it); then the card grows; the part hands over to the inner
    // shot in sequence, never as a double exposure.
    const e=s.camera,g=F.smooth(F.seg(e,.2,1)),L=(a,b)=>F.lerp(a,b,g);
    const P={x:L(fb.x,fr.x),y:L(fb.y,fr.y),w:L(fb.w,fr.w),h:L(fb.h,fr.h)};
    const fit=(src,dst,draw)=>state(ctx,()=>{const k=Math.min(dst.w/src.w,dst.h/src.h);
      ctx.translate(dst.x+(dst.w-src.w*k)/2,dst.y+(dst.h-src.h*k)/2);ctx.scale(k,k);ctx.translate(-src.x,-src.y);draw();});
    const out=F.smooth(F.seg(g,.4,.6)),into=F.smooth(F.seg(g,.6,.85)),rest=1-number(o.dim,1)*F.smooth(F.seg(e,0,.2));
    if(rest>0)state(ctx,()=>{ctx.globalAlpha*=rest;from.draw(ctx,from.base);});
    state(ctx,()=>{
      ctx.fillStyle=o.ground||C.ink;ctx.strokeStyle=M.mixColor(o.lit||C.amber,o.border||C.blue,g);ctx.lineWidth=3;
      ctx.beginPath();F.rrect(ctx,P.x,P.y,P.w,P.h,14*(1-g)+6);ctx.fill();ctx.stroke();
      if(out<1)state(ctx,()=>{ctx.globalAlpha*=1-out;
        fit(fb,P,()=>{if(typeof from.focus==='function')from.focus(ctx);
          else{ctx.beginPath();ctx.rect(fb.x,fb.y,fb.w,fb.h);ctx.clip();from.draw(ctx,from.base);}});});
      if(into>0)state(ctx,()=>{ctx.globalAlpha*=into;fit(fr,P,()=>inside(ctx,s));});
    });
  }
  M.comparison = function(ctx,t,o={}) {
    const clock=typeClock(t,o), start=number(o.start,2*clock.duration/16), end=number(o.end,14*clock.duration/16);
    const steps=number(o.steps,5), setting=o.setting;
    if(start<=0||end<=start||end>=clock.duration||!Number.isInteger(steps)||steps<1||steps>1000)fail('invalid comparison clock');
    if(!setting||typeof setting.label!=='string'||!setting.label.trim()||!Array.isArray(setting.values)||setting.values.length!==2||setting.values[0]===setting.values[1])
      fail('comparison needs one labelled setting with two distinct values');
    const sample=painter(o.sample,'comparison sample'),drawCopy=painter(o.drawCopy,'comparison drawCopy'),drawGap=painter(o.drawGap,'comparison drawGap');
    const elapsed=F.seg(clock.t,start,end)*steps, step=Math.min(steps-1,Math.floor(elapsed));
    // Every common step first holds, then accrues; the next interest base is
    // sampled only at integer boundaries, never exponential fractional years.
    const p=elapsed===steps?1:ease(F.seg(elapsed-step,.25,.9),o.ease);
    const values=setting.values.map(value=>{
      const before=number(sample(step,value)),after=number(sample(step+1,value));
      return {before,after,value:F.lerp(before,after,p)};
    });
    const s={...clock,step,p,year:step+p,setting:setting.label,values,gap:values[1].value-values[0].value,
      phase:clock.t<start?'read':clock.t>=end?'hold':'run'};
    state(ctx,()=>{
      values.forEach((v,index)=>state(ctx,()=>drawCopy(ctx,{...s,...v,index,settingValue:setting.values[index]})));
      state(ctx,()=>drawGap(ctx,s));
    });return s;
  };
  EX.motion = M;
})(window);
