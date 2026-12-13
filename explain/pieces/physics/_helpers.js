/* Physics pack helpers. Requires flat.js and film.js. No drawing at load time.
   EXPLAIN.physics: shared local 1280x720 layout, SI maths, charts and build states.
   All pieces: draw(ctx, V={ox:0,oy:0,s:1}, {p:1,t:0,labels:true,highlight,alpha:1}).
   V maps these design pixels into a parent scene. p only reveals the diagram;
   it never changes a physical value. t is seconds unless explicitly documented.
   highlight is a part name, an array of names, or {name:strength}. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C;
  const {progress:pr,build:bd}=Q;
  const H = {};
  // Shared option data only; every operation calls the frozen kit directly.
  const O=H.optionsData={
    title:{kind:'title',naming:'legacy',mode:'leaf'},
    region:{kind:'region',naming:'legacy'},
    route:{kind:'edge',naming:'legacy',reference:true},
    mark:{kind:'mark',naming:'legacy',mode:'leaf'},
    ref:{kind:'region',naming:'legacy',reference:true},
    edge:{kind:'edge',naming:'legacy',mode:'leaf'},
    label:{kind:'label',naming:'legacy',mode:'leaf'},
    shape:{kind:'region',naming:'legacy',mode:'leaf'}
  };
  // Authored numeric domains, expanded once to the frozen number options.
  Object.assign(O,Object.fromEntries(Object.entries({
    n0:[12,0,100],
    n1:[4,0.1,1000],
    n2:[8,0.1,1000],
    n3:[20,0.1,1000],
    n4:[5,0.5,30],
    n5:[30,5,200],
    n6:[9.8,0.1,30],
    n7:[2,0.2,30],
    n8:[0.2,0,0.6],
    n9:[2,0.1,1000],
    n10:[9.8,0,30],
    n11:[12,-1000,1000],
    n12:[4,0,1000],
    n13:[4,1,20],
    n14:[20,1,1000],
    n15:[10,0.1,1000],
    n16:[0.004,1e-6,1],
    n17:[1,0,1.5],
    n18:[0.5,0.1,3],
    n19:[2,1,4],
    n20:[3,-20,20],
    n21:[8,0.5,30],
    n22:[1.5,0.1,4],
    n23:[0,-10000,10000],
    n24:[4,0.1,60],
    n25:[1,0.1,100],
    n26:[2,0.2,20],
    n27:[35,-65,65],
    n28:[0,0,2],
    n29:[1.52,1.01,1.7],
    n30:[20,0,100],
    n31:[45,0,85],
    n32:[0,0,100],
    n33:[40,5,75],
    n34:[1,1,3],
    n35:[1.5,1,3],
    n36:[40,0,80],
    n37:[550e-9,1e-16,1e8],
    n38:[3,1,10],
    n39:[6,0.1,100],
    n40:[2,1,5],
    n41:[0.4,0.01,1],
    n42:[0.35,0.02,0.7],
    n43:[5,-100,100],
    n44:[0.05,0.001,10]
  }).map(([key,[fallback,min,max]])=>[key,{fallback,min,max}])));
  Object.assign(O,{
    heading:{...O.title,id:"title"},
    arrow:{...O.edge,id:"arrow"},
    bulb:{...O.region,id:"bulb"},
    dot:{...O.shape,id:"dot"},
    line:{...O.edge,id:"line"},
    battery:{...O.route,id:"battery"},
    annotation:{...O.ref,id:"annotation"},
    text:{...O.label,id:"text"},
    outline:{...O.mark,id:"outline"}
  });
  Object.assign(O,{

  });

  // not in EXPLAIN.kit: preserve style-before-path command order.
  // not in EXPLAIN.kit: legacy stroke order and guards.
  H.line = (ctx, pts, color = C.blueLt, width = 3, dash) => {
    if (pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke(); ctx.restore();
  };
  // not in EXPLAIN.kit: preserve style-before-path command order.
  // not in EXPLAIN.kit: style precedes the path.
  H.dot = (ctx, x, y, r = 7, color = C.tealLt) => {
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, F.TAU); ctx.fill();
  };
  // not in EXPLAIN.kit: preserve style-before-path command order.
  // not in EXPLAIN.kit: style precedes the path.
  H.box = (ctx, x, y, w, h, color = C.teal, r = 16) => {
    ctx.fillStyle = color; ctx.beginPath(); F.rrect(ctx, x, y, w, h, r); ctx.fill();
  };
  // not in EXPLAIN.kit: zero-only fractional trimming.
  H.fmt = (x, places = 1) => (Math.abs(x) < Math.pow(10, -places) / 2 ? 0 : x).toFixed(places).replace(/\.0+$/, '');

  // not in EXPLAIN.kit: back-rise and out-alpha use different eases.
  H.part = (ctx, o, i, n, x, y, fn) => {
    const p = pr(bd(K.progress(pr(o.p || bd(o.p)),{i:i,n:n,spread:.45}))); if (!p) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p);
    // A small arrival overshoot, independent of simulated motion.
    const s = 0.96 + 0.04 * F.ease.back(p, 1.15);
    ctx.translate(x, y + 10 * (1 - F.ease.back(p))); ctx.scale(s, s); ctx.translate(-x, -y);
    try { fn(p); } finally { ctx.restore(); }
  };
  
  // not in EXPLAIN.kit: scoped progress and path guards.
  H.path = (ctx, pts, color, p = 1, width = 5) => {
    p=pr(p);
    if (pts.length < 2 || p <= 0) return;
    H.line(ctx,F.sub(F.poly(pts), 0, F.ease.out(p)),color,width);
  };
  // not in EXPLAIN.kit: FLAT arrow geometry and guards.
  H.arrow = (ctx, a, b, color = C.amber, p = 1, width = 5, dash) => {
    p=pr(p);
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 0.01) return;
    F.arrow(ctx, [a, b], F.ease.out(p), {color, width, head: 11, dash});
  };
  
  
  // not in EXPLAIN.kit: progress resolves inside its label scope.
  H.text = (ctx, s, x, y, o = {}, extra = {}) => {
    if (o.labels === false) return;
    K.text(ctx,{text:String(s),x:x,y:y,p:K.progress(pr(o.p || bd(o.p)),{i:extra.i || 0,n:extra.n || 1,spread:.45}),shadow:true,...{size: 36, color: C.text, ...extra}});
  };
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  H.title = (ctx, title, sub, o) => {
    H.text(ctx, title, 56, 64, o, {size: 44});
    if (sub) H.text(ctx, sub, 56, 112, o, {color: C.textDim});
  };
  // not in EXPLAIN.kit: authored nested footer scopes.
  H.note = (ctx, s, o) => H.text(ctx, s, 56, 685, o, {color: C.textDim});
  // not in EXPLAIN.kit: authored selector and progress policy.
  H.call = (ctx, o, text, x, y, lx, ly, extra = {}) => {
    if (o.labels === false) return;
    const color = H.color(o,extra.name || text,extra.color || C.tealLt);
    K.callout(ctx,{...extra,x,y,lx,ly,text,size:extra.size||36,subSize:36,t:K.number(o.t),
      p:K.progress(pr(o.p || bd(o.p)),{i:extra.i || 0,n:extra.n || 1,spread:.45}),color});
  };
  
  // not in EXPLAIN.kit: model sampling.
  H.samples = (fn, a, b, n = 160) => Array.from({length:n+1}, (_,i) => fn(F.lerp(a,b,i/n)));
  // not in EXPLAIN.kit: chart grid, axes and clipping.
  H.plot = (ctx, box, data, domain, range, color, p = 1) => {
    const [x,y,w,h] = box, [x0,x1] = domain, [y0,y1] = range;
    const map = q => [x+(q[0]-x0)/(x1-x0)*w, y+h-(q[1]-y0)/(y1-y0)*h];
    for (let i=0;i<=4;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
      H.line(ctx,[[x+w*i/4,y],[x+w*i/4,y+h]],F.rgba(C.blueLt,0.13),1);
      H.line(ctx,[[x,y+h*i/4],[x+w,y+h*i/4]],F.rgba(C.blueLt,0.13),1);
    }); }
    K.scope(ctx,O.line,()=>H.line(ctx,[[x,y],[x,y+h],[x+w,y+h]],C.blueLt,2));
    if (y0 < 0 && y1 > 0) K.scope(ctx,O.line,()=>H.line(ctx,[map([x0,0]),map([x1,0])],C.blueLt,1,[5,6]));
    ctx.save(); ctx.beginPath(); ctx.rect(x-4,y-4,w+8,h+8); ctx.clip();
    K.scope(ctx,{...O.edge,id:"path"},() => (H.path(ctx,data.map(map),color,p,4))); ctx.restore(); return map;
  };
  // not in EXPLAIN.kit: energy layout and units.
  H.energyBars = (ctx, o, E, x = 850, y = 210, width = 330) => {
    const rows = [['Potential',E.U,C.blue],['Kinetic',E.K,C.amber],['Heat',E.Q,C.coral]];
    rows.forEach(([name,v,c],i) => K.scope(ctx,{id:name,kind:'row',naming:'legacy'},() => (H.part(ctx,o,i+1,5,x,y+i*116,() => {
      K.scope(ctx,O.text,() => (H.content(ctx, `${name}  ${H.fmt(v)} J`, x,y+i*116,o,{color:H.color(o,name.toLowerCase(),c)})));
      H.box(ctx,x,y+16+i*116,width,22,C.ink,11);
      if (v>0 && E.total>0) H.box(ctx,x,y+16+i*116,width*F.clamp(v/E.total),22,c,11);
    }))));
    K.scope(ctx,O.text,() => (H.text(ctx,`Total  ${H.fmt(E.total)} J`,x,y+376,o)));
  };
  // not in EXPLAIN.kit: hatched ground artwork.
  H.floor = (ctx, x0, x1, y) => {
    H.line(ctx,[[x0,y],[x1,y]],C.blueLt,4);
    for(let x=x0+10;x<x1;x+=24) H.line(ctx,[[x,y+3],[x-10,y+17]],F.rgba(C.blueLt,0.3),2);
  };
  // not in EXPLAIN.kit: authored palette blend and strength.
  // not in EXPLAIN.kit: authored palette blend.
  H.color=(o,id,base)=>F.mixHex(base,C.coral,K.hot(o.highlight,{id}));
  EX.physics = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  // fragment provides exact-ID reuse for later label/legend painting passes.
  // begin is used only for lexical loop scopes; repeated paint passes use scope.
  // begin can disambiguate repeated local names; use the reported ID for children.
  Q.decorate(H, 'text', a => ['label', 'label', String(a[1])], true, {});
  Q.decorate(H, 'title', a => ['title', 'title', String(a[1])], true, {});
  Q.decorate(H, 'note', a => ['label', 'label', String(a[1])], true, {});

  // Diagram content survives labels:false; annotation helpers keep their guards.
  // not in EXPLAIN.kit: nested label ownership and recall.
  H.content = (...args) => {
    const state = args[4];
    if (state && state.labels === false) args[4] = { ...state, labels: true };
    return H.text(...args);
  };
})();
