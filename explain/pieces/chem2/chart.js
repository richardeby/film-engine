/* EXPLAIN.chemChart.draw(ctx,V,{series:[{points:[[x,y],...],color}],
   domain:[xmin,xmax],range:[ymin,ymax],box:[x,y,w,h],xLabel,yLabel,
   xTicks:[[value,label]],yTicks:[[value,label]],cursor:optional x,
   p,t,labels,highlight:series index string,alpha}). Defaults: [0,1] axes.
   Piecewise-linear data, clipped to the plot; no invented scientific values.
   EXPLAIN.chemChart.point(x,y,o) gives chart-local coordinates. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  function bounds(o){
    const pair=(a,def)=>Array.isArray(a)&&a.length===2&&a.every(Number.isFinite)&&a[1]>a[0]?a:def;
    return {d:pair(o.domain,[0,1]),r:pair(o.range,[0,1]),b:Array.isArray(o.box)&&o.box.length===4&&o.box.every(Number.isFinite)&&o.box[2]>0&&o.box[3]>0?o.box:[170,180,950,370]};
  }
  function point(x,y,o={}){const {d,r,b}=bounds(o);return [b[0]+(x-d[0])/(d[1]-d[0])*b[2],b[1]+b[3]-(y-r[0])/(r[1]-r[0])*b[3]];}
  function draw(ctx,V,raw={}){H.panel(ctx,V,raw,o=>{
    const {d,r,b}=bounds(o),[x,y,w,h]=b;
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,y],[x,y+h],[x+w,y+h]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,3)));
    for(const tick of o.yTicks||[]){if(!Array.isArray(tick)||!Number.isFinite(tick[0])||tick[0]<r[0]||tick[0]>r[1])continue;const q=point(d[0],tick[0],o);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,q[1]],[x+w,q[1]]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),F.rgba(C.blueLt,0.16),2)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,tick[1],x-18,q[1]+12,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'right'})));}
    for(const tick of o.xTicks||[]){if(!Array.isArray(tick)||!Number.isFinite(tick[0])||tick[0]<d[0]||tick[0]>d[1])continue;const q=point(tick[0],r[0],o);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[q[0],y+h],[q[0],y+h+8]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),C.blueLt,2)));H.leaf(ctx, "text", 'label', () => (H.text(ctx,tick[1],q[0],y+h+47,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));}
    ctx.save();ctx.beginPath();ctx.rect(x-1,y-1,w+2,h+2);if(!EX.parts.enabled(ctx))ctx.clip();
    (Array.isArray(o.series)?o.series:[]).forEach((s,i)=>{ return H.scope(ctx, (s && s.id || "series-" + i), 'region', () => {
      if(!s||!Array.isArray(s.points))return;
      // Missing/nonfinite samples split paths instead of falsely connecting across a gap.
      let run=[]; const flush=()=>{if(run.length>1)(EX.parts.enabled(ctx) ? H.clipRuns(F.sub(F.poly(run),0,F.ease.out(window.EXPLAIN.parts.progress(H.part(o,i,o.series.length)))),[x-1,y-1,w+2,h+2]).forEach(segment=>H.scope(ctx, (segment && (segment.id || segment.key || segment.name) || 'series-' + 0), 'region', () => (H.line(ctx,segment,1,H.hot(o,String(i))?C.coral:(s.color||C.tealLt),5)))) : H.leaf(ctx, "line", 'edge', () => (H.line(ctx,run,window.EXPLAIN.parts.progress(H.part(o,i,o.series.length)),H.hot(o,String(i))?C.coral:(s.color||C.tealLt),5))));run=[];};
      for(const q of s.points){if(Array.isArray(q)&&q.length>=2&&q.slice(0,2).every(Number.isFinite))run.push(point(q[0],q[1],o));else flush();}flush();
    }); });
    if(Number.isFinite(o.cursor)){const q=point(F.clamp(o.cursor,d[0],d[1]),r[0],o);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[q[0],y],[q[0],y+h]],window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),F.rgba(C.amber,0.75+0.2*Math.sin(o.t*2)),2,[7,9])));}
    ctx.restore();
    {H.leaf(ctx, "text", 'label', () => (H.text(ctx,o.xLabel||'',x+w/2,y+h+102,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,(o.labels === false ? String(o.yLabel||'').replace(/\s*\(schematic\)/g, '') : o.yLabel||''),x,y-33,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
  });}K.register('chemChart',{draw,point});
})();
