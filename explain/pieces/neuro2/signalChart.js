/* EXPLAIN.signalChart.draw(ctx,V,o): reusable numeric line/step chart.
   o:{p,t,labels,alpha,highlight, rect:[x,y,w,h], xDomain:[min,max],
     yDomain:[min,max], series:[{id,points:[[x,y],...],color,step}],
     xTicks:[{value,label}], yTicks:[{value,label}], xLabel, yLabel,
     axes:true, cursor: numeric x or null}. Defaults are a unit square.
   Invalid points are discarded; empty data is safe; domains are made nonzero.
   Curves are NOT smoothed: no invented overshoot between measured samples.
   project(x,y,o) returns local coordinates (before V). No implied data units. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.neuro2, C=F.C;
  function domain(d) {
    const a=Array.isArray(d)?H.num(d[0],0):0, b=Array.isArray(d)?H.num(d[1],1):1;
    return a===b?[a,a+1]:[a,b];
  }
  function rect(o) { const r=Array.isArray(o.rect)?o.rect:[210,190,940,350];
    return [H.num(r[0],210),H.num(r[1],190),Math.max(1,H.num(r[2],940)),Math.max(1,H.num(r[3],350))]; }
  function project(x,y,o={}) {
    const r=rect(o),xd=domain(o.xDomain),yd=domain(o.yDomain);
    return [r[0]+(x-xd[0])/(xd[1]-xd[0])*r[2],r[1]+r[3]-(y-yd[0])/(yd[1]-yd[0])*r[3]];
  }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o)) return;
    const r=rect(o),xd=domain(o.xDomain),yd=domain(o.yDomain),xt=Array.isArray(o.xTicks)?o.xTicks:[],yt=Array.isArray(o.yTicks)?o.yTicks:[];
    if(o.axes!==false) {const _scopeA1417 = window.EXPLAIN.parts.begin(ctx, "axes", 'axis', undefined); try {

      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[r[0],r[1]],[r[0],r[1]+r[3]],[r[0]+r[2],r[1]+r[3]]],C.blueLt,2,H.p(o))));
      xt.forEach(tick=>{ return window.EXPLAIN.parts.part(ctx, 'x-tick-' + (tick && tick.value), 'axis', () => { if(!tick||!Number.isFinite(tick.value))return;
        const pt=project(tick.value,yd[0],o); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[pt,[pt[0],pt[1]+8]],C.blueLt,2,H.p(o))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx,String(tick.label===undefined?tick.value:tick.label),pt[0],pt[1]+49,o,{align:'center'}))); }); });
      yt.forEach(tick=>{ return window.EXPLAIN.parts.part(ctx, 'y-tick-' + (tick && tick.value), 'axis', () => { if(!tick||!Number.isFinite(tick.value))return;
        const pt=project(xd[0],tick.value,o); window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[pt[0],pt[1]],[pt[0]+r[2],pt[1]]],F.rgba(C.blueLt,0.14),1,H.p(o))));
        window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.content(ctx,String(tick.label===undefined?tick.value:tick.label),pt[0]-19,pt[1]+12,o,{align:'right'}))); }); });
      if(o.xLabel) window.EXPLAIN.parts.leaf(ctx, "label-x-label", 'label', () => (H.content(ctx,o.xLabel,r[0]+r[2]/2,r[1]+r[3]+96,o,{align:'center',color:C.textDim})));
      if(o.yLabel) window.EXPLAIN.parts.leaf(ctx, "label-y-label", 'label', () => (H.content(ctx,o.yLabel,r[0],r[1]-35,o,{color:C.textDim})));
    
} finally { window.EXPLAIN.parts.end(_scopeA1417); }
}
    const series=Array.isArray(o.series)?o.series:[];
    ctx.save(); if (!window.EXPLAIN.parts.enabled(ctx)) { ctx.beginPath(); ctx.rect(r[0]-2,r[1]-2,r[2]+4,r[3]+4); ctx.clip(); }
    series.forEach((s,i)=>{ return window.EXPLAIN.parts.part(ctx, s.id || ("series-" + (i + 1)), 'region', () => {if (window.EXPLAIN.parts.enabled(ctx)) { ctx.save(); ctx.beginPath(); ctx.rect(r[0]-2,r[1]-2,r[2]+4,r[3]+4); ctx.clip(); } try {
      if(!s || !Array.isArray(s.points))return;
      const clean=s.points.filter(a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1]));
      const pts=[];
      clean.forEach((a,j)=>{ if(s.step&&j)pts.push(project(a[0],clean[j-1][1],o)); pts.push(project(a[0],a[1],o)); });
      const col=H.hot(o,s.id)?C.coral:(s.color||C.amber);
      if(pts.length===1) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx,pts[0][0],pts[0][1],5,5,col,H.g(o,i,series.length))));
      else window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,pts,col,4,H.g(o,i,series.length))));
    } finally { if (window.EXPLAIN.parts.enabled(ctx)) ctx.restore(); }}); });
    if(Number.isFinite(o.cursor)) {
      const x=project(o.cursor,yd[0],o)[0];
      window.EXPLAIN.parts.part(ctx, "cursor", 'mark', () => (H.line(ctx,[[x,r[1]],[x,r[1]+r[3]]],C.coral,2,H.p(o),[6,7])));
    }
    ctx.restore(); H.end(ctx);
  }
  H.register('signalChart',{draw,project});
})();
