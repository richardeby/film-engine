/* AI2 pack helpers. Load after flat.js / film.js, before the eight pieces.
   Design units are 1280 x 720 pixels. V={ox,oy,s} maps that design to a scene;
   use FLAT.view(640,360,1) for a full frame. No background is drawn here.
   Shared options: p=1, t=0, alpha=1, labels=true, highlight (string/index/map).
   All animation is a pure function of these values. No clocks or randomness.
   Fonts remain >=36 design pixels; scaling a piece also scales its labels. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, C = F.C;
  const H = {};
  // Explicit annotation selectors; content does not consult this gate.
  // not in EXPLAIN.kit: descendant selectors.
  H.annotationEnabled = (o, id) => o.labels !== false &&
    (!Array.isArray(o.labels) || o.labels.some(key => key === id || id.startsWith(key + '/')));

  // not in EXPLAIN.kit: string-only content.
  H.str = (v, fallback = '') => typeof v === 'string' ? v : fallback;
  // not in EXPLAIN.kit: pack row semantics.
  H.lines = (v, fallback) => Array.isArray(v) && v.length ? v.slice(0, 2).map(s => H.str(s))
    : typeof v === 'string' ? [v] : fallback;
  // not in EXPLAIN.kit: in-scope progress and legacy text layout.
  H.text = (ctx, text, x, y, p, o = {}) => (p=R.progress(p), K.scope(ctx,{id:"caption",kind:'label',mode:'leaf'},() => (K.text(ctx,{text:String(text),x,y,p:R.progress(p),shadow:true,...Object.assign({ size: 36, shadow: false }, o)}))));
  // not in EXPLAIN.kit: nested row/caption progress.
  H.words = (ctx, lines, x, y, p, o = {}) => (p=R.progress(p), lines.forEach((line, i) => K.scope(ctx,{id:'row-'+(i+1),kind:'row'},() => (K.scope(ctx,{id:"caption",kind:'label',mode:'leaf'},() => (H.text(ctx, line, x, y + i * 46, p, o)))))));
  // not in EXPLAIN.kit: nested title layout.
  H.title = (ctx, text, o) => { if (o.labels) K.scope(ctx,{id:"caption",kind:'label',mode:'leaf'},() => (H.text(ctx, text, 60, 67, R.progress(o.p), { size: 48 }))); };
  // not in EXPLAIN.kit: authored footer timing.
  H.note = (ctx, lines, o) => {
    if (o.labels) K.scope(ctx,{id:"caption",kind:'label',mode:'leaf'},() => (H.words(ctx, lines, 60, lines.length > 1 ? 645 : 685, F.seg(R.progress(o.p), 0.25, 1), { color: C.textDim })));
  };
  
  // A diagram name uses the callout's text position and reveal timing, without its decoration.

  // not in EXPLAIN.kit: legacy ink order/ownership.
  H.line = (ctx, pts, p, color = C.blueLt, width = 3, dash) => { p=R.progress(p);
    if (p <= 0 || pts.length < 2) return;
    ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash || []);
    ctx.beginPath(); K.scope(ctx,{id:"line",kind:'edge',mode:'leaf'},() => (F.line(ctx, F.sub(F.poly(pts), 0, F.ease.out(p))))); K.scope(ctx,{id:"outline",kind:'mark',mode:'leaf'},() => (ctx.stroke())); ctx.restore();
  };
  // not in EXPLAIN.kit: route/spark choreography.
  H.flow = (ctx, pts, p, t, o = {}) => { p=R.progress(p);
    if (p <= 0 || pts.length < 2) return;
    K.scope(ctx,{id:"arrow",kind:'edge',mode:'leaf'},() => (F.arrow(ctx, pts, R.progress(F.ease.out(p)), { color: o.color || C.blueLt, width: o.width || 3, head: 9, dash: o.dash, smooth: false })));
    if (o.active !== false && p > 0.95) K.scope(ctx,{id:"spark",kind:'mark',mode:'leaf'},() => (F.spark(ctx, F.poly(pts), F.mod(t * 0.55 + (o.phase || 0), 1.45), 0.17, o.energy || C.amber, 2.7, 0.8)));
  };
  // not in EXPLAIN.kit: legacy paths, ownership and transforms.
  H.box = (ctx, x, y, w, h, p, o = {}, content) => { p=R.progress(p);
    if (p <= 0) return;
    const e = F.ease.back(p, 1.05), sc = 0.94 + 0.06 * e;
    ctx.save(); ctx.translate(x + w / 2, y + h / 2 + (1 - e) * 12); ctx.scale(sc, sc);
    ctx.globalAlpha *= F.ease.out(p);
    ctx.fillStyle = F.rgba(o.fill || C.tealDk, o.faint ? 0.26 : 0.72);
    ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 18); K.scope(ctx,{id:"surface",kind:'mark',mode:'leaf'},() => (ctx.fill()));
    ctx.strokeStyle = F.rgba(o.highlight ? C.coral : (o.color || C.tealLt), o.highlight ? 1 : 0.6);
    ctx.lineWidth = o.highlight ? 3.5 : 2;
    ctx.beginPath(); F.rrect(ctx, -w / 2, -h / 2, w, h, 18); K.scope(ctx,{id:"outline",kind:'mark',mode:'leaf'},() => (ctx.stroke()));
    ctx.translate(-w / 2, -h / 2);
    if (content) content();
    ctx.restore();
  };
  // not in EXPLAIN.kit: legacy ink order/radius guards.
  H.dot = (ctx, x, y, r, color, p = 1) => { p=R.progress(p);
    if (p <= 0) return;
    ctx.save(); ctx.globalAlpha *= F.ease.out(p); ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, Math.max(0, r * F.ease.back(p, 1.1)), 0, F.TAU); K.scope(ctx,{id:"surface",kind:'mark',mode:'leaf'},() => (ctx.fill())); ctx.restore();
  };
  // Symbolic model: connections and nodes, never a claim about a real layer count.
  // not in EXPLAIN.kit: network artwork.
  H.model = (ctx, x, y, p, t, highlight = 0, training = 0) => { p=R.progress(p);
    const nodes = [[-50,-28],[-50,28],[0,-45],[0,0],[0,45],[50,-28],[50,28]];
    // Optional training effect: six retained links, with ordinary callers unchanged.
    const connection = (i,j) => {
      const trained = (i===0 && (j===2 || j===3)) || (i===1 && j===4) ||
        (i===2 && j===5) || ((i===3 || i===4) && j===6);
      const amount = trained ? K.number(training,{min:0,max:1}) : 0;
      H.line(ctx, [[x+nodes[i][0],y+nodes[i][1]],[x+nodes[j][0],y+nodes[j][1]]],
        p, amount ? F.mixHex(C.blue,C.tealLt,amount) : C.blue, 2+4*amount);
    };
    for (let i = 0; i < 2; i++) { const _partC4417=R.begin(ctx,'item-' + (i + 1),'group',undefined); try {for (let j = 2; j < 5; j++) { const _partC4445=R.begin(ctx,'item-' + (j + 1),'group',undefined); try {K.scope(ctx,{id:"line",kind:'edge',mode:'leaf'},() => (connection(i,j)));} finally {R.end(_partC4445);}}} finally {R.end(_partC4417);}}
    for (let i = 2; i < 5; i++) { const _partC4567=R.begin(ctx,'item-' + (i + 1),'group',undefined); try {for (let j = 5; j < 7; j++) { const _partC4595=R.begin(ctx,'item-' + (j + 1),'group',undefined); try {K.scope(ctx,{id:"line",kind:'edge',mode:'leaf'},() => (connection(i,j)));} finally {R.end(_partC4595);}}} finally {R.end(_partC4567);}}
    nodes.forEach((q, i) => { const _partC4741 = R.begin(ctx, 'unit-'+(i+1), 'node', undefined); try {
      const b = 1 + 0.045 * Math.sin(t * 1.8 + i);
      K.scope(ctx,{id:"dot",kind:'mark',mode:'leaf'},() => (H.dot(ctx, x+q[0], y+q[1], 10*b, highlight && i === 3 ? C.coral : C.tealLt, R.progress(F.stagger(p,i,7,0.35)))));
    } finally { R.end(_partC4741); } });
  };
  // not in EXPLAIN.kit: paper artwork.
  H.paper = (ctx, x, y, w, h, p, color = C.blueLt) => { p=R.progress(p);
    K.scope(ctx,{id:"box",kind:'card',mode:'leaf'},() => (H.box(ctx, x, y, w, h, p, { fill: C.navy, color }, () => {
      for (let k = 0; k < 3; k++) { const _partC5038=R.begin(ctx,'item-' + (k + 1),'group',undefined); try {K.scope(ctx,{id:"line",kind:'edge',mode:'leaf'},() => (H.line(ctx, [[w*.2,h*(.28+k*.2)],[w*(k===2?.62:.8),h*(.28+k*.2)]], 1, color, 3)));} finally {R.end(_partC5038);}}
    })));
  };
  // not in EXPLAIN.kit: figure artwork.
  H.person = (ctx, x, y, p, color = C.tealLt) => { p=R.progress(p);
    K.scope(ctx,{id:"dot",kind:'mark',mode:'leaf'},() => (H.dot(ctx,x,y-18,12,color,p)));
    K.scope(ctx,{id:"box",kind:'card',mode:'leaf'},() => (H.box(ctx,x-20,y,40,30,p,{fill:C.teal,color})));
  };
  // Approved playback: immutable opening plate; one seekable causal mover.
  // Only callers opting in use this clock; other AI2 pieces keep their API.
  // not in EXPLAIN.kit: pack playback clock.
  H.calm = (options = {}) => {
    const o = K.state(options), duration = Math.max(14, K.number(o.duration,{fallback:16}));
    return {...o, p: 1, t: 0, playTime: 16 * (Number.isFinite(o.phase)
      ? K.number(o.phase,{min:0,max:1}) : F.clamp(o.t / duration))};
  };
  // not in EXPLAIN.kit: event timing.
  H.easeAt = (time, start, end) => F.smooth(F.seg(time, start, end));
  // not in EXPLAIN.kit: nested rail ownership.
  H.rail = (ctx, points, p, t, o = {}) => {
    K.scope(ctx,{id:'arrow',kind:'edge',mode:'leaf'},() =>
      H.line(ctx, points, p, o.color || C.blueLt, o.width || 2, o.dash));
  };
  
  EX.ai2 = H;
})();
