/* Muscle pack helpers; requires FLAT + explain/film.js. No drawing at load time.
   EXPLAIN.muscleKit: local 1280x720 coordinates, optional V={ox,oy,s}.
   begin/end isolate canvas state; part provides stagger/ease/overshoot.
   chart(ctx,{x,y,w,h},{series:[{id,color,points:[[x,y],...],dash}],xDomain,
     yDomain,xTicks:[{value,label}],yTicks,xLabel,p,t,labels,highlight,cursor})
   is a generic piecewise-linear chart, not a biological model. No spline overshoot.
   token(ctx,name,x,y,r,{p,t,labels,highlight}): symbolic library, NOT atom models.
   sarcomere(ctx,x,y,w,h,{p,t,shorten,highlight}): fixed-length filaments.
   All progress values are clamped; no wall clock, random state or dependencies. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, K=EX.kit, P=EX.parts;

  // not in EXPLAIN.kit: back-eased rise, out-eased alpha.
  function part(ctx, p, i, n, x, y, fn) {
    const q = P.progress(F.stagger(K.number(p,{min:0,max:1}), i, n, 0.42));
    if (q <= 0) return;
    const e = F.ease.back(q, 1.15);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 12 * (1 - e)); ctx.scale(0.96 + 0.04 * e, 0.96 + 0.04 * e);
    ctx.translate(-x, -y); fn(q); ctx.restore();
  }
  // not in EXPLAIN.kit: pre-path stroke style order.
  function line(ctx, pts, color = C.blueLt, width = 3, alpha = 1) { return P.leaf(ctx, "line", 'edge', () => {
    if (pts.length < 2) return;
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  }); }
  // not in EXPLAIN.kit: pre-path fill style order.
  function box(ctx, x, y, w, h, color = C.tealDk, radius = 20, alpha = 1) { return P.leaf(ctx, "box", 'mark', () => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath();
    F.rrect(ctx, x, y, w, h, radius); ctx.fill();
  }); }
  // not in EXPLAIN.kit: pre-path fill style order.
  function ellipse(ctx, x, y, rx, ry, color, alpha = 1) { return P.leaf(ctx, "ellipse", 'mark', () => {
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU); ctx.fill();
  }); }

  const TOKENS = Object.freeze({ ATP: 'ATP', ADP: 'ADP', PCr: 'PCr', ACh: 'ACh', Ca: 'Ca2+', AA: 'AA' });
  // not in EXPLAIN.kit: authored symbolic token geometry and animation
  function token(ctx, name, x, y, r, o = {}) { return P.leaf(ctx, "token", 'mark', () => {
    const key = Object.prototype.hasOwnProperty.call(TOKENS, name) ? name : 'AA';
    part(ctx, K.number(o.p,H.unit), 0, 1, x, y, () => {
      const hi = K.hot(o.highlight,{id:key,arrays:'map'}), dy = Math.sin(K.number(o.t) * 1.7 + x * 0.01) * 1.2;
      if (hi) F.glow(ctx, x, y, r * 2.5, C.amber, hi * 0.35);
      ellipse(ctx, x, y + dy, r, r, hi ? C.amber : C.tealDk);
      K.text(ctx,{...H.ink,text:TOKENS[key],x,y:y + 12 + dy,p:K.number(P.progress(1),{min:0,max:1}),align: 'center'});
    });
  }); }
  // not in EXPLAIN.kit: authored fibre, striation and nucleus geometry
  function fibre(ctx, x, y, w, h, o = {}) { return P.part(ctx, "fibre", 'cell', () => {
    const col = o.color || C.teal;
    box(ctx, x, y - h / 2, w, h, col, h / 2);
    line(ctx, [[x + h / 2, y - h * 0.31], [x + w - h / 2, y - h * 0.31]], C.tealLt, 3, 0.5);
    for (let k = 1; k < 14; k++) {K.scope(ctx,{id:'striation-' + k,kind:'mark'},()=>{

      const xx = x + h * 0.4 + (w - h * 0.8) * k / 14;
      line(ctx, [[xx, y - h * 0.32], [xx, y + h * 0.32]], C.ink, 3, 0.28);
    
});
}
    // Peripheral nuclei: symbolic count, not a longitudinal density claim.
    if (o.nuclei !== false) for (let k = 0; k < 3; k++)
      {K.scope(ctx,{id:'nucleus-' + (k + 1),kind:'region'},()=>{
ellipse(ctx, x + w * (0.2 + 0.3 * k), y + h * 0.31, h * 0.11, h * 0.06, C.blueLt);
});
}
  }); }
  // not in EXPLAIN.kit: authored fixed-length filament geometry
  function sarcomere(ctx, x, y, w, h, o = {}) { return P.part(ctx, "sarcomere", 'group', () => {
    const q = K.number(o.shorten,{min:0,max:1}), left = x + w * 0.125 * q, right = x + w - w * 0.125 * q;
    const mid = x + w / 2, thin = w * 0.36, thick = w * 0.48;
    const zcol = K.hot(o.highlight,{id:'z',arrays:'map'}) ? C.coral : C.blueLt;
    P.part(ctx, "z-left", 'region', () => (line(ctx, [[left, y - h / 2], [left, y + h / 2]], zcol, 9)));
    P.part(ctx, "z-right", 'region', () => (line(ctx, [[right, y - h / 2], [right, y + h / 2]], zcol, 9)));
K.scope(ctx,{id:"actin",kind:'region'},()=>{
    for (const sy of [-1, 1]) {
      const yy = y + sy * h * 0.27;
      line(ctx, [[left, yy], [left + thin, yy]], K.hot(o.highlight,{id:'actin',arrays:'map'}) ? C.coral : C.tealLt, 7);
      line(ctx, [[right - thin, yy], [right, yy]], K.hot(o.highlight,{id:'actin',arrays:'map'}) ? C.coral : C.tealLt, 7);
      for (let j = 0; j <= 10; j++) {
        ellipse(ctx, left + thin * j / 10, yy, 3.4, 3.4, C.teal);
        ellipse(ctx, right - thin * j / 10, yy, 3.4, 3.4, C.teal);
      }
    }

});
K.scope(ctx,{id:"myosin",kind:'region'},()=>{
    line(ctx, [[mid - thick / 2, y], [mid + thick / 2, y]], K.hot(o.highlight,{id:'myosin',arrays:'map'}) ? C.coral : C.blue, 12);
    for (const side of [-1, 1]) for (let j = 1; j <= 6; j++) {
      const xx = mid + side * thick * (0.09 + j * 0.056);
      for (const sy of [-1, 1]) {
        const swing = q > 0 ? Math.sin(K.number(o.t) * 4 + j) * 2 : 0;
        line(ctx, [[xx, y], [xx - side * (8 + swing), y + sy * h * 0.19]], C.blueLt, 3);
        ellipse(ctx, xx - side * (8 + swing), y + sy * h * 0.19, 4, 4, C.blueLt);
      }
    }

});
    return { left, right, mid, thin, thick };
  }); }
  // not in EXPLAIN.kit: chart model filtering and sorting
  function cleanPoints(points) {
    if (!Array.isArray(points)) return [];
    return points.filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1]))
      .map(q => [q[0], q[1]]).sort((a, b) => a[0] - b[0]);
  }
  // not in EXPLAIN.kit: piecewise-linear chart model interpolation
  function sample(points, x) {
    if (!points.length) return 0;
    if (x <= points[0][0]) return points[0][1];
    for (let i = 1; i < points.length; i++) if (x <= points[i][0]) {
      const a = points[i - 1], b = points[i], d = b[0] - a[0];
      return d > 0 ? F.lerp(a[1], b[1], (x - a[0]) / d) : b[1];
    }
    return points[points.length - 1][1];
  }
  // not in EXPLAIN.kit: authored clipped chart layout and cursor model
  function chart(ctx, b, o = {}) {
    const xd = o.xDomain || [0, 1], yd = o.yDomain || [0, 1];
    const x0 = K.number(xd[0]), x1 = K.number(xd[1],{fallback:1}), y0 = K.number(yd[0]), y1 = K.number(yd[1],{fallback:1});
    // not in EXPLAIN.kit: authored pack geometry and choreography
  const X = x => b.x + (x - x0) / (x1 - x0 || 1) * b.w;
    // not in EXPLAIN.kit: authored pack geometry and choreography
  const Y = y => b.y + b.h - (y - y0) / (y1 - y0 || 1) * b.h;
    const p = K.number(o.p,H.unit), series = Array.isArray(o.series) ? o.series : [];
    P.part(ctx, "axes", 'axis', () => (part(ctx, p, 0, series.length + 1, b.x, b.y + b.h, () => {
      for (let j = 0; j <= 4; j++) line(ctx, [[b.x, b.y + b.h * j / 4], [b.x + b.w, b.y + b.h * j / 4]], C.blueLt, 1, 0.14);
      line(ctx, [[b.x, b.y], [b.x, b.y + b.h], [b.x + b.w, b.y + b.h]], C.blueLt, 3, 0.8);
      { // Axis values are content.
        for (const tick of o.xTicks || []) K.text(ctx,{...H.ink,text:tick.label,
      x:X(tick.value),y:b.y + b.h + 45,p:K.number(P.progress(1),{min:0,max:1}),align: 'center'});
        for (const tick of o.yTicks || []) K.text(ctx,{...H.ink,text:tick.label,
      x:b.x - 18,y:Y(tick.value) + 12,p:K.number(P.progress(1),{min:0,max:1}),align: 'right'});
        if (o.xLabel) K.text(ctx,{...H.ink,text:o.xLabel,x:b.x + b.w / 2,y:b.y + b.h + 90,
      p:K.number(P.progress(1),{min:0,max:1}),align: 'center',color: C.textDim});
      }
    })));
    series.forEach((s, i) => { return P.part(ctx, s.id || ("series-" + (i + 1)), 'region', () => {
      const pts = cleanPoints(s.points); if (pts.length < 2) return;
      const q = P.progress(F.stagger(p, i + 1, series.length + 1)), stop = F.lerp(x0, x1, F.ease.out(q));
      if (q <= 0) return;
      const visible = pts.filter(a => a[0] >= x0 && a[0] <= stop);
      visible.unshift([x0, sample(pts, x0)]);
      visible.push([stop, sample(pts, stop)]);
      ctx.save(); ctx.beginPath(); ctx.rect(b.x - 6, b.y - 6, b.w + 12, b.h + 12); ctx.clip();
      ctx.setLineDash(s.dash || []);
      line(ctx, visible.map(a => [X(a[0]), Y(a[1])]), s.color || C.tealLt, K.hot(o.highlight,{id:s.id,arrays:'map'}) ? 7 : 4.5);
      ctx.setLineDash([]);
      if (Number.isFinite(o.cursor) && o.cursor >= x0 && o.cursor <= stop) {
        const cx = X(o.cursor), cy = Y(sample(pts, o.cursor));
        ellipse(ctx, cx, cy, 6 + Math.sin(K.number(o.t) * 3) * 0.5, 6, s.color || C.tealLt);
      }
      ctx.restore();
    }); });
    return { X, Y };
  }
  // not in EXPLAIN.kit: bare-name progress and ownership differ.
  function cardName(ctx, o, x, y, lx, ly, label, sub, color = C.tealLt, i = 0, n = 1, side = 'right') {
    if (o.labels !== false) return K.scope(ctx,H.labelPart,()=>
      K.callout(ctx,{x,y,lx,ly,text:label,sub,color,p:K.progress(K.number(o.p,H.unit),{i,n}),t:K.number(o.t),side,labels:o.labels}));
    return K.text(ctx,{...H.ink,text:label,x:lx,y:ly,p:K.number(P.progress(F.stagger(K.number(o.p,
      H.unit), i, n)),{min:0,max:1}),align: side === 'left' ? 'right' : 'left'});
  }
  const H={labelPart:{id:'label',kind:'label',mode:'leaf'}};
  // Shared authored options are data; EXPLAIN.kit owns their drawing.
  H.ink={shadow:true,part:H.labelPart};
  H.callInk={color:C.tealLt};
  H.unit={fallback:1,min:0,max:1};

  H.titleInk={...H.ink,x:48,y:62,size:46};
  H.subInk={...H.ink,x:48,y:109,color:C.textDim};

  H.titlePart={id:'title',kind:'title',mode:'leaf'};

  EX.muscleKit = {...H, cardName, part, line, box,
    ellipse, token, TOKENS, fibre, sarcomere, chart, sample, cleanPoints };
})();
