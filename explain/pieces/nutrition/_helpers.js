/* Nutrition pack shared primitives. Requires FLAT and EXPLAIN; load first.
   EXPLAIN.nutritionHelpers: begin/end, item, text, call, box, dot, stroke,
   symbol, bars and series. All coordinates are local px on a 1280x720 board.
   V={ox,oy,s} maps that board into a scene; omitted V is identity.
   No canvas allocation, dependencies, unseeded randomness or frame history.
   Generic charts accept caller data; symbol motifs are NOT chemical structures.
   See ASSETS-NUTRITION.md for the shared public contract. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  H.state = (o = {}) => ({
    p: F.clamp(H.num(o.p, 1)), t: H.num(o.t, 0),
    alpha: F.clamp(H.num(o.alpha, 1)), labels: o.labels !== false,
    highlight: o.highlight || null,
  });
  H.hot = (o, id) => window.EXPLAIN.parts.hot(id, typeof o.highlight === 'string' ? +(o.highlight === id)
    : Array.isArray(o.highlight) ? +o.highlight.includes(id)
    : o.highlight && typeof o.highlight === 'object' ? F.clamp(H.num(o.highlight[id], 0)) : 0);
  H.accent = (o,id,base=C.dusk) => F.mixHex(base,C.coral,H.hot(o,id));
  H.begin = (ctx, V, o = {}) => {
    const q = H.state(o), v = V || {};
    if (!window.EXPLAIN.parts.build(q.p) || !q.alpha) return null;
    ctx.save(); ctx.translate(H.num(v.ox, 0), H.num(v.oy, 0));
    const s = Math.max(0.001, H.num(v.s, 1)); ctx.scale(s, s);
    ctx.globalAlpha *= q.alpha; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    return q;
  };
  H.end = (ctx) => ctx.restore();
  H.item = (ctx, o, i, n, fn) => {
    const p = window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.42)); if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(0, 18 * (1 - F.ease.back(p, 1.15)));
    fn(p); ctx.restore();
  };
  H.text = (ctx, s, x, y, p = 1, size = 36, color = C.text, align = 'left') =>
    (p = window.EXPLAIN.parts.progress(p), window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.label(ctx, String(s), x, y, p, { size, color, align, weight: 600 }))));
  H.title = (ctx, q, s, sub) => { return window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => {
    if (!q.labels) return;
    H.text(ctx, s, 48, 66, q.p, 44);
    if (sub) H.text(ctx, sub, 48, 112, q.p, 36, C.textDim);
  }); };
  H.note = (ctx, q, s) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => { if (q.labels) H.text(ctx, s, 48, 681, q.p, 36, C.textDim); }); };
  // A genuine colour key uses the same layout, independently of annotations.
  H.key = (ctx, q, s) => { return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => { H.text(ctx, s, 48, 681, q.p, 36, C.textDim); }); };
  H.call = (ctx, q, a, lx, ly, text, sub, color = C.tealLt, side = 'right', p = q.p) => {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => {
    if (!q.labels) return;
    F.callout(ctx, { x: a[0], y: a[1], lx, ly, text, sub, color, side,
      p, t: q.t, size: 36, subSize: 36 });
  }); };
  H.box = (ctx, x, y, w, h, fill = C.navy, stroke, r = 22) => { return window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => {
    ctx.beginPath(); F.rrect(ctx, x, y, Math.max(0, w), Math.max(0, h), r);
    ctx.fillStyle = fill; ctx.fill();
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 2; ctx.stroke(); }
  }); };
  H.dot = (ctx, x, y, r, color) => { return window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => {
    ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fillStyle = color; ctx.fill();
  }); };
  H.stroke = (ctx, points, color, width = 4, p = 1, smooth = true) => {p = window.EXPLAIN.parts.progress(p);  return window.EXPLAIN.parts.leaf(ctx, "stroke", 'edge', () => {
    if (!Array.isArray(points) || points.length < 2 || p <= 0) return;
    const pts = smooth ? F.sample(points, false, 10) : points;
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.beginPath();
    F.line(ctx, F.sub(F.poly(pts), 0, F.clamp(p))); ctx.stroke();
  }); };
  H.shape = (ctx, pts, color) => { return window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => {
    ctx.beginPath(); F.spline(ctx, pts, true); ctx.fillStyle = color; ctx.fill();
  }); };
  /* Six semantic motifs; decorative bead counts do not imply stoichiometry.
     symbol(ctx, kind, x, y, {p,t,scale,color,hot}) */
  H.symbol = (ctx, kind, x, y, o = {}) => { return window.EXPLAIN.parts.leaf(ctx, "symbol", 'mark', () => {
    const p = F.clamp(H.num(o.p, 1)); if (!p) return;
    const t = H.num(o.t, 0), c = o.color || C.teal, sc = Math.max(0.01, H.num(o.scale, 1));
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    const pop = 0.85 + 0.15 * F.ease.back(p); ctx.scale(pop, pop);
    if (kind === 'water') {
      H.shape(ctx, [[0,-53],[31,-8],[35,23],[17,43],[-18,43],[-35,22],[-30,-9]], c);
      H.stroke(ctx, [[-17,4],[-20,19],[-11,28]], C.blueLt, 5);
    } else if (kind === 'fat') {
      H.stroke(ctx, [[-37,-36],[-37,36]], c, 10);
      [-30,0,30].forEach((yy, i) => H.stroke(ctx,
        [[-37,yy],[-13,yy-6],[10,yy+5],[37,yy + Math.sin(t+i)*2]], c, 9));
    } else if (kind === 'protein' || kind === 'carbohydrate') {
      const pts = kind === 'protein' ? [[-40,-20],[-20,13],[0,-14],[20,17],[40,-15]]
        : [[-43,0],[-15,0],[14,0],[43,0]];
      H.stroke(ctx, pts, c, 7, p);
      pts.forEach((a,i) => {
        H.dot(ctx, a[0], a[1] + Math.sin(t*1.4+i)*1.4, 11, i%2 ? C.blueLt : c);
        H.dot(ctx, a[0]-3, a[1]-4, 3, C.text);
      });
    } else if (kind === 'alcohol') {
      H.box(ctx,-23,-34,46,72,c,undefined,12);
      H.box(ctx,-11,-52,22,22,c,undefined,5);
      H.box(ctx,-14,-9,28,26,C.navy,undefined,6);
    } else {
      // Generic cell motif, also used for nutrient badges and tissue.
      H.dot(ctx,0,0,39,c); H.dot(ctx,7,-3,14,C.tealDk);
      for(let i=0;i<5;i++) H.dot(ctx,Math.cos(i*1.25)*28,Math.sin(i*1.25)*27,3,C.blueLt);
    }
    if (H.num(o.hot,0)>0) {
      ctx.strokeStyle=F.rgba(C.coral,H.num(o.hot,0)); ctx.lineWidth=3;
      ctx.beginPath(); ctx.arc(0,0,58+Math.sin(t*2)*2,0,F.TAU); ctx.stroke();
    }
    ctx.restore();
  }); };
  /* bars(ctx, rows, {x,y,w,rowH,h,max,p,t,labels,highlight})
     rows = [{id,label,value,unit,color}]; quantitative lengths never overshoot.
     Returns local anchors. Invalid/negative values become zero; no mutation. */
  H.bars = (ctx, rows, o = {}) => {
    const q = H.state(o), x=H.num(o.x,430), y=H.num(o.y,200), w=Math.max(1,H.num(o.w,520));
    const rowH=H.num(o.rowH,120), h=Math.max(1,H.num(o.h,36));
    const data=(Array.isArray(rows)?rows:[]).filter(r=>r && typeof r==='object');
    const max=Math.max(1,H.num(o.max,Math.max(1,...data.map(r=>H.num(r.value,0)))));
    const anchors=[];
    data.forEach((r,i)=>{ return window.EXPLAIN.parts.part(ctx, r.id || ("bar-" + (i + 1)), 'bar', () => {
      const yy=y+i*rowH, val=Math.max(0,H.num(r.value,0)), end=x+w*F.clamp(val/max);
      anchors.push([end,yy+h/2]);
      H.item(ctx,q,i,data.length,p=>{
        H.box(ctx,x,yy,w,h,C.indigo,undefined,h/2);
        const len=w*F.clamp(val/max)*F.ease.out(p);
        if(len>0) H.box(ctx,x,yy,len,h,r.color||C.teal,undefined,h/2);
        if(H.hot(q,r.id)) H.dot(ctx,end,yy+h/2,8,F.rgba(C.coral,H.hot(q,r.id)));
        H.text(ctx,String(val)+(r.unit?' '+r.unit:''),x+w+24,yy+h-2,p,38);
      });
    }); }); return anchors;
  };
  /* series(ctx, [{id,color,points:[[x,y],...]}], {x,y,w,h,xMax,yMax,p,t,highlight})
     Straight interpolation between measured/caller points; no spline overshoot.
     Finite points in domain only. Returns arrays of local plotted points. */
  H.series = (ctx, data, o = {}) => {
    const q=H.state(o), x=H.num(o.x,150), y=H.num(o.y,190), w=Math.max(1,H.num(o.w,930)), h=Math.max(1,H.num(o.h,330));
    const xm=Math.max(0.0001,H.num(o.xMax,1)), ym=Math.max(0.0001,H.num(o.yMax,1));
    return (Array.isArray(data)?data:[]).filter(d=>d && Array.isArray(d.points)).map((d,i)=>{ return window.EXPLAIN.parts.part(ctx, d.id || ("series-" + (i + 1)), 'region', () => {
      const pts=d.points.filter(a=>Array.isArray(a)&&Number.isFinite(a[0])&&Number.isFinite(a[1]))
        .map(a=>[x+w*F.clamp(a[0]/xm),y+h*(1-F.clamp(a[1]/ym))]);
      H.item(ctx,q,i,data.length,p=>{
        if(pts.length<2) return;
        const col=d.color||C.tealLt;
        H.stroke(ctx,pts,col,5+3*H.hot(q,d.id),F.ease.out(p),false);
        const end=F.at(F.poly(pts),F.ease.out(p)); H.dot(ctx,end[0],end[1],6,col);
      }); return pts;
    }); });
  };
  H.nameCall=(ctx,q,a,lx,ly,text,sub,color=C.tealLt,side='right',p=q.p)=>{
    if(q.labels!==false)return H.call(ctx,q,a,lx,ly,text,sub,color,side,p);
    return H.text(ctx,text,lx,ly,p,36,color,side==='left'?'right':'left');
  };
  EX.nutritionHelpers=H;
})();
