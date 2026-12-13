/* EXPLAIN.langBigO.draw(ctx,V,{p,t,labels,highlight,scale:'linear'|'log',nMax,yMax})
   Shared axes for representative f(n), NOT measured runtime or exact Big-O
   definitions. Linear defaults n=1..8, y=0..256. Log view n=2..16, y=1..65536.
   highlight: 'constant'|'log'|'linear'|'nlogn'|'square'|'exponential'.
   Library .curves exports {id,label,f,color,dash}; .value(id,n) is numerical.
   p draws curves on, t moves a sample dot; clipped growth has a boundary arrow. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.langHelpers;
  const curves = [
    { id: 'constant', label: 'O(1)', f: (n) => 1, color: C.tealLt, dash: [3, 5] },
    { id: 'log', label: 'O(log n)', f: (n) => Math.log2(n), color: C.blueLt, dash: [12, 7] },
    { id: 'linear', label: 'O(n)', f: (n) => n, color: C.teal, dash: [] },
    { id: 'nlogn', label: 'O(n log n)', f: (n) => n * Math.log2(n), color: C.blue, dash: [18, 6] },
    { id: 'square', label: 'O(n^2)', f: (n) => n * n, color: C.amber, dash: [] },
    { id: 'exponential', label: 'O(2^n)', f: (n) => Math.pow(2, n), color: C.coral, dash: [] },
  ];
  function draw(ctx, V, options = {}) {
    const o = K.state({...options,p:1}), time=K.number(options.t), log = o.scale === 'log';
    return K.view(ctx,{view:V,alpha:o.alpha,scaleMin:.01},()=>{
    const minN = log ? 2 : 1, maxN = F.clamp(K.number(o.nMax,{fallback:log ? 16 : 8}), minN + 1, 32);
    const maxY = F.clamp(K.number(o.yMax,{fallback:log ? 65536 : 256}), 16, Math.pow(2, 32));
    const x0 = 145, x1 = 870, y0 = 590, y1 = 190;
    const X = (n) => F.lerp(x0, x1, (n - minN) / (maxN - minN));
    const Y = (v) => F.lerp(y0, y1, log ? Math.log2(Math.max(1, v)) / Math.log2(maxY) : v / maxY);
    P.leaf(ctx, "title", 'title', () => (H.heading(ctx, 'Big-O: comparing growth', 'Representative functions; constants and lower-order terms are omitted.', o)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(log ? 'f(n), log scale' : 'f(n), linear scale'),x:65,y:158,p:P.progress(o.p),shadow:true}))));
    for (let i = 0; i <= 4; i++) { const _partC1863 = P.begin(ctx, 'y-tick-'+i, 'axis', undefined); try {
      const v = log ? Math.pow(maxY, i / 4) : maxY * i / 4, y = Y(v);
      ctx.save(); ctx.globalAlpha *= P.progress(o.p); ctx.strokeStyle = F.rgba(C.blueLt, 0.2); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(v >= 10000 ? Math.round(v / 1024) + 'K' : String(Math.round(v * 10) / 10)),x:x0 - 16,y:y + 12,p:P.progress(o.p),shadow:true, align: 'right' }))));
    } finally { P.end(_partC1863); } }
    for (let i = 0; i <= 4; i++) { const _partC2306 = P.begin(ctx, 'x-tick-'+i, 'axis', undefined); try {
      const n = Math.round(minN + (maxN - minN) * i / 4);
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(String(Math.round(n * 10) / 10)),x:X(n),y:635,p:P.progress(o.p),shadow:true, align: 'center' }))));
    } finally { P.end(_partC2306); } }
    P.leaf(ctx, "n", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:'n',x:895,y:635,p:P.progress(o.p),shadow:true}))));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x0, y0 + 4], [x0, y1 - 12]], P.progress(o.p))));
    P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[x0 - 4, y0], [x1 + 12, y0]], P.progress(o.p))));
    curves.forEach((curve, i) => { const _partC2635 = P.begin(ctx, curve.id, 'region', undefined); try {
      const p = K.progress(o.p,{i,n:curves.length,spread:.48}), points = []; let last, clipped = false;
      const stop = minN + (maxN - minN) * F.ease.out(p);
      for (let j = 0; j <= 160; j++) {
        const n = minN + (stop - minN) * j / 160, v = curve.f(n), point = [X(n), Y(v)];
        if (v > maxY) {
          if (last) { const u = (y1 - last[1]) / (point[1] - last[1]); points.push([F.lerp(last[0], point[0], u), y1]); }
          clipped = true; break;
        }
        points.push(point); last = point;
      }
      ctx.save(); ctx.globalAlpha *= o.highlight && !P.hot(null, !(o.highlight !== curve.id)) ? 0.3 : 1;
      ctx.strokeStyle = curve.color; ctx.lineWidth = P.hot(null, o.highlight === curve.id) ? 5 : 3.5; ctx.setLineDash(curve.dash);
      if (p > 0 && points.length > 1) { ctx.beginPath(); P.leaf(ctx, "line", 'edge', () => (F.line(ctx, points))); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      ctx.setLineDash([]);
      if (clipped && points.length) { const q = points[points.length - 1]; P.leaf(ctx, "link", 'edge', () => (H.link(ctx, [[q[0], y1 + 16], [q[0], y1 - 8]], p, curve.color))); }
      const sampleN = minN + (stop - minN) * 0, value = curve.f(sampleN);
      if (p > 0 && value <= maxY) { ctx.fillStyle = curve.color; ctx.beginPath(); ctx.arc(X(sampleN), Y(value), 5, 0, F.TAU); P.leaf(ctx, "surface", 'mark', () => (ctx.fill())); }
      ctx.restore();
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.text(ctx,{text:String(curve.label),x:965,y:237 + i * 60,p:P.progress(Object.assign({}, o, { p }).p),shadow:true, color: curve.color }))));
      ctx.save(); ctx.globalAlpha *= p; ctx.strokeStyle = curve.color; ctx.lineWidth = 4; ctx.setLineDash(curve.dash); ctx.beginPath(); ctx.moveTo(912, 225 + i * 60); ctx.lineTo(950, 225 + i * 60); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); ctx.restore();
    } finally { P.end(_partC2635); } });
    // The input advances through four representative functions, one evaluation at a time.
    // Projection is authored graph geometry; the token and all transient ink use shared components.
    curves.slice(2).forEach((curve,i)=>{
      const start=1.2+i*3.4,end=start+2.7;
      const n=F.lerp(minN,maxN,F.smooth(F.seg(time,start,end))),value=curve.f(n);
      if(time>=start&&time<end+.45&&value<=maxY){
        const alpha=1-F.smooth(F.seg(time,end,end+.45));
        P.unowned(ctx,()=>K.path(ctx,{points:[[X(n),y0],[X(n),Y(value)],[x0,Y(value)]],stroke:curve.color,width:2,alpha:.55*alpha,dash:[5,5]}));
      }
      EXPLAIN.motion.mover(ctx,time,{start,end,position:sampleTime=>{
        const input=F.lerp(minN,maxN,F.smooth(F.seg(sampleTime,start,end)));
        return [X(input),Y(Math.min(maxY,curve.f(input)))];
      }});
      EXPLAIN.motion.arrival(ctx,F.seg(time,end,end+.3),{x:965,y:202+(i+2)*60,w:240,h:48});
    });
    P.leaf(ctx, "note", 'label', () => (H.footer(ctx, log ? 'Log base 2; K = 1024. Big-O is an asymptotic upper bound, not an equality.' : 'Log base 2. Near the axis, slow growth is compressed; use the log view.', o)));
    });
  }
  K.register('langBigO',{ draw, curves, value: (id, n) => { const c = curves.find((q) => q.id === id); return c && n > 0 ? c.f(n) : NaN; } });
})();
