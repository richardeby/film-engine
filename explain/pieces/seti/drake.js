/* EXPLAIN.drake.draw(ctx,V,{p,t,alpha,labels,highlight,values})
   values {R,fp,ne,fl,fi,fc,L}; every dial is an uncertain illustration.
   product(values), normalize(values), fromUnit(id,u), toUnit(id,value).
   bind(canvas,{V,values,onChange(values,N),redraw(values)}): optional pointer
   + keyboard adapter, returns {getValues,setValues,dispose}. Arrow Left/Right
   selects a dial; Up/Down adjusts it, Home/End min/max. draw never mutates.
   R: stars/yr; fp,fl,fi,fc: fractions; ne: worlds/system; L: years.
   Log dials R,L; linear others. R lower bound .1 is a UI bound, not a claim. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const FACTORS = [
    { id: 'R', symbol: 'R*', lines: ['New stars', 'per year'], min: 0.1, max: 10, log: true, value: 1 },
    { id: 'fp', symbol: 'fₚ', lines: ['Fraction with', 'planets'], min: 0, max: 1, value: 0.5 },
    { id: 'ne', symbol: 'nₑ', lines: ['Habitable', 'worlds/system'], min: 0, max: 5, value: 1 },
    { id: 'fl', symbol: 'fₗ', lines: ['Fraction with', 'life'], min: 0, max: 1, value: 0.1 },
    { id: 'fi', symbol: 'fᵢ', lines: ['Life →', 'intelligence'], min: 0, max: 1, value: 0.1 },
    { id: 'fc', symbol: 'f_c', lines: ['Detectable', 'technology'], min: 0, max: 1, value: 0.1 },
    { id: 'L', symbol: 'L', lines: ['Detectable', 'years'], min: 1, max: 1e6, log: true, value: 1000 },
  ];
  const centers = FACTORS.map((d, i) => i < 4 ? [190 + i * 300, 245] : [340 + (i - 4) * 300, 490]);
  const find = id => FACTORS.find(d => d.id === id);
  function normalize(values = {}) {
    const result = {}; FACTORS.forEach(d => { result[d.id] = F.clamp(H.num(values[d.id], d.value), d.min, d.max); }); return result;
  }
  function product(values) { const v = normalize(values); return FACTORS.reduce((n, d) => n * v[d.id], 1); }
  function fromUnit(id, u) {
    const d = find(id); if (!d) return 0; u = H.unit(u, 0);
    return d.log ? Math.exp(F.lerp(Math.log(d.min), Math.log(d.max), u)) : F.lerp(d.min, d.max, u);
  }
  function toUnit(id, value) {
    const d = find(id); if (!d) return 0;
    const v = F.clamp(H.num(value, d.value), d.min, d.max);
    return d.log ? Math.log(v / d.min) / Math.log(d.max / d.min) : (v - d.min) / (d.max - d.min);
  }
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const values = normalize(o.values), N = product(values);
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Drake equation: explore assumptions', 'N = R* × fₚ × nₑ × fₗ × fᵢ × f_c × L')));
    FACTORS.forEach((d, i) => { return H.scope(ctx, d.id, 'row', () => {
      const [x, y] = centers[i], u = toUnit(d.id, values[d.id]);
      H.scope(ctx, "dial", 'region', () => (H.item(ctx, o, i, 7, x, y, () => {
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 52, C.ink, 0.8)));
        ctx.strokeStyle = C.tealDk; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(0, 0, 49, Math.PI * 0.75, Math.PI * 2.25); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        if (u > 0) {
          ctx.strokeStyle = H.hot(o, d.id) ? C.coral : C.tealLt;
          ctx.beginPath(); ctx.arc(0, 0, 49, Math.PI * 0.75, Math.PI * (0.75 + u * 1.5)); H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
        }
        const a = Math.PI * (0.75 + 1.5 * u);
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[0, 0], [Math.cos(a) * 33, Math.sin(a) * 33]], C.amber, 4)));
        H.leaf(ctx, "circle", 'region', () => (H.circle(ctx, 0, 0, 5, C.amberCore)));
        if (H.hot(o, d.id)) H.leaf(ctx, "ring", 'region', () => (H.ring(ctx, 0, 0, 58, C.coral, 0.7 + 0.1 * Math.sin(o.t * 2))));
      })));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, d.symbol + ' = ' + H.number(values[d.id]) + ' ?', x, y - 74, { align: 'center', i, n: 7 })));
      d.lines.forEach((line, j) => H.scope(ctx, "line-" + j, 'region', () => (H.content(ctx, o, line, x, y + 83 + j * 40, { align: 'center', i, n: 7 }))));
    }); });
    H.leaf(ctx, "label", 'label', () => (H.label(ctx, o, 'N = ' + H.number(N) + ' ?', 50, 540, { size: 36, color: C.amber })));
    H.leaf(ctx, "Example", 'label', () => (H.label(ctx, o, 'Example', 50, 584))); H.leaf(ctx, "only", 'label', () => (H.label(ctx, o, 'only', 50, 625)));
    H.leaf(ctx, "Every ? marks uncertainty • N: detectable civilizations in our galaxy", 'label', () => (H.note(ctx, o, 'Every ? marks uncertainty • N: detectable civilizations in our galaxy')));
    ctx.restore();
  }
  function bind(canvas, config = {}) {
    let values = normalize(config.values), selected = 0, dragging = false;
    const V = H.view(config.V), priorTab = canvas.getAttribute('tabindex'), priorLabel = canvas.getAttribute('aria-label');
    const priorTouch = canvas.style.touchAction;
    canvas.tabIndex = 0; canvas.style.touchAction = 'none';
    const emit = () => {
      const d = FACTORS[selected];
      canvas.setAttribute('aria-label', 'Drake equation, uncertain illustration. ' + d.id + ' ' + H.number(values[d.id]) +
        '. Left and Right select; Up and Down adjust. Product ' + H.number(product(values)));
      if (typeof config.onChange === 'function') config.onChange(Object.assign({}, values), product(values));
      if (typeof config.redraw === 'function') config.redraw(Object.assign({}, values), FACTORS[selected].id);
    };
    const local = e => { const b = canvas.getBoundingClientRect(); return [((e.clientX - b.left) * canvas.width / Math.max(1, b.width) - V.ox) / V.s,
      ((e.clientY - b.top) * canvas.height / Math.max(1, b.height) - V.oy) / V.s]; };
    const update = xy => {
      const c = centers[selected]; let a = F.mod(Math.atan2(xy[1] - c[1], xy[0] - c[0]) - Math.PI * 0.75, F.TAU);
      // Clamp the dead quadrant to the nearest endpoint.
      if (a > Math.PI * 1.5) a = a > Math.PI * 1.75 ? 0 : Math.PI * 1.5;
      values[FACTORS[selected].id] = fromUnit(FACTORS[selected].id, a / (Math.PI * 1.5)); emit();
    };
    const down = e => {
      const xy = local(e), hit = centers.findIndex(c => Math.hypot(xy[0] - c[0], xy[1] - c[1]) <= 64);
      if (hit < 0) return; selected = hit; dragging = true; canvas.focus();
      if (canvas.setPointerCapture) canvas.setPointerCapture(e.pointerId); update(xy); e.preventDefault();
    };
    const move = e => { if (dragging) { update(local(e)); e.preventDefault(); } };
    const up = () => { dragging = false; };
    const key = e => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') selected = F.mod(selected + (e.key === 'ArrowRight' ? 1 : -1), 7);
      else {
        const id = FACTORS[selected].id, u = toUnit(id, values[id]);
        values[id] = fromUnit(id, e.key === 'Home' ? 0 : e.key === 'End' ? 1 : u + (e.key === 'ArrowUp' ? 0.01 : -0.01));
      }
      emit();
    };
    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, lostpointercapture: up, keydown: key };
    Object.keys(events).forEach(k => canvas.addEventListener(k, events[k])); emit();
    return { getValues: () => Object.assign({}, values), setValues: v => { values = normalize(v); emit(); },
      dispose() {
        Object.keys(events).forEach(k => canvas.removeEventListener(k, events[k])); dragging = false;
        if (priorTab === null) canvas.removeAttribute('tabindex'); else canvas.setAttribute('tabindex', priorTab);
        if (priorLabel === null) canvas.removeAttribute('aria-label'); else canvas.setAttribute('aria-label', priorLabel);
        canvas.style.touchAction = priorTouch;
      } };
  }
  EX.drake = { draw, product, normalize, fromUnit, toUnit, bind, FACTORS, centers }; EX.parts.attach(EX.drake, "drake"); EX.pieces.drake = EX.drake;
})();
