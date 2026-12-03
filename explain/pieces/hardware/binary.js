/* EXPLAIN.binary.draw(ctx,V,{p,t,labels,alpha,highlight,value,start:0,rate:1})
   value:integer 0..255 fixes the display; otherwise counts floor(t*rate)+start
   modulo 256. highlight:'bit0'..'bit7' (bit0 is LSB), 'high','low'.
   convert(value) -> {value,bits,hex,nibbles,weights,terms}. Eight-bit UNSIGNED
   model; grouping four bits into a hex digit is exact. No signed/float encoding. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, C = F.C, H = EX.hardwareHelpers;
  function convert(value) {
    const v = H.int(value, 0, 255), weights = [128, 64, 32, 16, 8, 4, 2, 1];
    const bits = weights.map(w => +(Math.floor(v / w) % 2));
    return { value: v, bits, hex: v.toString(16).toUpperCase().padStart(2, '0'), nibbles: [v >> 4, v & 15], weights,
      terms: weights.filter((w, i) => bits[i]) };
  }
  function draw(ctx, V, options = {}) {
    const o = H.options(options), v = Number.isFinite(o.value) ? o.value
      : F.mod(H.int(o.start, 0, 255) + Math.floor(o.t * Math.max(0, H.num(o.rate, 1))), 256), S = convert(v);
    H.begin(ctx, V, o); window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Binary, bytes & hexadecimal', 'An unsigned byte | leftmost bit has the greatest weight')));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, 'Decimal ' + S.value + ' = hexadecimal 0x' + S.hex, 640, 178, window.EXPLAIN.parts.progress(o.p), { align: 'center', color: C.amberCore })));
    window.EXPLAIN.parts.fragment(ctx,'high','group',null,()=>{});window.EXPLAIN.parts.fragment(ctx,'low','group',null,()=>{});S.bits.forEach((bit, i) => { const _partC1488 = window.EXPLAIN.parts.begin(ctx, 'bit'+(7-i), 'cell', undefined, i<4?'high':'low'); try {
      const x = 85 + i * 140, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), i, 8));
      window.EXPLAIN.parts.leaf(ctx, String('bit' + (7 - i)), 'card', () => (H.panel(ctx, o, 'bit' + (7 - i), x, 260, 110, 90, q, bit ? C.teal : C.indigo, () => {
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, bit, x + 55, 323, 1, { align: 'center', size: 48, color: bit ? C.amberCore : C.textDim })));
        if (bit) window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx, x + 55, 275, 25, C.amber, 0.12 + 0.04 * Math.sin(o.t * 2 + i))));
      })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, S.weights[i], x + 55, 238, q, { align: 'center' })));
    } finally { window.EXPLAIN.parts.end(_partC1488); } });
    for (let n = 0; n < 2; n++) {window.EXPLAIN.parts.fragment(ctx,n?'low':'high','group',null,()=>{
      const x = 85 + n * 560, q = window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(o.p), n + 1, 3));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[x, 370], [x, 395], [x + 530, 395], [x + 530, 370]], window.EXPLAIN.parts.hot(n ? 'low' : 'high', H.hot(o, n ? 'low' : 'high')) ? C.coral : C.tealLt, 3, q)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.call(ctx, o, [x + 265, 395], x + 145, 490, S.hex[n] + ' = ' + S.nibbles[n])));});
    }
    {
      const terms = S.terms.length ? S.terms.join(' + ') : '0';
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx, terms + ' = ' + S.value, 640, 602, window.EXPLAIN.parts.progress(o.p), { align: 'center', color: C.amberCore })));
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx, o, '8 bits = 1 byte | 4 bits = 1 hex digit | A to F mean 10 to 15')));
    ctx.restore(); return S;
  }
  H.register('binary', { draw, convert });
})();
