/* EXPLAIN.aiTraining.draw(ctx,V,{mode:'loop'|'descent',p,t,labels,highlight,
     learningRate,iteration,stage,step,start,input,target,weight})
   loop: exact scalar y=w*x, L=(y-target)^2/2; input=1,target=1,weight=.2.
     iteration=0..30, stage=0..3 (default t advances one stage per 1.5 s).
   descent: exact L(u,v)=(u*u+2*v*v)/2, start=[-3,1.6], step=0..12
     (default t/.8). Ball interpolates consecutive updates; no momentum.
   learningRate defaults .18, clamped [0,.45]. highlight is stage index in loop;
     truthy highlights the ball in descent. trace({learningRate,start,steps})
     returns the discrete quadratic updates. All examples are explicitly toys. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, H = EX.aiHelpers, C = F.C;
  const rate = o => F.clamp(K.number(o.learningRate,{fallback:0.18}), 0, 0.45);
  const loss = q => (q[0] * q[0] + 2 * q[1] * q[1]) / 2;
  function trace(o = {}) {
    const a = o.start || [-3, 1.6], eta = rate(o), points = [[F.clamp(K.number(a[0],{fallback:-3}), -3, 3), F.clamp(K.number(a[1],{fallback:1.6}), -2, 2)]];
    for (let i = 0; i < Math.round(K.number(o.steps,{fallback:12,min:1,max:60})); i++) {
      const q = points[i]; points.push([q[0] * (1 - eta), q[1] * (1 - 2 * eta)]);
    }
    return points;
  }
  function example(o = {}) {
    const x = F.clamp(K.number(o.input,{fallback:1}), -2, 2), target = F.clamp(K.number(o.target,{fallback:1}), -4, 4);
    const eta = rate(o), iteration = Math.round(K.number(o.iteration,{fallback:Math.floor(Math.max(0, K.number(o.t)) / 6),min:0,max:30}));
    let w = F.clamp(K.number(o.weight,{fallback:0.2}), -4, 4);
    for (let i = 0; i < iteration; i++) w -= eta * (w * x - target) * x;
    const prediction = w * x, error = prediction - target;
    return { x, target, eta, iteration, w, prediction, error, loss: error * error / 2, next: w - eta * error * x };
  }
  function loop(ctx, o, S) {
    const e = example(o), stage = Math.round(K.number(o.stage,{fallback:Math.floor(F.mod(S.t, 6) / 1.5),min:0,max:3}));
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Training: learn from an answer', 'One example • y = w × x • squared-error loss', S)));
    const boxes = [[110, 220], [740, 220], [740, 440], [110, 440]];
    const names = ['Predict', 'Compare', 'Measure loss', 'Adjust weights'];
    const sub = ['y = ' + e.prediction.toFixed(2), 'target = ' + e.target.toFixed(2), 'loss = ' + e.loss.toFixed(3), e.w.toFixed(2) + ' → ' + e.next.toFixed(2)];
    const routes = [[[540,280],[730,280]], [[955,340],[955,430]], [[740,500],[550,500]], [[325,440],[325,350]]];
    routes.forEach((pts, i) => { const _partC2434 = R.begin(ctx, ['predict-to-compare','compare-to-loss','loss-to-adjust','adjust-to-predict'][i], 'edge', undefined); try { R.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, R.progress(K.progress(R.progress(S.p),{i,n:4,spread:.48,resolve:'none'})), { color: C.blueLt, width: 4 }))); if (i === stage) R.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx, pts, S.t * 0.65, R.progress(S.p)))); } finally { R.end(_partC2434); } });
    boxes.forEach(([x,y], i) => { const _partC2594 = R.begin(ctx, ['predict','compare','loss','adjust'][i], 'card', undefined); try {
      const p = R.progress(K.progress(R.progress(S.p),{i,n:4,spread:.48,resolve:'none'})), active = R.hot(null, o.highlight === undefined) ? i === stage : R.hot(null, o.highlight === i);
      R.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 430, 120, p, active ? C.teal : C.tealDk)));
      if (active) R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[x + 24, y + 108], [x + 406, y + 108]],p:F.ease.out(R.progress(p)),trim:true,stroke:F.rgba(C.amber,1),width:5,dash:[]})));
      { R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:names[i],x:x + 215,y:y + 47,p:R.progress(p),shadow:true, size: 40, align: 'center' }))); R.leaf(ctx, "caption", 'label', () => (K.text(ctx,{text:sub[i],x:x + 215,y:y + 91,p:R.progress(p),shadow:true, align: 'center', color: C.textDim }))); }
    } finally { R.end(_partC2594); } });
    R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "learning-rate") ? K.text(ctx,{text:'learning rate = ' + e.eta.toFixed(2),x:640,y:187,p:R.progress(S.p),shadow:true, align: 'center', color: C.amber }) : undefined)));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels, x: 325, y: 555, lx: 110, ly: 622, text: 'Use the loss gradient', color: C.coral })));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx, 'Repeat on training data • validation does not update weights', S)));
    return e;
  }
  function descent(ctx, o, S) {
    const eta = rate(o), pts = trace(Object.assign({}, o, { steps: 12 })), step = F.clamp(K.number(o.step,{fallback:S.t / 0.8}), 0, 12), k = Math.min(11, Math.floor(step));
    const q = [F.lerp(pts[k][0], pts[k + 1][0], F.ease.inOut(step - k)), F.lerp(pts[k][1], pts[k + 1][1], F.ease.inOut(step - k))];
    const xy = a => [680 + a[0] * 125, 380 - a[1] * 80];
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Gradient descent', 'Toy convex loss • contours join equal loss', S)));
    [0.2, 0.5, 1, 2, 3, 4.5].forEach((L, i) => { const _partC3891 = R.begin(ctx, 'loss-contour-' + L, 'region', undefined); try {
      const p = R.progress(K.progress(R.progress(S.p),{i:5 - i,n:6,spread:.48,resolve:'none'})); if (p <= 0) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.strokeStyle = F.rgba(C.tealLt, 0.28 + i * 0.055); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(680, 380, Math.sqrt(2 * L) * 125, Math.sqrt(L) * 80, 0, 0, F.TAU); R.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
    } finally { R.end(_partC3891); } });
    R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[240,380],[1130,380]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.blueLt,0.3),width:2,dash:[5,8]})));
    R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:[[680,185],[680,570]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.blueLt,0.3),width:2,dash:[5,8]})));
    const past = pts.slice(0, Math.floor(step) + 1).map(xy); past.push(xy(q));
    R.leaf(ctx, "path", 'edge', () => (K.path(ctx,{points:past,p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.amber,1),width:5,dash:[]})));
    pts.slice(0, Math.floor(step) + 1).forEach(a => { const _partC4528 = R.begin(ctx, 'update-point', 'mark', undefined); try { const v = xy(a); R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, v[0], v[1], 5, R.progress(S.p), C.amber))); } finally { R.end(_partC4528); } });
    const ball = xy(q); R.fragment(ctx, "ball", 'node', null, () => (F.glow(ctx, ball[0], ball[1], 54, C.amber, R.progress(S.p) * 0.5)));
    R.fragment(ctx, "ball", 'node', null, () => (H.dot(ctx, ball[0], ball[1], 17, R.progress(S.p), o.highlight ? C.coral : C.amber)));
    const angle = step * 2; R.fragment(ctx, "ball", 'node', null, () => (K.path(ctx,{points:[[ball[0],ball[1]], [ball[0]+12*Math.cos(angle),ball[1]+12*Math.sin(angle)]],p:F.ease.out(R.progress(S.p)),trim:true,stroke:F.rgba(C.amberCore,1),dash:[]})));
    R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 680, 380, 6, R.progress(S.p), C.tealLt)));
    { R.leaf(ctx, "weight-1", 'label', () => (K.text(ctx,{text:'weight 1',x:1080,y:577,p:R.progress(S.p),shadow:true, align: 'right' }))); R.leaf(ctx, "weight-2", 'label', () => (K.text(ctx,{text:'weight 2',x:680,y:182,p:R.progress(S.p),shadow:true, align: 'center' }))); R.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "loss-readout") ? K.text(ctx,{text:'Loss = ' + loss(q).toFixed(3),x:1216,y:182,p:R.progress(S.p),shadow:true, align: 'right', color: C.amber }) : undefined))); }
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels, x: ball[0], y: ball[1], lx: 64, ly: 621, text: 'Learning rate = ' + eta.toFixed(2) })));
    R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{p:R.progress(S.p),t:S.t,labels:S.labels, x: 680, y: 380, lx: 1216, ly: 621, side: 'left', text: 'Minimum', color: C.tealLt })));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx, 'Ball is a metaphor • updates follow the negative gradient', S)));
    return { points: pts, position: q, loss: loss(q), step };
  }
  function draw(ctx, V, o = {}) { const S = K.state({p:o.p,t:o.t,labels:o.labels}); if (R.build(R.progress(S.p)) <= 0) return; return K.view(ctx,{view:V},()=>{ const result = o.mode === 'descent' ? descent(ctx, o, S) : loop(ctx, o, S); return result;}); }
  K.register('aiTraining',{ draw, trace, loss, example });
})();
