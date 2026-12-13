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
  const {neuro2:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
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
    o=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(P.build(o.p)),skip:!P.build(o.p)||!o.alpha},()=>{
    const r=rect(o),xd=domain(o.xDomain),yd=domain(o.yDomain),xt=Array.isArray(o.xTicks)?o.xTicks:[],yt=Array.isArray(o.yTicks)?o.yTicks:[];
    if(o.axes!==false) {K.scope(ctx,{id:"axes",kind:'axis'},()=>{

      H.line(ctx,[[r[0],r[1]],[r[0],r[1]+r[3]],[r[0]+r[2],r[1]+r[3]]],C.blueLt,2,H.p(o));
      xt.forEach(tick=>{ return P.part(ctx, 'x-tick-' + (tick && tick.value), 'axis', () => { if(!tick||!Number.isFinite(tick.value))return;
        const pt=project(tick.value,yd[0],o); H.line(ctx,[pt,[pt[0],pt[1]+8]],C.blueLt,2,H.p(o));
        K.scope(ctx,H.labelPart,()=> (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:String(tick.label===undefined?tick.value:tick.label),x:pt[0],y:pt[1]+49,p:H.g(o),align:'center'})))); }); });
      yt.forEach(tick=>{ return P.part(ctx, 'y-tick-' + (tick && tick.value), 'axis', () => { if(!tick||!Number.isFinite(tick.value))return;
        const pt=project(xd[0],tick.value,o); H.line(ctx,[[pt[0],pt[1]],[pt[0]+r[2],pt[1]]],F.rgba(C.blueLt,0.14),1,H.p(o));
        K.scope(ctx,H.labelPart,()=> (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:String(tick.label===undefined?tick.value:tick.label),x:pt[0]-19,y:pt[1]+12,p:H.g(o),align:'right'})))); }); });
      if(o.xLabel) P.leaf(ctx, "label-x-label", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:o.xLabel,x:r[0]+r[2]/2,y:r[1]+r[3]+96,p:H.g(o),align:'center',color:C.textDim}))));
      if(o.yLabel) P.leaf(ctx, "label-y-label", 'label', () => (K.scope(ctx,H.labelPart,()=>
      K.text(ctx,{...H.ink,text:o.yLabel,x:r[0],y:r[1]-35,p:H.g(o),color:C.textDim}))));
    
});
}
    const series=Array.isArray(o.series)?o.series:[];
    ctx.save(); if (!P.enabled(ctx)) { ctx.beginPath(); ctx.rect(r[0]-2,r[1]-2,r[2]+4,r[3]+4); ctx.clip(); }
    series.forEach((s,i)=>{ return P.part(ctx, s.id || ("series-" + (i + 1)), 'region', () => {if (P.enabled(ctx)) { ctx.save(); ctx.beginPath(); ctx.rect(r[0]-2,r[1]-2,r[2]+4,r[3]+4); ctx.clip(); } try {
      if(!s || !Array.isArray(s.points))return;
      const clean=s.points.filter(a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1]));
      const pts=[];
      clean.forEach((a,j)=>{ if(s.step&&j)pts.push(project(a[0],clean[j-1][1],o)); pts.push(project(a[0],a[1],o)); });
      const col=K.hot(o.highlight,{id:s.id})?C.coral:(s.color||C.amber);
      if(pts.length===1) H.oval(ctx,pts[0][0],pts[0][1],5,5,col,H.g(o,i,series.length));
      else H.line(ctx,pts,col,4,H.g(o,i,series.length));
    } finally { if (P.enabled(ctx)) ctx.restore(); }}); });
    if(Number.isFinite(o.cursor)) {
      const x=project(o.cursor,yd[0],o)[0];
      P.part(ctx, "cursor", 'mark', () => (H.line(ctx,[[x,r[1]],[x,r[1]+r[3]]],C.coral,2,H.p(o),[6,7])));
    }
    ctx.restore(); });
  }
  K.register('signalChart',{draw,project});
})();
