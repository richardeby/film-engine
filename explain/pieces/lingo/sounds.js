/* EXPLAIN.sounds.draw(ctx, V, o)
   p,t,alpha,labels,highlight (IPA symbol, or consonant cell ID 'row:column').
   mode:'vowels' (default) | 'consonants'.
   vowels:[{id,symbol,x,y}] accepts local chart coordinates.
   columns:[{id,lines:[...]}], rows:[{id,label,cells:[string,...]}] replace
   the consonant grid (max 5 columns, 3 rows). Blank cells mean not included.
   Vowel positions are conventional phonetic reference positions, not measured
   tongue coordinates. Consonants are a SELECTED pulmonic chart, not the full IPA.
   Symbols need a local IPA-capable fallback font; no audio is synthesized. */
(function () {
  'use strict';
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const vowels = [];
  const pair = (a, b, x, y) => {
    if (a) vowels.push({ id: a, symbol: a, x: x - 27, y });
    if (b) vowels.push({ id: b, symbol: b, x: x + 27, y });
  };
  pair('i', 'y', 360, 210); pair('ɨ', 'ʉ', 680, 210); pair('ɯ', 'u', 1040, 210);
  pair('ɪ', 'ʏ', 445, 265); pair('', 'ʊ', 940, 265);
  pair('e', 'ø', 420, 320); pair('ɘ', 'ɵ', 720, 320); pair('ɤ', 'o', 1040, 320);
  pair('ə', '', 771, 375);
  pair('ɛ', 'œ', 480, 430); pair('ɜ', 'ɞ', 760, 430); pair('ʌ', 'ɔ', 1040, 430);
  pair('æ', '', 537, 485); pair('ɐ', '', 817, 485);
  pair('a', 'ɶ', 540, 540); pair('ɑ', 'ɒ', 1040, 540);
  const columns = [
    { id: 'bilabial', lines: ['Bilabial'] }, { id: 'labiodental', lines: ['Labio-', 'dental'] },
    { id: 'alveolar', lines: ['Alveolar'] }, { id: 'velar', lines: ['Velar'] }, { id: 'glottal', lines: ['Glottal'] },
  ];
  const rows = [
    { id: 'stop', label: 'Stop', cells: ['p b', '', 't d', 'k ɡ', 'ʔ'] },
    { id: 'nasal', label: 'Nasal', cells: ['m', '', 'n', 'ŋ', ''] },
    { id: 'fricative', label: 'Fricative', cells: ['', 'f v', 's z', 'x ɣ', 'h'] },
  ];
  function draw(ctx, V, options) {
    H.scope(ctx, V, options, (o) => {
      if (o.mode === 'consonants') {
        H.heading(ctx, o, 'Consonants: place × manner', 'Selected pulmonic consonants; not the complete IPA chart');
        const cols = (Array.isArray(o.columns) ? o.columns : columns).filter((d) => d && Array.isArray(d.lines)).slice(0, 5);
        const rs = (Array.isArray(o.rows) ? o.rows : rows).filter((d) => d && Array.isArray(d.cells)).slice(0, 3);
        cols.forEach((c, i) => { return window.EXPLAIN.parts.part(ctx,String(c.id),'group',()=>{
          c.lines.slice(0, 2).forEach((s, j) => window.EXPLAIN.parts.part(ctx,String(s),'group',()=> (H.text(ctx, s, 350 + i * 188, 180 + 42 * j, o.p, { align: 'center' }))));
        }); });
        rs.forEach((r, j) => { return window.EXPLAIN.parts.part(ctx,String(r.id),'group',()=>{
          H.text(ctx, r.label, 56, 306 + j * 104, o.p);
          cols.forEach((c, i) => window.EXPLAIN.parts.part(ctx,String(c.id),'group',()=> (H.item(ctx, o, j * cols.length + i, rs.length * cols.length, 350 + i * 188, 292 + j * 104, (q) => {
            const symbol = r.cells[i] || '', hi = H.highlight(o, r.id + ':' + c.id);
            H.box(ctx, -84, -41, 168, 82, j % 2 ? C.blue : C.teal, hi);
            if (symbol) H.text(ctx, symbol, 0, 19, q, { size: 48, align: 'center', color: hi ? C.amberCore : C.text });
          }))));
        }); });
        H.callout(ctx, o, 'Pairs: voiceless → voiced', 350, 552, 300, 609);
        H.note(ctx, o, 'Singles: see facts. Blank cells = omitted from this selection.');
      } else {
        H.heading(ctx, o, 'IPA vowels: a phonetic reference map', 'Front → back; close → open. Positions are schematic.');
        const heights = ['Close', 'Near-close', 'Close-mid', 'Mid', 'Open-mid', 'Near-open', 'Open'];
        const top = 210, bottom = 540;
        for (let i = 0; i < 7; i++) {
          const y = top + i * 55, x = F.lerp(360, 540, i / 6);
          H.path(ctx, [[x, y], [1040, y]], o.p, F.rgba(C.blueLt, i % 2 ? 0.15 : 0.3), 2, [5, 10]);
          H.text(ctx, heights[i], 56, y + 12, o.p, { weight: 400 });
        }
        H.path(ctx, [[360, top], [540, bottom], [1040, bottom], [1040, top], [360, top]], o.p, C.tealLt, 3);
        H.path(ctx, [[680, top], [790, bottom]], o.p, F.rgba(C.blueLt, 0.35), 2);
        ['Front', 'Central', 'Back'].forEach((s, i) => window.EXPLAIN.parts.part(ctx,String(s),'group',()=> (H.text(ctx, s, [360, 710, 1040][i], 165, o.p, { align: 'center' }))));
        const data = (Array.isArray(o.vowels) ? o.vowels : vowels).filter((v) => v && Number.isFinite(v.x) && Number.isFinite(v.y) && typeof v.symbol === 'string');
        data.forEach((v, i) => window.EXPLAIN.parts.part(ctx,String(v.id),'group',()=> (H.item(ctx, o, i, data.length, v.x, v.y, (q) => {
          const hi = H.highlight(o, v.id);
          H.dot(ctx, 0, 0, 24, C.navy);
          if (hi) {
            window.EXPLAIN.parts.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, 0, 0, 38, C.amber, hi * (0.22 + 0.05 * Math.sin(o.t * 3)))));
            ctx.strokeStyle = C.coral; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 25, 0, F.TAU); window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
          }
          H.text(ctx, v.symbol, 0, 14, q, { size: 42, align: 'center', color: hi ? C.amberCore : C.text });
        }))));
        H.callout(ctx, o, 'In pairs: unrounded left · rounded right', 540, 568, 260, 621);
        H.note(ctx, o, 'Reference qualities; a language uses its own vowel inventory.');
      }
    });
  }
  H.register('sounds', { draw, vowels, columns, rows });
})();
