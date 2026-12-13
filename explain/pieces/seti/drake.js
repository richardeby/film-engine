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
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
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
    const result = {}; FACTORS.forEach(d => { result[d.id] = F.clamp(K.number(values[d.id],{fallback:d.value}), d.min, d.max); }); return result;
  }
  function product(values) { const v = normalize(values); return FACTORS.reduce((n, d) => n * v[d.id], 1); }
  function fromUnit(id, u) {
    const d = find(id); if (!d) return 0; u = K.number(u,O.n1);
    return d.log ? Math.exp(F.lerp(Math.log(d.min), Math.log(d.max), u)) : F.lerp(d.min, d.max, u);
  }
  function toUnit(id, value) {
    const d = find(id); if (!d) return 0;
    const v = F.clamp(K.number(value,{fallback:d.value}), d.min, d.max);
    return d.log ? Math.log(v / d.min) / Math.log(d.max / d.min) : (v - d.min) / (d.max - d.min);
  }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const values = normalize(o.values), N = product(values);
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Drake equation: explore assumptions', 'N = R* × fₚ × nₑ × fₗ × fᵢ × f_c × L')));
    FACTORS.forEach((d, i) => { return K.scope(ctx,{id:d.id,kind:'row',naming:'legacy'},() => {
      const [x, y] = centers[i], u = toUnit(d.id, values[d.id]);
      K.scope(ctx,{...O.region,id:"dial"},() => (H.item(ctx, o, i, 7, x, y, () => {
        K.marker(ctx,{x:0,y:0,rx:52,fill:F.rgba(C.ink,0.8),isolate:false,part:O.circle});
        ctx.strokeStyle = C.tealDk; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(0, 0, 49, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke();
        if (u > 0) {
          ctx.strokeStyle = H.hot(o,d.id) ? C.coral : C.tealLt;
          ctx.beginPath(); ctx.arc(0, 0, 49, Math.PI * 0.75, Math.PI * (0.75 + u * 1.5)); ctx.stroke();
        }
        const a = Math.PI * (0.75 + 1.5 * u);
        K.path(ctx,{points:[[0, 0], [Math.cos(a) * 33, Math.sin(a) * 33]],stroke:F.rgba(C.amber,1),width:4,part:O.line});
        K.marker(ctx,{x:0,y:0,rx:5,fill:F.rgba(C.amberCore,1),isolate:false,part:O.circle});
        if (H.hot(o,d.id)) K.marker(ctx,{x:0,y:0,rx:58,fill:null,isolate:false,stroke:F.rgba(C.coral,0.7 + 0.1 * Math.sin(o.t * 2)),part:O.ring});
      })));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, d.symbol + ' = ' + H.number(values[d.id]) + ' ?', x, y - 74, { align: 'center', i, n: 7 })));
      d.lines.forEach((line, j) => K.scope(ctx,{...O.region,id:"line-" + j},() => (H.content(ctx, o, line, x, y + 83 + j * 40, { align: 'center', i, n: 7 }))));
    }); });
    K.scope(ctx,O.partlabel5,() => (H.label(ctx, o, 'N = ' + H.number(N) + ' ?', 50, 540, { size: 36, color: C.amber })));
    K.scope(ctx,{...O.label,id:"Example"},() => (H.label(ctx, o, 'Example', 50, 584))); K.scope(ctx,{...O.label,id:"only"},() => (H.label(ctx, o, 'only', 50, 625)));
    K.scope(ctx,{...O.label,id:"Every ? marks uncertainty • N: detectable civilizations in our galaxy"},() => (H.note(ctx, o, 'Every ? marks uncertainty • N: detectable civilizations in our galaxy')));
    });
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
  K.register('drake',{ draw, product, normalize, fromUnit, toUnit, bind, FACTORS, centers });
})();
