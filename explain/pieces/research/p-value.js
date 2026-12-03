/* EXPLAIN.pValue.draw(ctx,V,{p,t,labels,highlight,z:2,title}).
   Two-sided standard-normal z test, H0:z~N(0,1). highlight:tails|null.
   Both tails |Z|>=|observed z| are shaded. z is clamped to [-3.5,3.5].
   EXPLAIN.pValue.twoSided(z) computes the approximate two-sided normal tail. */
(function () {
  'use strict';
  const H = EXPLAIN.research, F = FLAT, C = F.C;
  H.register('pValue', function (ctx, S) {
    const z = Math.abs(F.clamp(H.num(S.z, 2), -3.5, 3.5)), p = H.normalP(z), mx = x => 640 + x * 130, my = x => 440 - H.pdf(x) * 560;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx, S, 'What a p-value means', 'Two-sided z test: both tails count as at least this extreme')));
    for (const sg of [-1, 1]) H.item(ctx, S, sg < 0 ? 0 : 1, 2, mx(sg * z), 400, () => {
      const pts = [[mx(sg * z), 440]];
      for (let k = 0; k <= 60; k++) { const v = sg * (z + (4 - z) * k / 60); pts.push([mx(v), my(v)]); }
      pts.push([mx(sg * 4), 440]); ctx.fillStyle = F.rgba(H.on(S, 'tails') ? C.coral : C.amber, 0.6); ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    });
    const pts = Array.from({ length: 161 }, (_, i) => { const x = -4 + i / 20; return [mx(x), my(x)]; }); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, pts, H.on(S, 'null') ? C.coral : C.tealLt, 4)));
    window.EXPLAIN.parts.leaf(ctx, "axis", 'axis', () => (H.axis(ctx, S, { x: 120, y: 440, w: 1040 }, [[0.25, '-2'], [0.5, '0'], [0.75, '2']], 'z under the null hypothesis')));
    for (const sg of [-1, 1]) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[mx(sg * z), 440], [mx(sg * z), my(z)]], C.coral, 3)));
    window.EXPLAIN.parts.part(ctx, 'label-' + String('tails'), 'label', () => ((()=>{
      if(!S.labels)return;
      const q=H.q(S,0,1),color=H.on(S,'tails')?C.coral:C.amber,tailX=z+(4-z)*.25,anchor=[mx(tailX),my(tailX)];
      const labelX=Math.min(990,anchor[0]+30);
      // Touch the shaded tail's upper edge and lead directly into the clear
      // space above it. The line ends below the labels, without crossing ink.
      const route=[anchor,[labelX+10,anchor[1]-18]];
      H.line(ctx,F.sub(F.poly(route),0,F.ease.out(F.seg(q,.12,.55))),color,3);
      H.dot(ctx,...anchor,5*F.ease.out(q),color);
      F.label(ctx,'|z| = '+H.fmt(z),labelX,anchor[1]-90,F.seg(q,.42,1),{size:36});
      F.label(ctx,p<.001?'p < 0.001':'p = '+H.fmt(p,4),labelX,anchor[1]-44,F.seg(q,.6,1),{size:36,color:C.textDim});
    })()));
    window.EXPLAIN.parts.leaf(ctx, "label-p-data-at-least-this-extreme-null-hypothesis-model", 'label', () => (H.text(ctx, S, 'P(data at least this extreme | null hypothesis + model)', 640, 588, { align: 'center' })));
    window.EXPLAIN.parts.leaf(ctx, "label-assume-the-null-hypothesis-and-model-conditions-are-true-the", 'label', () => (H.note(ctx, S, 'Assume the null hypothesis and model conditions are true.\nThe p-value is not the probability that the null is true.')));
  }, { twoSided: H.normalP });
})();
