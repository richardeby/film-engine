/* EXPLAIN.wowSignal.draw(ctx,V,{p,t,alpha,labels,highlight,cursor})
   cursor optional elapsed time 0..72 seconds, drawn as a marker only.
   Highlight any code index 0..5 (string) or 'peak'. Bars show encoded lower
   bounds [6,14,26,30,19,5], NOT exact continuous raw intensities. 12 s/bin.
   The historical 72 s record does not determine the emission's duration. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.seti;
  const CODES = ['6', 'E', 'Q', 'U', 'J', '5'], VALUES = [6, 14, 26, 30, 19, 5];
  function draw(ctx, V, input = {}) {
    const o = H.options(input); if (!H.begin(ctx, V, o)) return;
    H.leaf(ctx, "title", 'title', () => (H.heading(ctx, o, 'The Wow! signal', '15 August 1977 • Big Ear radio telescope')));
    H.leaf(ctx, "“6EQUJ5”", 'label', () => (H.content(ctx, o, '“6EQUJ5”', 640, 188, { align: 'center', size: 54, color: C.amber })));
    H.leaf(ctx, "Intensity codes, not a decoded message", 'label', () => (H.label(ctx, o, 'Intensity codes, not a decoded message', 640, 242, { align: 'center' })));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[190, 295], [190, 550], [1100, 550]], C.blueLt, 3, window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    VALUES.forEach((v, i) => { return H.scope(ctx, "bar-" + CODES[i], 'region', () => {
      const x = 190 + (i + 0.5) * 910 / 6, h = v / 32 * 235, hot = H.hot(o, String(i)) || (i === 3 && H.hot(o, 'peak'));
      H.scope(ctx, "bar", 'region', () => (H.item(ctx, o, i, 6, x, 550, () => H.leaf(ctx, "box", 'region', () => (H.box(ctx, -45, -h, 90, h, hot ? C.coral : C.teal,
        hot ? 0.8 + 0.1 * Math.sin(o.t * 1.5) : 0.85))))));
      H.leaf(ctx, "label", 'label', () => (H.content(ctx, o, CODES[i], x, 550 - h - 20, { align: 'center', color: C.amber, i, n: 6 })));
    }); });
    if (Number.isFinite(o.cursor)) {
      const xx = 190 + H.unit(o.cursor / 72) * 910; H.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx, 295], [xx, 550]], C.coral, 2, window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));
    }
    H.leaf(ctx, "0", 'label', () => (H.content(ctx, o, '0', 190, 596, { align: 'center' }))); H.leaf(ctx, "72 s", 'label', () => (H.content(ctx, o, '72 s', 1100, 596, { align: 'center' })));
    H.leaf(ctx, "Six 12-second bins recorded", 'label', () => (H.label(ctx, o, 'Six 12-second bins recorded', 640, 635, { align: 'center' })));
    H.leaf(ctx, "Encoded strength bins; this is not proof of alien origin.", 'label', () => (H.note(ctx, o, 'Encoded strength bins; this is not proof of alien origin.')));
    ctx.restore();
  }
  EX.wowSignal = { draw, CODES, VALUES }; EX.parts.attach(EX.wowSignal, "wowSignal"); EX.pieces.wowSignal = EX.wowSignal;
})();
