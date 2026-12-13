/* EXPLAIN.earthChart.draw(ctx,V,o): reusable linear chart, no topic assumptions.
   Common {p,t,alpha,labels,highlight}; o={box:[x,y,w,h],xDomain:[min,max],
   yDomain:[min,max],xTicks:[[value,label]],yTicks:[[value,label]],
   series:[{id,points:[[x,y]|null,...],color,width,dash}],cursor:0..1}.
   Null/invalid points break lines. Values are clipped to box. No smoothing or
   extrapolation; reveal draws the actual values, never scales values from zero.
   scales(o) -> {x(value),y(value),box}; no data loaded or invented here. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit, Q=window.EXPLAIN.parts;
  const {progress:pr,build:bd}=Q;
  const F = window.FLAT, H = EXPLAIN.earth2, C = F.C;
  const O=H.optionsData;
  function scales(o = {}) {
    const b = Array.isArray(o.box) && o.box.length === 4 && o.box.every(Number.isFinite) && o.box[2] > 0 && o.box[3] > 0
      ? o.box : [150, 200, 980, 340];
    const domain = (d) => Array.isArray(d) && d.length === 2 && d.every(Number.isFinite) && d[1] > d[0] ? d : [0, 1];
    const xd = domain(o.xDomain), yd = domain(o.yDomain);
    return { box: b, x: (v) => b[0] + (v - xd[0]) / (xd[1] - xd[0]) * b[2],
      y: (v) => b[1] + b[3] - (v - yd[0]) / (yd[1] - yd[0]) * b[3] };
  }
  function draw(ctx, V, o = {}) {
    const q=K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'});
    return K.view(ctx,{view:V,scaleMin:0,alpha:K.number(o.alpha,O.number0)*F.ease.out(pr(q.p || bd(q.p))),
      skip:pr(q.p || bd(q.p))<=0||K.number(o.alpha,O.number0)<=0||K.number(V?.s,{fallback:1})<=0},()=>{
    const S = scales(o), [x, y, w, h] = S.box;
    K.box(ctx,{x,y,w,h,fill:F.rgba(C.ink,0.34),isolate:false,part:O.box});
    for (const tick of Array.isArray(o.yTicks) ? o.yTicks : []) {
      if (!Array.isArray(tick) || !Number.isFinite(tick[0])) continue;
      const py = S.y(tick[0]); if (py < y || py > y + h) continue;
      K.path(ctx,{points:[[x, py], [x + w, py]],stroke:F.rgba(C.blueLt,0.17),width:1.5,dash:[],part:O.line});
      K.scope(ctx,O.text,() => (H.text(ctx, tick[1], x - 20, py + 12, pr(q.p || bd(q.p)), { align: 'right', color: C.textDim })));
    }
    for (const tick of Array.isArray(o.xTicks) ? o.xTicks : []) {
      if (!Array.isArray(tick) || !Number.isFinite(tick[0])) continue;
      const px = S.x(tick[0]); if (px < x || px > x + w) continue;
      K.path(ctx,{points:[[px, y], [px, y + h]],stroke:F.rgba(C.blueLt,0.1),width:1.5,dash:[],part:O.line});
      K.scope(ctx,O.text,() => (H.text(ctx, tick[1], px, y + h + 44, pr(q.p || bd(q.p)), { align: 'center', color: C.textDim })));
    }
    K.path(ctx,{points:[[x, y], [x, y + h], [x + w, y + h]],stroke:F.rgba(C.blueLt,0.65),width:2,dash:[],part:O.line});
    ctx.save(); ctx.beginPath(); ctx.rect(x - 1, y - 1, w + 2, h + 2); if (!EXPLAIN.parts.enabled(ctx)) ctx.clip();
    const list = Array.isArray(o.series) ? o.series : [];
    list.forEach((s, i) => { return K.scope(ctx,{...O.region,id:s && s.id || "series-" + i},() => {
      if (!s || !Array.isArray(s.points)) return;
      const reveal = F.ease.out(pr(F.stagger(pr(q.p || bd(q.p)), i, list.length, 0.25)));
      const color = H.color(o,s.id,s.color || C.tealLt), groups = []; let group = [];
      const flush = () => { if (group.length) groups.push(group); group = []; };
      for (const a of s.points) {
        if (!Array.isArray(a) || !Number.isFinite(a[0]) || !Number.isFinite(a[1])) { flush(); continue; }
        group.push([S.x(a[0]), S.y(a[1])]);
      }
      flush();
      ctx.save(); ctx.beginPath(); ctx.rect(x, y - 1, w * reveal, h + 2); if (!EXPLAIN.parts.enabled(ctx)) ctx.clip();
      for (const g of groups) {
        if (EXPLAIN.parts.enabled(ctx)) {for (const run of H.clipRuns(g,[x,y-1,w*reveal,h+2])) K.path(ctx,{points:run,stroke:F.rgba(color,1),width:Math.max(1,K.number(s.width,{fallback:4})),dash:Array.isArray(s.dash)?s.dash:[],part:O.line});} else K.path(ctx,{points:g,stroke:F.rgba(color,1),width:Math.max(1, K.number(s.width,{fallback:4})),dash:Array.isArray(s.dash) ? s.dash : [],part:O.line});
        if (g.length === 1 && (!EXPLAIN.parts.enabled(ctx) || g[0][0]>=x && g[0][0]<=x+w*reveal && g[0][1]>=y-1 && g[0][1]<=y+h+1)) K.marker(ctx,{x:g[0][0],y:g[0][1],rx:4,fill:F.rgba(color,1),isolate:false,part:O.dot});
      }
      ctx.restore();
    }); });
    if (Number.isFinite(o.cursor)) {
      const px = x + F.clamp(o.cursor) * w;
      K.path(ctx,{points:[[px, y], [px, y + h]],stroke:F.rgba(C.coral,0.55 + 0.15 * Math.sin(q.t * 2)),width:2,dash:[6, 8],part:O.line});
    }
    ctx.restore(); return S; });
  }
  K.register('earthChart',{ draw, scales });
})();
