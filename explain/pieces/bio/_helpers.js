/* Bio pack helpers; load after flat.js/film.js and before the bio pieces.
   EXPLAIN.bio contains drawing helpers, not a scene. All geometry is in local
   px; V={ox,oy,s} maps those units to the canvas. No DOM, timers or random state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const B = {};
  B.number = (v, fallback) => typeof v === 'number' && Number.isFinite(v) ? v : fallback;
  B.unit = (v, fallback = 0) => F.clamp(B.number(v, fallback));
  B.state = (o) => Object.assign({}, o || {}, {
    p: B.unit(o && o.p, 1), t: B.number(o && o.t, 0), alpha: B.unit(o && o.alpha, 1),
  });
  B.view = (V) => ({ ox: B.number(V && V.ox, 640), oy: B.number(V && V.oy, 360),
    s: Math.max(0.001, B.number(V && V.s, 1)) });
  B.begin = (ctx, V, o) => {
    V = B.view(V); ctx.save(); ctx.translate(V.ox, V.oy); ctx.scale(V.s, V.s);
    ctx.globalAlpha *= o.alpha * F.ease.out(EX.parts.build(o.p));
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  };
  B.part = (ctx, o, i, n, x, y, draw) => {
    const q = window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.55)); if (q <= 0) return;
    const s = 0.85 + 0.15 * F.ease.back(q, 1.2);
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y); ctx.scale(s, s); ctx.translate(-x, -y); draw(q); ctx.restore();
  };
  B.hot = (o, id) => {
    const h = o.highlight;
    return typeof h === 'string' ? +(h === id) : Array.isArray(h) ? +h.includes(id)
      : h && typeof h === 'object' ? B.unit(h[id]) : 0;
  };
  B.color = (o, id, base) => F.mixHex(base, C.coral, 0.8 * B.hot(o, id));
  B.ellipse = (ctx, x, y, rx, ry, fill, stroke, width = 3, rotation = 0) => {
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rotation, 0, F.TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  B.box = (ctx, x, y, w, h, fill, stroke, r = 18, width = 3) => {
    ctx.beginPath(); F.rrect(ctx, x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  B.line = (ctx, pts, color, width = 3, smooth = false) => {
    if (pts.length < 2) return;
    ctx.beginPath(); if (smooth) F.spline(ctx, pts); else F.line(ctx, pts);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  B.shape = (ctx, pts, fill, stroke, width = 3) => {
    ctx.beginPath(); F.spline(ctx, pts, true);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  B.text = (ctx, text, x, y, color = C.text, size = 36, align = 'center') =>
    F.text(ctx, text, x, y, { color, size, align });
  B.shade = (ctx,x,y,r,color) => {
    const g=ctx.createRadialGradient(x-r*0.32,y-r*0.4,0,x,y,r);
    g.addColorStop(0,F.mixHex(color,C.tealLt,0.15));
    g.addColorStop(0.55,color); g.addColorStop(1,F.mixHex(color,C.ink,0.35)); return g;
  };
  // Specs: [id, text, anchorX, anchorY, labelX, labelY, side?, sub?, via?].
  // via is an array of LOCAL waypoints between the structure and the label.
  // Join the INNER underline edge, so the leader never runs beneath its text.
  // FLAT.callout still supplies the kit's label animation; only its automatic
  // leader is replaced. Explicit orthogonal routes do not overshoot obstacles.
  B.labelLayout = (ctx,V,s) => {
    V=B.view(V); const a=F.pt([s[2],s[3]],V), l=F.pt([s[4],s[5]],V);
    const dir=(s[6] || (s[4]<0?'right':'left'))==='left'?-1:1;
    ctx.save(); ctx.font=F.font(36,600); let w=ctx.measureText(s[1]).width;
    if(s[7]) {ctx.font=F.font(36,400);w=Math.max(w,ctx.measureText(s[7]).width);} ctx.restore();
    const left=dir>0?l[0]:l[0]-w, right=left+w, uy=l[1]+14;
    const end=[dir>0?right+10:left-10,uy];
    const route=[a,...F.map(s[8] || [],V),end];
    return {id:s[0],a,l,dir,left,right,uy,route,text:s[1],sub:s[7],
      bounds:[left-4,l[1]-38,right+4,l[1]+(s[7]?66:8)]};
  };
  // Label positions are local, but font and leader widths stay in screen px.
  B.labels = (ctx, V, o, specs) => {
    if (o.labels === false || EX.parts.build(o.p) <= 0 || o.alpha <= 0) return;
    V = B.view(V); ctx.save(); ctx.globalAlpha *= o.alpha;
    const chosen = Array.isArray(o.labels) ? specs.filter(s => o.labels.includes(s[0])) : specs;
    chosen.forEach((s, i) => EX.parts.link(ctx, 'label', 'label', s[0]==='unzip'?'bases':s[0], () => {
      const L=B.labelLayout(ctx,V,s), {a,l,dir,left,right,uy}=L;
      const p=window.EXPLAIN.parts.progress(F.stagger(F.seg(o.p,0.5,1),i,chosen.length,0.25));
      if(p<=0) return;
      const color=B.hot(o,s[0])?C.coral:C.tealLt;
      const lineP=F.ease.out(F.seg(p,0.12,0.55)), underP=F.ease.out(F.seg(p,0.42,0.85));
      B.line(ctx,F.sub(F.poly(L.route),0,lineP),F.rgba(color,0.9),2.5);
      B.line(ctx,[[left-10,uy],[F.lerp(left-10,right+10,underP),uy]],F.rgba(color,0.9),2.5);
      const dot=F.ease.back(F.seg(p,0,0.28),1.2);
      B.ellipse(ctx,...a,4*dot,4*dot,color);
      B.ellipse(ctx,...a,(8+Math.sin(o.t*3.2))*dot,(8+Math.sin(o.t*3.2))*dot,null,F.rgba(color,0.4),2);
      // Clip to text bands, excluding the kit's default underline and leader.
      // Its artificial dot sits outside both bands and is never painted.
      ctx.save();ctx.beginPath();ctx.rect(left-4,l[1]-50,right-left+8,58);
      if(s[7]) ctx.rect(left-4,l[1]+24,right-left+8,50);
      ctx.clip();
      F.callout(ctx,{x:dir>0?left-20:right+20,y:uy+90,lx:l[0],ly:l[1],
        text:s[1],sub:s[7],side:dir>0?'right':'left',size:36,subSize:36,color,t:o.t,p});
      ctx.restore();
    })); ctx.restore();
  };
  B.flow = (ctx, pts, t, color, n = 5, speed = 0.12, p = 1) => {
    const path = F.poly(F.sample(pts, false, 12));
    B.line(ctx, path.pts, F.rgba(color, 0.35), 12);
    F.arrow(ctx, path.pts, p, { color, width: 3, head: 9, smooth: false });
    for (let i = 0; i < n; i++) {
      const q = F.at(path, F.mod(t * speed + i / n, 1));
      B.ellipse(ctx, q[0], q[1], 5, 5, color);
    }
  };
  B.register = (name, api) => { EX.parts.attach(api, name, 2); EX[name] = api; EX.pieces[name] = api; };
  EX.bio = B;

  // Semantic helper hooks: dormant on the ordinary draw path.

  const hot = B.hot; B.hot = (o, id) => EX.parts.hot(id, hot(o, id));
  EX.parts.decorate(B, 'text', a => ['row', 'row', a[1]]);

})();
