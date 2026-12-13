/* EXPLAIN.lengthContraction.draw(ctx,V,{p,t,alpha,labels,highlight:{rod,ends},
     beta:.6 [0,.95], restLength:10 [.001,1e6]}). Lengths displayed in metres.
   model(o) returns beta,gamma,restLength,length. Bars share a linear scale;
   lab endpoints are simultaneous. No camera/optical appearance simulation. */
(function () {
  'use strict';
  const F = window.FLAT, EX=window.EXPLAIN, K=EX.kit, H = EX.physics2, C = F.C;
  function model(o = {}) {
    const beta = H.bound(o.beta, 0.6, 0, 0.95), gamma = 1 / Math.sqrt(1 - beta * beta);
    const restLength = H.bound(o.restLength, 10, 0.001, 1e6);
    return { beta, gamma, restLength, length: restLength / gamma };
  }
  function draw(ctx, V, o = {}) {
    const clock=K.unit(o.p)*16;
    const s = H.begin(ctx, V, {...o,p:1}), m = model(o), x = 280, w = 700;
    H.leaf(ctx, "title", 'title', () => (H.header(ctx, s, 'Length contraction', 'Only the direction parallel to relative motion contracts')));
    [1, 1 / m.gamma].forEach((ratio, i) => H.scope(ctx, 'rod', 'region', () => (H.part(ctx, s, i, 3, () => {
      const y = 290 + i * 180, color = H.accent(s, 'rod', i ? C.blue : C.teal);
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, x, y, w * ratio, 42, color)));
      for (let j = 0; j <= 10; j++) H.scope(ctx, "detail-" + j, 'region', () => (H.line(ctx, [[x + w * ratio * j / 10, y + 10], [x + w * ratio * j / 10, y + 30]], C.blueLt, 2)));
      for (const xx of [x, x + w * ratio]) H.reference(ctx, 'ends', 'edge', () => (H.line(ctx, [[xx, y - 14], [xx, y + 58]], H.accent(s, 'ends', C.amber), 3)));
    }))));
    H.reference(ctx, "rest length L₀", 'label', () => (H.call(ctx, s, 'rest length L₀', x, 310, 65, 220)));
    const lengthText = (v) => (v >= 1000 ? v.toExponential(2) : H.fixed(v)) + ' m';
    H.reference(ctx, "rest", 'label', () => (H.content(ctx, s, lengthText(m.restLength), 1020, 325)));
    H.reference(ctx, "lab length L", 'label', () => (H.call(ctx, s, 'lab length L', x, 490, 65, 410)));
    H.reference(ctx, "rest", 'label', () => (H.content(ctx, s, lengthText(m.length), 1020, 505)));
    if (m.beta > 0) H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[700, 405], [880, 405]], window.EXPLAIN.parts.progress(H.step(s, 2)), { color: C.tealLt })));
    H.reference(ctx, "lab", 'label', () => (H.content(ctx, s, 'v = ' + H.fixed(m.beta) + 'c', 905, 415)));
    H.reference(ctx, "lab", 'label', () => (H.label(ctx, s, 'L = L₀ / γ', 90, 590, { size: 44 })));
    H.reference(ctx, "length-equation", 'label', () => (H.label(ctx, s, 'Both lab endpoints measured at one time', 470, 590)));
    H.leaf(ctx, "Measured length; this is not a photograph of a moving object.", 'label', () => (H.note(ctx, s, 'Measured length; this is not a photograph of a moving object.')));
    // Feed the fixed rest length through the displayed Lorentz relation.
    // The two bars are simultaneous measurements, never a physically squeezed rod.
    EX.motion.mover(ctx,clock,{start:1.2,end:7.4,
      path:[[980,360],[550,360],[550,440],[385,440],[385,525],[260,525]],label:lengthText(m.restLength)});
    EX.motion.arrival(ctx,F.seg(clock,7.4,8.3),[80,552,280,58]);
    EX.motion.mover(ctx,clock,{start:8.3,end:13.6,
      path:[[260,525],[400,528],[x+w/m.gamma,528],[x+w/m.gamma,491]],label:lengthText(m.length)});
    EX.motion.arrival(ctx,F.seg(clock,13.6,14.5),[x-5,456,w/m.gamma+10,72]);
    ctx.restore();
  }
  H.register('lengthContraction', { draw, model });
})();
