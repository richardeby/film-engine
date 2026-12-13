/* EXPLAIN.energySystems.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,
     seconds:0..300,highlight:'pcr'|'glycolytic'|'oxidative',series})
   series may replace the example with [{id,color,points:[[seconds,rate],...]}].
   Rates are arbitrary qualitative units, not percentages or measured data.
   plotTime(s)=log(1+s); nonlinear elapsed-time axis is explicitly labelled.
   Default cursor seconds follows t, clamped to 0..300. Data never oscillates.
   All pathways overlap; no hard 10 s or 2 min cutoffs. */
(function () {
  'use strict';
  const {muscleKit:H,kit:K,parts:P}=window.EXPLAIN, F = window.FLAT, C = F.C;
  const DATA = [
    { id: 'pcr', color: C.amber, points: [[0, 1], [2, 0.96], [5, 0.7], [10, 0.35], [20, 0.12], [30, 0.06], [60, 0.03], [120, 0.02], [300, 0.01]] },
    { id: 'glycolytic', color: C.coral, points: [[0, 0.08], [2, 0.25], [5, 0.55], [10, 0.74], [20, 0.82], [30, 0.78], [60, 0.59], [120, 0.35], [180, 0.23], [300, 0.16]] },
    { id: 'oxidative', color: C.tealLt, points: [[0, 0.09], [2, 0.15], [5, 0.24], [10, 0.37], [20, 0.55], [30, 0.65], [60, 0.78], [120, 0.85], [300, 0.89]] }
  ];
  const plotTime = s => Math.log1p(Math.max(0, K.number(s)));
  const series = () => DATA.map(s => ({ id: s.id, color: s.color, points: s.points.map(q => q.slice()) }));
  function draw(ctx, V, o = {}) {
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    const p = o.p, sec = F.clamp(K.number(o.seconds,{fallback:o.t}), 0, 300);
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (o.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Overlapping energy systems',p:P.progress(o.p)});
    K.text(ctx,{...H.subInk,text:'Relative ATP supply rate • schematic, overlapping pathways',p:K.progress(o.p,{i:1,n:3})});
})));
    const source = Array.isArray(o.series) ? o.series : series();
    const data = source.filter(s => s && typeof s === 'object').map(s => Object.assign({}, s,
      { points: H.cleanPoints(s.points).map(q => [plotTime(q[0]), q[1]]) }));
    const plot = H.chart(ctx, { x: 100, y: 302, w: 1060, h: 195 }, Object.assign({}, o, {
      xDomain: [0, plotTime(300)], yDomain: [0, 1.05], series: data,
      cursor: plotTime(sec), xTicks: [0, 10, 30, 120, 300].map(s => ({ value: plotTime(s), label: s < 60 ? s + ' s' : s / 60 + ' min' })),
      xLabel: 'Time since effort began • nonlinear axis'
    }));
    P.link(ctx, "label", 'label', "pcr", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:plot.X(plotTime(4)),y:plot.Y(0.8),lx:60,ly:166,text:'Phosphocreatine',sub:'High early (~10 s)',color:C.amber,p:K.progress(o.p,{n:3}),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "glycolytic", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x:plot.X(plotTime(20)),y:plot.Y(0.82),lx:472,ly:166,text:'Glycolytic',sub:'Up to ~2 min*',color:C.coral,p:K.progress(o.p,{i:1,n:3}),t:o.t,labels:o.labels}))));
    P.link(ctx, "label", 'label', "oxidative", () => (K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{...H.callInk,x:plot.X(plotTime(180)),y:plot.Y(0.87),lx:912,ly:166,text:'Oxidative',sub:'Builds; continues',p:K.progress(o.p,{i:2,n:3}),t:o.t,labels:o.labels}))));
    P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (o.labels===false) return;
(['*Rough guides for hard efforts, not switch-over times.', 'Simplified curves; effort, fitness and task change the balance.']).slice(0,
      2).forEach((s,i)=>K.text(ctx,{...H.ink,text:s,x:48,y:648+i*43,p:K.progress(o.p,{i:i+1,n:3}),color:C.textDim}));
})));
    });
  }
  K.register('energySystems',{draw,series,plotTime});
})();
