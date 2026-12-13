/* Earth2 private style helpers. Load after FLAT/film, before this pack's pieces.
   All coordinates are in a reusable 1280 x 720 design space. No background is
   painted by a piece. V={ox,oy,s}, default identity; use FLAT.view(640,360,1).
   Common o={p:1,t:0,alpha:1,labels:true,highlight:string|{part:0..1}}.
   Pure time, no retained animation state; labels/callouts use the existing kit. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C;
  const {progress:pr,build:bd}=Q;
  // Shared option data only; every operation calls the frozen kit directly.
  const H = {};
  const O=H.optionsData={
    number0:{fallback:1,min:0,max:1},
    title:{kind:'title',naming:'legacy',mode:'leaf'},
    region:{kind:'region',naming:'legacy'},
    shape:{kind:'region',naming:'legacy',mode:'leaf'},
    label:{kind:'label',naming:'legacy',mode:'leaf'},
    ref:{kind:'region',naming:'legacy',reference:true},
    route:{kind:'edge',naming:'legacy',reference:true},
    mark:{kind:'mark',naming:'legacy',mode:'leaf'},
    edge:{kind:'edge',naming:'legacy',mode:'leaf'}
  };
  // Authored numeric domains, expanded once to the frozen number options.
  Object.assign(O,Object.fromEntries(Object.entries({
    n0:[0,0,1]
  }).map(([key,[fallback,min,max]])=>[key,{fallback,min,max}])));
  Object.assign(O,{
    heading:{...O.title,id:"title"},
    box:{...O.shape,id:"box"},
    dot:{...O.shape,id:"dot"},
    text:{...O.label,id:"text"},
    arrow:{...O.mark,id:"arrow"},
    line:{...O.edge,id:"line"},
    note:{...O.label,id:"note"}
  });
  Object.assign(O,{
    path56:{fill:F.rgba(C.tealDk,1),stroke:null,closed:true,isolate:false,part:{...O.shape,id:"area"}},
    path57:{stroke:F.rgba(C.tealLt,1),width:4,part:O.line}
  });
  

  // not in EXPLAIN.kit: back-rise and out-alpha use different eases.
  H.part = (ctx, p, i, n, x, y, draw) => {
    const q = pr(bd(F.stagger(p, i, n, 0.48))); if (q <= 0) return;
    const e = F.ease.back(q, 1.1), s = 0.94 + 0.06 * e;
    ctx.save(); ctx.globalAlpha *= F.ease.out(q);
    ctx.translate(x, y + 10 * (1 - e)); ctx.scale(s, s); ctx.translate(-x, -y);
    draw(q); ctx.restore();
  };

  // not in EXPLAIN.kit: progress resolves inside its label scope.
  H.text = (ctx, text, x, y, p = 1, o = {}) => K.text(ctx,{text:String(text),x:x,y:y,p:p,shadow:true,...Object.assign({ size: 36, shadow: false }, o)});
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  H.heading = (ctx, title, q) => { if (q.labels) H.text(ctx, title, 48, 66, pr(q.p || bd(q.p)), { size: 44 }); };
  // not in EXPLAIN.kit: authored nested footer scopes.
  H.note = (ctx, lines, q) => { if (q.labels) lines.forEach((s, i) => H.text(ctx, s, 48, 650 + i * 44,
    pr(F.stagger(pr(q.p || bd(q.p)), i + 1, 3)), { color: C.textDim })); };
  // not in EXPLAIN.kit: authored selector and progress policy.
  H.call = (ctx, q, o) => { if (q.labels) K.callout(ctx,Object.assign({ p: pr(q.p || bd(q.p)), t: q.t,
    size: 36, subSize: 36, color: C.tealLt }, o)); };
  // not in EXPLAIN.kit: distinct name/annotation ownership.
  H.cardName = (ctx, q, o) => {
    if (q.labels) return H.call(ctx, q, o);
    return H.text(ctx, o.text, o.lx, o.ly, pr(q.p || bd(q.p)),
      { size: o.size || 36, weight: 600, shadow: true, align: o.side === 'left' ? 'right' : 'left' });
  };
  
  
  
  
  
  // not in EXPLAIN.kit: cloud artwork.
  H.cloud = (ctx, x, y, w, h, p, t = 0, color = C.blueLt) => {
    H.part(ctx, p, 0, 1, x, y, () => {
      K.box(ctx,{x:x - w / 2,y,w,h:h * 0.6,fill:F.rgba(color,1),radius:h * 0.25,isolate:false});
      for (let i = 0; i < 7; i++) {
        const r = h * (0.36 + 0.11 * Math.sin(i * 1.8) ** 2);
        K.marker(ctx,{x:x - w * 0.38 + i * w * 0.126,y:y + 3 * Math.sin(t * 0.6 + i),rx:r,ry:r,fill:F.rgba(color,1),isolate:false});
      }
    });
  };
  // not in EXPLAIN.kit: authored route/particle choreography.
  H.flow = (ctx, pts, p, t, color = C.amber, count = 4, energy = false) => {
    if (p <= 0 || pts.length < 2) return;
    const path = F.poly(F.sample(pts, false, 12)), e = F.ease.out(p);
    if (path.len <= 0) return;
    F.arrow(ctx, pts, e, { color, width: 4, head: 11, alpha: 0.75 });
    for (let i = 0; i < count; i++) {
      const u = F.mod(t * 0.22 + i / count, 1); if (u > e) continue;
      const a = F.at(path, u);
      if (energy) F.glow(ctx, a[0], a[1], 16, color, 0.35);
      K.marker(ctx,{x:a[0],y:a[1],rx:4.5,fill:F.rgba(color,1),isolate:false});
    }
  };
  
  // not in EXPLAIN.kit: authored palette blend and strength.
  // not in EXPLAIN.kit: authored palette blend.
  H.color=(o,id,base)=>F.mixHex(base,C.coral,K.hot(o.highlight,{id,arrays:'map'})*.85);
  EX.earth2 = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  // fragment provides exact-ID reuse for later label/legend painting passes.
  // begin is used only for lexical loop scopes; repeated paint passes use scope.
  // begin can disambiguate repeated local names; use the reported ID for children.
  Q.decorate(H, 'text', a => ['label', 'label', String(a[1])], true, {p:4});
  Q.decorate(H, 'heading', a => ['title', 'title', String(a[1])], true, {});
  Q.decorate(H, 'note', a => ['label', 'label', String(a[1])], true, {});
  if (typeof H.flow === 'function') {const original = H.flow; H.flow = function(...a) {a[2] = pr(a[2]); return original.apply(this,a);};}
  if (typeof H.cloud === 'function') {const original = H.cloud; H.cloud = function(...a) {a[5] = pr(a[5]); return original.apply(this,a);};}
  // not in EXPLAIN.kit: line clipping geometry.
  H.clipRuns = (points, box) => {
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

})();
