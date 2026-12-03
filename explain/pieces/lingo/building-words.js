/* EXPLAIN.buildingWords.draw(ctx, V, o)
   p,t,alpha,labels,highlight (prefix/root/suffix or process ID).
   mode:'morphemes' | 'processes'; join:0..1 controls assembly, default 1.
   word:{parts:[{id,text,role,gloss}],result,note}; max 3 parts.
   processes:[{id,label,left,right,result,note}]; max 2 rows.
   Demonstrates concatenative English examples, not universal morphology. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const word = { parts: [
    { id: 'prefix', text: 'un-', role: 'prefix', gloss: 'not' },
    { id: 'root', text: 'help', role: 'root', gloss: 'core meaning' },
    { id: 'suffix', text: '-ful', role: 'suffix', gloss: 'forms an adjective' },
  ], result: 'unhelpful', note: 'Structure: un- + [help + -ful] → “not helpful”' };
  const processes = [
    { id: 'compound', label: 'Compounding', left: 'snow', right: 'ball', result: 'snowball', note: 'Two bases form a compound word' },
    { id: 'inflection', label: 'Inflection', left: 'cat', right: '-s', result: 'cats', note: 'Plural form of the same lexeme: CAT' },
  ];
  function draw(ctx, V, options) {
    H.scope(ctx, V, options, (o) => {
      const join = F.ease.inOut(H.unit(o.join));
      H.heading(ctx, o, 'Building words', o.mode === 'processes' ? 'Compounding and inflection: English examples' : 'Morphemes: units of meaning or grammatical function');
      if (o.mode === 'processes') {
        const rows = (Array.isArray(o.processes) ? o.processes : processes).filter((d) => d && d.id).slice(0, 2);
        rows.forEach((d, i) => window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, rows.length, 56, 165 + i * 220, (q) => {
          H.box(ctx, 0, 0, 1168, 194, i ? C.blue : C.teal, H.highlight(o, d.id));
          H.nameCall(ctx, Object.assign({}, o, { p: q }), d.label, 20, 22, 48, 37);
          H.text(ctx, d.left, 165 - 24 * (1 - join), 106, q, { size: 48, align: 'center' });
          H.text(ctx, '+', 305, 106, q, { size: 42, color: C.amber });
          H.text(ctx, d.right, 445 + 24 * (1 - join), 106, q, { size: 48, align: 'center' });
          window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[600, 89], [700, 89]], q * join, { color: C.amber, width: 4 })));
          H.text(ctx, d.result, 940, 106, q * join, { size: 48, align: 'center', color: C.amberCore });
          H.text(ctx, d.note, 48, 169, q, { weight: 400, color: C.textDim });
        }))));
      } else {
        const w = o.word && Array.isArray(o.word.parts) ? o.word : word;
        const parts = w.parts.filter((d) => d && typeof d.text === 'string').slice(0, 3);
        parts.forEach((d, i) => { return window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=>{
          const x = 640 + (i - (parts.length - 1) / 2) * (340 + 40 * (1 - join));
          H.item(ctx, o, i, parts.length, x, 280, (q) => {
            H.box(ctx, -145, -34, 290, 115, i % 2 ? C.blue : C.teal, H.highlight(o, d.id));
            H.text(ctx, d.text, 0, 43, q, { size: 62, align: 'center' });
            H.nameCall(ctx, Object.assign({}, o, { p: q }), d.role, 0, -34, -130, -79);
            if (o.labels) H.text(ctx, d.gloss, 0, 142, q, { align: 'center', weight: 400, color: C.textDim });
          });
        }); });
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[640, 442], [640, 488]], o.p * join, { color: C.amber, width: 4 })));
        H.text(ctx, w.result, 640, 565, o.p * join, { size: 64, align: 'center', color: C.amberCore });
        H.note(ctx, o, w.note, 635);
      }
      H.note(ctx, o, 'Simplified: other words use different structures and processes.');
    });
  }
  H.register('buildingWords', { draw, word, processes });
})();
