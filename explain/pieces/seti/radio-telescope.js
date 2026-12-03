/* EXPLAIN.radioTelescope.draw(ctx,V,{p,t,alpha,labels,highlight,signal})
   signal 0..1 strength (default 1). Parabolic dish cross-section, incoming
   parallel rays reflect to one feed. Highlight dish, feed, receiver.
   Generic single-dish receiver, not a likeness of Big Ear or Arecibo.
   surface(x) and focus are public in local px for reuse/annotation. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const focus = [400, 340], surface = x => 465 - (x - 400) * (x - 400) / 500;
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    const signal = H.unit(o.signal), q = window.EXPLAIN.parts.progress(H.build(o, 1, 3));
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'Listening with a radio telescope', 'Radio waves are electromagnetic waves, not sound')));
    H.item(ctx, o, 0, 3, 0, 0, () => {
      H.reference(ctx, "mount", 'region', () => (H.box(ctx, 370, 475, 60, 115, C.tealDk, 1))); H.reference(ctx, "base", 'region', () => (H.box(ctx, 285, 584, 230, 23, C.teal, 1)));
      const bowl = Array.from({ length: 65 }, (_, i) => { const x = 190 + i * 420 / 64; return [x, surface(x)]; });
      H.reference(ctx, "dish", 'edge', () => (H.line(ctx, bowl, C.teal, 19))); H.reference(ctx, "feed-support", 'edge', () => (H.line(ctx, bowl.map(d => [d[0], d[1] - 5]), C.tealLt, 4, 0.8)));
      H.reference(ctx, "feed-support", 'edge', () => (H.line(ctx, [[200, surface(200)], focus, [600, surface(600)]], C.blueLt, 3, 0.75)));
      H.reference(ctx, "receiver", 'region', () => (H.box(ctx, 385, 329, 30, 22, C.blue, 1)));
      H.reference(ctx, "cable", 'edge', () => (H.line(ctx, [focus, [445, 494], [750, 494]], C.blue, 7)));
      H.leaf(ctx, "box", 'region', () => (H.box(ctx, 750, 460, 180, 96, C.tealDk, 1)));
      for (let j = 0; j < 5; j++) H.scope(ctx, "detail-" + j, 'region', () => (H.line(ctx, [[779 + j * 24, 526], [779 + j * 24, 500 - j % 3 * 9]], C.tealLt, 5)));
    });
    if (q > 0) [245, 320, 480, 555].forEach((x, i) => { return H.scope(ctx, "incoming-ray-" + i, 'region', () => {
      const pts = [[x, 170], [x, surface(x)], focus], P = F.poly(pts);
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, C.amber, 2, 0.3 * signal * F.ease.out(q))));
      H.leaf(ctx, "spark", 'mark', () => (F.spark(ctx, P, F.mod(o.t * 0.22 + i / 4, 1.18), 0.12, C.amber, 3, signal * F.ease.out(q))));
      H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx, [[x, 180], [x, 238]], q, { color: C.amber, width: 2, alpha: 0.65 * signal })));
    }); });
    H.reference(ctx, 'feed', 'label', () => (H.callout(ctx, o, 'feed', ...focus, 780, 220, 'Feed', 'Collects focused waves')));
    H.reference(ctx, 'dish', 'label', () => (H.callout(ctx, o, 'dish', 275, surface(275), 70, 535, 'Reflecting dish')));
    H.reference(ctx, 'receiver', 'label', () => (H.callout(ctx, o, 'receiver', 840, 485, 1060, 400, 'Receiver', undefined, 'left')));
    H.leaf(ctx, "Parabolic cross-section; waves symbolic, travel slowed.", 'label', () => (H.note(ctx, o, 'Parabolic cross-section; waves symbolic, travel slowed.')));
    ctx.restore();
  }
  EX.radioTelescope = { draw, focus, surface }; EX.parts.attach(EX.radioTelescope, "radioTelescope"); EX.pieces.radioTelescope = EX.radioTelescope;
})();
