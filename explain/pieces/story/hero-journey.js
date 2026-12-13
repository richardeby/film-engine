/* EXPLAIN.heroJourney.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,
   names:[six labels],cursor:0..1}). Six-group teaching condensation of Vogler's
   twelve stages; NOT Campbell's exact stage list. highlight: 0..5 or stage0..5.
   Clockwise reading order; cursor optionally fixes the amber reading marker. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, C = F.C;
  const names = ['Ordinary world', 'Call / refusal / mentor', 'Crossing / tests', 'Approach / ordeal', 'Reward / road back', 'Renewal / return'];
  const pts = Array.from({ length: 6 }, (_, i) => [640 + 205 * Math.cos(-Math.PI / 2 + i * F.TAU / 6), 365 + 205 * Math.sin(-Math.PI / 2 + i * F.TAU / 6)]);
  const label = [[520, 121, 'right'], [870, 231, 'right'], [870, 474, 'right'], [480, 620, 'right'], [400, 474, 'left'], [400, 231, 'left']];
  function draw(ctx, V, o) { const s=K.state(o,{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, "The hero's journey", 'Vogler, condensed into six groups; not a universal path.')));
    const ring = Array.from({ length: 73 }, (_, i) => [640 + 205 * Math.cos(-Math.PI / 2 + i * F.TAU / 72), 365 + 205 * Math.sin(-Math.PI / 2 + i * F.TAU / 72)]);
    R.leaf(ctx, "line", 'edge', () => (K.path(ctx,{points:ring,p:F.ease.out(s.p),trim:true,stroke:C.teal,width:10})));
    for (let i = 0; i < 6; i++) { const _partToken3 = R.begin(ctx, String('stage' + i), 'group'); try {
      const p = R.progress(K.progress(s.p,{i,n:6,spread:.5})), h = K.hot(s.highlight,{id:'stage' + i,index:i}), a = -Math.PI / 2 + (i + 0.55) * F.TAU / 6;
      const arc = [0, 0.11, 0.22].map((d) => [640 + 205 * Math.cos(a + d), 365 + 205 * Math.sin(a + d)]);
      R.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, arc, p, C.blueLt)));
      R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, pts[i][0], pts[i][1], 15, p, H.col(h, C.tealLt), s.t, h)));
      const labelText = Array.isArray(s.names) ? H.str(s.names[i], names[i]) : names[i];
      // Multi-part groups use two lines to preserve 36px type at the frame edge.
      const split = labelText === names[1] ? ['Call / refusal', '/ mentor'] : labelText === names[4] ? ['Reward', '/ road back'] : [labelText];
      R.leaf(ctx, "label-pts-i", 'label', () => (H.stageName(ctx, s, pts[i], label[i][0], label[i][1], split[0], p, { side: label[i][2], sub: split[1], color: h ? C.coral : C.tealLt })));
    } finally { R.end(_partToken3); } }
    const q = F.clamp(K.number(s.cursor,{fallback:F.mod(s.t * 0.07, 1)})) * F.ease.out(s.p), a = -Math.PI / 2 + q * F.TAU;
    R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 640 + 205 * Math.cos(a), 365 + 205 * Math.sin(a), 7, s.p, C.amber, s.t, 1)));
    if (s.labels) { R.leaf(ctx, "label-departure", 'label', () => (H.text(ctx, 'Departure', 640, 323, s.p, { align: 'center' }))); R.leaf(ctx, "label-initiation", 'label', () => (H.text(ctx, 'Initiation', 640, 374, s.p, { align: 'center' }))); R.leaf(ctx, "label-return", 'label', () => (H.text(ctx, 'Return', 640, 425, s.p, { align: 'center' }))); }
  }); }
  K.register('heroJourney',{draw, defaults: names });
})();
