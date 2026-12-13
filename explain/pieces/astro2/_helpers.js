/* [astro2] Shared drawing helpers, using only FLAT and Canvas 2D.
   EXPLAIN.astro2: stage(ctx,V,o,draw), pop, line, ellipse, box, text, callout,
   title, note, galaxy, chart. V maps a local 1280x720 plate to screen pixels;
   omit V for identity. All pieces support p, t, alpha, labels, title, highlight.
   No ground here: the composing scene owns FLAT.ground. No persistent animation state. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = {};
  const {progress:pr,build:bd}=Q;
  // Shared option data only; every operation calls the frozen kit directly.
  const O=A.optionsData={
    disk:{isolate:false,clampRadius:true},
    title:{kind:'title',naming:'legacy',mode:'leaf'},
    region:{kind:'region',naming:'legacy'},
    progress:{spread:.45,resolve:'both'},
    ref:{kind:'region',naming:'legacy',reference:true},
    shape:{kind:'region',naming:'legacy',mode:'leaf'},
    mark:{kind:'mark',naming:'legacy',mode:'leaf'},
    route:{kind:'edge',naming:'legacy',reference:true},
    label:{kind:'label',naming:'legacy',mode:'leaf'},
    edge:{kind:'edge',naming:'legacy',mode:'leaf'}
  };
  // Authored numeric domains, expanded once to the frozen number options.
  Object.assign(O,Object.fromEntries(Object.entries({
    n0:[10,0.01,1e10],
    n1:[1,1e-6,1e6],
    n2:[0,-1e9,1e9],
    n3:[2.725,0.1,20],
    n4:[0,0,1e6],
    n5:[100,1,1000],
    n6:[0.35,0.1,1],
    n7:[70,1,200],
    n8:[2,1,2],
    n9:[1,0.1,20],
    n10:[0,0,1],
    n11:[0,-1e6,1e6],
    n12:[3000,1,1e6],
    n13:[4,1,20]
  }).map(([key,[fallback,min,max]])=>[key,{fallback,min,max}])));
  Object.assign(O,{
    heading:{...O.title,id:"title"},
    glow:{...O.mark,id:"glow"},
    ellipse:{...O.shape,id:"ellipse"},
    arrow:{...O.mark,id:"arrow"},
    callout:{...O.ref,id:"callout"},
    text:{...O.label,id:"text"},
    box:{...O.shape,id:"box"},
    line:{...O.edge,id:"line"},
    rocket:{...O.region,id:"rocket"}
  });
  Object.assign(O,{
    marker2:{isolate:false,clampRadius:true,width:3,part:O.ellipse},
    marker8:{y:355,rx:4,ry:4,fill:C.tealLt,isolate:false,clampRadius:true,width:3},
    box34:{radius:22,isolate:false,width:3,part:O.box}
  });

  // not in EXPLAIN.kit: hex-only palette validation.
  A.col = (x, fallback = C.teal) => typeof x === 'string' && /^#[0-9a-f]{6}$/i.test(x) ? x : fallback;
  // not in EXPLAIN.kit: lunar or event phase model.
  A.phase = (o, duration = 6) => K.number(o.phase,{fallback:F.clamp(K.number(o.t,O.n2) / duration),min:0,max:1});

  // not in EXPLAIN.kit: literal scale arithmetic.
  A.pop = (ctx, x, y, p, fn) => {
    if (!(p > 0)) return;
    ctx.save();
    try {
      const e = 0.82 + 0.18 * F.ease.back(p, 1.2);
      ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y); ctx.scale(e, e); ctx.translate(-x, -y); fn();
    } finally { ctx.restore(); }
  };
  // not in EXPLAIN.kit: legacy stroke order and guards.
  A.line = (ctx, pts, color = C.blueLt, width = 3, p = 1, dash = []) => {
    if (!(p > 0) || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(K.number(p,O.n10)))); ctx.stroke(); ctx.restore();
  };
  
  
  // not in EXPLAIN.kit: progress resolves inside its label scope.
  A.text = (ctx, s, text, x, y, opt = {}) => {
    if (!s.labels) return;
    K.text(ctx,{text:String(text),x:x,y:y,p:K.progress(s.p || bd(s.p),{...O.progress,i:opt.i || 0,n:opt.n || 1}),shadow:true,...{size: opt.size || 36, color: opt.color || C.text, align: opt.align || 'left', weight: opt.weight || 600}});
  };
  // not in EXPLAIN.kit: authored routes or scope timing.
  A.callout = (ctx, s, text, sub, x, y, lx, ly, opt = {}) => {
    if (!s.labels) return;
    K.callout(ctx,{text, sub, x, y, lx, ly, side: opt.side || 'right', size: 36, subSize: 36,
      color: opt.color || C.tealLt, t: s.t, p: K.progress(s.p || bd(s.p),{...O.progress,i:opt.i || 0,n:opt.n || 1})});
  };
  // Content (values, axes, node names and keys) survives annotation suppression.
  // not in EXPLAIN.kit: nested label ownership and recall.
  A.content = (ctx, state, ...args) => A.text(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  A.title = (ctx, s, title, sub) => {
    if (s.title === false) return;
    A.text(ctx, s, title, 56, 64, {size: 44});
    if (sub) A.text(ctx, s, sub, 56, 113, {color: C.textDim});
  };
  // not in EXPLAIN.kit: authored nested footer scopes.
  A.note = (ctx, s, text, y = 688) => A.text(ctx, s, text, 56, y, {color: C.textDim});
  // not in EXPLAIN.kit: galaxy artwork.
  A.galaxy = (ctx, x, y, r, color = C.teal, t = 0) => {
    // Decorative light distribution, not a dynamical galaxy simulation.
    K.marker(ctx,{...O.disk,x,y,rx:r,ry:r * 0.48,fill:F.rgba(color, 0.23)});
    for (let arm = 0; arm < 2; arm++) {
      const pts = [];
      for (let j = 0; j < 38; j++) {
        const u = j / 37, a = arm * Math.PI + u * 5.4;
        pts.push([x + Math.cos(a) * r * u, y + Math.sin(a) * r * u * 0.48]);
      }
      A.line(ctx, pts, F.rgba(color, 0.85), Math.max(2, r * 0.06));
    }
    F.glow(ctx, x, y, r * 0.35, C.amber, 0.14 + 0.02 * Math.sin(t));
    K.marker(ctx,{...O.disk,x,y,rx:r * 0.1,ry:r * 0.07,fill:C.amberCore});
  };
  /* Reusable Cartesian plot; numerical data stay linear, never overshoot.
     {x,y,w,h,xmax,ymax,xTicks,yTicks,xLabel,yLabel,series:[{points,color,dash}]}
     y is the top edge. Each series accepts arbitrary finite [x,y] data. */
  // not in EXPLAIN.kit: chart axes and clipping.
  A.chart = (ctx, s, o) => {
    const xy = (x, y) => [o.x + x / o.xmax * o.w, o.y + o.h - y / o.ymax * o.h];
    for (const v of o.yTicks || []) { K.scope(ctx,{...O.region,id:"ring-" + v},() => {
      const q = xy(0, v); A.line(ctx, [q, xy(o.xmax, v)], F.rgba(C.blueLt, 0.15), 2, pr(s.p || bd(s.p)));
      K.scope(ctx,O.text,() => (A.content(ctx, s, String(v), q[0] - 16, q[1] + 12, {align: 'right', color: C.textDim})));
    }); }
    K.scope(ctx,O.line,() => (A.line(ctx, [[o.x, o.y], [o.x, o.y + o.h], [o.x + o.w, o.y + o.h]], C.blueLt, 3, pr(s.p || bd(s.p)))));
    for (const v of o.xTicks || []) { K.scope(ctx,{...O.region,id:"ring-" + v},() => {
      const q = xy(v, 0); A.line(ctx, [q, [q[0], q[1] + 8]], C.blueLt, 2, pr(s.p || bd(s.p)));
      K.scope(ctx,O.text,() => (A.content(ctx, s, String(v), q[0], q[1] + 43, {align: 'center', color: C.textDim})));
    }); }
    K.scope(ctx,O.text,() => (A.content(ctx, s, o.xLabel, o.x + o.w / 2, o.y + o.h + 90, {align: 'center'})));
    K.scope(ctx,O.text,() => (A.content(ctx, s, o.yLabel, o.x, o.y - 26)));
    ctx.save(); ctx.beginPath(); ctx.rect(o.x - 2, o.y - 2, o.w + 4, o.h + 4); if (!Q.enabled(ctx)) ctx.clip();
    (o.series || []).forEach((v, i) => { return K.scope(ctx,{...O.region,id:v && (v.id || v.key || v.name) || 'series-' + i},() => {
      const points = (v.points || []).filter(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1])).map(q => xy(q[0], q[1]));
      if (Q.enabled(ctx)) {const p = K.progress(s.p || bd(s.p),{...O.progress,i:i,n:o.series.length}); for (const run of A.clipRuns(F.sub(F.poly(points),0,F.ease.out(p)),[o.x-2,o.y-2,o.w+4,o.h+4])) A.line(ctx,run,v.color||C.tealLt,v.width||5,1,v.dash||[]);} else A.line(ctx, points, v.color || C.tealLt, v.width || 5, K.progress(s.p || bd(s.p),{...O.progress,i:i,n:o.series.length}), v.dash || []);
    }); });
    ctx.restore(); return xy;
  };
  EX.astro2 = A;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  // fragment provides exact-ID reuse for later label/legend painting passes.
  // begin is used only for lexical loop scopes; repeated paint passes use scope.
  // begin can disambiguate repeated local names; use the reported ID for children.
  Q.decorate(A, 'text', a => ['label', 'label', String(a[2])], true, {});
  Q.decorate(A, 'title', a => ['title', 'title', String(a[2])], true, {});
  Q.decorate(A, 'note', a => ['label', 'label', String(a[2])], true, {});
  Q.decorate(A, 'callout', a => ['label', 'label', String(a[2])], true, {});
  if (typeof A.pop === 'function') {const original = A.pop; A.pop = function(...a) {a[3] = pr(bd(a[3])); return original.apply(this,a);};}
  if (typeof A.line === 'function') {const original = A.line; A.line = function(...a) {a[4] = pr(a[4]); return original.apply(this,a);};}
  // not in EXPLAIN.kit: line clipping geometry.
  A.clipRuns = (points, box) => {
    const [x,y,w,h] = box, runs = []; let run = [];
    for (let i=1;i<points.length;i++) {
      const a=points[i-1], b=points[i], dx=b[0]-a[0], dy=b[1]-a[1]; let lo=0,hi=1,ok=true;
      for(const [p,q] of [[-dx,a[0]-x],[dx,x+w-a[0]],[-dy,a[1]-y],[dy,y+h-a[1]]]) {
        if(!p){if(q<0)ok=false;} else {const t=q/p;if(p<0)lo=Math.max(lo,t);else hi=Math.min(hi,t);}
      }
      if(!ok||lo>hi){if(run.length)runs.push(run);run=[];continue;}
      const c=[a[0]+lo*dx,a[1]+lo*dy],d=[a[0]+hi*dx,a[1]+hi*dy];
      if(run.length&&Math.hypot(run.at(-1)[0]-c[0],run.at(-1)[1]-c[1])>1e-7){runs.push(run);run=[];}
      if(!run.length)run.push(c);run.push(d);
    }
    if(run.length)runs.push(run);return runs;
  };

  // Constituent names keep their callout text placement, without annotation marks.
  
  // not in EXPLAIN.kit: distinct name/annotation ownership.
  A.nameCall = (ctx, s, text, sub, x, y, lx, ly, opt = {}) => {
    if (s.labels) return A.callout(ctx, s, text, sub, x, y, lx, ly, opt);
    K.callout(ctx,{text,x,y,lx,ly,p:K.progress(s.p || bd(s.p),{...O.progress,i:opt.i || 0,n:opt.n || 1}),side:opt.side,labels:false,role:'name',
      part:{id:'name',kind:'label',mode:'leaf'}});
  };
})();
