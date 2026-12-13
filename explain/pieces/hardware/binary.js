/* EXPLAIN.binary.draw(ctx,V,{p,t,labels,alpha,highlight,value,start:0,rate:1})
   value:integer 0..255 fixes the display; otherwise counts floor(t*rate)+start
   modulo 256. highlight:'bit0'..'bit7' (bit0 is LSB), 'high','low'.
   convert(value) -> {value,bits,hex,nibbles,weights,terms}. Eight-bit UNSIGNED
   model; grouping four bits into a hex digit is exact. No signed/float encoding. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F= FLAT, C = F.C, H = EXPLAIN.hardwareHelpers;
  function convert(value) {
    const v = Math.round(K.number(value,{min:0,max:255})), weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bits = weights.map(w => +(Math.floor(v / w) % 2));
    return { value: v, bits, hex: v.toString(16).toUpperCase().padStart(2, '0'), nibbles: [v >> 4, v & 15], weights,
      terms: weights.filter((w, i) => bits[i]) };
  }
  function draw(ctx, V, options = {}) {
    const o = K.state(options), v = Number.isFinite(o.value) ? o.value
      : F.mod(Math.round(K.number(o.start,{min:0,max:255})) + Math.floor(o.t * Math.max(0, K.number(o.rate,{fallback:1}))), 256), S = convert(v);
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    P.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Binary, bytes & hexadecimal', 'An unsigned byte | leftmost bit has the greatest weight')));
    P.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Decimal ' + S.value + ' = hexadecimal 0x' + S.hex, 640, 178, P.progress(o.p), { align: 'center', color: C.amberCore })));
    P.fragment(ctx,'high','group',null,()=>{});
    P.fragment(ctx,'low','group',null,()=>{});
    S.bits.forEach((bit, i) => { const _partC1488 = P.begin(ctx, 'bit'+(7-i), 'cell', undefined, i<4?'high':'low'); try {
      const x = 85 + i * 140, q = K.progress(P.progress(o.p),{i,n:8,spread:.45});
      P.leaf(ctx, String('bit' + (7 - i)), 'card', () => (H.panel(ctx, o, 'bit' + (7 - i), x, 260, 110, 90, q, bit ? C.teal : C.indigo, () => {
        P.leaf(ctx, "caption", 'label', () => (H.text(ctx, bit, x + 55, 323, 1, { align: 'center', size: 48, color: bit ? C.amberCore : C.textDim })));
        if (bit) P.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x + 55, 275, 25, C.amber, 0.12 + 0.04 * Math.sin(o.t * 2 + i))));
      })));
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx, S.weights[i], x + 55, 238, q, { align: 'center' })));
    } finally { P.end(_partC1488); } });
    for (let n = 0; n < 2; n++) {P.fragment(ctx,n?'low':'high','group',null,()=>{
      const x = 85 + n * 560, q = K.progress(P.progress(o.p),{i:n + 1,n:3,spread:.45});
      P.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 370], [x, 395], [x + 530, 395], [x + 530, 370]], P.hot(n ? 'low' : 'high', H.hot(o, n ? 'low' : 'high')) ? C.coral : C.tealLt, 3, q)));
      P.leaf(ctx, "caption", 'label', () => (K.scope(ctx,H.captionPart,()=>K.callout(ctx,{x:[x + 265, 395][0],y:[x + 265, 395][1],lx:x + 145,ly:490,text:S.hex[n] + ' = ' + S.nibbles[n],color:FLAT.C.amber,p:K.progress(P.progress(o.p),H.stagger),t:o.t,labels:o.labels!==false}))));});
    }
    {
      const terms = S.terms.length ? S.terms.join(' + ') : '0';
      P.leaf(ctx, "caption", 'label', () => (H.text(ctx, terms + ' = ' + S.value, 640, 602, P.progress(o.p), { align: 'center', color: C.amberCore })));
    }
    P.leaf(ctx, "note", 'label', () => (H.note(ctx, o, '8 bits = 1 byte | 4 bits = 1 hex digit | A to F mean 10 to 15')));
    return S;
    });
  }
  K.register('binary',{ draw, convert });
})();
