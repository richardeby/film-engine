/* EXPLAIN.halfAdder.draw(ctx,V,{p,t,labels,alpha,highlight,a,b})
   a,b:0|1; omitted bits cycle as in logicGates. Highlight: XOR,AND,sum,carry.
   evaluate(a,b) -> {a,b,sum,carry,total}. Sum is XOR, carry is AND.
   Wires branch at dots; the small bridge is a crossing without a connection.
   No carry-in: this is a HALF adder, not a full adder. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, EX = EXPLAIN, C = F.C, H = EX.hardwareHelpers, G = EX.logicGates;
  function evaluate(a, b) { a = H.bit(a); b = H.bit(b); return { a, b, sum: a ^ b, carry: a & b, total: a + b }; }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), I = G.inputs(o), S = evaluate(I.a, I.b);
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'A half adder: add two bits', 'Sum = A XOR B | Carry = A AND B')));
    const wireO = Object.assign({}, o, { p: K.progress(P.progress(o.p),{i:1,n:4,spread:.45}) });
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[150, 250], [280, 250], [480, 250]], wireO, !!S.a)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[280, 250], [280, 470], [480, 470]], wireO, !!S.a, 0.1)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[150, 530], [370, 530], [480, 530]], wireO, !!S.b, 0.4)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[370, 530], [370, 486]], wireO, !!S.b, 0.5)));
    P.leaf(ctx, "wire", 'mark', () => (H.wire(ctx, [[370, 454], [370, 310], [480, 310]], wireO, !!S.b, 0.6)));
    // B jumps over the horizontal A branch at (370,470).
    H.item(ctx, wireO.p, 370, 470, () => {
      ctx.strokeStyle = S.b ? C.amber : C.blueLt; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(370, 486); ctx.bezierCurveTo(397, 486, 397, 454, 370, 454); P.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 280, 250, 6, S.a ? C.amber : C.blueLt))); P.leaf(ctx, "dot", 'mark', () => (H.dot(ctx, 370, 530, 6, S.b ? C.amber : C.blueLt)));
    });
    const gateO = Object.assign({}, o, I, { p: K.progress(P.progress(o.p),{i:2,n:4,spread:.45}) });
    G.symbol(ctx, 508, 220, 160, 120, 'XOR', gateO);
    G.symbol(ctx, 508, 440, 160, 120, 'AND', gateO);
    P.fragment(ctx, "sum", 'edge', null, () => (H.wire(ctx, [[712, 280], [980, 280]], wireO, !!S.sum)));
    P.fragment(ctx, "carry", 'edge', null, () => (H.wire(ctx, [[712, 500], [980, 500]], wireO, !!S.carry, 0.25)));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[170, 250][0],y:[170, 250][1],lx:50,ly:190,text:'A = ' + S.a,color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[170, 530][0],y:[170, 530][1],lx:50,ly:605,text:'B = ' + S.b,color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.fragment(ctx, "sum", 'edge', null, () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[960, 280][0],y:[960, 280][1],lx:1230,ly:230,text:'Sum = ' + S.sum,sub:undefined,side:'left',color:P.hot('sum', H.hot(o, 'sum')) ? C.coral : C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    P.fragment(ctx, "carry", 'edge', null, () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[960, 500][0],y:[960, 500][1],lx:1230,ly:460,text:'Carry = ' + S.carry,sub:undefined,side:'left',color:P.hot('carry', H.hot(o, 'carry')) ? C.coral : C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));
    {
      P.link(ctx, 'caption', 'label', 'XOR', () => (H.text(ctx, 'XOR', 588, 390, P.progress(o.p), { align: 'center' })));
      P.link(ctx, 'caption', 'label', 'AND', () => (H.text(ctx, 'AND', 588, 610, P.progress(o.p), { align: 'center' })));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx, S.a + ' + ' + S.b + ' = ' + S.carry + S.sum + ' (binary)', 1230, 610, P.progress(o.p), { align: 'right', color: C.amberCore })));
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, 'Two inputs; no carry-in. The result is the two-bit pair Carry, Sum.')));
    return S;
    });
  }
  K.register('halfAdder',{ draw, evaluate });
})();
