/* EXPLAIN.logicGates.draw(ctx,V,{p,t,labels,alpha,highlight,mode:'overview'|'single',kind:'NAND',a,b})
   kinds: AND, OR, NOT, NAND, XOR. Missing a,b animate through the input rows.
   evaluate(kind,a,b), truthTable(kind), inputs(o) are pure; symbol(ctx,x,y,w,h,kind,o)
   draws a reusable gate with inputs at y+h/4, y+3h/4 and output y+h/2.
   NOT has one input at y+h/2. NAND/NOT inversion bubbles end at x+w+18.
   Highlight: gate name, input, output. Ideal Boolean logic; no propagation delay. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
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
    const row = Math.floor(F.mod(H.num(o.t) / Math.max(0.1, H.num(o.stepDuration, 1.5)), 4));
    return { a: o.a === undefined ? (row >> 1) : H.bit(o.a), b: o.b === undefined ? (row & 1) : H.bit(o.b) };
  }
  function symbol(ctx, x, y, w, h, kind, options = {}) { const _partC1470 = window.EXPLAIN.parts.begin(ctx, String(kind), 'node', undefined); try {
    const o = H.options(options), k = kindOf(kind), active = evaluate(k, o.a, o.b);
    H.item(ctx, window.EXPLAIN.parts.progress(o.p), x + w / 2, y + h / 2, () => {
      ctx.fillStyle = window.EXPLAIN.parts.hot(k, H.hot(o, k)) ? F.mixHex(C.tealDk, C.coral, 0.3) : C.tealDk;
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
      window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      if (k === 'XOR') { ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.quadraticCurveTo(x + w * 0.36 - 13, y + h / 2, x - 13, y + h); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      if (k === 'NAND' || k === 'NOT') { ctx.fillStyle = C.navy; ctx.beginPath(); ctx.arc(x + w + 9, y + h / 2, 9, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'mark', () => (ctx.fill())); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke())); }
      // Short input stubs meet the OR/XOR curved back, not the bounding box.
      const yInputs = k === 'NOT' ? [y + h / 2] : [y + h / 4, y + h * 3 / 4];
      yInputs.forEach((yy, i) => window.EXPLAIN.parts.part(ctx, 'input-'+(i?'b':'a'), 'edge', () => (window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x - 28, yy], [x + ((k === 'OR' || k === 'XOR') ? w * 0.14 : 0), yy]],
        window.EXPLAIN.parts.hot('input', H.hot(o, 'input')) ? C.coral : (i ? H.bit(o.b) : H.bit(o.a)) ? C.amber : C.blueLt, 3))))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x + w + ((k === 'NOT' || k === 'NAND') ? 18 : 0), y + h / 2], [x + w + 44, y + h / 2]], window.EXPLAIN.parts.hot('output', H.hot(o, 'output')) ? C.coral : active ? C.amber : C.blueLt, 3)));
    });
    return active;
  } finally { window.EXPLAIN.parts.end(_partC1470); } }
  function draw(ctx, V, options = {}) {
    const o = H.options(options), I = inputs(o), single = o.mode === 'single', k = kindOf(o.kind || 'NAND');
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, single ? k + ' gate' : 'Logic gates & truth tables', '0 = LOW, 1 = HIGH | ideal Boolean states')));
    if (!single) {
      KINDS.forEach((kind, i) => { const _partC3676 = window.EXPLAIN.parts.begin(ctx, kind, 'node', undefined); try {
        const x = 80 + i * 245, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 5));
        symbol(ctx, x, 180, 120, 78, kind, Object.assign({}, o, I, { p: q }));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, kind, x + 60, 310, q, { align: 'center', color: window.EXPLAIN.parts.hot(kind, H.hot(o, kind)) ? C.coral : C.text })));
      } finally { window.EXPLAIN.parts.end(_partC3676); } });
      const cols = [80, 195, 370, 560, 760, 960, 1160], heads = ['A', 'B', 'AND', 'OR', 'NAND', 'XOR', 'NOT A'];
      heads.forEach((s, i) => window.EXPLAIN.parts.part(ctx, 'column-'+s, 'label', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, cols[i], 385, window.EXPLAIN.parts.progress(o.p), { align: 'center' }))))));
      for (let row = 0; row < 4; row++) { const _partC4196 = window.EXPLAIN.parts.begin(ctx, 'row-'+(row>>1)+(row&1), 'row', undefined); try {
        const a = row >> 1, b = row & 1, y = 444 + row * 55, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), row, 4));
        H.item(ctx, q, 640, y - 12, () => {
          if (a === I.a && b === I.b) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 48, y - 36, 1184, 48, F.rgba(C.blue, 0.4), C.coral, 10)));
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[48, y + 12], [1232, y + 12]], F.rgba(C.blueLt, 0.15), 1)));
          const values = [a, b, evaluate('AND', a, b), evaluate('OR', a, b), evaluate('NAND', a, b), evaluate('XOR', a, b), evaluate('NOT', a)];
          values.forEach((v, j) => window.EXPLAIN.parts.part(ctx, 'cell-'+j, 'cell', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, v, cols[j], y, 1, { align: 'center', color: v ? C.amberCore : C.textDim }))))));
        });
      } finally { window.EXPLAIN.parts.end(_partC4196); } }
    } else {
      symbol(ctx, 350, 280, 260, 180, k, Object.assign({}, o, I));
      const yOut = evaluate(k, I.a, I.b);
      if (k !== 'NOT') {
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 325], [322, 325]], o, !!I.a)));
        window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 415], [322, 415]], o, !!I.b, 0.4)));
      } else window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[160, 325], [250, 325], [250, 370], [322, 370]], o, !!I.a)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [170, 325], 50, 220, 'A = ' + I.a)));
      if (k !== 'NOT') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [170, 415], 50, 560, 'B = ' + I.b)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [654, 370], 770, 560, 'Y = ' + yOut, undefined, 'left')));
      if (k === 'NAND' || k === 'NOT') window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [619, 370], 750, 185, 'Inversion', undefined, 'left', C.coral)));
      const rows = truthTable(k), heads = k === 'NOT' ? ['A', 'Y'] : ['A', 'B', 'Y'];
      const cols = k === 'NOT' ? [1000, 1170] : [910, 1040, 1170];
      heads.forEach((s, i) => window.EXPLAIN.parts.part(ctx, 'column-'+s, 'label', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, s, cols[i], 270, window.EXPLAIN.parts.progress(o.p), { align: 'center' }))))));
      rows.forEach((r, i) => { const _partC5781 = window.EXPLAIN.parts.begin(ctx, 'row-'+r.a+(r.b==null?'':r.b), 'row', undefined); try {
        const y = 340 + i * 65, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, rows.length));
        H.item(ctx, q, 1050, y - 12, () => {
          if (r.a === I.a && (k === 'NOT' || r.b === I.b)) window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx, 860, y - 38, 365, 52, F.rgba(C.blue, 0.4), C.coral, 10)));
          const values = k === 'NOT' ? [r.a, r.y] : [r.a, r.b, r.y];
          values.forEach((v, j) => window.EXPLAIN.parts.part(ctx, 'cell-'+j, 'cell', () => (window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, v, cols[j], y, 1, { align: 'center', color: v ? C.amberCore : C.textDim }))))));
        });
      } finally { window.EXPLAIN.parts.end(_partC5781); } });
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'XOR is 1 for unequal inputs; NOT has only one input.')));
    ctx.restore(); return { a: I.a, b: I.b, y: evaluate(k, I.a, I.b) };
  }
  H.register('logicGates', { draw, symbol, evaluate, truthTable, inputs, KINDS }); window.EXPLAIN.parts.attach(EX.logicGates,'logicGates',6,['symbol']);
})();
