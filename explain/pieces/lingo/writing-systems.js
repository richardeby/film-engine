/* EXPLAIN.writingSystems.draw(ctx, V, o)
   p,t,alpha,labels,highlight (type ID); page:0 (3 types) | 1 (2 types).
   data:[{id,label,script,glyph,reading,lines:[line,line],rtl?}] for reuse.
   Three rows/page, 36px labels, 60px symbols. labels:false retains symbols.
   Native glyphs need locally installed Arabic, Devanagari and CJK fallback fonts.
   Typology is simplified; whole scripts need not belong to only one category. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const systems = [
    { id: 'alphabet', label: 'Alphabet', script: 'Latin · Spanish', glyph: 'b  a', reading: '/b/  /a/', lines: ['Letters for consonants', 'and vowels'] },
    { id: 'abjad', label: 'Abjad', script: 'Arabic', glyph: 'كتب', reading: 'e.g. kataba', rtl: true, lines: ['Consonants; short vowels', 'usually omitted'] },
    { id: 'abugida', label: 'Abugida', script: 'Devanagari', glyph: 'क   कि', reading: 'ka → ki (translit.)', lines: ['Base has an inherent vowel;', 'marks change the vowel'] },
    { id: 'syllabary', label: 'Syllabary', script: 'Japanese kana', glyph: 'か', reading: '/ka/ · one mora', lines: ['Basic signs for syllables;', 'kana units are morae'] },
    { id: 'logographic', label: 'Logographic', script: 'Chinese', glyph: '山', reading: 'shān: “mountain”', lines: ['Morphemes + syllables;', 'not just pictures of ideas'] },
  ];
  function draw(ctx, V, options) {
    H.scope(ctx, V, options, (o) => {
      const data = (Array.isArray(o.data) ? o.data : systems).filter((d) => d && typeof d.glyph === 'string' && Array.isArray(d.lines));
      const page = F.clamp(Math.floor(H.num(o.page, 0)), 0, Math.max(0, Math.ceil(data.length / 3) - 1));
      const rows = data.slice(page * 3, page * 3 + 3);
      H.heading(ctx, o, 'Writing systems: what does a sign represent?', 'Examples of mappings, not rigid boxes for entire scripts');
      rows.forEach((d, i) => window.EXPLAIN.parts.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, rows.length, 56, 162 + i * 154, (q) => {
        const hi = H.highlight(o, d.id);
        H.box(ctx, 0, 0, 1168, 138, i % 2 ? C.blue : C.teal, hi);
        H.nameCall(ctx, Object.assign({}, o, { p: q }), d.label, 20, 35, 45, 41, { color: hi ? C.coral : C.tealLt });
        H.text(ctx, d.script, 24, 112, q, { color: C.textDim, weight: 400 });
        ctx.save(); ctx.direction = d.rtl ? 'rtl' : 'ltr';
        H.text(ctx, d.glyph, 465, 61, q, { size: 60, align: 'center', color: C.amberCore }); ctx.restore();
        {
          H.text(ctx, d.reading, 465, 113, q, { align: 'center', weight: 400 });
          d.lines.slice(0, 2).forEach((s, j) => window.EXPLAIN.parts.part(ctx,String(s),'group',()=> (H.text(ctx, s, 676, 49 + j * 53, q, { weight: 400 }))));
        }
      }))));
      H.note(ctx, o, page === 0 ? 'Simplified: spellings and pronunciations are not one-to-one.'
        : 'Japanese mixes kana + kanji; Chinese is morphosyllabic.');
    });
  }
  H.register('writingSystems', { draw, systems });
})();
