/* [astro2] EXPLAIN.darkMatter.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'rotation'|'lensing', beta:0.35, highlight:'observed'|'visible'|'lens'|'images'}).
   Rotation curves are illustrative dimensionless models, NOT measurements.
   Lensing is the two-image, positive-offset ideal point lens, beta/theta_E=0.1..1.
   .rotation(r) -> {visible,observed}; .pointLens(beta) -> {plus,minus,muPlus,muMinus}.
   All masses lens. Neither this diagram nor one lens alone identifies dark matter.
   Static source geometry unless beta changes; t adds light accents only. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  function rotation(r) {
    r = K.number(r,O.n4);
    return {visible: r <= 1 ? r : 1 / Math.sqrt(r), observed: Math.min(r, 1)};
  }
  function pointLens(beta = 0.35) {
    const b = K.number(beta,O.n6), root = Math.sqrt(b * b + 4), total = (b * b + 2) / (b * root);
    return {plus: (b + root) / 2, minus: (b - root) / 2, muPlus: (total + 1) / 2, muMinus: (total - 1) / 2};
  }
  function curves(ctx, s) {
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Dark matter: galaxy rotation curves', 'Outer stars often orbit faster than visible mass predicts')));
    const visible = [], observed = [];
    for (let i = 0; i <= 120; i++) { const r = i / 20, v = rotation(r); visible.push([r, v.visible]); observed.push([r, v.observed]); }
    const xy = K.scope(ctx,{...O.ref,id:"chart"},() => (A.chart(ctx, s, {x: 120, y: 220, w: 620, h: 320, xmax: 6, ymax: 1.2,
      xTicks: [0, 2, 4, 6], yTicks: [0, 1], xLabel: 'Radius (relative units)', yLabel: 'Orbital speed (relative)',
      series: [{id:"observed",points: observed, color: C.coral, width: 5 + 2 * K.hot(s.highlight,{id:'observed',arrays:'map'})},
        {id:"visible",points: visible, color: C.tealLt, dash: [10, 7], width: 4 + 2 * K.hot(s.highlight,{id:'visible',arrays:'map'})}]})));
    K.scope(ctx,{...O.ref,id:"Typical outer curve"},() => (A.callout(ctx, s, 'Typical outer curve', 'Stays nearly flat', ...xy(5.2, 1), 825, 260, {color: C.coral})));
    K.scope(ctx,{...O.ref,id:"Visible-mass model"},() => (A.callout(ctx, s, 'Visible-mass model', 'Speed falls outward', ...xy(4.8, rotation(4.8).visible), 825, 458, {i: 1, n: 2})));
    K.scope(ctx,{...O.label,id:"Schematic curves; unseen mass inferred using gravity."},() => (A.note(ctx, s, 'Schematic curves; unseen mass inferred using gravity.')));
  }
  function lensing(ctx, s) {
    const b = K.number(s.beta,O.n6), L = pointLens(b), cx = 410, cy = 365, unit = 142;
    const plus = cx + unit * L.plus, minus = cx + unit * L.minus, source = cx + unit * b;
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Dark matter and gravitational lensing', 'All mass bends light, including dark matter')));
    K.scope(ctx,{...O.region,id:"lens"},() => (A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,n:3}), () => {
      // The dashed circle is an ANGULAR ruler, not a halo or a physical shell.
      ctx.save(); ctx.setLineDash([6, 8]); K.marker(ctx,{...O.disk,x:cx,y:cy,rx:unit,ry:unit,fill:null,stroke:F.rgba(C.blueLt, 0.5),width:2,part:O.ellipse}); ctx.restore();
      K.scope(ctx,{...O.ref,id:'lens'},() => (A.galaxy(ctx, cx, cy, 39, K.hot(s.highlight,{id:'lens',arrays:'map'}) ? C.coral : C.tealLt, s.t)));
      A.line(ctx, [[cx, cy + 80], [cx + unit, cy + 80]], C.blueLt, 2);
    })));
    K.scope(ctx,{...O.region,id:"source"},() => (A.pop(ctx, source, cy, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3}), () => {
      K.marker(ctx,{...O.disk,x:source,y:cy,rx:9,ry:9,fill:null,stroke:C.blueLt,width:2,part:O.ellipse});
      A.line(ctx, [[source - 13, cy - 13], [source + 13, cy + 13]], C.blueLt, 2);
    })));
    [ [plus, L.muPlus], [minus, L.muMinus] ].forEach((v, i) => K.scope(ctx,{...O.region,id:'images'},() => (A.pop(ctx, v[0], cy, K.progress(s.p || bd(s.p),{...O.progress,i:2,n:3}), () => {
      const r = 8 * Math.sqrt(v[1]);
      F.glow(ctx, v[0], cy, r * 3, C.amber, 0.25 + 0.1 * K.hot(s.highlight,{id:'images',arrays:'map'}));
      K.marker(ctx,{...O.marker2,x:v[0],y:cy,rx:r,ry:r,fill:i ? C.coral : C.amber});
    }))));
    K.scope(ctx,{...O.ref,id:"Unlensed source"},() => (A.callout(ctx, s, 'Unlensed source', 'Position without bending', source, cy, 800, 205, {color: C.blueLt})));
    K.scope(ctx,{...O.ref,id:"Two apparent images"},() => (A.callout(ctx, s, 'Two apparent images', 'Of one background source', plus, cy, 800, 392, {color: C.amber, i: 1, n: 3})));
    K.scope(ctx,{...O.ref,id:"Foreground mass"},() => (A.callout(ctx, s, 'Foreground mass', '', cx, cy, 64, 567, {i: 2, n: 3})));
    K.scope(ctx,{...O.label,id:"Einstein angle θE"},() => (A.text(ctx, s, 'Einstein angle θE', cx + 20, cy + 127, {size: 36, color: C.blueLt})));
    K.scope(ctx,{...O.label,id:"Ideal point lens; projected sky angles exaggerated."},() => (A.note(ctx, s, 'Ideal point lens; projected sky angles exaggerated.', 643)));
    K.scope(ctx,{...O.label,id:"Lensing measures total mass, not its composition."},() => (A.note(ctx, s, 'Lensing measures total mass, not its composition.')));
  }
  function draw(ctx, V, o = {}) { const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{s.mode === 'lensing' ? lensing(ctx, s) : curves(ctx, s);}); }
  K.register('darkMatter',{draw, rotation, pointLens});
})();
