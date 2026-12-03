/* EXPLAIN.robotPid.draw(ctx,V,{p,t,alpha,labels,mode:'responses'|'terms',
     highlight:'slow'|'fast'|'pid'|'P'|'I'|'D',time=2,progress=1}).
   simulate({kp=9,ki=3,kd=4,mass=1,damping=2,duration=10,dt=1/240,target=1})
     -> {samples,overshootPct,settlingTime,gains,duration,dt,target}.
   RK4: m*y''+b*y'=u; u=Kp*e+Ki*integral(e)-Kd*y'. D on measurement avoids step kick.
   Zero initial state; ideal linear plant, no limits/noise. Gains nonnegative;
   duration <=30, 1/1000<=dt<=1/60. Throws only for numerically divergent custom gains.
   Metrics: sampled peak and last exit from a 2% target band within the finite horizon. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, H = EX.robotKit;
  function simulate(o = {}) {
    const kp = Math.max(0, H.num(o.kp, 9)), ki = Math.max(0, H.num(o.ki, 3)), kd = Math.max(0, H.num(o.kd, 4));
    const mass = H.length(o.mass, 1), damping = Math.max(0, H.num(o.damping, 2));
    const duration = F.clamp(H.num(o.duration, 10), 0.1, 30), dt0 = F.clamp(H.num(o.dt, 1 / 240), 0.001, 1 / 60);
    const n = Math.ceil(duration / dt0), dt = duration / n, target = H.num(o.target, 1), samples = [];
    const deriv = a => [a[1], (kp * (target - a[0]) + ki * a[2] - (kd + damping) * a[1]) / mass, target - a[0]];
    const add = (a, b, f) => a.map((v, i) => v + b[i] * f);
    let state = [0, 0, 0];
    for (let k = 0; k <= n; k++) {
      const [y, v, integral] = state, e = target - y, P = kp * e, I = ki * integral, D = -kd * v;
      if (![y, v, integral, P, I, D].every(Number.isFinite) || Math.abs(y) > 1e9) throw new RangeError('robotPid: divergent model; reduce gains or time step');
      samples.push({ t: k * dt, y, v, e, integral, P, I, D, u: P + I + D });
      if (k === n) break;
      const a = deriv(state), b = deriv(add(state, a, dt / 2)), c = deriv(add(state, b, dt / 2)), d = deriv(add(state, c, dt));
      state = state.map((v0, i) => v0 + dt / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i]));
    }
    const sign = target < 0 ? -1 : 1, amplitude = Math.abs(target);
    const peak = Math.max(...samples.map(s => sign * s.y));
    let lastOut = -1;
    samples.forEach((s, i) => { if (Math.abs(s.e) > Math.max(1e-9, 0.02 * amplitude)) lastOut = i; });
    return { samples, overshootPct: amplitude ? Math.max(0, (peak - amplitude) / amplitude * 100) : 0,
      settlingTime: lastOut === samples.length - 1 ? null : samples[lastOut + 1].t,
      gains: { kp, ki, kd }, duration, dt, target, mass, damping };
  }
  const presets = [
    { key: 'slow', name: 'Gentle P', color: C.blueLt, kp: 1, ki: 0, kd: 0 },
    { key: 'fast', name: 'Strong P', color: C.coral, kp: 9, ki: 0, kd: 0 },
    { key: 'pid', name: 'PID example', color: C.tealLt, kp: 9, ki: 3, kd: 4 },
  ];
  const runs = presets.map(simulate);
  function at(run, time) { return run.samples[Math.min(run.samples.length - 1, Math.max(0, Math.round(H.num(time, 0) / run.dt)))]; }
  function draw(ctx, V, options = {}) {
    const o = H.options(options); if (!H.begin(ctx, V, o)) return;
    if (o.mode === 'terms') {
      const s = at(runs[2], H.num(o.time, o.t)), items = [
        ['P', 'Present error', 'Kp × e', s.P, C.blueLt], ['I', 'Accumulated error', 'Ki × ∫e dt', s.I, C.tealLt], ['D', 'Output rate', '−Kd × dy/dt', s.D, C.coral],
      ];
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'e = target − output = ' + s.e.toFixed(3), 72, 191, o)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 't = ' + s.t.toFixed(2) + ' s', 1208, 191, o, { align: 'right', color: C.textDim })));
      const max = Math.max(1, ...items.map(d => Math.abs(d[3])));
      items.forEach((d, i) => window.EXPLAIN.parts.part(ctx, d[0], 'card', () => (H.part(ctx, o, i, 3, 240 + 400 * i, 400, () => {
        const x = 240 + 400 * i; window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 180, 236, 360, 320, C.ink, 24, 0.45)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d[0] + ': ' + d[3].toFixed(3), x, 293, o, { align: 'center', color: d[4] })));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d[1], x, 352, o, { align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d[2], x, 407, o, { align: 'center' })));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 442], [x, 518]], C.textDim, 2, 0.5)));
        const w = d[3] / max * 138;
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, Math.min(x, x + w), 464, Math.max(1, Math.abs(w)), 28, d[4], 9)));
        window.EXPLAIN.parts.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, 478, 48, window.EXPLAIN.parts.hot(null, o.highlight === d[0]), o.t)));
      }))));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "output-summary") ? H.text(ctx, 'u = P + I + D = ' + s.u.toFixed(3), 640, 620, o, { align: 'center', color: C.amber }) : undefined)));
    } else {
      const x0 = 100, y0 = 570, w = 660, h = 370, ymax = 1.6;
      const point = s => [x0 + s.t / 10 * w, y0 - s.y / ymax * h];
      window.EXPLAIN.parts.part(ctx, 'axes', 'group', () => (H.part(ctx, o, 0, 4, 430, 380, () => {
        window.EXPLAIN.parts.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x0, y0 - 1.02 / ymax * h, w, 0.04 / ymax * h, C.teal, 0, 0.22)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x0, y0 - h], [x0, y0], [x0 + w, y0]], C.blueLt, 3)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x0, y0 - h / ymax], [x0 + w, y0 - h / ymax]], C.amber, 2, 0.8, [9, 7])));
        window.EXPLAIN.parts.leaf(ctx, "1", 'label', () => (H.text(ctx, '1', 60, y0 - h / ymax + 12, o))); window.EXPLAIN.parts.leaf(ctx, "0", 'label', () => (H.text(ctx, '0', 60, y0 + 12, o)));
        for (const t of [0, 5, 10]) { const _partC4824=window.EXPLAIN.parts.begin(ctx,'tick-'+t,'axis',undefined); try {window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, String(t), x0 + t / 10 * w, 616, o, { align: 'center' })));} finally {window.EXPLAIN.parts.end(_partC4824);}}
        window.EXPLAIN.parts.leaf(ctx, "time-s", 'label', () => (H.text(ctx, 'Time (s)', 430, 663, o, { align: 'center', color: C.textDim })));
        window.EXPLAIN.parts.leaf(ctx, "target-1", 'label', () => (H.call(ctx, 'Target = 1', 580, y0 - h / ymax, 420, 181, o, { color: C.amber })));
      })));
      const progress = H.unit(o.progress);
      presets.forEach((d, i) => window.EXPLAIN.parts.part(ctx, d.key, 'region', () => (H.part(ctx, o, i + 1, 4, 430, 380, () => {
        const run = runs[i], n = Math.max(1, Math.floor((run.samples.length - 1) * progress));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, run.samples.slice(0, n + 1).map(point), d.color, window.EXPLAIN.parts.hot(null, o.highlight === d.key) ? 6 : 3.5)));
        const marker = point(at(run, H.num(o.time, o.t)));
        if (H.num(o.time, o.t) <= progress * 10) window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...marker, 6, d.color)));
        const y = 226 + i * 154;
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, d.name, 830, y, o, { color: d.color })));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Gains ' + [d.kp, d.ki, d.kd].join(' / '), 830, y + 46, o)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, run.overshootPct.toFixed(1) + '% / ' + (run.settlingTime === null ? '>10' : run.settlingTime.toFixed(2)) + ' s', 830, y + 92, o)));
      }))));
      window.EXPLAIN.parts.leaf(ctx, "kp-ki-kd", 'label', () => (H.text(ctx, 'Kp / Ki / Kd', 830, 175, o, { color: C.textDim })));
      window.EXPLAIN.parts.leaf(ctx, "peak-settling-2", 'label', () => (H.text(ctx, 'Peak % / settling (2%)', 830, 663, o, { color: C.textDim })));
    }
    ctx.restore();
  }
  H.register('robotPid', { draw, simulate, at, presets });
})();
