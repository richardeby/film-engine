/* Shared astro pack helpers. Load after FLAT and film.js, before astro pieces.
   All pieces use a 1280 x 720 local drawing area; V={ox,oy,s} maps it to screen.
   No canvas creation, external resources, wall clock or unseeded randomness.
   EXPLAIN.astro provides drawing primitives and independently usable geometry. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = {};
  const {progress:pr,build:bd}=Q;
  // Shared option data only; every operation calls the frozen kit directly.
  const O=H.optionsData={
    progress:{spread:.48,resolve:'both'}
  };

  // not in EXPLAIN.kit: raw view omits an alpha write.
  H.begin = (ctx, V, o) => {
    const s = K.state({...o,p:pr(o.p || bd(o.p))},{labels:'boolean'}); if (pr(s.p || bd(s.p)) <= 0) return null;
    V = V || {}; ctx.save(); ctx.translate(K.number(V.ox), K.number(V.oy));
    const z = Math.max(0.0001, K.number(V.s,{fallback:1})); ctx.scale(z, z);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round'; return s;
  };
  // not in EXPLAIN.kit: pairs the raw view save.
  H.end = ctx => ctx.restore();
  // not in EXPLAIN.kit: style precedes the path.
  H.circle = (ctx, x, y, r, color, alpha = 1) => {
    if (!(r > 0)) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); ctx.arc(x, y, r, 0, F.TAU); ctx.fill();
  };
  // not in EXPLAIN.kit: legacy stroke order and guards.
  H.line = (ctx, pts, color = C.blueLt, width = 2, alpha = 1) => {
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
  };
  // not in EXPLAIN.kit: legacy fill order and guards.
  H.poly = (ctx, pts, color, alpha = 1) => {
    if (pts.length < 3) return;
    ctx.fillStyle = F.rgba(color, alpha); ctx.beginPath(); F.line(ctx, pts); ctx.closePath(); ctx.fill();
  };
  // not in EXPLAIN.kit: legacy ink order and guards.
  H.ellipse = (ctx, x, y, rx, ry, color, width = 2, alpha = 1) => {
    ctx.strokeStyle = F.rgba(color, alpha); ctx.lineWidth = width;
    ctx.beginPath(); ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, F.TAU); ctx.stroke();
  };
  // not in EXPLAIN.kit: literal scale arithmetic.
  H.pop = (ctx, x, y, p, fn) => {
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.translate(x, y);
    const z = 0.78 + 0.22 * F.ease.back(p, 1.2); ctx.scale(z, z); fn(); ctx.restore();
  };
  // not in EXPLAIN.kit: native 32px ink and scope-local progress.
  H.text = (ctx, s, text, x, y, p = pr(s.p || bd(s.p)), o = {}) => {
    if (s.labels) F.label(ctx, text, x, y, p, Object.assign({ size: o.color === C.textDim ? 36 : 40, color: C.text }, o));
  };
  // Content (values, axes, node names and keys) survives annotation suppression.
  // not in EXPLAIN.kit: nested label ownership and recall.
  H.content = (ctx, state, ...args) => H.text(ctx, state.labels ? state : Object.assign({}, state, { labels: true }), ...args);
  // not in EXPLAIN.kit: authored nested title/subtitle scopes.
  H.title = (ctx, s, title, subtitle) => {
    H.text(ctx, s, title, 56, 72, pr(s.p || bd(s.p)), { size: 48 });
    if (subtitle) H.text(ctx, s, subtitle, 56, 124, pr(s.p || bd(s.p)), { size: 36, color: C.textDim });
  };
  // not in EXPLAIN.kit: authored routes or scope timing.
  H.callout = (ctx, s, o) => {
    if (!s.labels) return;
    const p=K.number(pr(o.p || bd(o.p)),{fallback:pr(s.p || bd(s.p)),min:0,max:1}),col=o.color||C.tealLt;
    if (!o.route) { K.callout(ctx,Object.assign({p,t:s.t,size:42,subSize:40,color:col},o)); return; }
    // Explicit waypoints avoid the stock callout spline's overshoot. Same FLAT
    // line, dot, eased label and palette; no path is inferred through a diagram.
    const P=F.poly(o.route),q=F.ease.out(p);
    H.line(ctx,F.sub(P,0,q),col,2.5,.85*q);
    H.circle(ctx,o.route[0][0],o.route[0][1],4,col,q);
    H.text(ctx,s,o.text,o.lx,o.ly,p,{size:o.size||42,align:o.side==='left'?'right':'left'});
    if(o.sub)H.text(ctx,s,o.sub,o.lx,o.ly+52,p,{size:o.subSize||40,align:o.side==='left'?'right':'left',color:C.textDim});
  };
  // not in EXPLAIN.kit: authored legend layout.
  H.key = (ctx,s,{x,y,text,sub,color=C.tealLt,p=pr(s.p || bd(s.p))}) => {
    H.circle(ctx,x,y-14,7,color,F.ease.out(p));
    H.content(ctx,s,text,x+24,y,p,{size:42});
    if(s.labels && sub)H.text(ctx,s,sub,x+24,y+52,p,{size:40,color:C.textDim});
  };
  // not in EXPLAIN.kit: seeded star artwork.
  H.starfield = (ctx,box,p,t,seed=41,n=65) => {
    const rng=F.rng(seed),a=F.ease.out(p);
    for(let i=0;i<n;i++){
      const x=box[0]+rng()*box[2],y=box[1]+rng()*box[3],r=.6+rng()*1.1;
      H.circle(ctx,x,y,r,C.blueLt,(.08+.14*rng())*a*(.88+.12*Math.sin(t*.6+i)));
    }
  };
  // not in EXPLAIN.kit: stellar gradient artwork.
  H.radiant = (ctx,x,y,r,color,p,t=0) => H.pop(ctx,x,y,p,()=>{
    F.glow(ctx,0,0,r*2.2,color,.5+.025*Math.sin(t*1.7));
    const g=ctx.createRadialGradient(-r*.22,-r*.25,r*.04,0,0,r);
    g.addColorStop(0,F.mixHex(color,C.amberCore,.86));
    g.addColorStop(.45,F.mixHex(color,C.amberCore,.4));g.addColorStop(.83,color);
    g.addColorStop(1,F.mixHex(color,C.ink,.23));
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(0,0,r,0,F.TAU);ctx.fill();
  });
  // not in EXPLAIN.kit: breathing highlight geometry.
  H.highlight = (ctx, x, y, r, p, t) => {
    H.ellipse(ctx, x, y, r + 8 + Math.sin(t * 2) * 1.5, r + 8 + Math.sin(t * 2) * 1.5, C.coral, 3, F.ease.out(p));
  };
  // not in EXPLAIN.kit: stellar artwork.
  H.sun = (ctx, x, y, r, p, t) => {
    H.radiant(ctx,x,y,r,C.amber,p,t);
    H.pop(ctx, x, y, p, () => {
    for (let j = 0; j < 12; j++) {
      const a = j * F.TAU / 12, q = 1.25 + 0.05 * Math.sin(t * 1.5 + j);
      H.line(ctx, [[Math.cos(a) * r * 1.12, Math.sin(a) * r * 1.12], [Math.cos(a) * r * q, Math.sin(a) * r * q]], C.amber, 2, 0.6);
    }
    });
  };
  // Physical colour cues are derived from kit tokens, not a new global palette.
  // not in EXPLAIN.kit: planet palette.
  H.planetColor = name => ({Mercury:F.mixHex(C.blueLt,C.ink,.35),Venus:F.mixHex(C.amber,C.amberCore,.48),
    Earth:C.blue,Mars:F.mixHex(F.mixHex(C.coral,C.amber,.18),C.ink,.16),Jupiter:F.mixHex(C.amber,C.amberCore,.4),
    Saturn:F.mixHex(C.amberCore,C.amber,.24),Uranus:F.mixHex(C.tealLt,C.blueLt,.35),Neptune:F.mixHex(C.blue,C.indigo,.4)})[name]||C.blue;
  // light is the local vector TOWARD the Sun. Omitted: unshaded schematic glyph.
  // not in EXPLAIN.kit: planet artwork and clipping.
  H.planet = (ctx, x, y, r, color, p, kind = '', light) => H.pop(ctx, x, y, p, () => {
    H.circle(ctx, 0, 0, r, color);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, F.TAU); ctx.clip();
    if (kind === 'earth' || kind === 'Earth') {
      const land=F.mixHex(C.teal,C.amber,.28);
      H.poly(ctx,[[-r*.9,-r*.45],[-r*.6,-r*.66],[-r*.1,-r*.7],[r*.05,-r*.42],[-r*.25,-r*.1],[-r*.08,r*.13],[-r*.33,r*.62],[-r*.48,r*.15],[-r*.75,-r*.1]],land);
      H.poly(ctx,[[r*.3,-r*.15],[r*.74,-r*.36],[r*.95,r*.08],[r*.58,r*.2],[r*.44,r*.7],[r*.18,r*.36]],land);
      for(const a of [-.46,.25]){ctx.strokeStyle=F.rgba(C.text,.9);ctx.lineWidth=Math.max(1,r*.11);ctx.beginPath();ctx.ellipse(-r*.1,a*r,r*.76,r*.13,-.2,.15,2.6);ctx.stroke();}
    } else if (kind === 'bands' || kind === 'Jupiter' || kind === 'Saturn' || kind === 'Venus') {
      for (let k = -3; k <= 3; k++) {
        const col=k%2?F.mixHex(color,C.coral,.28):F.mixHex(color,C.amberCore,.65);
        H.line(ctx,[[-r,k*r*.25],[0,k*r*.25+r*.035],[r,k*r*.25]],col,r*.11,.8);
      }
      if(kind==='Jupiter'){
        ctx.fillStyle=F.mixHex(C.coral,C.amber,.16);ctx.beginPath();ctx.ellipse(r*.34,r*.3,r*.26,r*.15,-.1,0,F.TAU);ctx.fill();
        ctx.strokeStyle=F.rgba(C.amberCore,.5);ctx.lineWidth=r*.035;ctx.stroke();
      }
    } else if(kind==='Mars') {
      H.poly(ctx,[[-r*.5,-r*.5],[r*.05,-r*.3],[r*.45,r*.05],[0,r*.45],[-r*.3,r*.1]],F.mixHex(color,C.ink,.43),.55);
      H.circle(ctx,0,-r*.9,r*.2,C.amberCore,.8);
    } else if(kind==='Uranus'||kind==='Neptune') {
      // Ice giants show atmosphere, never the crater marks of a rocky body.
      for(const y of [-.32,.28])H.line(ctx,[[-r,y*r],[0,(y+.06)*r],[r,y*r]],C.blueLt,r*.1,kind==='Uranus'?.13:.22);
    } else {
      for (let k = 0; k < 3; k++) H.circle(ctx, (k - 1) * r * .4, Math.sin(k * 3) * r * .4, r * .12, C.ink, .16);
    }
    if(light&&Math.hypot(light[0],light[1])>0){
      const a=Math.atan2(light[1],light[0]);ctx.rotate(a);
      const shade=ctx.createLinearGradient(-r,0,r,0);
      shade.addColorStop(0,F.rgba(C.ink,.8));shade.addColorStop(.45,F.rgba(C.ink,.3));
      shade.addColorStop(.65,F.rgba(C.ink,0));shade.addColorStop(1,F.rgba(C.amberCore,.3));
      ctx.fillStyle=shade;ctx.fillRect(-r,-r,2*r,2*r);
    }
    ctx.restore();
  });
  // not in EXPLAIN.kit: Saturn ring paint order.
  H.solarPlanet = (ctx,x,y,r,name,p,light) => {
    const rings=front=>H.pop(ctx,x,y,p,()=>{
      ctx.rotate(-.4);
      for(const [rr,w,col,al]of [[1.68,.19,C.amberCore,.75],[1.9,.07,C.blueLt,.7]]){
        ctx.strokeStyle=F.rgba(col,al);ctx.lineWidth=r*w;ctx.beginPath();
        ctx.ellipse(0,0,r*rr,r*.58,0,front?0:Math.PI,front?Math.PI:F.TAU);ctx.stroke();
      }
    });
    if(name==='Saturn')rings(false);
    H.planet(ctx,x,y,r,H.planetColor(name),p,name,light);
    if(name==='Saturn')rings(true);
  };
  // Orthographic lunar disk. u=0 new, .25 first quarter, .5 full, .75 last quarter.
  // Northern-sky convention: waxing lit on right. No Earth shadow is involved.
  // not in EXPLAIN.kit: lunar or event phase model.
  H.phase = (ctx, x, y, r, u, p) => H.pop(ctx, x, y, p, () => {
    u = F.mod(K.number(u), 1); const a = u * F.TAU, side = u <= .5 ? 1 : -1, pts = [];
    H.circle(ctx, 0, 0, r, C.tealDk);
    for (let k = 0; k <= 64; k++) { const y0 = -r + 2 * r * k / 64; pts.push([side * Math.sqrt(Math.max(0, r * r - y0 * y0)), y0]); }
    for (let k = 64; k >= 0; k--) { const y0 = -r + 2 * r * k / 64; pts.push([side * Math.cos(a) * Math.sqrt(Math.max(0, r * r - y0 * y0)), y0]); }
    H.poly(ctx, pts, C.blueLt);
    H.ellipse(ctx, 0, 0, r, r, C.blueLt, 1.5, .5);
  });
  // Exact Kepler equation on a bound ellipse; returned angle is wrapped.
  // not in EXPLAIN.kit: Kepler solver.
  H.kepler = (M, e) => {
    e = F.clamp(K.number(e,{fallback:.65}), 0, .85); M = F.mod(K.number(M) + Math.PI, F.TAU) - Math.PI;
    let E = M;
    for (let k = 0; k < 16; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    return E;
  };
  // Exact common-tangent half-widths for spherical source and blocker in a central section.
  // not in EXPLAIN.kit: umbra/penumbra geometry.
  H.shadow = (R, r, distance, behind) => {
    const a = (R - r) / distance, b = (R + r) / distance;
    return { umbra: (r - a * behind) / Math.sqrt(1 - a * a),
      penumbra: (r + b * behind) / Math.sqrt(1 - b * b), tip: distance * r / (R - r) };
  };
  EX.astro = H;

  // Parts scopes retain authored geometry and painter order. Dormant by default.
  const partStatesB = new WeakMap();
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.partName = value => String(value == null || value === '' ? 'detail' : value).trim().replace(/[^a-zA-Z0-9_+.-]+/g, '-').replace(/^-|-$/g, '') || 'detail';
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.enterPart = (ctx, value, kind, reference = false) => {
    if (!Q.enabled(ctx)) return null;
    let state = partStatesB.get(ctx); if (!state) {state = {stack: [], names: new Map()}; partStatesB.set(ctx, state);}
    const name = H.partName(value), top = state.stack.at(-1);
    if (top && top.name === name) return {same: true};
    let parent = top ? top.id : null, id = parent ? parent + '/' + name : name;
    if (reference && !top && state.names.has(name)) {const old = state.names.get(name); id = old.id; parent = old.parent;}
    const entry = {id, name, parent}; state.names.set(name, entry); state.stack.push(entry);
    // fragment provides exact-ID reuse for later label/legend painting passes.
    return {state, entry, ctx, kind};
  };
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.leavePart = token => {if (token && !token.same) {Q.end(token.native); token.state.stack.pop();}};
  const enterB = H.enterPart;
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.enterPart = (...a) => {const t = enterB(...a); if (t && !t.same) {
    // begin is used only for lexical loop scopes; repeated paint passes use scope.
    t.native = Q.begin(t.ctx, t.entry.name, t.kind, t.entry.name, t.entry.parent);
    // begin can disambiguate repeated local names; use the reported ID for children.
    if (t.native) {t.entry.id = t.native.node.id; t.entry.parent = t.native.node.parent;}
  } return t;};
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.scope = (ctx, value, kind, fn, reference = false) => {
    if (typeof value === 'string' && value.includes('/') && value.split('/').every(p => /^[A-Za-z0-9_.+-]+$/.test(p))) {const i = value.indexOf('/');return H.scope(ctx, value.slice(0,i), 'region', () => H.scope(ctx, value.slice(i+1), kind, fn, reference), reference);}
    const t = enterB(ctx, value, kind, reference); if (!t || t.same) return fn();
    try {return Q.fragment(ctx, t.entry.id, kind, t.entry.parent, fn, String(value));}
    finally {t.state.stack.pop();}
  };
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.reference = (ctx, id, kind, fn) => H.scope(ctx, id, kind === 'label' ? 'region' : kind, fn, true);
  // not in EXPLAIN.kit: raw-view legacy ownership session.
  H.leaf = (ctx, id, kind, fn) => {
    if (!Q.enabled(ctx)) return fn();
    const state = partStatesB.get(ctx);
    if (kind === 'label' && state && !state.stack.length) {
      const name = H.partName(id), existing = [...state.names.keys()].find(k => k.toLowerCase() === name.toLowerCase());
      if (existing) return H.scope(ctx, existing, 'region', fn, true);
    }
    if (state && state.stack.length && kind !== 'label' && kind !== 'title') return fn();
    return H.scope(ctx, id, kind, fn);
  };
  Q.decorate(H, 'text', a => ['label', 'label', String(a[2])], true, {p:5});
  Q.decorate(H, 'title', a => ['title', 'title', String(a[2])], true, {});
  if (typeof H.pop === 'function') {const original = H.pop; H.pop = function(...a) {a[3] = pr(bd(a[3])); return original.apply(this,a);};}
  if (typeof H.sun === 'function') {const original = H.sun; H.sun = function(...a) {a[4] = pr(a[4]); return original.apply(this,a);};}
  if (typeof H.planet === 'function') {const original = H.planet; H.planet = function(...a) {a[5] = pr(a[5]); return original.apply(this,a);};}
  if (typeof H.solarPlanet === 'function') {const original = H.solarPlanet; H.solarPlanet = function(...a) {a[5] = pr(a[5]); return original.apply(this,a);};}
  if (typeof H.phase === 'function') {const original = H.phase; H.phase = function(...a) {a[5] = pr(a[5]); return original.apply(this,a);};}

})();
