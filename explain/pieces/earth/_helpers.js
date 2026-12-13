/* Earth pack helpers; load after FLAT/film and before the earth pieces.
   EXPLAIN.earthKit uses a 1280x720 design space. V={ox,oy,s} maps it to screen.
   Common options: p=1 (build), t=0 (seconds), labels=true (or an array of IDs),
   highlight='' (ID or {ID:0..1}), alpha=1. No time history or external assets.
   Helpers are deliberately local to this pack; FLAT is never modified. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C;
  const {progress:pr,build:bd}=Q;
  const H = {};
  // Shared option data only; every operation calls the frozen kit directly.
  const O=H.optionsData={
    title:{kind:'title',naming:'legacy',mode:'leaf'},
    shape:{kind:'region',naming:'legacy',mode:'leaf'},
    region:{kind:'region',naming:'legacy'},
    edge:{kind:'edge',naming:'legacy',mode:'leaf'},
    ref:{kind:'region',naming:'legacy',reference:true},
    label:{kind:'label',naming:'legacy',mode:'leaf'},
    route:{kind:'edge',naming:'legacy',reference:true},
    mark:{kind:'mark',naming:'legacy',mode:'leaf'}
  };
  Object.assign(O,{
    heading:{...O.title,id:"title"},
    graph:{...O.shape,id:"graph"},
    disk:{...O.shape,id:"disk"},
    poly:{...O.shape,id:"poly"},
    line:{...O.edge,id:"line"},
    note:{...O.label,id:"note"},
    box:{...O.shape,id:"box"},
    glow:{...O.mark,id:"glow"}
  });

  // not in EXPLAIN.kit: returns coordinates without drawing.
  H.view = (V) => ({ ox: K.number(V && V.ox), oy: K.number(V && V.oy),
    s: Math.max(0.001, K.number(V && V.s,{fallback:1})) });

  // not in EXPLAIN.kit: annotation selector predicate.
  H.on = (o, id) => o.labels !== false && (!Array.isArray(o.labels) || o.labels.includes(id));

  // not in EXPLAIN.kit: back-rise and out-alpha use different eases.
  H.part = (ctx, o, i, n, x, y, fn) => {
    const p = pr(bd(K.progress(o.p || bd(o.p),{i:i,n:n,spread:.48,resolve:'both'}))); if (p <= 0) return;
    const e = F.ease.back(p, 0.85), s = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    ctx.translate(x, y + 9 * (1 - e)); ctx.scale(s, s); ctx.translate(-x, -y);
    fn(p); ctx.restore();
  };
  // not in EXPLAIN.kit: progress resolves inside its label scope.
  H.label = (ctx, o, id, text, x, y, extra = {}) => {
    if (H.on(o, id)) K.text(ctx,{text:text,x:x,y:y,p:K.progress(o.p || bd(o.p),{i:1,n:2,spread:.48,resolve:'both'}),shadow:true,...Object.assign({ size: 36, color: C.text }, extra)});
  };
  // not in EXPLAIN.kit: authored selector and progress policy.
  H.call = (ctx, o, id, text, x, y, lx, ly, extra = {}) => {
    if (H.on(o, id)) K.callout(ctx,Object.assign({ x, y, lx, ly, text,
      p: K.progress(o.p || bd(o.p),{i:2,n:3,spread:.48,resolve:'both'}), t: o.t, size: 36, subSize: 36,
      color: K.hot(o.highlight,{id:id,arrays:'map'}) ? C.coral : C.tealLt }, extra));
  };
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  H.title = (ctx, o, text) => H.label(ctx, o, 'title', text, 48, 64, {size: 44});
  // not in EXPLAIN.kit: authored nested footer scopes.
  H.note = (ctx, o, text, y = 684) => H.label(ctx, o, 'note', text, 48, y, {color: C.textDim});
  // not in EXPLAIN.kit: legacy stroke order and guards.
  H.line = (ctx, pts, color, width = 3, dash = []) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  // not in EXPLAIN.kit: legacy fill order and guards.
  H.poly = (ctx, pts, color) => {
    if (pts.length < 3) return;
    ctx.fillStyle = color; ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill();
  };
  // not in EXPLAIN.kit: style precedes the path.
  H.box = (ctx, x, y, w, h, color, r = 18) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  // not in EXPLAIN.kit: style precedes the path.
  H.disk = (ctx, x, y, r, color) => {
    if (r <= 0) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  // not in EXPLAIN.kit: legacy ink order and guards.
  H.ellipse = (ctx, x, y, rx, ry, color) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, F.TAU); ctx.fill();
  };
  // A flow arrow plus ordinary material markers. Glow is opt-in for energy.
  // Markers follow the same sampled path as FLAT.arrow, always in arrow direction.
  // not in EXPLAIN.kit: authored route/particle choreography.
  H.flow = (ctx, o, id, pts, extra = {}) => {
    // not yet in EXPLAIN.motion/kit: freeze authored flow artwork at the original
    // 16 s pose; the shared mover supplies all travelling emphasis.
    if (extra.static) o={...o,p:1,t:16};
    // A mechanism owns its one moving token; the existing route keeps its ID.
    if (extra.quiet) return K.path(ctx,{points:pts,smooth:extra.smooth!==false,
      stroke:H.color(o,id,extra.color||C.tealLt),width:2,alpha:.32,dash:extra.dash});
    const p = pr(bd(K.progress(o.p || bd(o.p),{i:1,n:3,spread:.48,resolve:'both'}))); if (p <= 0 || pts.length < 2) return;
    const color = H.color(o,id,extra.color || C.tealLt);
    const route = extra.smooth === false || pts.length === 2 ? pts : F.sample(pts, false, 10);
    const P = F.poly(route); if (P.len < 0.001) return;
    F.arrow(ctx, pts, F.ease.out(p), { color, width: extra.width || 4, head: 12,
      smooth: extra.smooth !== false, dash: extra.dash });
    const count = extra.count === undefined ? 3 : extra.count;
    for (let i = 0; i < count; i++) {
      const u = F.mod(o.t * (extra.speed || 0.12) + i / Math.max(1, count), 1);
      if (u > F.ease.out(p)) continue;
      const q = F.at(P, u);
      if (extra.energy) F.glow(ctx, q[0], q[1], 17, color, 0.32 * p);
      H.disk(ctx, q[0], q[1], 4, color);
    }
  };
  // not in EXPLAIN.kit: tree artwork.
  H.tree = (ctx, x, y, s = 1) => {
    H.line(ctx, [[x,y],[x,y-54*s]], C.tealDk, 10*s);
    H.disk(ctx,x-16*s,y-51*s,24*s,C.teal);
    H.disk(ctx,x+16*s,y-54*s,25*s,C.teal);
    H.disk(ctx,x,y-77*s,25*s,C.tealLt);
  };
  // not in EXPLAIN.kit: cloud artwork.
  H.cloud = (ctx, x, y, s = 1, t = 0) => {
    const dy = 2 * Math.sin(t * 0.8);
    H.box(ctx,x-70*s,y+dy,140*s,35*s,C.blueLt,17*s);
    H.disk(ctx,x-34*s,y+dy,30*s,C.blueLt);
    H.disk(ctx,x+4*s,y-14*s+dy,38*s,C.blueLt);
    H.disk(ctx,x+43*s,y+dy,26*s,C.blueLt);
  };
  // Reusable labelled nodes and routed edges; rock/carbon supply domain data.
  // not in EXPLAIN.kit: graph layout and routing.
  H.graph = (ctx, o, nodes, edges) => {
    for (const edge of edges) { K.scope(ctx,{...O.region,id:edge.id},() => {
      H.part(ctx,o,1,3,640,360,()=>K.scope(ctx,{...O.route,id:edge.id},() => (H.flow(ctx,o,edge.id,edge.pts,edge))));
    }); }
    nodes.forEach((node,i)=>K.scope(ctx,{id:node.id,kind:'node',naming:'legacy'},() => (H.part(ctx,o,i,nodes.length,node.x+node.w/2,node.y+node.h/2,()=>{
      const level=K.number(node.level,{fallback:1,min:0,max:1});
      if(level<1)H.box(ctx,node.x,node.y,node.w,node.h,H.color(o,node.id,F.mixHex(C.ink,node.color||C.tealDk,.5)));
      if(level>0){
        // not yet in EXPLAIN.kit: bottom-up fill clipped inside an existing rounded graph node.
        ctx.save();
        if(level<1){ctx.beginPath();ctx.rect(node.x,node.y+node.h*(1-level),node.w,node.h*level);ctx.clip();}
        H.box(ctx,node.x,node.y,node.w,node.h,H.color(o,node.id,node.color||C.tealDk));
        ctx.restore();
      }
      H.line(ctx,[[node.x+18,node.y+7],[node.x+node.w-18,node.y+7]],C.tealLt,2);
      const lines = node.lines || [node.id];
      lines.forEach((s,k)=>K.scope(ctx,{...O.region,id:"line-" + k},() => (H.content(ctx,o,node.id,s,node.x+node.w/2,
        node.y+node.h/2+(k-(lines.length-1)/2)*43+12,{align:'center'}))));
    }))));
    edges.forEach(edge => { return K.scope(ctx,{id:edge.id,kind:'edge',naming:'legacy'},() => {
      if (!edge.text) return;
      if (edge.at) K.scope(ctx,{...O.ref,id:edge.id},() => (H.call(ctx,o,edge.id,edge.text,edge.at[0],edge.at[1],edge.lx,edge.ly,
        {side:edge.side||'right',sub:edge.sub,color:edge.color||C.tealLt})));
      else K.scope(ctx,{...O.label,id:edge.id},() => (H.content(ctx,o,edge.id,edge.text,edge.lx,edge.ly,{align:edge.align||'center'})));
    }); });
  };
  
  // not in EXPLAIN.kit: authored palette blend and strength.
  // not in EXPLAIN.kit: authored palette blend.
  H.color=(o,id,base)=>F.mixHex(base,C.coral,K.hot(o.highlight,{id,arrays:'map'})*.75);
  EX.earthKit = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  // fragment provides exact-ID reuse for later label/legend painting passes.
  // begin is used only for lexical loop scopes; repeated paint passes use scope.
  // begin can disambiguate repeated local names; use the reported ID for children.
  Q.decorate(H, 'label', a => ['label', 'label', String(a[3])], true, {});
  Q.decorate(H, 'title', a => ['title', 'title', String(a[2])], true, {});
  Q.decorate(H, 'note', a => ['label', 'label', String(a[2])], true, {});

  // Diagram content survives labels:false; annotation helpers keep their guards.
  // not in EXPLAIN.kit: nested label ownership and recall.
  H.content = (...args) => {
    const state = args[1];
    if (state && state.labels === false) args[1] = { ...state, labels: true };
    return H.label(...args);
  };
})();
