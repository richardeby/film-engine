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
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.robotKit;
  function simulate(o = {}) {
    const kp = Math.max(0, K.number(o.kp,{fallback:9})), ki = Math.max(0, K.number(o.ki,{fallback:3})), kd = Math.max(0, K.number(o.kd,{fallback:4}));
    const mass = H.length(o.mass, 1), damping = Math.max(0, K.number(o.damping,{fallback:2}));
    const duration = F.clamp(K.number(o.duration,{fallback:10}), 0.1, 30), dt0 = F.clamp(K.number(o.dt,{fallback:1 / 240}), 0.001, 1 / 60);
    const n = Math.ceil(duration / dt0), dt = duration / n, target = K.number(o.target,{fallback:1}), samples = [];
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
  function at(run, time) { return run.samples[Math.min(run.samples.length - 1, Math.max(0, Math.round(K.number(time) / run.dt)))]; }
  function draw(ctx, V, options = {}) {
    const clock=K.number(options.t),M=EXPLAIN.motion;
    const o = K.state({...options,p:1,t:0});
    if(P.build(P.progress(o.p))<=0||o.alpha<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha*FLAT.ease.out(P.build(P.progress(o.p)))},()=>{
    if (o.mode === 'terms') {
      // Hold one real model sample while its three signed contributions are evaluated.
      const s = at(runs[2], K.number(o.time,{fallback:10})), items = [
        ['P', 'Present error', 'Kp × e', s.P, C.blueLt], ['I', 'Accumulated error', 'Ki × ∫e dt', s.I, C.tealLt], ['D', 'Output rate', '−Kd × dy/dt', s.D, C.coral],
      ];
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('e = target − output = ' + s.e.toFixed(3)),x:72,y:191,p:P.progress(o.p),shadow:true}))));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('t = ' + s.t.toFixed(2) + ' s'),x:1208,y:191,p:P.progress(o.p),shadow:true, align: 'right', color: C.textDim }))));
      const max = Math.max(1, ...items.map(d => Math.abs(d[3])));
      items.forEach((d, i) => P.part(ctx, d[0], 'card', () => (H.part(ctx, o, i, 3, 240 + 400 * i, 400, () => {
        const computed=F.smooth(F.seg(clock,3+i*4,3.65+i*4));
        const x = 240 + 400 * i; P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x - 180, 236, 360, 320, C.ink, 24, 0.45)));
        // not yet in EXPLAIN.kit: full-size computed glyphs grow into a reserved numeric row.
        ctx.save();if(computed<1){ctx.beginPath();ctx.rect(x-180,250,360,55*computed);ctx.clip();}
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(d[0] + ': ' + d[3].toFixed(3)),x,y:293,p:P.progress(o.p),shadow:true, align: 'center', color: d[4] }))));
        ctx.restore();
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(d[1]),x,y:352,p:P.progress(o.p),shadow:true, align: 'center' }))));
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(d[2]),x,y:407,p:P.progress(o.p),shadow:true, align: 'center' }))));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 442], [x, 518]], C.textDim, 2, 0.5)));
        const w = d[3] / max * 138 * computed;
        P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, Math.min(x, x + w), 464, Math.max(1, Math.abs(w)), 28, d[4], 9)));
        P.leaf(ctx, "focus", 'mark', () => (H.focus(ctx, x, 478, 48, P.hot(null, o.highlight === d[0]), o.t)));
      }))));
      const summed=F.smooth(F.seg(clock,14.2,14.9));
      ctx.save();if(summed<1){ctx.beginPath();ctx.rect(220,575,840,55*summed);ctx.clip();}
      P.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "output-summary") ? K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('u = P + I + D = ' + s.u.toFixed(3)),x:640,y:620,p:P.progress(o.p),shadow:true, align: 'center', color: C.amber })) : undefined)));
      ctx.restore();
      // One running sum collects P, then I, then D; only the completed sum is called u.
      M.mover(ctx,clock,{start:1.2,end:3,path:[[90,214],[90,226],[240,226]]});
      items.forEach((d,i)=>M.arrival(ctx,F.seg(clock,3+i*4,3.5+i*4),[60+i*400,236,360,320]));
      M.mover(ctx,clock,{start:4,end:7,path:[[240,540],[240,581],[640,581],[640,540]],label:s.P.toFixed(3)});
      M.mover(ctx,clock,{start:8,end:11,path:[[640,540],[640,581],[1040,581],[1040,540]],label:(s.P+s.I).toFixed(3)});
      if(H.annotationEnabled(o,'output-summary')){
        M.mover(ctx,clock,{start:12,end:14.2,path:[[1040,581],[640,581]],label:s.u.toFixed(3)});
        M.arrival(ctx,F.seg(clock,14.2,14.7),[280,585,720,38]);
      }
    } else {
      const x0 = 100, y0 = 570, w = 660, h = 370, ymax = 1.6;
      const point = s => [x0 + s.t / 10 * w, y0 - s.y / ymax * h];
      P.part(ctx, 'axes', 'group', () => (H.part(ctx, o, 0, 4, 430, 380, () => {
        P.leaf(ctx, "rect", 'mark', () => (H.rect(ctx, x0, y0 - 1.02 / ymax * h, w, 0.04 / ymax * h, C.teal, 0, 0.22)));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x0, y0 - h], [x0, y0], [x0 + w, y0]], C.blueLt, 3)));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x0, y0 - h / ymax], [x0 + w, y0 - h / ymax]], C.amber, 2, 0.8, [9, 7])));
        P.leaf(ctx, "1", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'1',x:60,y:y0 - h / ymax + 12,p:P.progress(o.p),shadow:true})))); P.leaf(ctx, "0", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'0',x:60,y:y0 + 12,p:P.progress(o.p),shadow:true}))));
        for (const t of [0, 5, 10]) { const _partC4824=P.begin(ctx,'tick-'+t,'axis',undefined); try {P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(String(t)),x:x0 + t / 10 * w,y:616,p:P.progress(o.p),shadow:true, align: 'center' }))));} finally {P.end(_partC4824);}}
        P.leaf(ctx, "time-s", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Time (s)',x:430,y:663,p:P.progress(o.p),shadow:true, align: 'center', color: C.textDim }))));
        P.leaf(ctx, "target-1", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{text:'Target = 1',x:580,y:y0 - h / ymax,lx:420,ly:181,p:P.progress(o.p),t:o.t,color:FLAT.C.tealLt,labels:o.labels!==false, color: C.amber }))));
      })));
      const progress = K.number(o.progress,{fallback:1,min:0,max:1});
      presets.forEach((d, i) => P.part(ctx, d.key, 'region', () => (H.part(ctx, o, i + 1, 4, 430, 380, () => {
        const run = runs[i], n = Math.max(1, Math.floor((run.samples.length - 1) * progress));
        P.leaf(ctx, "line", 'edge', () => (H.line(ctx, run.samples.slice(0, n + 1).map(point), d.color, P.hot(null, o.highlight === d.key) ? 6 : 3.5)));
        const marker = point(at(run, K.number(o.time,{fallback:o.t})));
        if (K.number(o.time,{fallback:o.t}) <= progress * 10) P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, ...marker, 6, d.color)));
        const y = 226 + i * 154;
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(d.name),x:830,y,p:P.progress(o.p),shadow:true, color: d.color }))));
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String('Gains ' + [d.kp, d.ki, d.kd].join(' / ')),x:830,y:y + 46,p:P.progress(o.p),shadow:true}))));
        P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(run.overshootPct.toFixed(1) + '% / ' + (run.settlingTime === null ? '>10' : run.settlingTime.toFixed(2)) + ' s'),x:830,y:y + 92,p:P.progress(o.p),shadow:true}))));
      }))));
      P.leaf(ctx, "kp-ki-kd", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Kp / Ki / Kd',x:830,y:175,p:P.progress(o.p),shadow:true, color: C.textDim }))));
      P.leaf(ctx, "peak-settling-2", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'Peak % / settling (2%)',x:830,y:663,p:P.progress(o.p),shadow:true, color: C.textDim }))));
    }
    });
  }
  K.register('robotPid',{ draw, simulate, at, presets });
})();
