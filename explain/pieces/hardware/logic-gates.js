/* EXPLAIN.logicGates.draw(ctx,V,{p,t,labels,alpha,highlight,mode:'overview'|'single',kind:'NAND',a,b})
   kinds: AND, OR, NOT, NAND, XOR. Missing a,b animate through the input rows.
   evaluate(kind,a,b), truthTable(kind), inputs(o) are pure; symbol(ctx,x,y,w,h,kind,o)
   draws a reusable gate with inputs at y+h/4, y+3h/4 and output y+h/2.
   NOT has one input at y+h/2. NAND/NOT inversion bubbles end at x+w+18.
   Highlight: gate name, input, output. Ideal Boolean logic; no propagation delay. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, EX = EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  const KINDS = ['AND', 'OR', 'NOT', 'NAND', 'XOR'];
  const kindOf = k => KINDS.includes(k) ? k : 'AND';
  function evaluate(kind, a, b) {
    a = H.bit(a); b = H.bit(b);
    switch (kindOf(kind)) {
      case 'OR': return a | b;
      case 'NOT': return 1 - a;
      case 'NAND': return 1 - (a & b);
      case 'XOR': return a ^ b;
      default: return a & b;
    }
  }
  const truthTable = kind => (kindOf(kind) === 'NOT' ? [[0], [1]] : [[0, 0], [0, 1], [1, 0], [1, 1]])
    .map(v => ({ a: v[0], b: v.length > 1 ? v[1] : null, y: evaluate(kind, v[0], v[1]) }));
  function inputs(o = {}) {
    const row = Math.floor(F.mod(K.number(o.t) / Math.max(0.1, K.number(o.stepDuration,{fallback:1.5})), 4));
    return { a: o.a === undefined ? (row >> 1) : H.bit(o.a), b: o.b === undefined ? (row & 1) : H.bit(o.b) };
  }
  function symbol(ctx, x, y, w, h, kind, options = {}) { const _partC1470 = P.begin(ctx, String(kind), 'node', undefined); try {
    const o = K.state(options), k = kindOf(kind), active = evaluate(k, o.a, o.b);
    H.item(ctx, P.progress(o.p), x + w / 2, y + h / 2, () => {
      ctx.fillStyle = P.hot(k, H.hot(o, k)) ? F.mixHex(C.tealDk, C.coral, 0.3) : C.tealDk;
      ctx.strokeStyle = active ? C.amber : C.tealLt; ctx.lineWidth = 3;
      ctx.beginPath();
      if (k === 'AND' || k === 'NAND') {
        ctx.moveTo(x, y); ctx.lineTo(x + w * 0.48, y);
        ctx.bezierCurveTo(x + w * 1.17, y, x + w * 1.17, y + h, x + w * 0.48, y + h);
        ctx.lineTo(x, y + h); ctx.closePath();
      } else if (k === 'NOT') {
        ctx.moveTo(x, y); ctx.lineTo(x + w, y + h / 2); ctx.lineTo(x, y + h); ctx.closePath();
      } else {
        ctx.moveTo(x, y); ctx.bezierCurveTo(x + w * 0.55, y, x + w * 0.8, y + h * 0.12, x + w, y + h / 2);
        ctx.bezierCurveTo(x + w * 0.8, y + h * 0.88, x + w * 0.55, y + h, x, y + h);
        ctx.quadraticCurveTo(x + w * 0.36, y + h / 2, x, y); ctx.closePath();
      }
      P.leaf(ctx, "surface", 'mark', () => (ctx.fill())); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      if (k === 'XOR') { ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.quadraticCurveTo(x + w * 0.36 - 13, y + h / 2, x - 13, y + h); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      if (k === 'NAND' || k === 'NOT') { ctx.fillStyle = C.navy; ctx.beginPath(); ctx.arc(x + w + 9, y + h / 2, 9, 0, F.TAU); P.leaf(ctx, "surface", 'mark', () => (ctx.fill())); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      // Short input stubs meet the OR/XOR curved back, not the bounding box.
      const yInputs = k === 'NOT' ? [y + h / 2] : [y + h / 4, y + h * 3 / 4];
      yInputs.forEach((yy, i) => P.part(ctx, 'input-'+(i?'b':'a'), 'edge', () => (P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 28, yy], [x + ((k === 'OR' || k === 'XOR') ? w * 0.14 : 0), yy]],
        P.hot('input', H.hot(o, 'input')) ? C.coral : (i ? H.bit(o.b) : H.bit(o.a)) ? C.amber : C.blueLt, 3))))));
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + w + ((k === 'NOT' || k === 'NAND') ? 18 : 0), y + h / 2], [x + w + 44, y + h / 2]], P.hot('output', H.hot(o, 'output')) ? C.coral : active ? C.amber : C.blueLt, 3)));
    });
    return active;
  } finally { P.end(_partC1470); } }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), I = inputs(o), single = o.mode === 'single', k = kindOf(o.kind || 'NAND');
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, single ? k + ' gate' : 'Logic gates & truth tables', '0 = LOW, 1 = HIGH | ideal Boolean states')));
    if (!single) {
      KINDS.forEach((kind, i) => { const _partC3676 = P.begin(ctx, kind, 'node', undefined); try {
        const x = 80 + i * 245, q = K.progress(P.progress(o.p),{i,n:5,spread:.45});
        symbol(ctx, x, 180, 120, 78, kind, Object.assign({}, o, I, { p: q }));
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, kind, x + 60, 310, q, { align: 'center', color: P.hot(kind, H.hot(o, kind)) ? C.coral : C.text })));
      } finally { P.end(_partC3676); } });
      const cols = [80, 195, 370, 560, 760, 960, 1160], heads = ['A', 'B', 'AND', 'OR', 'NAND', 'XOR', 'NOT A'];
      heads.forEach((s, i) => P.part(ctx, 'column-'+s, 'label', () => (P.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, cols[i], 385, P.progress(o.p), { align: 'center' }))))));
      for (let row = 0; row < 4; row++) { const _partC4196 = P.begin(ctx, 'row-'+(row>>1)+(row&1), 'row', undefined); try {
        const a = row >> 1, b = row & 1, y = 444 + row * 55, q = K.progress(P.progress(o.p),{i:row,n:4,spread:.45});
        H.item(ctx, q, 640, y - 12, () => {
          if (a === I.a && b === I.b) P.leaf(ctx, "box", 'card', () => (H.box(ctx, 48, y - 36, 1184, 48, F.rgba(C.blue, 0.4), C.coral, 10)));
          P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[48, y + 12], [1232, y + 12]], F.rgba(C.blueLt, 0.15), 1)));
          const values = [a, b, evaluate('AND', a, b), evaluate('OR', a, b), evaluate('NAND', a, b), evaluate('XOR', a, b), evaluate('NOT', a)];
          values.forEach((v, j) => P.part(ctx, 'cell-'+j, 'cell', () => (P.leaf(ctx, "caption", 'label', () => (H.text(ctx, v, cols[j], y, 1, { align: 'center', color: v ? C.amberCore : C.textDim }))))));
        });
      } finally { P.end(_partC4196); } }
    } else {
      symbol(ctx, 350, 280, 260, 180, k, Object.assign({}, o, I));
      const yOut = evaluate(k, I.a, I.b);
      if (k !== 'NOT') {
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 325], [322, 325]], o, !!I.a)));
        P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 415], [322, 415]], o, !!I.b, 0.4)));
      } else P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 325], [250, 325], [250, 370], [322, 370]], o, !!I.a)));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[170, 325][0],y:[170, 325][1],lx:50,ly:220,text:'A = ' + I.a,color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      if (k !== 'NOT') P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[170, 415][0],y:[170, 415][1],lx:50,ly:560,text:'B = ' + I.b,color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[654, 370][0],y:[654, 370][1],lx:770,ly:560,text:'Y = ' + yOut,sub:undefined,side:'left',color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      if (k === 'NAND' || k === 'NOT') P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[619, 370][0],y:[619, 370][1],lx:750,ly:185,text:'Inversion',sub:undefined,side:'left',color:C.coral,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
      const rows = truthTable(k), heads = k === 'NOT' ? ['A', 'Y'] : ['A', 'B', 'Y'];
      const cols = k === 'NOT' ? [1000, 1170] : [910, 1040, 1170];
      heads.forEach((s, i) => P.part(ctx, 'column-'+s, 'label', () => (P.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, cols[i], 270, P.progress(o.p), { align: 'center' }))))));
      rows.forEach((r, i) => { const _partC5781 = P.begin(ctx, 'row-'+r.a+(r.b==null?'':r.b), 'row', undefined); try {
        const y = 340 + i * 65, q = K.progress(P.progress(o.p),{i,n:rows.length,spread:.45});
        H.item(ctx, q, 1050, y - 12, () => {
          if (r.a === I.a && (k === 'NOT' || r.b === I.b)) P.leaf(ctx, "box", 'card', () => (H.box(ctx, 860, y - 38, 365, 52, F.rgba(C.blue, 0.4), C.coral, 10)));
          const values = k === 'NOT' ? [r.a, r.y] : [r.a, r.b, r.y];
          values.forEach((v, j) => P.part(ctx, 'cell-'+j, 'cell', () => (P.leaf(ctx, "caption", 'label', () => (H.text(ctx, v, cols[j], y, 1, { align: 'center', color: v ? C.amberCore : C.textDim }))))));
        });
      } finally { P.end(_partC5781); } });
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'XOR is 1 for unequal inputs; NOT has only one input.')));
    return { a: I.a, b: I.b, y: evaluate(k, I.a, I.b) };
    });
  }
  K.register('logicGates',{ draw, symbol, evaluate, truthTable, inputs, KINDS }); P.attach(EX.logicGates,'logicGates',6,['symbol']);
})();
