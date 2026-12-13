/* Intel pack helpers. Load after FLAT/film and before intel pieces.
   Pieces use a 1280x720 local drawing board; V={ox,oy,s} maps it into a scene.
   No DOM, assets, timers, randomness or retained animation state. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C;
  const H = {};
  H.num = (v, fallback) => Number.isFinite(v) ? v : fallback;
  H.options = (o) => {
    o = o && typeof o === 'object' ? o : {};
    return Object.assign({}, o, {p: F.clamp(H.num(o.p, 1)), t: H.num(o.t, 0),
      alpha: F.clamp(H.num(o.alpha, 1)), labels: o.labels !== false});
  };
  H.on = (o, id) => Array.isArray(o.highlight) ? o.highlight.includes(id) : o.highlight === id;
  H.part = (o, i, n) => window.EXPLAIN.parts.progress(F.stagger(o.p, i, n, 0.5));
  // Opt in only the six approved mechanisms. Build pages keep their p clock;
  // time pages keep t. The complete plate is present even at p=0.
  const mechanisms = {intelCaesar:'build',intelOTP:'build',intelDisciplines:'build',
    intelEnigma:'time',intelCycle:'time',intelPublicKey:'time'};
  H.ink = (from,to,u) => {
    const a=from.replace('#',''),b=to.replace('#','');
    return '#'+[0,2,4].map(i=>Math.round(F.lerp(parseInt(a.slice(i,i+2),16),
      parseInt(b.slice(i,i+2),16),F.smooth(F.clamp(u)))).toString(16).padStart(2,'0')).join('');
  };
  H.register = (name, painter, extra) => {
    const piece = Object.assign({draw(ctx, V, options) {
      const o = H.options(options);
      if(mechanisms[name]){o.clock=mechanisms[name]==='build'?o.p*16:F.clamp(o.t,0,16);o.p=1;o.t=16;}
      if (window.EXPLAIN.parts.build(o.p) <= 0 || o.alpha <= 0) return;
      V = V || {ox: 0, oy: 0, s: 1};
      const s = H.num(V.s, 1); if (s <= 0) return;
      ctx.save();
      try {
        ctx.translate(H.num(V.ox, 0), H.num(V.oy, 0)); ctx.scale(s, s);
        ctx.globalAlpha *= o.alpha * F.ease.out(window.EXPLAIN.parts.build(o.p));
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        painter(ctx, o);
      } finally { ctx.restore(); }
    }}, extra || {});
    window.EXPLAIN.parts.attach(piece,name,2,['draw','chart']); EX[name] = piece; EX.pieces[name] = piece;
    return piece;
  };
  // The fifth argument may be progress or a text-options object.
  H.text = (ctx, s, x, y, p = 1, opt = {}) => {
    if(p && typeof p === 'object'){opt=p;p=1;}
    F.label(ctx, String(s), x, y, F.clamp(H.num(p,1)), Object.assign({size: 36, shadow: false}, opt));
  };
  H.lines = (ctx, lines, x, y, p = 1, opt = {}) => {
    const a = Array.isArray(lines) ? lines : String(lines).split('\n');
    a.forEach((line, i) => H.text(ctx, line, x, y + i * (opt.leading || 44), p, opt));
  };
  H.heading = (ctx, o, title, sub) => {
    if (!o.labels) return;
    // A faint decorative rule, with breathing detail; not a data mark.
    H.line(ctx,[[48,141],[1232,141]],F.rgba(C.blueLt,0.15*F.ease.out(window.EXPLAIN.parts.build(o.p))),1);
    for(let i=0;i<3;i++) H.circle(ctx,50+i*12,141,2,F.rgba(C.tealLt,(0.45+0.15*Math.sin(o.t*1.5+i))*F.ease.out(window.EXPLAIN.parts.build(o.p))));
    if (!o.labels) return;
    H.text(ctx, o.title || title, 48, 64, o.p, {size: 44});
    if (sub) H.text(ctx, o.subtitle || sub, 48, 116, o.p, {color: C.textDim});
  };
  H.note = (ctx, o, s) => { if (o.labels) H.text(ctx, s, 48, 686, o.p, {color: C.textDim}); };
  H.box = (ctx, x, y, w, h, color = C.indigo, stroke) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, 22); ctx.fill();
    if (stroke) {ctx.strokeStyle = stroke; ctx.lineWidth = 3; ctx.stroke();}
  };
  H.circle = (ctx, x, y, r, color) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash) => {
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.setLineDash(dash || []); ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  H.item = (ctx, x, y, p, draw) => { p=window.EXPLAIN.parts.progress(p);
    if (p <= 0) return;
    ctx.save();
    try {
      ctx.globalAlpha *= F.ease.out(p);
      ctx.translate(x, y + 12 * (1 - F.ease.back(p)));
      const s = 0.9 + 0.1 * F.ease.back(p); ctx.scale(s, s); draw();
    } finally { ctx.restore(); }
  };
  H.call = (ctx, o, text, x, y, lx, ly, p, side = 'right', color = C.tealLt, sub) => {
    if (o.labels) F.callout(ctx, {text, sub, x, y, lx, ly, p, t: o.t, side, color, size: 36, subSize: 36});
  };
  H.flow = (ctx, pts, p, t, active = false, color = C.amber) => {
    F.arrow(ctx, pts, F.ease.out(p), {color: active ? color : C.blueLt, width: active ? 5 : 3, smooth: false, head: 10});
    if (active && p >= 0.99) F.spark(ctx, F.poly(pts), F.mod(t * 0.22, 1), 0.12, color, 3, 0.7);
  };
  // All icons are symbolic, not physical plans or equipment specifications.
  H.icon = (ctx, kind, x, y, size = 90, color = C.tealLt, t = 0) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(size / 100, size / 100);
    ctx.strokeStyle = color; ctx.lineWidth = 5;
    const ln = (p, w = 5) => H.line(ctx, p, color, w);
    const box = (a, b, w, h, fill = C.tealDk) => H.box(ctx, a, b, w, h, fill, color);
    if (kind === 'person' || kind === 'people') {
      H.circle(ctx, 0, -24, 15, color); box(-24, -3, 48, 42, C.tealDk);
      ln([[-12, 36], [-16, 52]]); ln([[12, 36], [16, 52]]);
      if (kind === 'people') { H.circle(ctx, -35, -13, 10, color); H.circle(ctx, 35, -13, 10, color); }
    } else if (kind === 'signal') {
      ln([[0, 40], [0, -15]]); H.circle(ctx, 0, -23, 6, color);
      for (const r of [22, 38]) { ctx.beginPath(); ctx.arc(0, -23, r, -0.7, 0.7); ctx.stroke(); ctx.beginPath(); ctx.arc(0, -23, r, Math.PI - 0.7, Math.PI + 0.7); ctx.stroke(); }
    } else if (kind === 'globe') {
      ctx.beginPath(); ctx.arc(0, 0, 42, 0, F.TAU); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 0, 18, 42, 0, 0, F.TAU); ctx.stroke();
      ln([[-40, 0], [40, 0]], 3); ln([[-34, -24], [34, -24]], 3); ln([[-34, 24], [34, 24]], 3);
    } else if (kind === 'image' || kind === 'place') {
      box(-44, -36, 88, 72); H.circle(ctx, 22, -16, 8, C.amber);
      ln([[-36, 25], [-12, -5], [5, 15], [18, 1], [36, 25]], 4);
    } else if (kind === 'sensor') {
      box(-45, -35, 90, 70); const a = [];
      for (let i = 0; i <= 20; i++) a.push([-35 + i * 3.5, Math.sin(i * 0.7 + t) * 17]);
      ln(a, 4); H.circle(ctx, 32, 25, 3, C.amber);
    } else if (kind === 'search') {
      ctx.beginPath(); ctx.arc(-8, -9, 28, 0, F.TAU); ctx.stroke(); ln([[13, 12], [40, 39]], 9);
      ln([[-21, -9], [5, -9]], 3); ln([[-8, -22], [-8, 4]], 3);
    } else if (kind === 'lock' || kind === 'openLock') {
      box(-30, -3, 60, 48); ctx.beginPath(); ctx.arc(kind === 'openLock' ? 17 : 0, -5, 22, Math.PI, F.TAU); ctx.stroke();
      if (kind === 'lock') ln([[-22, -5], [-22, 6]]); ln([[22, -5], [22, 6]]);
      H.circle(ctx, 0, 16, 5, C.amber); ln([[0, 20], [0, 29]], 4);
    } else if (kind === 'key') {
      ctx.beginPath(); ctx.arc(-22, 0, 17, 0, F.TAU); ctx.stroke();
      ln([[-5, 0], [42, 0]], 7); ln([[24, 0], [24, 14]], 6); ln([[36, 0], [36, 10]], 6);
    } else if (kind === 'clock') {
      ctx.beginPath(); ctx.arc(0, 0, 40, 0, F.TAU); ctx.stroke(); ln([[0, -24], [0, 0], [20, 10]]);
    } else if (kind === 'target') {
      for (const r of [16, 31, 44]) {ctx.beginPath(); ctx.arc(0, 0, r, 0, F.TAU); ctx.stroke();}
      H.circle(ctx, 0, 0, 5, C.amber);
    } else if (kind === 'process') {
      for (let i = 0; i < 3; i++) {ln([[-40, -26 + i * 26], [40, -26 + i * 26]], 4); H.circle(ctx, (i - 1) * 22, -26 + i * 26, 9, color);}
    } else if (kind === 'lamp') {
      ctx.beginPath(); ctx.arc(0, -8, 29, 0, F.TAU); ctx.stroke(); box(-14, 21, 28, 21);
      ln([[-9, 2], [0, 13], [9, 2]], 3);
    } else if (kind === 'mail') {
      box(-44, -29, 88, 58); ln([[-39, -23], [0, 7], [39, -23]], 4);
    } else {
      box(-32, -43, 64, 86);
      for (let i = 0; i < 4; i++) ln([[-20, -24 + i * 16], [i === 3 ? 4 : 20, -24 + i * 16]], 3);
    }
    ctx.restore();
  };
  // Shared three-panel museum sequence; the arrows encode a concept, not instructions.
  H.exhibit = (ctx, o, title, captions, painter, note) => {
    H.heading(ctx, o, title, 'Cold War museum study • schematic objects and people');
    for (let i = 0; i < 3; i++) { const _part7342=window.EXPLAIN.parts.begin(ctx,String('step-'+(i+1)),'group');try{
      const p = H.part(o, i, 3), x = 48 + i * 404;
      H.item(ctx, x + 188, 390, p, () => {
        H.box(ctx, -188, -222, 376, 444, C.ink, H.on(o, i) ? C.coral : C.dusk);
        H.text(ctx, String(i + 1), -160, -174, 1, {color: C.tealLt});
        painter(i, p);
        H.lines(ctx, captions[i], 0, 130, 1, {align: 'center'});
      });
      if (i < 2) H.flow(ctx, [[x + 381, 388], [x + 397, 388]], p, o.t);
    }finally{window.EXPLAIN.parts.end(_part7342);}}
    H.note(ctx, o, note);
  };
  // Explicit coordinates and typed links; no inferred relationships or automatic layout.
  H.graph = (ctx, o, graph) => {
    const nodes = (Array.isArray(graph.nodes) ? graph.nodes : []).filter(n => n && Number.isFinite(n.x) && Number.isFinite(n.y)).slice(0,24);
    const byId = new Map(nodes.map(n => [n.id,n]));
    const edges = (Array.isArray(graph.edges) ? graph.edges : []).filter(e => e && byId.has(e.a) && byId.has(e.b)).slice(0,48);
    edges.forEach((e,i) => { return window.EXPLAIN.parts.fragment(ctx,String(e.parent?e.parent+'/'+e.id:e.id),'edge',e.parent||null,()=>{
      const a=byId.get(e.a),b=byId.get(e.b),dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
      if(len<75)return;
      const pts=[[a.x+dx/len*34,a.y+dy/len*34],[b.x-dx/len*34,b.y-dy/len*34]];
      const p=H.part(o,i,edges.length),active=H.on(o,e.id)||H.on(o,e.a)||H.on(o,e.b);
      if(e.directed)H.flow(ctx,pts,p,o.t,active);
      else {
        const segment=F.sub(F.poly(pts),0,F.ease.out(p));
        H.line(ctx,segment,active?C.coral:C.blueLt,active?5:3,e.dashed?[8,7]:[]);
      }
    }); });
    nodes.forEach((n,i) => window.EXPLAIN.parts.fragment(ctx,String(n.parent?n.parent+'/'+n.id:n.id),'node',n.parent||null,()=> (H.item(ctx,n.x,n.y,H.part(o,i,nodes.length),()=>{
      H.circle(ctx,0,0,34,H.on(o,n.id)?C.teal:C.navy);
      H.icon(ctx,n.icon||'person',0,0,49,H.on(o,n.id)?C.coral:C.tealLt,o.t);
      if(n.label)H.text(ctx,n.label,0,n.labelAbove?-48:74,1,{align:'center'});
    }))));
  };
  EX.intelHelpers = H;

  // Movable semantic parts. Decorators are dormant on ordinary draws.
  {const original=H.on; H.on=(o,id,...rest)=>window.EXPLAIN.parts.hot(id,original(o,id,...rest));}
  window.EXPLAIN.parts.decorate(H, 'text', a=>['label','label',String(a[1])],false,{p:4});
  window.EXPLAIN.parts.decorate(H,'title',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'heading',()=>['title','title'],true);
  window.EXPLAIN.parts.decorate(H,'note',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'footer',()=>['note','label'],true);
  window.EXPLAIN.parts.decorate(H,'lines',()=>['lines','label'],true);
  window.EXPLAIN.parts.decorate(H,'wrap',()=>['wrap','label'],true);
  window.EXPLAIN.parts.decorate(H,'call',()=>['call','label'],true);
  window.EXPLAIN.parts.decorate(H,'callout',()=>['callout','label'],true);
  window.EXPLAIN.parts.decorate(H,'axes',()=>['axes','axis'],true);
  window.EXPLAIN.parts.decorate(H,'axis',()=>['axis','axis'],true);
  window.EXPLAIN.parts.decorate(H,'box',()=>['box','card'],true);
  window.EXPLAIN.parts.decorate(H,'panel',()=>['panel','card'],true);
  window.EXPLAIN.parts.decorate(H,'rect',()=>['rect','region'],true);
  window.EXPLAIN.parts.decorate(H,'round',()=>['round','region'],true);
  window.EXPLAIN.parts.decorate(H,'circle',()=>['circle','mark'],true);
  window.EXPLAIN.parts.decorate(H,'dot',()=>['dot','mark'],true);
  window.EXPLAIN.parts.decorate(H,'ellipse',()=>['ellipse','region'],true);
  window.EXPLAIN.parts.decorate(H,'line',()=>['line','edge'],true);
  window.EXPLAIN.parts.decorate(H,'path',()=>['path','edge'],true);
  window.EXPLAIN.parts.decorate(H,'flow',()=>['flow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'arrow',()=>['arrow','edge'],true);
  window.EXPLAIN.parts.decorate(H,'icon',()=>['icon','region'],true);
  window.EXPLAIN.parts.decorate(H,'person',()=>['person','region'],true);
  window.EXPLAIN.parts.decorate(H,'paper',()=>['paper','region'],true);
  window.EXPLAIN.parts.decorate(H,'radio',()=>['radio','region'],true);
  window.EXPLAIN.parts.decorate(H,'packet',()=>['packet','mark'],true);
  window.EXPLAIN.parts.decorate(H,'key',()=>['key','region'],true);
  window.EXPLAIN.parts.decorate(H,'cross',()=>['cross','mark'],true);
  window.EXPLAIN.parts.decorate(H,'energy',()=>['energy','mark'],true);
  // Constituent names keep their callout text placement, without annotation marks.
  const plainName = (ctx, text, lx, ly, p, side = 'right', sub, opt = {}) => {
    const pt = F.seg(p || 0, 0.42, 1), fade = 1 - F.ease.inOut(opt.out || 0);
    if (!(pt > 0) || !(fade > 0)) return;
    const align = side === 'left' ? 'right' : 'left', subSize = opt.subSize || 36;
    EX.parts.leaf(ctx, 'name', 'label', () => {
      F.label(ctx, text, lx, ly, pt, {size: opt.size || 36, weight: 600, align, alpha: fade});
      if (sub) F.label(ctx, sub, lx, ly + 14 + subSize + 8, opt.subP !== undefined ? opt.subP : F.seg(p, 0.6, 1),
        {size: subSize, weight: 400, align, color: C.textDim, alpha: fade});
    });
  };
  H.nameCall = (ctx, o, text, x, y, lx, ly, p, side = 'right', color = C.tealLt, sub) => {
    if (o.labels) return H.call(ctx, o, text, x, y, lx, ly, p, side, color, sub);
    plainName(ctx, text, lx, ly, p, side);
  };
})();
