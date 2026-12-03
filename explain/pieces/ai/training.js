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
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.aiHelpers, C = F.C;
  const rate = o => F.clamp(H.num(o.learningRate, 0.18), 0, 0.45);
  const loss = q => (q[0] * q[0] + 2 * q[1] * q[1]) / 2;
  function trace(o = {}) {
    const a = o.start || [-3, 1.6], eta = rate(o), points = [[F.clamp(H.num(a[0], -3), -3, 3), F.clamp(H.num(a[1], 1.6), -2, 2)]];
    for (let i = 0; i < H.int(o.steps, 12, 1, 60); i++) {
      const q = points[i]; points.push([q[0] * (1 - eta), q[1] * (1 - 2 * eta)]);
    }
    return points;
  }
  function example(o = {}) {
    const x = F.clamp(H.num(o.input, 1), -2, 2), target = F.clamp(H.num(o.target, 1), -4, 4);
    const eta = rate(o), iteration = H.int(o.iteration, Math.floor(Math.max(0, H.num(o.t)) / 6), 0, 30);
    let w = F.clamp(H.num(o.weight, 0.2), -4, 4);
    for (let i = 0; i < iteration; i++) w -= eta * (w * x - target) * x;
    const prediction = w * x, error = prediction - target;
    return { x, target, eta, iteration, w, prediction, error, loss: error * error / 2, next: w - eta * error * x };
  }
  function loop(ctx, o, S) {
    const e = example(o), stage = H.int(o.stage, Math.floor(F.mod(S.t, 6) / 1.5), 0, 3);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Training: learn from an answer', 'One example • y = w × x • squared-error loss', S)));
    const boxes = [[110, 220], [740, 220], [740, 440], [110, 440]];
    const names = ['Predict', 'Compare', 'Measure loss', 'Adjust weights'];
    const sub = ['y = ' + e.prediction.toFixed(2), 'target = ' + e.target.toFixed(2), 'loss = ' + e.loss.toFixed(3), e.w.toFixed(2) + ' → ' + e.next.toFixed(2)];
    const routes = [[[540,280],[730,280]], [[955,340],[955,430]], [[740,500],[550,500]], [[325,440],[325,350]]];
    routes.forEach((pts, i) => { const _partC2434 = window.EXPLAIN.parts.begin(ctx, ['predict-to-compare','compare-to-loss','loss-to-adjust','adjust-to-predict'][i], 'edge', undefined); try { window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx, pts, window.EXPLAIN.parts.progress(window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p), i, 4))), { color: C.blueLt, width: 4 }))); if (i === stage) window.EXPLAIN.parts.leaf(ctx, "pulse", 'edge', () => (H.pulse(ctx, pts, S.t * 0.65, window.EXPLAIN.parts.progress(S.p)))); } finally { window.EXPLAIN.parts.end(_partC2434); } });
    boxes.forEach(([x,y], i) => { const _partC2594 = window.EXPLAIN.parts.begin(ctx, ['predict','compare','loss','adjust'][i], 'card', undefined); try {
      const p = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p), i, 4)), active = window.EXPLAIN.parts.hot(null, o.highlight === undefined) ? i === stage : window.EXPLAIN.parts.hot(null, o.highlight === i);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, x, y, 430, 120, p, active ? C.teal : C.tealDk)));
      if (active) window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx, [[x + 24, y + 108], [x + 406, y + 108]], p, C.amber, 5)));
      { window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx, names[i], x + 215, y + 47, p, { size: 40, align: 'center' }))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx, sub[i], x + 215, y + 91, p, { align: 'center', color: C.textDim }))); }
    } finally { window.EXPLAIN.parts.end(_partC2594); } });
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "learning-rate") ? H.label(ctx, 'learning rate = ' + e.eta.toFixed(2), 640, 187, window.EXPLAIN.parts.progress(S.p), { align: 'center', color: C.amber }) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx, S, { x: 325, y: 555, lx: 110, ly: 622, text: 'Use the loss gradient', color: C.coral })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, 'Repeat on training data • validation does not update weights', S)));
    return e;
  }
  function descent(ctx, o, S) {
    const eta = rate(o), pts = trace(Object.assign({}, o, { steps: 12 })), step = F.clamp(H.num(o.step, S.t / 0.8), 0, 12), k = Math.min(11, Math.floor(step));
    const q = [F.lerp(pts[k][0], pts[k + 1][0], F.ease.inOut(step - k)), F.lerp(pts[k][1], pts[k + 1][1], F.ease.inOut(step - k))];
    const xy = a => [680 + a[0] * 125, 380 - a[1] * 80];
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Gradient descent', 'Toy convex loss • contours join equal loss', S)));
    [0.2, 0.5, 1, 2, 3, 4.5].forEach((L, i) => { const _partC3891 = window.EXPLAIN.parts.begin(ctx, 'loss-contour-' + L, 'region', undefined); try {
      const p = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p), 5 - i, 6)); if (p <= 0) return;
      ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.strokeStyle = F.rgba(C.tealLt, 0.28 + i * 0.055); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(680, 380, Math.sqrt(2 * L) * 125, Math.sqrt(L) * 80, 0, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
    } finally { window.EXPLAIN.parts.end(_partC3891); } });
    window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx, [[240,380],[1130,380]], window.EXPLAIN.parts.progress(S.p), C.blueLt, 2, [5,8], 0.3)));
    window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx, [[680,185],[680,570]], window.EXPLAIN.parts.progress(S.p), C.blueLt, 2, [5,8], 0.3)));
    const past = pts.slice(0, Math.floor(step) + 1).map(xy); past.push(xy(q));
    window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx, past, window.EXPLAIN.parts.progress(S.p), C.amber, 5)));
    pts.slice(0, Math.floor(step) + 1).forEach(a => { const _partC4528 = window.EXPLAIN.parts.begin(ctx, 'update-point', 'mark', undefined); try { const v = xy(a); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, v[0], v[1], 5, window.EXPLAIN.parts.progress(S.p), C.amber))); } finally { window.EXPLAIN.parts.end(_partC4528); } });
    const ball = xy(q); window.EXPLAIN.parts.fragment(ctx, "ball", 'node', null, () => (F.glow(ctx, ball[0], ball[1], 54, C.amber, window.EXPLAIN.parts.progress(S.p) * 0.5)));
    window.EXPLAIN.parts.fragment(ctx, "ball", 'node', null, () => (H.dot(ctx, ball[0], ball[1], 17, window.EXPLAIN.parts.progress(S.p), o.highlight ? C.coral : C.amber)));
    const angle = step * 2; window.EXPLAIN.parts.fragment(ctx, "ball", 'node', null, () => (H.path(ctx, [[ball[0],ball[1]], [ball[0]+12*Math.cos(angle),ball[1]+12*Math.sin(angle)]], window.EXPLAIN.parts.progress(S.p), C.amberCore, 3)));
    window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 680, 380, 6, window.EXPLAIN.parts.progress(S.p), C.tealLt)));
    { window.EXPLAIN.parts.leaf(ctx, "weight-1", 'label', () => (H.label(ctx, 'weight 1', 1080, 577, window.EXPLAIN.parts.progress(S.p), { align: 'right' }))); window.EXPLAIN.parts.leaf(ctx, "weight-2", 'label', () => (H.label(ctx, 'weight 2', 680, 182, window.EXPLAIN.parts.progress(S.p), { align: 'center' }))); window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(S, "loss-readout") ? H.label(ctx, 'Loss = ' + loss(q).toFixed(3), 1216, 182, window.EXPLAIN.parts.progress(S.p), { align: 'right', color: C.amber }) : undefined))); }
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx, S, { x: ball[0], y: ball[1], lx: 64, ly: 621, text: 'Learning rate = ' + eta.toFixed(2) })));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.callout(ctx, S, { x: 680, y: 380, lx: 1216, ly: 621, side: 'left', text: 'Minimum', color: C.tealLt })));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, 'Ball is a metaphor • updates follow the negative gradient', S)));
    return { points: pts, position: q, loss: loss(q), step };
  }
  function draw(ctx, V, o = {}) { const S = H.state(o); if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0) return; H.begin(ctx, V); const result = o.mode === 'descent' ? descent(ctx, o, S) : loop(ctx, o, S); H.end(ctx); return result; }
  H.register('aiTraining', { draw, trace, loss, example });
})();
