/* EXPLAIN.hrDiagram.draw(ctx, V, {p,t,alpha,labels,highlight,mode})
   mode: 'diagram' (default) or 'classes'. Highlight: main, giants,
   supergiants, dwarfs, sun, or O/B/A/F/G/K/M. Log axes, hot to the left.
   EXPLAIN.hrDiagram.point(temperatureK, luminosityInSuns) -> local [x,y].
   Schematic populations, NOT a catalog, evolution track, or star census. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const CLASSES = [
    { id: 'O', range: ['> 30,000', 'K'], color: C.blueLt },
    { id: 'B', range: ['10,000–', '30,000 K'], color: F.mixHex(C.blueLt, C.text, 0.5) },
    { id: 'A', range: ['7,500–', '10,000 K'], color: C.text },
    { id: 'F', range: ['6,000–', '7,500 K'], color: C.amberCore },
    { id: 'G', range: ['5,200–', '6,000 K'], color: F.mixHex(C.amberCore, C.amber, 0.3) },
    { id: 'K', range: ['3,700–', '5,200 K'], color: C.amber },
    { id: 'M', range: ['2,400–', '3,700 K'], color: C.coral },
  ];
  const point = (T, L) => [210 + Math.log(40000 / Math.max(1, K.number(T,{fallback:5772}))) / Math.log(16) * 640,
    160 + (6 - Math.log10(Math.max(1e-12, K.number(L,{fallback:1})))) / 10 * 380];
  const MS = [[38000, 1e5], [30000, 2e4], [18000, 1000], [10000, 50], [7500, 7], [5772, 1], [4000, 0.05], [2800, 0.001]];
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    if (o.mode === 'classes') {
      K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Stellar spectral classes', 'Approximate surface temperatures • hot to cool')));
      CLASSES.forEach((d, i) => { return K.scope(ctx,{...O.region,id:d.id},() => {
        const x = 140 + i * 166;
        K.scope(ctx,{...O.region,id:"star"},() => (H.item(ctx, o, i, 7, x, 290, () => H.star(ctx, 0, 0, 42, d.color, o.t, H.hot(o,d.id)))));
        K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, d.id, x, 198, { size: 54, align: 'center', i, n: 7 })));
        d.range.forEach((line, j) => K.scope(ctx,{...O.region,id:"row-" + j},() => (H.content(ctx, o, line, x, 405 + j * 47, { align: 'center', i, n: 7 }))));
      }); });
      K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[130, 520], [1150, 520]], F.ease.out(pr(o.p || bd(o.p))), { color: C.tealLt })));
      K.scope(ctx,{...O.label,id:"Sun: G2 • about 5,772 K"},() => (H.label(ctx, o, 'Sun: G2 • about 5,772 K', 640, 592, { align: 'center' })));
      K.scope(ctx,{...O.label,id:"Colours exaggerated; equal icon sizes do not imply equal star sizes."},() => (H.note(ctx, o, 'Colours exaggerated; equal icon sizes do not imply equal star sizes.')));
    } else {
      K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Hertzsprung–Russell diagram', 'Schematic populations • logarithmic axes')));
      const b = F.ease.out(pr(o.p || bd(o.p)));
      K.path(ctx,{...O.path12,points:[[210, 150], [210, 540], [860, 540]],stroke:F.rgba(C.blueLt,b)});
      [[1e6, '10⁶'], [1e3, '10³'], [1, '1'], [1e-3, '10⁻³']].forEach(([L, s]) => { return K.scope(ctx,{...O.region,id:"luminosity-" + L},() => {
        const y = point(40000, L)[1]; K.path(ctx,{points:[[210, y], [850, y]],stroke:F.rgba(C.blueLt,0.14 * b),width:1,part:O.line});
        K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, s, 190, y + 12, { align: 'right' })));
      }); });
      [[40000, '40,000'], [10000, '10,000'], [2500, '2,500']].forEach(([T, s]) => { return K.scope(ctx,{...O.region,id:"temperature-" + T},() => {
        const x = point(T, 1)[0]; K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, s, x, 590, { align: 'center' })));
      }); });
      ctx.save(); ctx.translate(68, 380); ctx.rotate(-Math.PI / 2);
      K.scope(ctx,{...O.ref,id:"Luminosity / Sun"},() => (H.content(ctx, o, 'Luminosity / Sun', 0, 0, { align: 'center' }))); ctx.restore();
      K.scope(ctx,{...O.label,id:"Surface temperature (K) → cooler"},() => (H.content(ctx, o, 'Surface temperature (K) → cooler', 530, 642, { align: 'center' })));
      const groups = [
        { id: 'main', pts: MS, color: C.tealLt },
        { id: 'giants', pts: [[5200, 80], [4700, 150], [4100, 300], [3700, 600], [3300, 1000]], color: C.amber },
        { id: 'supergiants', pts: [[27000, 1e5], [16000, 1.5e5], [9000, 1.1e5], [5500, 1.7e5], [3600, 1e5]], color: C.blueLt },
        { id: 'dwarfs', pts: [[25000, 0.04], [18000, 0.015], [12000, 0.003], [9000, 0.001]], color: C.text },
      ];
      groups.forEach((g, gi) => { return K.scope(ctx,{...O.region,id:g.id},() => {
        const q = K.progress(o.p || bd(o.p),{...O.progress,i:gi,n:4}), pts = g.pts.map(d => point(d[0], d[1]));
        if (q <= 0) return;
        K.path(ctx,{points:F.sub(F.poly(pts), 0, F.ease.out(q)),stroke:F.rgba(g.color,0.12),width:26,part:O.line});
        pts.forEach((xy, j) => K.scope(ctx,{...O.region,id:"point-" + j},() => (H.item(ctx, Object.assign({}, o, { p: q }), j, pts.length, xy[0], xy[1], () => {
          K.marker(ctx,{x:0,y:0,rx:5,fill:F.rgba(g.color,1),isolate:false,part:O.circle}); if (H.hot(o,g.id)) K.marker(ctx,{x:0,y:0,rx:10,fill:null,isolate:false,stroke:F.rgba(C.coral,0.8),part:O.ring});
        }))));
      }); });
      const sun = point(5772, 1);
      K.scope(ctx,{...O.region,id:"sun"},() => (H.item(ctx, o, 3, 4, sun[0], sun[1], () => K.scope(ctx,{...O.ref,id:'sun'},() => (H.star(ctx, 0, 0, 9, C.amber, o.t, H.hot(o,'sun')))))));
      K.scope(ctx,{...O.ref,id:'sun'},() => (H.callout(ctx, o, 'sun', sun[0], sun[1], 435, 442, 'Sun', undefined, 'right', 3, 4)));
      K.scope(ctx,{...O.ref,id:'supergiants'},() => (H.callout(ctx, o, 'supergiants', ...point(5500, 1.7e5), 915, 190, 'Supergiants')));
      K.scope(ctx,{...O.ref,id:'giants'},() => (H.callout(ctx, o, 'giants', ...point(4100, 300), 915, 300, 'Giants')));
      K.scope(ctx,{...O.ref,id:'main'},() => (H.callout(ctx, o, 'main', ...point(4000, 0.05), 915, 410, 'Main sequence')));
      K.scope(ctx,{...O.ref,id:'dwarfs'},() => (H.callout(ctx, o, 'dwarfs', ...point(12000, 0.003), 915, 520, 'White dwarfs')));
      K.scope(ctx,{...O.label,id:"Dot size and number are illustrative; this is not an evolution path."},() => (H.note(ctx, o, 'Dot size and number are illustrative; this is not an evolution path.')));
    }
    });
  }
  K.register('hrDiagram',{ draw, point, CLASSES });
})();
