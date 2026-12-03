/* EXPLAIN.halfAdder.draw(ctx,V,{p,t,labels,alpha,highlight,a,b})
   a,b:0|1; omitted bits cycle as in logicGates. Highlight: XOR,AND,sum,carry.
   evaluate(a,b) -> {a,b,sum,carry,total}. Sum is XOR, carry is AND.
   Wires branch at dots; the small bridge is a crossing without a connection.
   No carry-in: this is a HALF adder, not a full adder. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers, G = EX.logicGates;
  function evaluate(a, b) { a = H.bit(a); b = H.bit(b); return { a, b, sum: a ^ b, carry: a & b, total: a + b }; }
  function draw(ctx, V, options = {}) {
    const o = H.options(options), I = G.inputs(o), S = evaluate(I.a, I.b);
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A half adder: add two bits', 'Sum = A XOR B | Carry = A AND B')));
    const wireO = Object.assign({}, o, { p: window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 1, 4)) });
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[150, 250], [280, 250], [480, 250]], wireO, !!S.a)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[280, 250], [280, 470], [480, 470]], wireO, !!S.a, 0.1)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[150, 530], [370, 530], [480, 530]], wireO, !!S.b, 0.4)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[370, 530], [370, 486]], wireO, !!S.b, 0.5)));
    window.EXPLAIN.parts.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[370, 454], [370, 310], [480, 310]], wireO, !!S.b, 0.6)));
    // B jumps over the horizontal A branch at (370,470).
    H.item(ctx, wireO.p, 370, 470, () => {
      ctx.strokeStyle = S.b ? C.amber : C.blueLt; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(370, 486); ctx.bezierCurveTo(397, 486, 397, 454, 370, 454); window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 280, 250, 6, S.a ? C.amber : C.blueLt))); window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 370, 530, 6, S.b ? C.amber : C.blueLt)));
    });
    const gateO = Object.assign({}, o, I, { p: window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), 2, 4)) });
    G.symbol(ctx, 508, 220, 160, 120, 'XOR', gateO);
    G.symbol(ctx, 508, 440, 160, 120, 'AND', gateO);
    window.EXPLAIN.parts.fragment(ctx, "sum", 'edge', null, () => (H.wire(ctx, [[712, 280], [980, 280]], wireO, !!S.sum)));
    window.EXPLAIN.parts.fragment(ctx, "carry", 'edge', null, () => (H.wire(ctx, [[712, 500], [980, 500]], wireO, !!S.carry, 0.25)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [170, 250], 50, 190, 'A = ' + S.a)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [170, 530], 50, 605, 'B = ' + S.b)));
    window.EXPLAIN.parts.fragment(ctx, "sum", 'edge', null, () => (H.call(ctx, o, [960, 280], 1230, 230, 'Sum = ' + S.sum, undefined, 'left', window.EXPLAIN.parts.hot('sum', H.hot(o, 'sum')) ? C.coral : C.amber)));
    window.EXPLAIN.parts.fragment(ctx, "carry", 'edge', null, () => (H.call(ctx, o, [960, 500], 1230, 460, 'Carry = ' + S.carry, undefined, 'left', window.EXPLAIN.parts.hot('carry', H.hot(o, 'carry')) ? C.coral : C.amber)));
    {
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'XOR', () => (H.text(ctx, 'XOR', 588, 390, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
      window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'AND', () => (H.text(ctx, 'AND', 588, 610, window.EXPLAIN.parts.progress(o.p), { align: 'center' })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, S.a + ' + ' + S.b + ' = ' + S.carry + S.sum + ' (binary)', 1230, 610, window.EXPLAIN.parts.progress(o.p), { align: 'right', color: C.amberCore })));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Two inputs; no carry-in. The result is the two-bit pair Carry, Sum.')));
    ctx.restore(); return S;
  }
  H.register('halfAdder', { draw, evaluate });
})();
